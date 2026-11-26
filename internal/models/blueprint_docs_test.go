package models

import (
	"bytes"
	"encoding/json"
	"io"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"testing"
)

type fencedBlock struct {
	Lang      string
	StartLine int
	Body      string
}

func extractFencedBlocks(markdown string) []fencedBlock {
	lines := strings.Split(strings.ReplaceAll(markdown, "\r\n", "\n"), "\n")
	var blocks []fencedBlock
	var inBlock bool
	var cur fencedBlock
	var buf strings.Builder

	for idx, line := range lines {
		trimmed := strings.TrimSpace(line)
		if !inBlock {
			if strings.HasPrefix(trimmed, "```") {
				inBlock = true
				cur = fencedBlock{
					Lang:      strings.ToLower(strings.TrimSpace(strings.TrimPrefix(trimmed, "```"))),
					StartLine: idx + 1,
				}
				buf.Reset()
			}
			continue
		}
		if trimmed == "```" {
			cur.Body = buf.String()
			blocks = append(blocks, cur)
			inBlock = false
			continue
		}
		buf.WriteString(line)
		buf.WriteByte('\n')
	}
	return blocks
}

func decodeStrictJSON(raw string, dst any) error {
	dec := json.NewDecoder(bytes.NewReader([]byte(raw)))
	dec.DisallowUnknownFields()
	if err := dec.Decode(dst); err != nil {
		return err
	}
	if err := dec.Decode(&struct{}{}); err != io.EOF {
		return io.ErrUnexpectedEOF
	}
	return nil
}

func TestTemplateBlueprintsDocsJSONValidation(t *testing.T) {
	docPath := filepath.Join("..", "..", "docs", "TEMPLATE_BLUEPRINTS.md")
	rawBytes, err := os.ReadFile(docPath)
	if err != nil {
		t.Fatalf("read %s: %v", docPath, err)
	}

	blocks := extractFencedBlocks(string(rawBytes))
	seenLayouts := make(map[CardLayoutType]int, len(AllLayouts()))
	validatedCards := 0
	validatedLiveHTTP := 0

	for _, blk := range blocks {
		if blk.Lang != "json" {
			continue
		}

		var top map[string]json.RawMessage
		if err := json.Unmarshal([]byte(blk.Body), &top); err != nil {
			t.Errorf("TEMPLATE_BLUEPRINTS.md:%d invalid JSON object: %v", blk.StartLine, err)
			continue
		}

		_, hasLayout := top["layout"]
		_, hasTitle := top["title"]
		_, hasLiveHTTP := top["liveHttp"]

		if hasLayout && hasTitle {
			var card SearchCard
			if err := decodeStrictJSON(blk.Body, &card); err != nil {
				t.Errorf("TEMPLATE_BLUEPRINTS.md:%d strict SearchCard decode failed: %v", blk.StartLine, err)
				continue
			}
			if err := ValidateAndNormalizeCard(&card, "docs"); err != nil {
				t.Errorf("TEMPLATE_BLUEPRINTS.md:%d ValidateAndNormalizeCard failed for layout=%q title=%q: %v", blk.StartLine, card.Layout, card.Title, err)
				continue
			}
			seenLayouts[card.Layout]++
			validatedCards++
		}

		if hasLiveHTTP {
			if _, isFullRule := top["regex"]; isFullRule {
				var rule PatternRule
				if err := decodeStrictJSON(blk.Body, &rule); err != nil {
					t.Errorf("TEMPLATE_BLUEPRINTS.md:%d strict PatternRule decode failed: %v", blk.StartLine, err)
					continue
				}
				if errs := ValidatePatternRule(&rule, "rule"); len(errs) > 0 {
					t.Errorf("TEMPLATE_BLUEPRINTS.md:%d ValidatePatternRule failed: %v", blk.StartLine, ValidationResult{Errors: errs}.Err())
					continue
				}
				if rule.LiveHTTP == nil {
					t.Errorf("TEMPLATE_BLUEPRINTS.md:%d expected non-nil liveHttp", blk.StartLine)
					continue
				}
				if errs := ValidatePatternLiveHTTP(rule.LiveHTTP, "liveHttp"); len(errs) > 0 {
					t.Errorf("TEMPLATE_BLUEPRINTS.md:%d ValidatePatternLiveHTTP failed: %v", blk.StartLine, ValidationResult{Errors: errs}.Err())
					continue
				}
				validatedLiveHTTP++
			} else {
				var wrapper struct {
					LiveHTTP *PatternLiveHTTP `json:"liveHttp"`
				}
				if err := decodeStrictJSON(blk.Body, &wrapper); err != nil {
					t.Errorf("TEMPLATE_BLUEPRINTS.md:%d strict liveHttp decode failed: %v", blk.StartLine, err)
					continue
				}
				if wrapper.LiveHTTP == nil {
					t.Errorf("TEMPLATE_BLUEPRINTS.md:%d liveHttp payload is nil", blk.StartLine)
					continue
				}
				if errs := ValidatePatternLiveHTTP(wrapper.LiveHTTP, "liveHttp"); len(errs) > 0 {
					t.Errorf("TEMPLATE_BLUEPRINTS.md:%d ValidatePatternLiveHTTP failed: %v", blk.StartLine, ValidationResult{Errors: errs}.Err())
					continue
				}
				validatedLiveHTTP++
			}
		}
	}

	if validatedCards < len(AllLayouts()) {
		t.Fatalf("expected at least %d validated SearchCard examples in TEMPLATE_BLUEPRINTS.md, got %d", len(AllLayouts()), validatedCards)
	}
	for _, layout := range AllLayouts() {
		if seenLayouts[layout] == 0 {
			t.Errorf("TEMPLATE_BLUEPRINTS.md is missing a validated SearchCard JSON example for layout %q", layout)
		}
	}
	if validatedLiveHTTP == 0 {
		t.Errorf("TEMPLATE_BLUEPRINTS.md is missing a validated liveHttp JSON example")
	}
}

func TestTemplateBlueprintsMermaidSyntaxGuard(t *testing.T) {
	docPath := filepath.Join("..", "..", "docs", "TEMPLATE_BLUEPRINTS.md")
	rawBytes, err := os.ReadFile(docPath)
	if err != nil {
		t.Fatalf("read %s: %v", docPath, err)
	}

	htmlTagRe := regexp.MustCompile(`<\s*/?\s*[a-zA-Z][a-zA-Z0-9_-]*\b[^>]*>`)
	supportedHeaders := []string{
		"flowchart ",
		"graph ",
		"sequencediagram",
		"statediagram",
		"classdiagram",
		"erdiagram",
		"xychart-beta",
	}

	blocks := extractFencedBlocks(string(rawBytes))
	mermaidCount := 0
	for _, blk := range blocks {
		if blk.Lang != "mermaid" {
			continue
		}
		mermaidCount++
		firstLine := ""
		for _, line := range strings.Split(blk.Body, "\n") {
			if tr := strings.TrimSpace(line); tr != "" {
				firstLine = strings.ToLower(tr)
				break
			}
		}
		validHeader := false
		for _, h := range supportedHeaders {
			if strings.HasPrefix(firstLine, h) {
				validHeader = true
				break
			}
		}
		if !validHeader {
			t.Errorf("TEMPLATE_BLUEPRINTS.md:%d unsupported Mermaid diagram header %q", blk.StartLine, firstLine)
		}
		if match := htmlTagRe.FindString(blk.Body); match != "" {
			t.Errorf("TEMPLATE_BLUEPRINTS.md:%d forbidden HTML tag %q inside Mermaid diagram", blk.StartLine, match)
		}
	}

	if mermaidCount < 12 {
		t.Errorf("expected at least 12 Mermaid diagrams in TEMPLATE_BLUEPRINTS.md (pipeline + decision tree + 9 layouts + composition/live), got %d", mermaidCount)
	}
}
