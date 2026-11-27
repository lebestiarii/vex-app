package main

import (
	"context"
	"encoding/json"
	"fmt"
	"time"

	"vex/internal/indexer"
	"vex/internal/mcp"
	"vex/internal/models"
)

func (s *AppService) ListModules() ([]models.ModuleStatus, error) {
	prefs := s.GetUserPrefs()
	return indexer.SyncModules(context.Background(), s.backend.Store, s.backend.ModulesDir, prefs.EnabledModules)
}

func (s *AppService) SetEnabledModules(moduleIDs []string) ([]models.ModuleStatus, error) {
	if moduleIDs == nil {
		moduleIDs = []string{}
	}
	s.backend.mu.Lock()
	s.backend.cfg.Prefs.EnabledModules = moduleIDs
	snapshot := s.backend.cfg
	s.backend.mu.Unlock()

	statuses, err := indexer.SyncModules(context.Background(), s.backend.Store, s.backend.ModulesDir, moduleIDs)
	if err != nil {
		return nil, err
	}
	s.backend.Search.SetPatternRules(indexer.LoadActivePatternRules(s.backend.PatternsDir, s.backend.ModulesDir, moduleIDs))
	if s.backend.Logger != nil {
		s.backend.Logger.Metrics.ModuleSyncsTotal.Add(1)
		updateInventoryGauges(context.Background(), s.backend.Store, s.backend.Logger.Metrics, statuses)
		s.backend.Logger.Component("modules").Info("modules_updated", "enabled_count", len(moduleIDs), "active_cards", s.backend.Logger.Metrics.ActiveCards.Load())
	}
	if err := saveRuntimeConfig(s.backend.ConfigPath, snapshot); err != nil {
		return statuses, err
	}
	s.broadcast("vex:catalog-changed", map[string]string{"source": "modules"})
	return statuses, nil
}

func (s *AppService) ImportModuleJSON(rawJSON string) (*models.ModuleStatus, error) {
	manifest, valRes := models.ValidateModuleJSON([]byte(rawJSON))
	if !valRes.Valid || manifest == nil {
		return nil, fmt.Errorf("invalid module JSON: %w", valRes.Err())
	}
	saved, err := indexer.SaveCustomModule(s.backend.ModulesDir, *manifest)
	if err != nil {
		return nil, err
	}

	// Automatically enable the newly imported module
	prefs := s.GetUserPrefs()
	enabled := append([]string(nil), prefs.EnabledModules...)
	if prefs.EnabledModules == nil {
		installed, _, _ := indexer.LoadAllModules(s.backend.ModulesDir)
		for _, m := range installed {
			if m.DefaultEnabled {
				enabled = append(enabled, m.ID)
			}
		}
	}
	has := false
	for _, id := range enabled {
		if id == saved.ID {
			has = true
			break
		}
	}
	if !has {
		enabled = append(enabled, saved.ID)
	}
	statuses, err := s.SetEnabledModules(enabled)
	if err != nil {
		return nil, err
	}
	for i := range statuses {
		if statuses[i].ID == saved.ID {
			return &statuses[i], nil
		}
	}
	return &models.ModuleStatus{
		ID:           saved.ID,
		Name:         saved.Name,
		Category:     saved.Category,
		Description:  saved.Description,
		Version:      saved.Version,
		Enabled:      true,
		CardCount:    len(saved.Cards),
		OverlayCount: len(saved.Overlays),
		PatternCount: len(saved.Patterns),
	}, nil
}

// ListStarterModules lists all packaged optional modules that can be installed/loaded
// at onboarding or from the Module Catalog.
func (s *AppService) ListStarterModules() []models.StarterModuleInfo {
	return indexer.ListStarterModules(s.backend.ModulesDir)
}

// InstallStarterModules installs the selected optional starter modules as editable,
// deletable JSON files in ~/.vex/modules/ and enables them.
func (s *AppService) InstallStarterModules(starterIDs []string) ([]models.ModuleStatus, error) {
	installed, err := indexer.InstallStarterModules(s.backend.ModulesDir, starterIDs)
	if err != nil {
		return nil, err
	}
	prefs := s.GetUserPrefs()
	enabled := append([]string(nil), prefs.EnabledModules...)
	if prefs.EnabledModules == nil {
		all, _, _ := indexer.LoadAllModules(s.backend.ModulesDir)
		for _, m := range all {
			if m.DefaultEnabled {
				enabled = append(enabled, m.ID)
			}
		}
	}
	seen := make(map[string]bool, len(enabled))
	for _, id := range enabled {
		seen[id] = true
	}
	for _, m := range installed {
		if !seen[m.ID] {
			seen[m.ID] = true
			enabled = append(enabled, m.ID)
		}
	}
	return s.SetEnabledModules(enabled)
}

// DeleteModule permanently removes a module JSON file from ~/.vex/modules/ and re-syncs.
func (s *AppService) DeleteModule(moduleID string) ([]models.ModuleStatus, error) {
	if err := indexer.DeleteModule(s.backend.ModulesDir, moduleID); err != nil {
		return nil, err
	}
	target := models.Slugify(moduleID)
	prefs := s.GetUserPrefs()
	var next []string
	if prefs.EnabledModules != nil {
		next = make([]string, 0, len(prefs.EnabledModules))
		for _, id := range prefs.EnabledModules {
			if models.Slugify(id) != target {
				next = append(next, id)
			}
		}
	}
	return s.SetEnabledModules(next)
}

func (s *AppService) ExportModuleJSON(moduleID string) (string, error) {
	all, _, err := indexer.LoadAllModules(s.backend.ModulesDir)
	if err != nil {
		return "", err
	}
	for _, m := range all {
		if m.ID == moduleID {
			raw, err := json.MarshalIndent(m, "", "  ")
			if err != nil {
				return "", err
			}
			return string(raw) + "\n", nil
		}
	}
	return "", fmt.Errorf("module %q not found", moduleID)
}

// ImportGitHubReposJSON parses a lightweight GitHub repository metadata JSON array
// (from GitHub REST API or `gh repo list --json name,description,url,primaryLanguage`),
// builds the gt-<portfolio>-<team>-<product>-<component> catalog module, saves it to modulesDir, and enables it.
func (s *AppService) ImportGitHubReposJSON(rawJSON string) (*models.ModuleStatus, error) {
	entries, err := indexer.ParseGitHubRepoListJSON([]byte(rawJSON))
	if err != nil {
		return nil, err
	}
	mod := indexer.BuildGitHubCatalogModule(entries)
	rawMod, err := json.Marshal(mod)
	if err != nil {
		return nil, err
	}
	return s.ImportModuleJSON(string(rawMod))
}

func (s *AppService) ListMCPServers() []mcp.ConnectedServerStatus {
	return s.backend.MCPClients.ListServers()
}

// GetConfiguredMCPServers returns saved external MCP configs merged with built-in
// recommended presets (GitHub MCP, Azure DevOps MCP) so the UI can connect/test in 1 click.
func (s *AppService) GetConfiguredMCPServers() []mcp.ExternalServerConfig {
	presets := mcp.RecommendedMCPPresets()
	saved := s.backend.Config().MCPServers
	byID := make(map[string]mcp.ExternalServerConfig, len(saved))
	for _, c := range saved {
		byID[models.Slugify(c.ID)] = c
	}

	out := make([]mcp.ExternalServerConfig, 0, len(presets)+len(saved))
	seen := make(map[string]bool)
	for _, p := range presets {
		id := models.Slugify(p.ID)
		seen[id] = true
		if existing, ok := byID[id]; ok {
			out = append(out, existing)
		} else {
			out = append(out, p)
		}
	}
	for _, c := range saved {
		id := models.Slugify(c.ID)
		if !seen[id] {
			seen[id] = true
			out = append(out, c)
		}
	}
	return out
}

// ConnectMCPServer enables, connects, syncs, and persists an external MCP server config.
func (s *AppService) ConnectMCPServer(cfg mcp.ExternalServerConfig) (*mcp.ConnectedServerStatus, error) {
	cfg.Enabled = true
	if cfg.ID == "github" || cfg.ID == "azure-devops" {
		cfg.LocalOnly = true
	}
	ctx, cancel := context.WithTimeout(context.Background(), 8*time.Second)
	defer cancel()

	status, err := s.backend.MCPClients.Connect(ctx, cfg)
	if err != nil {
		return nil, err
	}

	s.persistMCPServerConfig(status.Config)
	return status, nil
}

// DisconnectMCPServer disconnects a running external MCP server and marks it disabled in config.json.
func (s *AppService) DisconnectMCPServer(serverID string) error {
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()

	err := s.backend.MCPClients.Disconnect(ctx, serverID)
	target := models.Slugify(serverID)

	s.backend.mu.Lock()
	for i := range s.backend.cfg.MCPServers {
		if models.Slugify(s.backend.cfg.MCPServers[i].ID) == target {
			s.backend.cfg.MCPServers[i].Enabled = false
		}
	}
	snapshot := s.backend.cfg
	s.backend.mu.Unlock()
	_ = saveRuntimeConfig(s.backend.ConfigPath, snapshot)
	return err
}

// TestMCPServer re-syncs tools and resources on a connected external MCP server to verify health.
func (s *AppService) TestMCPServer(serverID string) (*mcp.ConnectedServerStatus, error) {
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()
	return s.backend.MCPClients.SyncServer(ctx, serverID)
}

func (s *AppService) persistMCPServerConfig(cfg mcp.ExternalServerConfig) {
	target := models.Slugify(cfg.ID)
	s.backend.mu.Lock()
	updated := false
	for i := range s.backend.cfg.MCPServers {
		if models.Slugify(s.backend.cfg.MCPServers[i].ID) == target {
			s.backend.cfg.MCPServers[i] = cfg
			updated = true
			break
		}
	}
	if !updated {
		s.backend.cfg.MCPServers = append(s.backend.cfg.MCPServers, cfg)
	}
	snapshot := s.backend.cfg
	s.backend.mu.Unlock()
	_ = saveRuntimeConfig(s.backend.ConfigPath, snapshot)
}

// ProbeCLIAuth runs read-only identity checks (`gh auth status`, `az account show`)
// without ever requesting or caching bearer tokens.
func (s *AppService) ProbeCLIAuth() []mcp.CLIAuthStatus {
	return mcp.ProbeCLIAuth(context.Background(), nil)
}

// GetRecommendedMCPPresets returns opt-in, localOnly-enforced MCP server config templates
// for official GitHub and Azure DevOps MCP servers.
func (s *AppService) GetRecommendedMCPPresets() []mcp.ExternalServerConfig {
	return mcp.RecommendedMCPPresets()
}
