# Vex — System Overview, Architecture & Design Decisions

> **What is Vex?**
> **Vex** is a desktop-first, platform-agnostic, local-first knowledge Rolodex, configurable pattern decoder, and MCP hub built with **Go + Wails v3** and **Angular 22 (Zoneless)**.

---

## 1. High-Level System Architecture

```mermaid
flowchart TD
    User["User (Hotkey Ctrl+Shift+B / System Tray)"] --> HUD["Search HUD Window (/)\nFrameless Transparent · Classic & Floating Deck\nPosition-Aware Anchoring · Full Keyboard A11y"]
    User --> Studio["Native Vex Studio Window (/?window=studio)\nModules & MCP · Pattern Rules · Create/Author · Preferences"]
    HUD -->|"/wails/runtime.js\nVexBridgeService"| RPC["Wails v3 AppService\n(app_service.go · config.go · weather.go\nmodules_rpc.go · patterns_rpc.go · window_anchor.go)"]
    Studio -->|"/wails/runtime.js\nVexBridgeService"| RPC
    RPC -.->|"app.Event.Emit\nLive Prefs / Catalog / Anchor Sync"| HUD
    RPC -.->|"app.Event.Emit\nLive Section / Prefs Sync"| Studio

    subgraph Core["Go Backend Core (Acyclic Packages)"]
        RPC --> Search["Search & Pattern Engine\n(internal/search)\nParser + Converter + PatternEngine"]
        Search --> Store["SQLite v3 Store\n(internal/indexer/store.go)\nFTS5 + entity_links + card_recents"]
        Modules["Optional Module Compiler\n(internal/indexer/modules.go)\n~/.vex/modules/*.json + 5 Starter Packs"] -->|"ReplaceSourceFile\nmodule://compiled"| Store
        UserData["User JSON Files\n~/.vex/data/*.json\n~/.vex/modules/*.json\n~/.vex/patterns/*.json"] -->|"fsnotify Watcher"| Store
        RPC --> Runner["Safe Action Runner\n(internal/plugins/runner.go)\nURL Guard + Clipboard + HTTP"]
        RPC --> Updater["No-Login Update Checker\n(internal/updater)\nmanifest.json + SHA-256"]
        RPC --> Log["Structured JSONL Logger + Metrics\n(internal/logging)\nvex.jsonl + Prometheus"]
    end

    subgraph External["External AI, MCP & Live GET Ecosystem"]
        MCP["Domain MCP Hub + Skill Sharing\n(internal/mcp/server.go)\n--mcp-stdio & 127.0.0.1:17380/mcp\n20 Tools · 7 Resources"]
        ExtMCP["External MCP Client & Query Bridge\n(internal/mcp/client.go + query_bridge.go + auth_probe.go)\nGitHub /gh & Azure DevOps /ado Presets"]
        LiveHTTP["Read-Only LiveHTTP Client\n(internal/mcp/live_http.go)\nGET-only · TTL Cache · gh/az/env Auth"]
        Skills["Shared Agent Skills\n~/.vex/skills/ & .agent/skills/"] --> MCP
        Clients["Claude Desktop / Cursor /\nVS Code / GitHub Copilot"] <--> MCP
    end

    Store <--> MCP
    Search <--> MCP
    Search -->|"LivePatternExecutor &\nLiveMCPQueryProvider"| ExtMCP
    Search -->|"LiveHTTPExecutor"| LiveHTTP
    RPC --> ExtMCP
    Runner <--> MCP
    Modules <--> MCP
```

---

## 2. Core Design Decisions

### A. Single Unified Desktop App (Platform-Agnostic)
- Vex ships as one unified desktop application (`buildinfo.go`: `AppName`, `AppVersion`, `UpdateFeedURL`) with no community/enterprise code split, no CLI TUI, and no embedded AI/RAG layer.
- All UI controls are strictly platform-agnostic — zero OS-specific window buttons or key symbols (`⌘`, `⌥`, `Win`).

### B. 100% Optional, Deletable Modules (`internal/indexer/modules.go`, `starter_modules/`)
- `LoadAllModules(modulesDir)` reads **only** `.json` manifests present in `~/.vex/modules/`.
- Packaged starter packs (`air-carriers`, `ocean-carriers`, `containers`, `logistics-dictionary`, `reference-patterns` — flat-on-disk 9-layout JSON, zero hardcoded sample data in runtime code) are embedded strictly as an optional catalog (`ListStarterModules`, `InstallStarterModules`).
- Installing a starter module writes an editable `.json` file into `~/.vex/modules/<id>.json`. Deleting it removes the file permanently and hot-reloads the SQLite index and `PatternEngine` via `Watcher.SetModulesWatcher`.

### C. Two-Window Angular 22 System — Search HUD + Native Vex Studio (`frontend/src/app/`)
- **Search HUD Window (`/`)**: Frameless transparent accessory window supporting `460 / 480 / 560 / 620` width presets (default `480`), Light/Dark/System themes, streamlined `[🔍 Search [✕]] [☕] [⚙]` header, position-aware anchoring (`data-anchor="top"|"bottom"`, `bottomCascadeDirection: "up"|"down"`), and two persisted presentation styles (`hudStyle`):
  - **Classic (`"classic"`):** Unified boxed Rolodex (`max-height: 680px` internal scroll) with compact bottom status bar.
  - **Floating Deck (`"floating-deck"`):** Standalone floating search bar with zero enclosing box/footer, peeking empty-state notification stack (`scale(1 / 0.955 / 0.91)`) that fans out on hover/scroll/keyboard (`gap: 8px`), `7s` Stay Awake active-search stow promoting the focused card to the top of the stack, `[data-motion="off"]` / `prefers-reduced-motion` unstacking, detached search result cards, high-contrast floating scope pills, and shadow-bleed-safe inner padding + negative margins.
- **Native "Vex Studio" Window (`/?window=studio`)**: Single-instance native OS window (`920×680`, min `720×540`, real OS title bar, taskbar/`Alt+Tab`/`Cmd+Tab` visible, stays open on blur, front-and-center on active monitor via `ComputeStudioCenteredPlacement`) hosting `ModulesPanelComponent`, `PatternsPanelComponent`, `StudioCreatePanelComponent`, and `StudioPreferencesPanelComponent`, syncing live with the Search HUD via Wails v3 `app.Event.Emit`.
- **No vertical accordion tree lines & Full Keyboard Accessibility**: Every nested child spans **100% width** (`gap: 8px`, L0 → L1 → L2 alternating inset surfaces) and always unfolds top-to-bottom regardless of anchor/cascade direction. Zero positive `tabindex`, zero nested interactive controls (pinnable L0 `link` cards use sibling `<button>` controls), `aria-expanded`/`aria-controls` on card headers, `Space` expand/collapse retaining focus, `aria-live="polite"` result announcements, and circular `Tab`/`Shift+Tab` HUD traversal alongside `ArrowDown`/`ArrowUp`/`Enter`/`Escape`/`Ctrl+Shift+P`.
- **Zero empty accordions & Depth-Aware Surfaces**: `RolodexCardShellComponent` omits the expand chevron whenever a card has neither renderable leaf content nor children, wraps leaf templates in `.leaf-slot` (`container-type: inline-size`), alternates `--card-inner-surface` per depth (`L0/L2 → --surface-l1`, `L1 → --surface-l0`), and renders `.group-count-pill` on `group` cards with children. Active Level 0 pins always render the `--chip-blue-bg` / `--chip-blue-border` highlight (including on `link` cards), and any header chip with a valid IANA timezone renders a live 24h monospace clock across all 9 layouts.
- Every layout extends `BaseCardTemplate<T>` (providing `1400ms` `isCopied()` inline `Copied ✓` feedback) and is registered strictly in `CardTemplateRegistry` (zero legacy aliases; see **[docs/TEMPLATE_BLUEPRINTS.md](TEMPLATE_BLUEPRINTS.md)**, verified by `internal/models/blueprint_docs_test.go`):
  1. **`group`** (`GroupCardComponent`): Strictly header-only container with `.group-count-pill` badge; renders only stacked `children[]`.
  2. **`link`** (`LinkCardComponent`): Single-Button clickable card rendered by shell with top-right `↗` and no chevron (fallback button displays extracted hostname chip + full URL tooltip).
  3. **`action-list`** (`ActionListCardComponent`): Compact rows (`--card-inner-surface`, `@container` narrow stack) with optional stoplight badge, primary text (optional mono/tabular-nums), subtitle, and 1–3 `copy`/`open_url` buttons with inline `Copied ✓`.
  4. **`facts`** (`FactsCardComponent`): Optional summary, optional WAI-ARIA `views[]` tab switcher (`ArrowLeft`/`ArrowRight`/`Home`/`End`), and read-only 2-col `Label / Value` grid (auto `.is-wide` span for long/multiline values, 1-col at `≤320px`, `[Copy]` with inline `Copied ✓` rendered strictly when `fact.copyable === true`).
  5. **`segments`** (`SegmentsCardComponent`): 2–4 equal-width Blue/Amber/Green/Neutral click-to-copy token tiles (`role="group"`, `@container` 2-col wrap, inline `Copied ✓`) + 1–2 sentence explanation + nested children.
  6. **`steps`** (`StepsCardComponent`): N-step visual timeline (completed `✓` + sr-only text, active accent ring, automatic vertical stepper at `>4` steps or `≤340px`) + summary + optional bullets.
  7. **`convert`** (`ConvertCardComponent`): `Input ⇄ Output` strip (`@container` narrow wrap) + 1-click `[Copy]` + clickable equivalent pills with inline `Copied ✓`.
  8. **`table`** (`TableCardComponent`): Keyboard-scrollable (`tabindex="0"`) sticky header (`--card-inner-header-bg`, 2–4 cols, max 8 visible rows), optional mono/tabular-nums columns, `R rows · C cols` footer, and `[Copy CSV]` / `[Copy MD]` buttons with inline `Copied ✓`.
  9. **`snippet`** (`SnippetCardComponent`): Optional compact inline `{{var}}` inputs (`:focus-visible`) live-interpolated with `.var-token` filled/empty highlighting into a scrollable monospace block (`exact .code-pre.textContent`) + dirty-only `[Reset]` + 1-click `[Copy]` with inline `Copied ✓`.
- `VexBridgeService` isolates all Wails v3 RPC calls (`import('/wails/runtime.js')`) and returns clean empty state when opened outside Wails.

### D. SQLite v3 Precision Search, Flat-on-Disk Nesting & Pattern Engine (`internal/indexer/store.go`, `internal/search/`)
- **SQLite Schema v3 (`PRAGMA user_version = 3`)**: Automatic idempotent in-place migration maintains `cards` (with `entity_key`, `entity_code`, `parent_entity_key`, `chips_text`, `related_keys_json`), 9-column `cards_fts`, `entity_links` (`child_of` / `related_to`) for dynamic 2-level cross-module child hydration, and `card_recents` for usage-ordered empty-state recents. `SearchCard.SearchableBody()` uses a strict layout-aware whitelist (never indexing URLs, tones, or structural JSON keys).
- **4-Tier Ranking & Anti-Sprawl Cutoff (`SearchHybrid`)**: Ranks exact entity/code/tag/chip matches (`exact`, `88–100`) first, followed by 1-hop contextual neighbors (`contextual`, `52–78`) and whole-token FTS5 BM25 (`45–75`), then prefix FTS5 (`16–38`), and guarded metadata-only substring fallback (`fuzzy`, `5–14`), with a dynamic relevance cliff and a `10`-card active search limit.
- **Loadable, Configurable `PatternEngine`**: Zero hardcoded rules in Go — active rules come solely from enabled modules (`ModuleManifest.Patterns`) and `~/.vex/patterns/*.json`. Emits `layout: "segments"` by default with `normalize`, checksums (`iata-mod7`, `iso6346`, `luhn`), live SQLite `dataLookups` (`fact.<Label>`), recursive `linkRules`, optional read-only `liveHttp` GET enrichment (with `trigger: "auto"|"manual"`, safe `url.PathEscape`/`url.QueryEscape`, TTL caching, JSON dot-path projection into nested `facts`/`table`/`steps`/`link` child cards, on-demand `FetchPatternLiveHTTP` hydration, and muted `Live lookup unavailable` fallback), optional `liveMcp`, and `TestRuleWithLive` dry runs.
- **GitHub & Azure DevOps External MCP Query Flow (`internal/mcp/client.go`, `query_bridge.go`, `auth_probe.go`)**: `search.Service` routes `/gh <query>` and `/ado <query>` via `LiveMCPQueryProvider` (`mcp.ClientManager.QueryExternalMCP`), mapping repo/PR/issue and work-item responses strictly onto generic `link`, `facts`, `action-list`, and `table` layouts. `ModulesPanelComponent` exposes live `gh`/`az` CLI auth status (`ProbeCLIAuth`) and 1-click **Enable & Connect / Test / Disconnect** preset controls (`GetConfiguredMCPServers`, `ConnectMCPServer`, `TestMCPServer`, `DisconnectMCPServer`).

### E. Strict Schema Validation, MCP Hub & Security (`internal/models/layouts.go`, `internal/mcp/`, `internal/plugins/runner.go`)
- **Compiler-as-Referee Validation**: `ValidateAndNormalizeCard`, `ValidatePatternRule`, `ValidatePatternLiveHTTP`, `ValidateModuleManifest`, `ValidateModuleJSON`, CLI `vex validate <path.json>`, and MCP `validate_module` enforce strict `additionalProperties: false` payload decoding, zero header-to-body chip echoes, max nesting depth 2, zero legacy aliases, and zero inline tokens/auth headers in `liveHttp`.
- **MCP Server (`HubServer`)**:
  - **7 Resources & Templates**: `search://collections`, `schema://search-card`, `card://{collection}/{id}`, `search://modules`, `search://patterns`, `search://skills`, `skill://{name}`.
  - **20 Tools**: `search_knowledge`, `get_card_schema`, `validate_module`, `preview_raw_data_sample`, `transform_and_import_data`, `upsert_card`, `batch_upsert_cards`, `list_plugins`, `execute_card_action`, `get_related_cards`, `list_modules`, `get_module`, `upsert_module`, `delete_module`, `install_starter_module`, `list_pattern_rules`, `upsert_pattern_rule`, `delete_pattern_rule`, `list_skills`, `get_skill`.
- **Security Controls**: 100% local-first data in `~/.vex`, loopback-only MCP HTTP with Host/Origin CSRF & DNS-rebinding guard (`loopbackGuardMiddleware`), strict HTTP/HTTPS URL validation (`ValidateHTTPURLStrict`), GET-only `liveHttp` with hardcoded CLI token broker args (zero user input in shell, zero inline secrets in JSON), and zero arbitrary shell execution.

### F. Local Observability, Autostart & Viewport Anchoring
- `internal/logging`: Rotating `slog` JSONL logs (`~/.vex/logs/vex.jsonl`, `0o600`, never writes to `stdout`) + Prometheus `/metrics`.
- `internal/updater`: No-login `manifest.json` checker (HTTP/HTTPS or local/shared path) with SHA-256 verification.
- `window_anchor.go`: Pure-Go work-area placement clamping, top/bottom HUD anchor detection (`HUDAnchorMode`: `"top"|"bottom"|"center"`), active-monitor centered Studio bounds (`ComputeStudioCenteredPlacement`), and bottom-anchored resize pinning (`ComputeBottomAnchoredResizeY`).
