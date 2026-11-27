package main

import (
	"context"
	"time"

	"vex/internal/indexer"
	"vex/internal/models"
	"vex/internal/search"
)

// FetchPatternLiveHTTP triggers an on-demand read-only liveHttp GET lookup for a
// matched PatternRule (trigger: "manual") and returns the hydrated Rolodex CardNode.
func (s *AppService) FetchPatternLiveHTTP(ruleID, rawQuery string) (*models.CardNode, error) {
	ctx, cancel := context.WithTimeout(context.Background(), 6*time.Second)
	defer cancel()
	res, err := s.backend.Search.FetchPatternLiveHTTP(ctx, ruleID, rawQuery)
	if err != nil {
		return nil, err
	}
	if res == nil {
		return nil, nil
	}
	node := res.Card.ToCardNode(0)
	return &node, nil
}

// ListPatternRules returns all active reference-decoding and live-lookup PatternRules.
func (s *AppService) ListPatternRules() []models.PatternRule {
	return s.backend.Search.PatternRules()
}

// UpsertPatternRule validates, saves to ~/.vex/patterns/<id>.json, and hot-reloads the live PatternEngine.
func (s *AppService) UpsertPatternRule(rule models.PatternRule) ([]models.PatternRule, error) {
	if _, err := indexer.SavePatternRule(s.backend.PatternsDir, rule); err != nil {
		return nil, err
	}
	prefs := s.GetUserPrefs()
	s.backend.Search.SetPatternRules(indexer.LoadActivePatternRules(s.backend.PatternsDir, s.backend.ModulesDir, prefs.EnabledModules))
	s.broadcast("vex:catalog-changed", map[string]string{"source": "patterns"})
	return s.backend.Search.PatternRules(), nil
}

// DeletePatternRule removes a standalone pattern rule from ~/.vex/patterns/ and reloads the PatternEngine.
func (s *AppService) DeletePatternRule(ruleID string) ([]models.PatternRule, error) {
	if err := indexer.DeletePatternRule(s.backend.PatternsDir, ruleID); err != nil {
		return nil, err
	}
	prefs := s.GetUserPrefs()
	s.backend.Search.SetPatternRules(indexer.LoadActivePatternRules(s.backend.PatternsDir, s.backend.ModulesDir, prefs.EnabledModules))
	s.broadcast("vex:catalog-changed", map[string]string{"source": "patterns"})
	return s.backend.Search.PatternRules(), nil
}

// TestPatternRule evaluates a draft PatternRule against sampleInput and returns the resulting Rolodex CardNode.
func (s *AppService) TestPatternRule(rule models.PatternRule, sampleInput string) (*models.CardNode, error) {
	res, err := search.TestRuleWithLive(context.Background(), rule, sampleInput, s.backend.Store, s.backend.MCPClients, s.backend.LiveHTTP)
	if err != nil {
		return nil, err
	}
	if res == nil {
		return nil, nil
	}
	node := res.Card.ToCardNode(0)
	return &node, nil
}
