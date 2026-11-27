package main

import (
	"context"
	"encoding/json"
	"errors"
	"os"
	"strings"

	"vex/internal/indexer"
	"vex/internal/mcp"
)

// UserPrefs stores human-friendly UI and onboarding preferences in config.json.
type UserPrefs struct {
	OnboardingCompleted    bool     `json:"onboardingCompleted"`
	PowerUserMode          bool     `json:"powerUserMode"`
	LaunchAtLogin          bool     `json:"launchAtLogin,omitempty"`
	LayoutMode             string   `json:"layoutMode,omitempty"`             // "compact" (hero + runner-ups, default) or "split"
	HUDStyle               string   `json:"hudStyle,omitempty"`               // "classic" (default) | "floating-deck"
	BottomCascadeDirection string   `json:"bottomCascadeDirection,omitempty"` // "up" (default) | "down"
	UISize                 int      `json:"uiSize,omitempty"`                 // 460 | 480 (default) | 560 | 620
	Theme                  string   `json:"theme,omitempty"`                  // "light" | "dark" | "system" (default)
	AnimationsEnabled      *bool    `json:"animationsEnabled,omitempty"`
	StayAwake              bool     `json:"stayAwake,omitempty"`
	SelectedGoals          []string `json:"selectedGoals,omitempty"`
	EnabledModules         []string `json:"enabledModules,omitempty"`
	PinnedCategories       []string `json:"pinnedCategories,omitempty"`
}

func boolPtr(v bool) *bool { return &v }

func normalizeUserPrefs(p UserPrefs) UserPrefs {
	switch strings.ToLower(strings.TrimSpace(p.HUDStyle)) {
	case "floating-deck":
		p.HUDStyle = "floating-deck"
	default:
		p.HUDStyle = "classic"
	}
	switch strings.ToLower(strings.TrimSpace(p.BottomCascadeDirection)) {
	case "down":
		p.BottomCascadeDirection = "down"
	default:
		p.BottomCascadeDirection = "up"
	}
	switch p.UISize {
	case 460, 480, 560, 620:
	default:
		p.UISize = 480
	}
	switch strings.ToLower(strings.TrimSpace(p.Theme)) {
	case "light":
		p.Theme = "light"
	case "dark":
		p.Theme = "dark"
	default:
		p.Theme = "system"
	}
	if p.AnimationsEnabled == nil {
		p.AnimationsEnabled = boolPtr(true)
	}
	return p
}

// RuntimeConfig is persisted at <baseDir>/config.json.
type RuntimeConfig struct {
	MCPAddr       string                     `json:"mcpAddr"`
	Hotkey        string                     `json:"hotkey"`
	LogLevel      string                     `json:"logLevel,omitempty"`      // "debug" | "info" | "warn" | "error"
	UpdateFeedURL string                     `json:"updateFeedUrl,omitempty"` // No-login manifest.json URL or shared folder path
	Prefs         UserPrefs                  `json:"prefs"`
	MCPServers    []mcp.ExternalServerConfig `json:"mcpServers,omitempty"`
}

func defaultHotkey() string {
	return "Ctrl+Shift+B"
}

func defaultRuntimeConfig() RuntimeConfig {
	return RuntimeConfig{
		MCPAddr:       "127.0.0.1:17380",
		Hotkey:        defaultHotkey(),
		LogLevel:      "info",
		UpdateFeedURL: strings.TrimSpace(UpdateFeedURL),
	}
}

func loadRuntimeConfig(path string) RuntimeConfig {
	cfg := defaultRuntimeConfig()
	raw, err := os.ReadFile(path)
	if err != nil {
		return cfg
	}
	_ = json.Unmarshal(raw, &cfg)
	if strings.TrimSpace(cfg.MCPAddr) == "" {
		cfg.MCPAddr = "127.0.0.1:17380"
	}
	if strings.TrimSpace(cfg.Hotkey) == "" {
		cfg.Hotkey = defaultHotkey()
	}
	return cfg
}

func saveRuntimeConfig(path string, cfg RuntimeConfig) error {
	raw, err := json.MarshalIndent(cfg, "", "  ")
	if err != nil {
		return err
	}
	raw = append(raw, '\n')
	tmp := path + ".tmp"
	if err := os.WriteFile(tmp, raw, 0o600); err != nil {
		return err
	}
	return os.Rename(tmp, path)
}

// GetLaunchAtLogin returns whether Vex is configured to launch automatically on OS login.
func (s *AppService) GetLaunchAtLogin() bool {
	if s.backend.Autostart != nil {
		if enabled, err := s.backend.Autostart.IsEnabled(); err == nil {
			return enabled
		}
	}
	return s.backend.Config().Prefs.LaunchAtLogin
}

// SetLaunchAtLogin enables or disables OS login autostart, persists UserPrefs, and notifies the tray menu.
func (s *AppService) SetLaunchAtLogin(enabled bool) (bool, error) {
	if s.backend.Autostart != nil {
		if err := s.backend.Autostart.SetEnabled(enabled); err != nil {
			return s.GetLaunchAtLogin(), err
		}
	}

	s.backend.mu.Lock()
	s.backend.cfg.Prefs.LaunchAtLogin = enabled
	snapshot := s.backend.cfg
	s.backend.mu.Unlock()

	if err := saveRuntimeConfig(s.backend.ConfigPath, snapshot); err != nil {
		return enabled, err
	}

	s.mu.RLock()
	cb := s.onLaunchAtLoginChange
	s.mu.RUnlock()
	if cb != nil {
		cb(enabled)
	}
	s.broadcast("vex:prefs-changed", s.GetUserPrefs())
	return enabled, nil
}

func (s *AppService) GetHotkey() string {
	return s.backend.Config().Hotkey
}

func (s *AppService) SetHotkey(accelerator string) (string, error) {
	newKey := strings.TrimSpace(accelerator)
	if newKey == "" {
		return "", errors.New("hotkey accelerator cannot be empty")
	}

	s.backend.mu.RLock()
	oldKey := s.backend.cfg.Hotkey
	s.backend.mu.RUnlock()

	if oldKey == newKey {
		return newKey, nil
	}

	s.mu.RLock()
	cb := s.onHotkeyChange
	s.mu.RUnlock()
	if cb != nil {
		if err := cb(oldKey, newKey); err != nil {
			return oldKey, err
		}
	}

	s.backend.mu.Lock()
	s.backend.cfg.Hotkey = newKey
	snapshot := s.backend.cfg
	s.backend.mu.Unlock()

	if err := saveRuntimeConfig(s.backend.ConfigPath, snapshot); err != nil {
		return newKey, err
	}
	return newKey, nil
}

func (s *AppService) GetUserPrefs() UserPrefs {
	return normalizeUserPrefs(s.backend.Config().Prefs)
}

func (s *AppService) SetUserPrefs(prefs UserPrefs) error {
	normalized := normalizeUserPrefs(prefs)
	s.backend.mu.Lock()
	prevStayAwake := s.backend.cfg.Prefs.StayAwake
	prevUISize := s.backend.cfg.Prefs.UISize
	s.backend.cfg.Prefs = normalized
	snapshot := s.backend.cfg
	s.backend.mu.Unlock()
	if _, err := indexer.SyncModules(context.Background(), s.backend.Store, s.backend.ModulesDir, normalized.EnabledModules); err != nil {
		return err
	}
	s.backend.Search.SetPatternRules(indexer.LoadActivePatternRules(s.backend.PatternsDir, s.backend.ModulesDir, normalized.EnabledModules))
	if err := saveRuntimeConfig(s.backend.ConfigPath, snapshot); err != nil {
		return err
	}
	if prevUISize != normalized.UISize {
		s.mu.RLock()
		resizeFn := s.onResize
		s.mu.RUnlock()
		if resizeFn != nil {
			resizeFn(normalized.UISize+40, 0)
		}
	}
	if prevStayAwake != normalized.StayAwake {
		s.mu.RLock()
		fn := s.onStayAwakeChange
		s.mu.RUnlock()
		if fn != nil {
			fn(normalized.StayAwake)
		}
		s.broadcast("vex:stay-awake-changed", normalized.StayAwake)
	}
	s.broadcast("vex:prefs-changed", normalized)
	return nil
}

// GetStayAwake returns whether Stay Awake (keep window open on top) is currently enabled.
func (s *AppService) GetStayAwake() bool {
	return s.backend.Config().Prefs.StayAwake
}

// SetStayAwake persists the Stay Awake preference and updates the Wails window state.
func (s *AppService) SetStayAwake(enabled bool) error {
	s.backend.mu.Lock()
	s.backend.cfg.Prefs = normalizeUserPrefs(s.backend.cfg.Prefs)
	s.backend.cfg.Prefs.StayAwake = enabled
	snapshot := s.backend.cfg
	s.backend.mu.Unlock()

	if err := saveRuntimeConfig(s.backend.ConfigPath, snapshot); err != nil {
		return err
	}
	s.mu.RLock()
	fn := s.onStayAwakeChange
	s.mu.RUnlock()
	if fn != nil {
		fn(enabled)
	}
	s.broadcast("vex:stay-awake-changed", enabled)
	s.broadcast("vex:prefs-changed", s.GetUserPrefs())
	return nil
}

func (s *AppService) GetUpdateFeedURL() string {
	if u := strings.TrimSpace(s.backend.Config().UpdateFeedURL); u != "" {
		return u
	}
	return strings.TrimSpace(UpdateFeedURL)
}

func (s *AppService) SetUpdateFeedURL(feedURL string) error {
	cleaned := strings.TrimSpace(feedURL)
	s.backend.mu.Lock()
	s.backend.cfg.UpdateFeedURL = cleaned
	snapshot := s.backend.cfg
	s.backend.mu.Unlock()
	if s.backend.Logger != nil {
		s.backend.Logger.Component("updater").Info("update_feed_updated", "configured", cleaned != "")
	}
	return saveRuntimeConfig(s.backend.ConfigPath, snapshot)
}
