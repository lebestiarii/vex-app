package main

import (
	"context"
	"errors"
	"fmt"
	"log/slog"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"

	"vex/internal/autostart"
	"vex/internal/indexer"
	"vex/internal/logging"
	"vex/internal/mcp"
	"vex/internal/models"
	"vex/internal/plugins"
	"vex/internal/search"
	"vex/internal/updater"
)

// NormalizeStudioSection normalizes a requested Vex Studio section name.
func NormalizeStudioSection(raw string) string {
	switch strings.ToLower(strings.TrimSpace(raw)) {
	case "modules":
		return "modules"
	case "patterns":
		return "patterns"
	case "create", "author":
		return "create"
	default:
		return "preferences"
	}
}

// ImportResult summarizes a completed ETL import for the Card Studio UI.
type ImportResult struct {
	Collection    string `json:"collection"`
	ImportedCount int    `json:"importedCount"`
	FilePath      string `json:"filePath"`
}

// Backend bundles all domain services for both GUI and --mcp-stdio modes.
type Backend struct {
	BaseDir     string
	DataDir     string
	ModulesDir  string
	PatternsDir string
	PluginsDir  string
	ConfigPath  string

	Store      *indexer.Store
	Watcher    *indexer.Watcher
	Search     *search.Service
	Plugins    *plugins.Manager
	Runner     *plugins.Runner
	MCPHub     *mcp.HubServer
	MCPClients *mcp.ClientManager
	LiveHTTP   *mcp.LiveHTTPClient
	Logger     *logging.Manager
	Updater    *updater.Checker
	Autostart  autostart.Manager
	AppService *AppService

	mu  sync.RWMutex
	cfg RuntimeConfig
}

// InitBackend initializes storage, watcher, search, plugins, and MCP services under baseDir.
func InitBackend(baseDir string, startWatcher bool) (*Backend, error) {
	if strings.TrimSpace(baseDir) == "" {
		home, err := os.UserHomeDir()
		if err != nil {
			return nil, fmt.Errorf("resolve home dir: %w", err)
		}
		baseDir = filepath.Join(home, ".vex")
	}
	dataDir := filepath.Join(baseDir, "data")
	modulesDir := filepath.Join(baseDir, "modules")
	patternsDir := filepath.Join(baseDir, "patterns")
	pluginsDir := filepath.Join(baseDir, "plugins")
	configPath := filepath.Join(baseDir, "config.json")
	dbPath := filepath.Join(baseDir, "index.db")

	if err := os.MkdirAll(dataDir, 0o755); err != nil {
		return nil, fmt.Errorf("create data dir: %w", err)
	}
	if err := os.MkdirAll(modulesDir, 0o755); err != nil {
		return nil, fmt.Errorf("create modules dir: %w", err)
	}
	if err := os.MkdirAll(patternsDir, 0o755); err != nil {
		return nil, fmt.Errorf("create patterns dir: %w", err)
	}
	if err := os.MkdirAll(pluginsDir, 0o755); err != nil {
		return nil, fmt.Errorf("create plugins dir: %w", err)
	}
	if err := indexer.EnsureDataDir(dataDir); err != nil {
		return nil, fmt.Errorf("ensure data dir: %w", err)
	}

	cfg := loadRuntimeConfig(configPath)

	logMgr, err := logging.NewManager(filepath.Join(baseDir, "logs"), cfg.LogLevel, logging.DefaultMaxBytes, logging.DefaultMaxBackups)
	if err != nil {
		return nil, fmt.Errorf("init logger: %w", err)
	}
	slog.SetDefault(logMgr.Logger())
	logMgr.Component("app").Info("backend_initializing", "base_dir", baseDir, "log_level", logMgr.Level())

	store, err := indexer.OpenStore(dbPath)
	if err != nil {
		_ = logMgr.Close()
		return nil, fmt.Errorf("open store: %w", err)
	}

	// Perform initial full sync of JSON collections on disk into SQLite.
	ctx := context.Background()
	entries, err := os.ReadDir(dataDir)
	if err != nil {
		_ = store.Close()
		return nil, err
	}
	for _, e := range entries {
		if e.IsDir() || !strings.HasSuffix(strings.ToLower(e.Name()), ".json") {
			continue
		}
		full := filepath.Join(dataDir, e.Name())
		col, cards, loadErr := indexer.LoadCollectionFile(full)
		if loadErr == nil {
			_ = store.ReplaceCollection(ctx, col, cards, full)
		}
	}

	// Compile and index active composable modules and card overlays.
	modStatuses, err := indexer.SyncModules(ctx, store, modulesDir, cfg.Prefs.EnabledModules)
	if err != nil {
		_ = store.Close()
		_ = logMgr.Close()
		return nil, fmt.Errorf("sync modules: %w", err)
	}
	updateInventoryGauges(ctx, store, logMgr.Metrics, modStatuses)

	pluginMgr := plugins.NewManager()
	_ = pluginMgr.LoadDir(pluginsDir)
	runner := plugins.NewRunner()

	searchSvc := search.NewService(store)
	searchSvc.SetPluginProvider(pluginMgr)

	var b *Backend
	reloadPatterns := func() {
		var enabledMods []string
		if b != nil {
			enabledMods = b.Config().Prefs.EnabledModules
		} else {
			enabledMods = cfg.Prefs.EnabledModules
		}
		searchSvc.SetPatternRules(indexer.LoadActivePatternRules(patternsDir, modulesDir, enabledMods))
	}
	reloadModules := func() {
		var enabledMods []string
		if b != nil {
			enabledMods = b.Config().Prefs.EnabledModules
		} else {
			enabledMods = cfg.Prefs.EnabledModules
		}
		if statuses, syncErr := indexer.SyncModules(context.Background(), store, modulesDir, enabledMods); syncErr == nil {
			updateInventoryGauges(context.Background(), store, logMgr.Metrics, statuses)
		}
		reloadPatterns()
		if b != nil && b.AppService != nil {
			b.AppService.broadcast("vex:catalog-changed", map[string]string{"source": "watcher"})
		}
	}

	skillsDirs := []string{filepath.Join(baseDir, "skills")}
	if wd, wdErr := os.Getwd(); wdErr == nil {
		skillsDirs = append(skillsDirs, filepath.Join(wd, ".agent", "skills"))
	}

	mcpHub, err := mcp.NewHubServer(mcp.ServerDeps{
		Store:             store,
		Search:            searchSvc,
		Plugins:           pluginMgr,
		Runner:            runner,
		Metrics:           logMgr.Metrics,
		DataDir:           dataDir,
		ModulesDir:        modulesDir,
		PatternsDir:       patternsDir,
		SkillsDirs:        skillsDirs,
		OnModulesChanged:  reloadModules,
		OnPatternsChanged: reloadPatterns,
		Version:           currentAppInfo().Version,
	})
	if err != nil {
		_ = store.Close()
		_ = logMgr.Close()
		return nil, fmt.Errorf("init MCP hub: %w", err)
	}

	mcpClients := mcp.NewClientManager(store)
	liveHTTP := mcp.NewLiveHTTPClient()
	searchSvc.SetLivePatternExecutor(mcpClients)
	searchSvc.SetLiveHTTPExecutor(liveHTTP)
	searchSvc.SetLiveMCPQueryProvider(mcpClients)
	reloadPatterns()

	var watcher *indexer.Watcher
	if startWatcher {
		watcher = indexer.NewWatcher(store, dataDir, nil)
		watcher.SetModulesWatcher(modulesDir, reloadModules)
		watcher.SetPatternsWatcher(patternsDir, reloadPatterns)
		_ = watcher.Start(ctx)
	}

	b = &Backend{
		BaseDir:     baseDir,
		DataDir:     dataDir,
		ModulesDir:  modulesDir,
		PatternsDir: patternsDir,
		PluginsDir:  pluginsDir,
		ConfigPath:  configPath,
		Store:       store,
		Watcher:     watcher,
		Search:      searchSvc,
		Plugins:     pluginMgr,
		Runner:      runner,
		MCPHub:      mcpHub,
		MCPClients:  mcpClients,
		LiveHTTP:    liveHTTP,
		Logger:      logMgr,
		Updater:     updater.NewChecker(),
		Autostart:   autostart.NewDefaultManager(currentAppInfo().Name),
		cfg:         cfg,
	}
	b.AppService = &AppService{backend: b}
	logMgr.Component("app").Info("backend_ready", "active_cards", logMgr.Metrics.ActiveCards.Load(), "enabled_modules", logMgr.Metrics.EnabledModules.Load())

	// Best-effort connect to any enabled external MCP servers configured in config.json.
	for _, srvCfg := range cfg.MCPServers {
		if srvCfg.Enabled {
			connCtx, cancel := context.WithTimeout(ctx, 5*time.Second)
			_, _ = mcpClients.Connect(connCtx, srvCfg)
			cancel()
		}
	}

	return b, nil
}

// Config returns a snapshot of the runtime configuration.
func (b *Backend) Config() RuntimeConfig {
	b.mu.RLock()
	defer b.mu.RUnlock()
	return b.cfg
}

// Close shuts down watcher, MCP servers/clients, and SQLite cleanly.
func (b *Backend) Close() {
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()
	if b.Watcher != nil {
		_ = b.Watcher.Stop()
	}
	if b.MCPHub != nil {
		_ = b.MCPHub.ShutdownHTTP(ctx)
	}
	if b.MCPClients != nil {
		b.MCPClients.CloseAll(ctx)
	}
	if b.Store != nil {
		_ = b.Store.Close()
	}
	if b.Logger != nil {
		b.Logger.Component("app").Info("backend_shutdown")
		_ = b.Logger.Close()
	}
}

func updateInventoryGauges(ctx context.Context, store *indexer.Store, m *logging.Metrics, statuses []models.ModuleStatus) {
	if m == nil {
		return
	}
	if statuses != nil {
		var enabled int64
		for _, s := range statuses {
			if s.Enabled {
				enabled++
			}
		}
		m.EnabledModules.Store(enabled)
	}
	if store != nil {
		if cols, err := store.ListCollections(ctx); err == nil {
			var total int64
			for _, c := range cols {
				total += int64(c.CardCount)
			}
			m.ActiveCards.Store(total)
		}
	}
}

// AppService is bound to the Wails v3 frontend via application.NewService.
type AppService struct {
	backend               *Backend
	mu                    sync.RWMutex
	onHide                func()
	onResize              func(width, height int)
	onStayAwakeChange     func(enabled bool)
	onHotkeyChange        func(oldKey, newKey string) error
	onLaunchAtLoginChange func(enabled bool)
	onOpenStudio          func(section string)
	onBroadcastEvent      func(name string, payload any)
	weatherCache          map[string]weatherCacheEntry
	weatherClient         *http.Client
	weatherNow            func() time.Time
	anchorDirection       AnchorDirection
	anchorMode            HUDAnchorMode
}

// SetAnchorDirection stores the current viewport-aware anchor direction ("down" or "up")
// and synchronizes the canonical HUD anchor mode ("top" or "bottom").
func (s *AppService) SetAnchorDirection(dir AnchorDirection) {
	s.mu.Lock()
	defer s.mu.Unlock()
	norm := NormalizeAnchor(string(dir))
	s.anchorDirection = norm
	s.anchorMode = AnchorModeFromDirection(norm)
}

// GetAnchorDirection returns the current viewport-aware anchor direction ("down" or "up").
func (s *AppService) GetAnchorDirection() string {
	s.mu.RLock()
	defer s.mu.RUnlock()
	if s.anchorDirection == "" {
		return string(AnchorDown)
	}
	return string(s.anchorDirection)
}

// SetAnchorMode stores the active HUD anchor mode ("top" | "bottom" | "center").
func (s *AppService) SetAnchorMode(mode HUDAnchorMode) {
	s.mu.Lock()
	defer s.mu.Unlock()
	norm := NormalizeAnchorMode(string(mode))
	s.anchorMode = norm
	if norm == AnchorModeBottom {
		s.anchorDirection = AnchorUp
	} else {
		s.anchorDirection = AnchorDown
	}
}

// GetAnchorMode returns the active HUD anchor mode ("top" | "bottom" | "center").
func (s *AppService) GetAnchorMode() string {
	s.mu.RLock()
	defer s.mu.RUnlock()
	if s.anchorMode == "" {
		return string(AnchorModeTop)
	}
	return string(s.anchorMode)
}

// SetOpenStudioHandler registers the callback that opens or focuses the single-instance Vex Studio window.
func (s *AppService) SetOpenStudioHandler(fn func(section string)) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.onOpenStudio = fn
}

// SetEventBroadcaster registers a cross-window event broadcaster (e.g. app.Event.Emit).
func (s *AppService) SetEventBroadcaster(fn func(name string, payload any)) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.onBroadcastEvent = fn
}

func (s *AppService) broadcast(name string, payload any) {
	s.mu.RLock()
	fn := s.onBroadcastEvent
	s.mu.RUnlock()
	if fn != nil {
		fn(name, payload)
	}
}

// OpenStudio opens (front and center) or focuses the native Vex Studio window at the requested section.
func (s *AppService) OpenStudio(section string) {
	norm := NormalizeStudioSection(section)
	s.mu.RLock()
	fn := s.onOpenStudio
	s.mu.RUnlock()
	if fn != nil {
		fn(norm)
	}
}

// SetHideHandler registers the Wails window hide callback.
func (s *AppService) SetHideHandler(fn func()) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.onHide = fn
}

// SetResizeHandler registers the Wails window resize callback.
func (s *AppService) SetResizeHandler(fn func(width, height int)) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.onResize = fn
}

// SetStayAwakeHandler registers the Wails window always-on-top / keep-open callback.
func (s *AppService) SetStayAwakeHandler(fn func(enabled bool)) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.onStayAwakeChange = fn
}

// SetHotkeyChangeHandler registers a callback that live-rebinds the OS global shortcut.
func (s *AppService) SetHotkeyChangeHandler(fn func(oldKey, newKey string) error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.onHotkeyChange = fn
}

// SetLaunchAtLoginChangeHandler registers a callback to keep the system tray menu synced.
func (s *AppService) SetLaunchAtLoginChangeHandler(fn func(enabled bool)) {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.onLaunchAtLoginChange = fn
}

func (s *AppService) Search(rawQuery string, limit int) (*search.SearchResponse, error) {
	start := time.Now()
	resp, err := s.backend.Search.Search(context.Background(), rawQuery, limit)
	if s.backend.Logger != nil {
		s.backend.Logger.Metrics.SearchesTotal.Add(1)
		total := 0
		if resp != nil {
			total = resp.Total
		}
		if err != nil {
			s.backend.Logger.Component("search").Error("search_failed", "error", err.Error(), "duration_ms", time.Since(start).Milliseconds())
		} else {
			s.backend.Logger.Component("search").Debug("search_completed", "results", total, "duration_ms", time.Since(start).Milliseconds())
		}
	}
	return resp, err
}

// SearchRolodex executes search + pattern decoding and projects results directly into Rolodex CardNodes.
func (s *AppService) SearchRolodex(rawQuery string, limit int) ([]models.CardNode, error) {
	resp, err := s.Search(rawQuery, limit)
	if err != nil {
		return nil, err
	}
	nodes := make([]models.CardNode, 0, len(resp.Results))
	for _, r := range resp.Results {
		nodes = append(nodes, r.Card.ToCardNode(0))
	}
	return nodes, nil
}

func (s *AppService) ExecuteAction(cardID, actionID, rawQuery string, extraArgs map[string]string) (plugins.ActionResult, error) {
	ctx := context.Background()
	parsed := search.Parse(rawQuery)
	recordMetric := func(res plugins.ActionResult) plugins.ActionResult {
		if s.backend.Logger != nil {
			s.backend.Logger.Metrics.ActionsTotal.Add(1)
			if !res.Success {
				s.backend.Logger.Metrics.ActionErrorsTotal.Add(1)
				s.backend.Logger.Component("runner").Warn("action_failed", "card_id", cardID, "action_type", res.ActionType, "error", res.Error, "duration_ms", res.DurationMs)
			} else {
				s.backend.Logger.Component("runner").Info("action_executed", "card_id", cardID, "action_type", res.ActionType, "duration_ms", res.DurationMs)
			}
		}
		return res
	}

	// Handle synthetic unit conversion card directly when not in SQLite.
	if cardID == "builtin-unit-convert" {
		if convCard := search.TryConvertQuery(parsed.Text); convCard != nil {
			return recordMetric(s.backend.Runner.Execute(ctx, *convCard, actionID, parsed, extraArgs)), nil
		}
	}

	card, err := s.backend.Store.GetCard(ctx, cardID)
	if err != nil {
		return recordMetric(plugins.ActionResult{Success: false, Error: err.Error()}), err
	}
	if card == nil {
		// Check dynamic plugin cards if not in SQLite.
		if dynCards, dynErr := s.backend.Plugins.QueryPlugins(ctx, parsed); dynErr == nil {
			for i := range dynCards {
				if dynCards[i].ID == cardID {
					card = &dynCards[i]
					break
				}
			}
		}
	}
	if card == nil {
		err := fmt.Errorf("card %q not found", cardID)
		return recordMetric(plugins.ActionResult{Success: false, Error: err.Error()}), err
	}

	return recordMetric(s.backend.Runner.Execute(ctx, *card, actionID, parsed, extraArgs)), nil
}

func (s *AppService) UpsertCard(card models.SearchCard) (*models.SearchCard, error) {
	if err := models.ValidateAndNormalizeCard(&card, card.Collection); err != nil {
		return nil, err
	}
	savedPath, err := indexer.UpsertCardToDisk(s.backend.DataDir, card)
	if err != nil {
		return nil, err
	}
	if err := s.backend.Store.UpsertCard(context.Background(), card, savedPath); err != nil {
		return nil, err
	}
	s.broadcast("vex:catalog-changed", map[string]string{"source": "card"})
	return &card, nil
}

func (s *AppService) SampleRawData(rawContent, filenameHint string) (*models.RawDataSample, error) {
	return indexer.SampleRawData([]byte(rawContent), filenameHint)
}

func (s *AppService) ImportWithRule(rawContent string, rule models.ETLMappingRule) (*ImportResult, error) {
	cards, err := indexer.TransformWithRule([]byte(rawContent), rule)
	if err != nil {
		return nil, err
	}
	if len(cards) == 0 {
		return nil, errors.New("rule produced 0 cards")
	}
	col := cards[0].Collection
	savedPath, _, err := indexer.BatchUpsertCardsToDisk(s.backend.DataDir, col, cards)
	if err != nil {
		return nil, err
	}
	loadedCol, loadedCards, err := indexer.LoadCollectionFile(savedPath)
	if err != nil {
		return nil, err
	}
	if err := s.backend.Store.ReplaceCollection(context.Background(), loadedCol, loadedCards, savedPath); err != nil {
		return nil, err
	}
	s.broadcast("vex:catalog-changed", map[string]string{"source": "import"})
	return &ImportResult{
		Collection:    loadedCol,
		ImportedCount: len(cards),
		FilePath:      savedPath,
	}, nil
}

func (s *AppService) GetRelatedCards(cardID string, limit int) ([]models.SearchCard, error) {
	return s.backend.Store.FindRelatedCards(context.Background(), cardID, limit)
}

func (s *AppService) ListCollections() ([]indexer.CollectionStats, error) {
	return s.backend.Store.ListCollections(context.Background())
}

// RecordCardUsed records usage of cardID in SQLite card_recents for the empty-state recents list.
func (s *AppService) RecordCardUsed(cardID string) error {
	return s.backend.Store.RecordCardUsed(context.Background(), cardID)
}

// ClearRecentCards clears all entries from SQLite card_recents.
func (s *AppService) ClearRecentCards() error {
	return s.backend.Store.ClearRecentCards(context.Background())
}

// ListRecentCards returns up to limit recently used cards projected as Rolodex CardNodes.
func (s *AppService) ListRecentCards(limit int) ([]models.CardNode, error) {
	cards, err := s.backend.Store.ListRecentCards(context.Background(), limit)
	if err != nil {
		return nil, err
	}
	nodes := make([]models.CardNode, 0, len(cards))
	for _, c := range cards {
		nodes = append(nodes, c.ToCardNode(0))
	}
	return nodes, nil
}

func (s *AppService) GetLogInfo() logging.LogDiagnostics {
	if s.backend.Logger == nil {
		return logging.LogDiagnostics{}
	}
	cfg := s.backend.Config()
	metricsAddr := ""
	if cfg.MCPAddr != "" && !strings.EqualFold(cfg.MCPAddr, "off") {
		metricsAddr = "http://" + cfg.MCPAddr + "/metrics"
	}
	return s.backend.Logger.Diagnostics(metricsAddr)
}

func (s *AppService) GetRecentLogs(limit int) ([]logging.LogEntry, error) {
	if s.backend.Logger == nil {
		return []logging.LogEntry{}, nil
	}
	return s.backend.Logger.ReadRecentEntries(limit)
}

func (s *AppService) SetLogLevel(level string) (string, error) {
	if s.backend.Logger == nil {
		return "info", nil
	}
	applied := s.backend.Logger.SetLevel(level)
	s.backend.mu.Lock()
	s.backend.cfg.LogLevel = applied
	snapshot := s.backend.cfg
	s.backend.mu.Unlock()
	s.backend.Logger.Component("app").Info("log_level_changed", "level", applied)
	if err := saveRuntimeConfig(s.backend.ConfigPath, snapshot); err != nil {
		return applied, err
	}
	return applied, nil
}

func (s *AppService) ClearLogs() error {
	if s.backend.Logger == nil {
		return nil
	}
	return s.backend.Logger.Clear()
}

func (s *AppService) GetAppInfo() AppInfo {
	return currentAppInfo()
}

func (s *AppService) GetAppVersion() string {
	return currentAppInfo().Version
}

func (s *AppService) CheckForUpdates() (*updater.CheckResult, error) {
	feed := s.GetUpdateFeedURL()
	chk := s.backend.Updater
	if chk == nil {
		chk = updater.NewChecker()
	}
	res, err := chk.Check(context.Background(), currentAppInfo().Version, feed)
	if s.backend.Logger != nil {
		if err != nil {
			s.backend.Logger.Component("updater").Warn("update_check_failed", "error", err.Error())
		} else {
			s.backend.Logger.Component("updater").Info("update_check_completed", "current", res.CurrentVersion, "latest", res.LatestVersion, "available", res.UpdateAvailable)
		}
	}
	return res, err
}

func (s *AppService) HideWindow() {
	s.mu.RLock()
	fn := s.onHide
	s.mu.RUnlock()
	if fn != nil {
		fn()
	}
}

// ResizeWindow resizes the launcher window width and height to fit its visible content.
func (s *AppService) ResizeWindow(width, height int) {
	s.mu.RLock()
	fn := s.onResize
	s.mu.RUnlock()
	if fn != nil {
		fn(width, height)
	}
}
