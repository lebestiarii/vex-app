# Vex — 9 Pure Generic Card Layout Blueprints, Visual Wireframes & Schema Mapping Reference

This reference is the authoritative visual, behavioral, and schema-mapping blueprint for Vex's **Universal Stacked Card Shell** and all **9 pure generic card layouts** (`CardLayoutType`, JSON field `"layout"`, zero legacy aliases). Every Go validation rule, SQLite v3 FTS5 indexing rule, Light/Dark CSS token, responsive `@container` breakpoint, ARIA contract, and copy-paste JSON example below matches live code and is automatically verified by [`internal/models/blueprint_docs_test.go`](../internal/models/blueprint_docs_test.go).

Validate any custom module manifest before publishing with MCP `validate_module` or CLI `vex validate <module.json>`.

---

## 1. End-to-End Card Pipeline

Every card flows through a strict, deterministic pipeline from flat JSON files on disk to the Angular 22 `BaseCardTemplate` components rendered inside `RolodexCardShellComponent`:

```mermaid
flowchart LR
    Disk["Flat JSON on Disk\n~/.vex/modules/*.json\n~/.vex/data/*.json"] --> Val["Strict Validator\nValidateAndNormalizeCard\nadditionalProperties: false\nZero chip echo · Depth <= 2"]
    Val --> DB["SQLite v3 Store (user_version = 3)\ncards · cards_fts (SearchableBody whitelist)\nentity_links (child_of / related_to) · card_recents"]
    DB --> Search["SearchHybrid (4-Tier Ranking)\nExact -> Contextual/BM25 -> Prefix -> Fuzzy\n+ Dynamic 2-Level Child Hydration"]
    Search --> Node["UI Projection\nSearchCard.ToCardNode(0)\nMax 4 chips · L0 pinnable"]
    Node --> Shell["RolodexCardShellComponent\nL0/L1/L2 alternating inset surfaces\n.leaf-slot (container-type: inline-size)\nZero empty accordions · Live IANA clocks"]
    Shell --> Reg["CardTemplateRegistry\nStrict 9-Layout Map\n(NgComponentOutlet)"]
    Reg --> Tpl["BaseCardTemplate (9 Components)\nStandalone · OnPush · Signals\n1400ms isCopied() inline Copied ✓"]
```

---

## 2. Informational Data Types & 9-Layout Decision Tree

Before authoring a card, classify every piece of data into one of Vex's **4 Informational Data Types** and follow the decision tree to pick the single right generic layout:

1. **Glance Identifiers** — Short codes (`AMS`, `EK`, `176`), currency, live IANA timezone clock, short environment/status tags → Always live in Row-2 `chips[]` (max 4, zero copy buttons, zero echo of `title`).
2. **High-Friction Values** — Hostnames, SSH commands, full tracking/AWB/PO IDs, emails, converted outputs, multi-line parameterized queries → Place in `action-list`, `convert`, `snippet`, or `facts` (`copyable: true`).
3. **Launchables** — External HTTP/HTTPS URLs, portals, repositories, dashboards → **1 URL** = `link`; **2+ URLs** (or mixed URL + copy) = `action-list`.
4. **Comprehension Widgets** — Token breakdowns, process timelines, structured specs, comparison matrices → `segments`, `steps`, `facts`, or `table`.

```mermaid
flowchart TD
    Start["Classify Card Content\n(4 Informational Data Types)"] --> Q1{"Container for\nnested child cards only?"}
    Q1 -->|Yes| LGroup["group\n(GroupCardComponent)\nHeader-only + .group-count-pill"]
    Q1 -->|No| Q2{"Primary goal is\nlaunching URL(s)?"}

    Q2 -->|"1 URL"| LLink["link\n(RolodexCardShell / LinkCardComponent)\nSingle-button card + ↗ (no chevron)"]
    Q2 -->|"2+ URLs or Copy + Open"| LAct["action-list\n(ActionListCardComponent)\nStacked rows + 1..3 buttons"]
    Q2 -->|"No"| Q3{"Interactive calculation\nor parameterized code?"}

    Q3 -->|"Input ⇄ Output"| LConv["convert\n(ConvertCardComponent)\nInput ⇄ Output strip + equivalents"]
    Q3 -->|"Code with template vars"| LSnip["snippet\n(SnippetCardComponent)\nLive var inputs + highlighted code"]
    Q3 -->|"No"| Q4{"Comprehension widget\nor structured lookup?"}

    Q4 -->|"Token breakdown of ID"| LSeg["segments\n(SegmentsCardComponent)\n2..4 tinted click-to-copy tiles"]
    Q4 -->|"Ordered SOP / lifecycle"| LSteps["steps\n(StepsCardComponent)\nHorizontal / vertical stepper + bullets"]
    Q4 -->|"2..4 col matrix + export"| LTab["table\n(TableCardComponent)\nSticky header + Copy CSV / Copy MD"]
    Q4 -->|"Key/Value specs or views"| LFacts["facts\n(FactsCardComponent)\nRead-only 2-col grid + WAI-ARIA views"]
```

### Quick Layout Comparison Matrix

| Layout (`layout`) | Data Type | Use When the User Wants To… | Strict `data` Contract (`additionalProperties: false`) | Angular Component | FTS `SearchableBody()` Whitelist |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`group`** | Container | Drill into full-width stacked child cards under one entity | `{ meta?: Record<string, string \| number> }` | `GroupCardComponent` | None (`data.meta` excluded) |
| **`link`** | Launchable (1 URL) | Click once to open 1 HTTP/HTTPS URL (`↗`, no chevron) | `{ url: string }` | Shell single-button / `LinkCardComponent` | None (`data.url` excluded) |
| **`action-list`** | Launchables / High-Friction | Pick among env hosts, multi-env portals, commands, or contacts | `{ rows: [{ badge?, primary, mono?, subtitle?, actions: [{ label, type: "copy"\|"open_url", value, tone?, dot? }] }] }` | `ActionListCardComponent` | `badge.label`, `primary`, `subtitle`, `action.label`, non-URL `copy` `action.value` |
| **`facts`** | Comprehension / High-Friction | Scan read-only key/value specs (with optional unit/variant tabs) | `{ summary?, facts?: [{ label, value, mono?, copyable? }], views?: [{ label, facts }] }` | `FactsCardComponent` | `summary`, `views[].label`, `facts[].label`, non-URL `facts[].value` |
| **`segments`** | Comprehension | Decode structured tokens of an ID/code + click tiles to copy | `{ segments: [{ value, role, meaning, tone: "blue"\|"amber"\|"green"\|"neutral" }], explanation }` | `SegmentsCardComponent` | `segments[].value`, `.role`, `.meaning`, `explanation` |
| **`steps`** | Comprehension | Follow a numbered lifecycle, SOP, or checklist | `{ steps: [{ label, caption? }], activeStep?: number, summary, bullets?: string[] }` | `StepsCardComponent` | `steps[].label`, `.caption`, `summary`, `bullets[]` |
| **`convert`** | High-Friction | View & copy an `Input ⇄ Output` calculation + equivalent pills | `{ input, output, equivalents?: [{ label, value }] }` | `ConvertCardComponent` | `input`, `output`, `equivalents[].label`, `.value` |
| **`table`** | Comprehension | Compare 2–4 columns across ≤8 visible rows & export CSV/MD | `{ columns: string[], rows: string[][], monoColumns?: number[], sourceUrl? }` | `TableCardComponent` | `columns[]`, non-URL `rows[][]` cells (`sourceUrl` excluded) |
| **`snippet`** | High-Friction | Fill inline `{{vars}}` and copy a live-interpolated code block | `{ language?, body: string, vars?: [{ key, label, defaultValue? }] }` | `SnippetCardComponent` | `language`, `body`, `vars[].label` |

---

## 3. Universal Shell & Design System Blueprint

### Window Surfaces & HUD Width Presets

Vex renders two desktop windows from the same Angular 22 bundle (`frontend/src/app/`):

- **Search HUD Window (`/`)**: Frameless, transparent accessory window supporting 4 persisted width presets (`UserPrefs.UISize`): **`460px`** (Compact), **`480px`** (**Default**), **`560px`** (Comfy), and **`620px`** (Wide), with `max-height: 680px` internal scroll and `+40px` transparent shadow buffer.
  - **Classic (`hudStyle: "classic"`)**: Unified boxed Rolodex container with a compact bottom status bar.
  - **Floating Deck (`hudStyle: "floating-deck"`)**: Detached floating search bar (`[🔍 Search [✕]] [☕] [⚙]`), zero enclosing box or footer, hidden scrollbar, peeking empty-state notification stack that fans on hover/scroll/keyboard (`gap: 8px`) and glides back smoothly while remembering expanded state, `7s` Stay Awake active-search stow, and opaque high-contrast floating scope pills.
- **Native Vex Studio Window (`/?window=studio`)**: Single-instance native OS window (`920×680`, min `720×540`, centered on active monitor) housing **Modules & MCP**, **Pattern Rules**, **Create / Author**, and **Preferences**, syncing changes live to the HUD via Wails v3 `app.Event.Emit`.

### Annotated Universal Shell & L0 → L1 → L2 Nesting Wireframe

```text
╔══════════════════════════════════════════════════════════════════════════╗  ← Level 0 Card ([data-depth="0"])
║  [Icon]  Title (15px semibold, title-trigger)         [📌]  [3]   [▼]   ║    bg: --surface-l0 · border: --border-l0
║  [Chip 1]  [● PROD]  [14:32]  [Chip 4]                                   ║    r: 12px · p: 12px · --card-inner-surface: --surface-l1
╟──────────────────────────────────────────────────────────────────────────╢  ← 1px --border-divider (ONLY when expanded)
║  ┌─ .leaf-slot (container-type: inline-size, 100% width) ─────────────┐  ║    Hosts NgComponentOutlet -> BaseCardTemplate
║  │  Inner tiles/rows use var(--card-inner-surface) (= --surface-l1)   │  ║    1400ms inline "Copied ✓" on copy buttons
║  └────────────────────────────────────────────────────────────────────┘  ║
║                          ↕ 8px gap (.nested-stack, ZERO left-rail lines) ║
║  ┌────────────────────────────────────────────────────────────────────┐  ║  ← Level 1 Child ([data-depth="1"])
║  │ [Icon] Nested Title (14px semibold)                     [2]   [▼]  │  ║    bg: --surface-l1 · border: --border-nested
║  │ [Chip 1]  [Chip 2]                                                 │  ║    r: 10px · p: 10px · NO Pin (L0-only)
║  ├────────────────────────────────────────────────────────────────────┤  ║    --card-inner-surface flips to --surface-l0!
║  │ ┌─ .leaf-slot (inner widgets use --surface-l0 for contrast) ─────┐ │  ║
║  │ └────────────────────────────────────────────────────────────────┘ │  ║
║  │                       ↕ 8px gap (.nested-stack)                    │  ║
║  │ ┌────────────────────────────────────────────────────────────────┐ │  ║  ← Level 2 Child ([data-depth="2"], MAX DEPTH)
║  │ │ [Icon] Deep Link Title (14px semibold)                    [↗]  │ │  ║    bg: --surface-l2 · border: --border-nested
║  │ │ [● PROD]  [Direct Link]                                        │ │  ║    r: 10px · p: 10px · --card-inner-surface: --surface-l1
║  │ └────────────────────────────────────────────────────────────────┘ │  ║
║  └────────────────────────────────────────────────────────────────────┘  ║
╚══════════════════════════════════════════════════════════════════════════╝
```

### Universal Shell Invariants (`RolodexCardShellComponent` & `BaseCardTemplate`)

- **Zero Vertical Accordion Tree Lines**: Nested children span **100% width** inside `.nested-stack` (`gap: 8px`), communicating depth `0 → 1 → 2` strictly through alternating inset surfaces (`--surface-l0` → `--surface-l1` → `--surface-l2`) and depth-aware `--card-inner-surface` (`L0` & `L2` → `--surface-l1`; `L1` → `--surface-l0`).
- **Group Child-Count Pill (`.group-count-pill`)**: Whenever `layout === 'group'` and resolved `children.length > 0`, the header renders a monospace tabular count pill right next to the chevron.
- **Pin Button (`📌`)**: Rendered **only at Level 0** (`depth === 0 && pinnable !== false`), capped at **3 pins** globally (exceeding 3 triggers `.pin-shake`). Pinned state applies `--chip-blue-bg` / `--chip-blue-border` / `--chip-blue-text` on all L0 cards (including `link` cards, where the pin is a sibling `<button>` with zero nested interactive elements).
- **Zero Empty Accordions**: Expand chevron (`▸` / `▼`) and collapsible `.nested-wrapper` render **only** when `hasRenderableLayoutBody(node)` is true OR `nestedChildren().length > 0`.
- **Smart Glance Chips (`chips[]`, max 4, zero title/chip echo)**:
  - Allowed tones: `"neutral"`, `"blue"`, `"amber"`, `"green"`, `"red"`, `"mono"`.
  - Allowed stoplight dots (`dot`): `"green"`, `"amber"`, `"red"` (adds pill `border-radius: 999px`).
  - **Live IANA Clock Chip**: Any chip whose `label` is a valid IANA timezone (e.g., `"Europe/Amsterdam"`, `"America/Los_Angeles"`) automatically renders as a live 24-hour monospace clock (`HH:MM`, `tabular-nums`) across all 9 layouts.
- **1400ms Inline `Copied ✓` Feedback**: `BaseCardTemplate` manages a `copiedKey` signal and `triggerCopy(label, value, feedbackKey?)` with a `1400ms` auto-reset timer cleaned up via `DestroyRef`. Copy controls toggle `.is-copied` (`--chip-green-bg`/`border`/`text`) and display `Copied ✓` (or `✓` on `convert` equivalent pills) while preserving `aria-label`.

### Light & Dark Surface, Inner-Container & Tile Token Reference (`frontend/src/styles.css`)

| Token | Light Mode (`[data-theme="light"]`) | Dark Mode (`[data-theme="dark"]`) | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` / `--bg-shell` | `#f4f5f7` | `#09090b` | Classic HUD frame & Studio canvas |
| `--bg-input` | `#ffffff` | `#18181b` | Search input & `snippet` variable inputs |
| `--surface-l0` | `#ffffff` | `#18181b` | Level 0 card background & L1 `--card-inner-surface` |
| `--surface-l1` | `#f8f9fb` | `#202024` | Level 1 card background & L0/L2 `--card-inner-surface` |
| `--surface-l2` | `#ffffff` | `#18181b` | Level 2 card background (max depth) |
| `--card-inner-surface` | `var(--surface-l1)` (L0/L2) · `var(--surface-l0)` (L1) | `var(--surface-l1)` (L0/L2) · `var(--surface-l0)` (L1) | Depth-aware surface for rows, fact tiles, steppers, tables, code boxes, copy buttons |
| `--card-inner-header-bg` | `#eef0f4` | `#27272c` | Sticky `table` `<thead>`, zebra tint base, `snippet` `.code-header` |
| `--card-inner-hover-bg` | `#edf1f7` | `#2c2c32` | Subtle hover fill on `action-list` rows, `table` rows, `facts` inactive tabs, `snippet` Reset |
| `--border-l0` / `--border-nested` / `--border-divider` | `#e4e7ec` / `#e4e7ec` / `#e5e7eb` | `#27272a` / `#2e2e33` / `#2e2e33` | 1px card & internal container borders |
| `--text-primary` / `--text-secondary` / `--text-muted` | `#111827` / `#374151` / `#6b7280` | `#f4f4f5` / `#d4d4d8` / `#a1a1aa` | Hierarchical ink tokens |
| `--accent` / `--focus-ring` | `#2563eb` / `#2563eb` | `#3b82f6` / `#60a5fa` | Primary accent, external arrows, `:focus-visible` outlines |
| `--glow-border` | `rgba(37, 99, 235, 0.52)` | `rgba(96, 165, 250, 0.62)` | Unified hover/selection/focus border highlight |
| `--tile-blue-bg` / `border` / `val` / `role` | `#eff6ff` / `#bfdbfe` / `#1d4ed8` / `#3b82f6` | `rgba(59,130,246,0.14)` / `0.30` / `#93c5fd` / `#60a5fa` | `segments` Blue tone tile |
| `--tile-amber-bg` / `border` / `val` / `role` | `#fffbeb` / `#fde68a` / `#b45309` / `#d97706` | `rgba(245,158,11,0.14)` / `0.30` / `#fcd34d` / `#fbbf24` | `segments` Amber tone tile |
| `--tile-green-bg` / `border` / `val` / `role` | `#ecfdf5` / `#a7f3d0` / `#047857` / `#059669` | `rgba(16,185,129,0.14)` / `0.30` / `#6ee7b7` / `#34d399` | `segments` Green tone tile |
| `--tile-neutral-bg` / `border` / `val` / `role` | `#f3f4f6` / `#d8dee9` / `#111827` / `#6b7280` | `rgba(161,161,170,0.12)` / `0.28` / `#f4f4f5` / `#a1a1aa` | `segments` Neutral tone tile |
| `--chip-green-bg` / `border` / `text` | `#ecfdf5` / `#a7f3d0` / `#047857` | `rgba(16,185,129,0.14)` / `0.32` / `#6ee7b7` | Green chips, `Copied ✓` states, completed `steps` badges |
| `--chip-blue-bg` / `border` / `text` | `#eff6ff` / `#bfdbfe` / `#1d4ed8` | `rgba(59,130,246,0.15)` / `0.34` / `#93c5fd` | Blue chips, active Pin, `convert` strip, filled `snippet` tokens |
| `--chip-amber-bg` / `border` / `text` | `#fffbeb` / `#fde68a` / `#b45309` | `rgba(245,158,11,0.14)` / `0.32` / `#fcd34d` | Amber chips, unfilled `snippet` `{{var}}` tokens |
| `--chip-red-bg` / `border` / `text` | `#fff1f2` / `#fecdd3` / `#be123c` | `rgba(244,63,94,0.15)` / `0.34` / `#fda4af` | Red / `PROD` stoplight badges & action pills |

### Universal Keyboard & ARIA Accessibility Contract

| Surface / Control | Keys / Interaction | ARIA & Semantics Contract |
| :--- | :--- | :--- |
| **Search HUD Root** | `ArrowDown` / `ArrowUp`, `Enter`, two-stage `Escape`, `Ctrl+Shift+P` (Stay Awake), circular `Tab` / `Shift+Tab` | Native `<input>` & `<button type="button">` only; **zero positive `tabindex`**; `aria-live="polite"` result & toast announcements |
| **Collapsible Card Header (`L0`–`L2`)** | `Click`, `Enter`, `Space` (retains focus on header button without scrolling) | `<button type="button" class="title-trigger">` with `aria-expanded` + `aria-controls`; collapsed `.nested-wrapper` carries `inert` |
| **L0 Pinnable `link` Card** | `Click` / `Enter` on title trigger opens URL; sibling Pin button toggles pin | Stretched `.link-card-trigger::after` + sibling `<button class="pin-btn" aria-pressed>` (**zero nested interactive controls**) |
| **Pin Button (`L0` only)** | `Click` / `Enter` / `Space` | `aria-pressed="true\|false"`, `aria-label="Pin/Unpin <Title>"`, stops propagation |
| **Template Specifics** | `facts` views: `ArrowLeft`/`ArrowRight`/`Home`/`End` · `table`: focus `.table-scroll` (`tabindex="0"`) + arrows to scroll · `snippet`: edit inputs + `Reset` | `facts` WAI-ARIA `role="tablist"`/`role="tab"`/`role="tabpanel"`; `segments` `role="group"` + `<button>`; `steps` `<ol>` + `aria-current="step"` + `.visually-hidden` completed text |
| **Reduced Motion** | `[data-motion="off"]` or `prefers-reduced-motion: reduce` | Zero animations/transitions, instant body unmount, zero diagonal arrow nudges, Floating Deck rendered unstacked |

---

## 4. Dedicated Blueprints for All 9 Pure Generic Layouts

---

### 4.1 `group` — Header-Only Container (`GroupCardComponent`)

#### Purpose, Ideal Use Cases & Anti-Patterns
- **Purpose**: Acts as a pure, header-only parent entity container that drills straight into full-width stacked child cards (`L1` / `L2`) hydrated from flat-on-disk `parentEntityKey` links.
- **Ideal Use Cases**: Geographic gateways/offices (`loc:AMS`), equipment classes (`container:40HC`), air/ocean carriers (`air-carrier:176`), or microservice hubs (`svc:billing`) that aggregate portals, specs, and server lists from one or more modules.
- **Anti-Patterns**: Never put body fields inside `data` (strict validator rejects anything except optional `data.meta` primitive strings/numbers); never author a standalone `group` card with zero children (without children, the shell suppresses the chevron so there is no empty accordion).

#### Annotated Visual Wireframe
```text
Desktop (460px–620px) · L0 (--surface-l0)
┌────────────────────────────────────────────────────────────────────┐
│ 📦  40' High Cube (40' HC)                        [📌]  [2]   [▼]  │ ← .group-count-pill shows child count
│ [40'×8'×9'6"]  [76.4 CBM]  [26.5t max]                             │ ← Row-2 chips (max 4, mono auto-detected)
├────────────────────────────────────────────────────────────────────┤ ← 1px --border-divider (no .leaf-slot!)
│ ┌────────────────────────────────────────────────────────────────┐ │ ← Child 1 (L1, --surface-l1, 100% width)
│ │ 📐  Dimensions & Door Clearance                            [▸] │ │
│ └────────────────────────────────────────────────────────────────┘ │
│                           ↕ 8px gap                                │
│ ┌────────────────────────────────────────────────────────────────┐ │ ← Child 2 (L1, --surface-l1, 100% width)
│ │ 📊  Payload & Stacking Limits                              [▸] │ │
│ └────────────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────┘
```

#### Schema-to-UI Mapping Diagram
```mermaid
flowchart LR
    J1["title · icon · chips[]"] --> V1["ValidateAndNormalizeCard\nMax 4 chips · Zero title echo"]
    J2["entityKey"] --> V2["SQLite cards + entity_links\nHydrates child_of children (depth <= 2)"]
    J3["data.meta (optional)\nstring | number only"] --> V3["validateLayoutData (group)\nAdditional keys rejected\nNot indexed in cards_fts"]
    V1 --> UI1["Shell .header-strip\nTitle + Icon + Row-2 Chips\n(Live IANA clock if chip is TZ)"]
    V2 --> UI2["Shell .group-count-pill\n+ .nested-stack (gap: 8px)"]
    V3 --> UI3["GroupCardComponent\nEmpty template (zero leaf body)\nmeta available to Pattern dataLookups"]
```

#### Field, Validation & Search Indexing Reference

| JSON Path | Type | Required | Validator Rule (`layouts.go` / `card.go`) | Indexed in FTS? | Rendered UI Slot |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `entityKey` | `string` | Recommended | Trimmed; cannot equal `parentEntityKey` | Yes (`entity_key`) | Dynamic child hydration key (`entity_links`) |
| `title` | `string` | Yes | Non-empty trimmed string | Yes (`title`) | `.title-trigger` / `.title-text` |
| `chips[]` | `GlanceChip[]` | No | Max 4; valid `tone`/`dot`; no duplicates or standalone title echo | Yes (`chips`) | `.header-row-2` (auto live clock for IANA TZ) |
| `data` | `object` | No | Strict `GroupLayoutData`; empty or `{ "meta": ... }` only | No | Not rendered (`GroupCardComponent` has empty template) |
| `data.meta.<key>` | `string \| number` | No | Values must be primitive `string` or `number` (e.g. `ianaTimezone`, `lat`, `lon`) | No (`SearchableBody` skips `group` data) | Metadata only (used by `PatternDataLookup` `meta.<k>`) |

#### Interaction, Keyboard & Accessibility Contract
- `hasRenderableLayoutBody` always returns `false` for `group`; the card is expandable **only** when `nestedChildren().length > 0`.
- When children exist, the header displays `.group-count-pill` (`aria-hidden="true"`, `.font-mono`, `tabular-nums`) and expand chevron; `Space`/`Enter`/`Click` toggles `.nested-stack` (`role="group"`).
- `Pin` appears only at `depth === 0` (`pinnable !== false`).

#### Valid Copy-Paste JSON Example
```json
{
  "id": "container-40hc",
  "entityKey": "container:40HC",
  "title": "40' High Cube (40' HC)",
  "collection": "containers",
  "layout": "group",
  "icon": "📦",
  "chips": [
    { "label": "40'×8'×9'6\"", "tone": "mono" },
    { "label": "76.4 CBM", "tone": "amber" },
    { "label": "26.5t max", "tone": "neutral" }
  ],
  "data": {
    "meta": {
      "isoCode": "45G1",
      "maxPayloadKg": 26500
    }
  }
}
```

---

### 4.2 `link` — Single-Button Launch Card (`LinkCardComponent` / Shell)

#### Purpose, Ideal Use Cases & Anti-Patterns
- **Purpose**: One-click direct launcher for a single HTTP/HTTPS URL with zero wasted accordion clicks.
- **Ideal Use Cases**: Single customs portal, repository homepage, status dashboard, runbook URL, or a child link under a `group` entity.
- **Anti-Patterns**: Never use `link` for 2+ URLs (use `action-list` instead); never pass `javascript:`, `file://`, or missing-host URLs (strictly rejected by `validateHTTPOrHTTPS`).

#### Annotated Visual Wireframe
```text
Primary Mode: Single-Button Card (no nested children · L0 with sibling Pin)
┌────────────────────────────────────────────────────────────────────┐
│ 🌐  CBP ACE Portal                                    [📌]    [↗]  │ ← Entire card clickable (.link-card-trigger::after)
│ [● PROD]  [Direct Link]                                            │   Sibling <button class="pin-btn"> (z-index: 2)
└────────────────────────────────────────────────────────────────────┘   Hover: --surface-hover + --glow-border + ↗ nudge (1.5px,-1.5px)

Fallback Mode: LinkCardComponent (direct instantiation or link with children)
┌────────────────────────────────────────────────────────────────────┐
│ ┌────────────────────────────────────────────────────────────────┐ │ ← button.link-fallback-btn (--card-inner-surface)
│ │ [ace.cbp.dhs.gov]  https://ace.cbp.dhs.gov/portal/…       [↗]  │ │   .link-host chip + truncated .link-url + title tooltip
│ └────────────────────────────────────────────────────────────────┘ │   Hover: --chip-blue-bg / --chip-blue-border + ↗ nudge
└────────────────────────────────────────────────────────────────────┘
```

#### Schema-to-UI Mapping Diagram
```mermaid
flowchart LR
    J1["title · icon · chips[]"] --> V1["ValidateAndNormalizeCard\nMax 4 chips · Zero title echo"]
    J2["data.url"] --> V2["validateLayoutData (link)\nRequired · http:// or https://\nNon-empty host · Excluded from FTS"]
    V1 --> M{"nestedChildren == 0?"}
    V2 --> M
    M -->|"Yes"| ShellBtn["Shell single-link-card\nNo chevron · Top-right ↗\nTooltip: Open host (url)\nSibling Pin btn at L0"]
    M -->|"No / Direct"| Fallback["LinkCardComponent\nbutton.link-fallback-btn\n.link-host + truncated .link-url\nopenExternal(url)"]
```

#### Field, Validation & Search Indexing Reference

| JSON Path | Type | Required | Validator Rule (`layouts.go` / `card.go`) | Indexed in FTS? | Rendered UI Slot |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | Yes | Non-empty trimmed string | Yes (`title`) | Card button / `.title-trigger` label |
| `chips[]` | `GlanceChip[]` | No | Max 4; valid `tone`/`dot`; zero title/chip echo | Yes (`chips`) | `.header-row-2` glance pills |
| `data.url` | `string` | Yes | Strict `http://` or `https://` URL with non-empty host | No (launch URLs never pollute FTS body) | Shell `openSingleLink(url)` + `title` tooltip, or `LinkCardComponent` `.link-host` + `.link-url` |

#### Interaction, Keyboard & Accessibility Contract
- **Primary Mode (`nestedChildren.length === 0`)**:
  - When `canPin()` is true (L0), renders `<article class="single-link-card has-pin-sibling">` with a stretched `<button class="title-trigger link-card-trigger">` and a sibling `<button class="pin-btn">` (**zero nested interactive controls**).
  - When `canPin()` is false (L1/L2 or `pinnable: false`), the entire card is a single native `<button type="button" class="single-link-card">`.
  - Hovering or focusing nudges `.external-arrow` diagonally `translate(1.5px, -1.5px)` (disabled under `prefers-reduced-motion` / `[data-motion="off"]`).
  - `Enter` on selected L0 card invokes `openSingleLink(url)` and records usage (`recordCardUsed`).
- **Fallback Mode (`LinkCardComponent`)**:
  - Renders `button.link-fallback-btn` (`var(--card-inner-surface)`) with extracted `.link-host` (stripping `www.`), truncated `.link-url`, `[attr.title]="target"`, and `[attr.aria-label]="'Open ' + node().title"`.

#### Valid Copy-Paste JSON Example
```json
{
  "id": "sea-cbp-ace-portal",
  "parentEntityKey": "loc:SEA",
  "title": "CBP ACE Portal",
  "collection": "gateways",
  "layout": "link",
  "icon": "🌐",
  "chips": [
    { "label": "PROD", "tone": "red", "dot": "red" },
    { "label": "Direct Link", "tone": "neutral" }
  ],
  "data": {
    "url": "https://ace.cbp.dhs.gov"
  }
}
```

---

### 4.3 `action-list` — Compact Action Rows (`ActionListCardComponent`)

#### Purpose, Ideal Use Cases & Anti-Patterns
- **Purpose**: Compact stack of full-width identity rows, each paired with 1–3 inline `copy` or `open_url` action buttons.
- **Ideal Use Cases**: Multi-environment EDI/SFTP servers (`DEV` / `QA` / `PROD`), multi-environment web portals, CLI command lists, or escalation contacts with phone/email copy actions.
- **Anti-Patterns**: Never use `action-list` for a single clickable portal (use `link`); never cram long key/value specs with zero actions into `action-list` (use `facts`); never leave `rows[]` or `row.actions[]` empty (rejected by validator).

#### Annotated Visual Wireframe
```text
Desktop (>=360px container) · .action-row uses var(--card-inner-surface)
┌────────────────────────────────────────────────────────────────────┐
│ 🖥️  AMS EDI Servers                                           [▼]  │
│ [● DEV]  [● PROD]                                                  │
├────────────────────────────────────────────────────────────────────┤
│ ┌────────────────────────────────────────────────────────────────┐ │ ← Hover: --card-inner-hover-bg + --floating-pill-border
│ │ [● DEV]  ams-dev-edi01.local:2222      [Copy] [SSH] [Open ↗]   │ │ ← .row-primary (.font-mono.tabular-nums)
│ │          Sandbox SFTP                                          │ │   On copy click: [Copied ✓] (--chip-green-*, 1400ms)
│ └────────────────────────────────────────────────────────────────┘ │
│ ┌────────────────────────────────────────────────────────────────┐ │
│ │ [● PROD] ams-prd-edi01.local:2222      [Copy] [SSH] [Open ↗]   │ │ ← Toned buttons use crisp border/shadow hover (no filter)
│ │          Production AS2 / SFTP                                 │ │
│ └────────────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────┘

Narrow Container (@container max-width: 359px)
┌────────────────────────────────────────┐
│ [● DEV]  ams-dev-edi01.local:2222      │ ← .action-row switches to flex-direction: column
│ Sandbox SFTP                           │
│ [Copy]  [SSH]  [Open ↗]                │ ← .row-actions aligns cleanly left (margin-inline-start: 0)
└────────────────────────────────────────┘
```

#### Schema-to-UI Mapping Diagram
```mermaid
flowchart LR
    J1["data.rows[].badge\n(label, tone, dot)"] --> V1["validateLayoutData (action-list)\nValid tone/dot · label indexed in FTS"]
    J2["data.rows[].primary\nmono · subtitle"] --> V2["primary required\nprimary & subtitle indexed in FTS"]
    J3["data.rows[].actions[]\n(label, type, value, tone, dot)"] --> V3["At least 1 action/row\ntype: copy | open_url\nopen_url validates http(s)\nNon-URL copy value indexed in FTS"]
    V1 --> UI1[".row-badge + .stoplight-dot"]
    V2 --> UI2[".row-primary (.font-mono.tabular-nums)\n+ .row-subtitle"]
    V3 --> UI3["button.row-action-btn\ntitle=value · isCopied -> Copied ✓\nopen_url appends ↗"]
```

#### Field, Validation & Search Indexing Reference

| JSON Path | Type | Required | Validator Rule (`layouts.go` / `card.go`) | Indexed in FTS? | Rendered UI Slot |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `data.rows` | `ActionListRow[]` | Yes | Min 1 row | — | `.action-list` (`role="list"`) |
| `data.rows[].badge` | `GlanceChip` | No | If set: non-empty `label`, valid `tone` & `dot` | `badge.label` Yes; `tone`/`dot` No | `.row-badge` pill + optional `.stoplight-dot` |
| `data.rows[].primary` | `string` | Yes | Non-empty trimmed string | Yes | `.row-primary` |
| `data.rows[].mono` | `boolean` | No | Boolean | No | Adds `.font-mono` & `.tabular-nums` to `.row-primary` |
| `data.rows[].subtitle` | `string` | No | Optional string | Yes | `.row-subtitle` below headline |
| `data.rows[].actions` | `RowAction[]` | Yes | Min 1 action per row | — | `.row-actions` button group |
| `data.rows[].actions[].label` | `string` | Yes | Non-empty trimmed string | Yes | Button label (swaps to `Copied ✓` for 1400ms on copy) |
| `data.rows[].actions[].type` | `"copy" \| "open_url"` | Yes | Must be `"copy"` or `"open_url"` | No | Dispatches `triggerCopy` vs `openExternal` (adds `↗`) |
| `data.rows[].actions[].value` | `string` | Yes | Non-empty; `open_url` requires valid `http(s)://` URL | Yes **only** if `type=="copy"` & not `http(s)://` | Clipboard payload or launch URL + `[attr.title]` tooltip |
| `data.rows[].actions[].tone` | `string` | No | `neutral\|blue\|amber\|green\|red\|mono` | No | `[attr.data-tone]` styling + crisp border/shadow hover |
| `data.rows[].actions[].dot` | `string` | No | `""\|green\|amber\|red` | No | `.has-dot` pill + `.stoplight-dot` (hidden during `Copied ✓`) |

#### Interaction, Keyboard & Accessibility Contract
- List uses semantic `role="list"` / `role="listitem"`; every action is a native `<button type="button" class="row-action-btn">`.
- Each button sets `[attr.aria-label]` (`"Copy <primary> (<label>)"` or `"Open <primary> (<label>)"`) and `[attr.title]="act.value"` for hover preview.
- Copying invokes `triggerCopy(badge ? badge + " " + label : label, act.value, "act-<rowIdx>-<actIdx>")`, flipping button state to `.is-copied` (`Copied ✓`) for `1400ms` while keeping `aria-label` unchanged.
- At `@container (max-width: 359px)`, rows stack cleanly vertically with left-aligned `.row-actions`.

#### Valid Copy-Paste JSON Example
```json
{
  "id": "ams-edi-servers",
  "parentEntityKey": "loc:AMS",
  "title": "AMS EDI Servers",
  "collection": "gateways",
  "layout": "action-list",
  "icon": "🖥️",
  "chips": [
    { "label": "DEV", "tone": "green", "dot": "green" },
    { "label": "PROD", "tone": "red", "dot": "red" }
  ],
  "data": {
    "rows": [
      {
        "badge": { "label": "DEV", "tone": "green", "dot": "green" },
        "primary": "ams-dev-edi01.local:2222",
        "mono": true,
        "subtitle": "Sandbox SFTP",
        "actions": [
          { "label": "Copy", "type": "copy", "value": "ams-dev-edi01.local" },
          { "label": "SSH", "type": "copy", "value": "ssh ops@ams-dev-edi01.local -p 2222", "tone": "blue" },
          { "label": "Open", "type": "open_url", "value": "https://ams-dev-edi01.local" }
        ]
      },
      {
        "badge": { "label": "PROD", "tone": "red", "dot": "red" },
        "primary": "ams-prd-edi01.local:2222",
        "mono": true,
        "subtitle": "Production AS2 / SFTP",
        "actions": [
          { "label": "Copy", "type": "copy", "value": "ams-prd-edi01.local" },
          { "label": "Portal", "type": "open_url", "value": "https://ams-prd-edi01.local", "tone": "red", "dot": "red" }
        ]
      }
    ]
  }
}
```

---

### 4.4 `facts` — Read-Only Spec Grid & View Switcher (`FactsCardComponent`)

#### Purpose, Ideal Use Cases & Anti-Patterns
- **Purpose**: Structured 2-column key/value specification grid with optional prose summary, optional WAI-ARIA segmented `views[]` switcher (e.g., Metric vs. Imperial), and opt-in `[Copy]` strictly for high-friction values.
- **Ideal Use Cases**: Container dimensions, carrier operational specs, live-hydrated issue/work-item metadata, SLA/cutoff summaries, or entity profiles.
- **Anti-Patterns**: Never set `copyable: true` on short glance codes (e.g. `AMS`, `USD`, `45G1`); never duplicate a `title` or `chips[]` token verbatim inside `facts[]`; never omit all three of `summary`, `facts[]`, and `views[]`.

#### Annotated Visual Wireframe
```text
Desktop (>320px container) · .fact-tile uses var(--card-inner-surface)
┌────────────────────────────────────────────────────────────────────┐
│ 📐  Dimensions & Door Clearance                               [▼]  │
│ [ISO 45G1]  [Metric / Imperial]                                    │
├────────────────────────────────────────────────────────────────────┤
│ High-cube internal dimensions for standard 40' steel dry units.    │ ← Optional .facts-summary
│ ┌──────────────────────┐                                           │
│ │ [Metric] | Imperial  │  ← WAI-ARIA role="tablist" (Arrow/Home/End)
│ └──────────────────────┘                                           │
│ ┌──────────────────────────────┐  ┌──────────────────────────────┐ │ ← 2-col <dl class="facts-grid"> (role="tabpanel")
│ │ INTERNAL LENGTH              │  │ DOOR OPENING                 │ │   .fact-label (10.5px uppercase)
│ │ 12.03 m                      │  │ 2.34 m × 2.58 m              │ │   .fact-value (.font-mono.tabular-nums)
│ └──────────────────────────────┘  └──────────────────────────────┘ │
│ ┌────────────────────────────────────────────────────────────────┐ │ ← .fact-tile.is-wide (grid-column: 1 / -1)
│ │ BOOKING SPEC REFERENCE                               [Copied ✓]│ │   Auto-spans full width when value.length > 36 or \n
│ │ ISO-6346-45G1-HIGH-CUBE-DRY-STANDARD-2026                      │ │   [Copy] ONLY when copyable === true (1400ms Copied ✓)
│ └────────────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────┘

Narrow Container (@container max-width: 320px)
  .facts-grid automatically collapses from 2 columns to 1 column (minmax(0, 1fr)).
```

#### Schema-to-UI Mapping Diagram
```mermaid
flowchart LR
    J1["data.summary"] --> V1["validateLayoutData (facts)\nAt least one of summary,\nfacts[], or views[] required"]
    J2["data.facts[]\n(label, value, mono, copyable)"] --> V2["label & value required\nlabel + non-URL value\nindexed in FTS"]
    J3["data.views[]\n(label, facts[])"] --> V3["view label & >=1 fact required\nview label + facts indexed in FTS"]
    V1 --> UI1["p.facts-summary"]
    V3 --> UI2["div.views-bar (role=tablist)\nRoving tabindex + Arrow/Home/End"]
    V2 --> UI3["dl.facts-grid (2-col -> 1-col <=320px)\n.is-wide if len>36 or newline\nbutton.fact-copy-btn if copyable===true"]
```

#### Field, Validation & Search Indexing Reference

| JSON Path | Type | Required | Validator Rule (`layouts.go` / `card.go`) | Indexed in FTS? | Rendered UI Slot |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `data.summary` | `string` | Conditional* | Required if both `facts` and `views` are empty | Yes | `p.facts-summary` |
| `data.facts` | `FactItem[]` | Conditional* | Rendered when `views` is omitted/empty | — | `<dl class="facts-grid">` |
| `data.views` | `FactView[]` | Conditional* | When present, overrides top-level `facts` in UI; switcher renders when `views.length > 1` | — | `.views-bar` (`role="tablist"`) + active panel |
| `data.views[].label` | `string` | Yes (in view) | Non-empty trimmed string | Yes | `button.view-pill` (`role="tab"`) |
| `data.views[].facts` | `FactItem[]` | Yes (in view) | Min 1 fact per view | — | Active `<dl class="facts-grid">` (`role="tabpanel"`) |
| `*.facts[].label` | `string` | Yes | Non-empty trimmed string | Yes | `<dt class="fact-label">` |
| `*.facts[].value` | `string` | Yes | Non-empty trimmed string | Yes **only** if not `http(s)://` | `<dd class="fact-value">`; `.is-wide` if `len > 36` or contains `\n` |
| `*.facts[].mono` | `boolean` | No | Boolean | No | Adds `.font-mono` & `.tabular-nums` |
| `*.facts[].copyable` | `boolean` | No | Defaults to `false` | No | Renders `button.fact-copy-btn` strictly when `=== true` |
| `actions[]` *(card-level)* | `CardAction[]` | No | Valid `CardAction` types | `label` + non-URL `target` | `.facts-actions` row below grid |

*\*At least one of `data.summary`, `data.facts[]`, or `data.views[]` must be provided.*

#### Interaction, Keyboard & Accessibility Contract
- **WAI-ARIA Tabs (`views.length > 1`)**: `.views-bar` uses `role="tablist"`; each tab button carries `role="tab"`, `[attr.id]`, `[attr.aria-selected]`, `[attr.aria-controls]`, and roving `tabindex` (`0` for active, `-1` for inactive). `ArrowRight`, `ArrowLeft`, `Home`, and `End` move focus and switch the active view immediately; `<dl class="facts-grid">` receives `role="tabpanel"` and `[attr.aria-labelledby]`.
- **Smart Wide Tiles**: `isWideFact(fact)` applies `.is-wide` (`grid-column: 1 / -1`) automatically when `fact.value.length > 36 || fact.value.includes('\n')`.
- **Inline Copy Feedback**: `button.fact-copy-btn` swaps text to `Copied ✓` (`.is-copied`) for `1400ms` while keeping `[attr.aria-label]="'Copy ' + fact.label"` intact.

#### Valid Copy-Paste JSON Example
```json
{
  "id": "container-40hc-dims",
  "parentEntityKey": "container:40HC",
  "title": "Dimensions & Door Clearance",
  "collection": "containers",
  "layout": "facts",
  "icon": "📐",
  "chips": [
    { "label": "ISO 45G1", "tone": "mono" },
    { "label": "Metric / Imperial", "tone": "neutral" }
  ],
  "data": {
    "summary": "Internal dimensions and rear door aperture for standard 40' High Cube steel dry containers.",
    "views": [
      {
        "label": "Metric",
        "facts": [
          { "label": "Internal Length", "value": "12.03 m", "mono": true },
          { "label": "Door Opening", "value": "2.34 m × 2.58 m", "mono": true },
          { "label": "ISO Spec Reference", "value": "ISO-6346-45G1-HIGH-CUBE-DRY-STANDARD-2026", "mono": true, "copyable": true }
        ]
      },
      {
        "label": "Imperial",
        "facts": [
          { "label": "Internal Length", "value": "39' 6\"", "mono": true },
          { "label": "Door Opening", "value": "7' 8\" × 8' 5\"", "mono": true },
          { "label": "ISO Spec Reference", "value": "ISO-6346-45G1-HIGH-CUBE-DRY-STANDARD-2026", "mono": true, "copyable": true }
        ]
      }
    ]
  }
}
```

---

### 4.5 `segments` — 2–4 Column Token Breakdown (`SegmentsCardComponent`)

#### Purpose, Ideal Use Cases & Anti-Patterns
- **Purpose**: Visual color-coded token breakdown for structured identifiers, reference numbers, or codes, where every tile is a 1-click copy button accompanied by a plain-English explanation below.
- **Ideal Use Cases**: Default output of `PatternEngine` decoders — House Bills (`7031234567`), IATA Air Waybills (`176-12345675`), ISO 6346 containers (`MSCU1234567`), GitHub/ADO issue references, or structured SKUs.
- **Anti-Patterns**: Never omit `explanation` (required by validator); never use `segments` for arbitrary unstructured key/value attributes (use `facts`); never exceed 4 segments if you expect a single horizontal row (grid caps `--seg-count` at 4).

#### Annotated Visual Wireframe
```text
Desktop (>370px container · 3 segments)
┌────────────────────────────────────────────────────────────────────┐
│ 🧩  House Bill · 7031234567                           [📌]    [▼]  │
│ [Valid ✓]  [Origin: SEA]                                           │
├────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐   │ ← div.segment-grid (role="group")
│ │        7         │  │        03        │  │     1234567      │   │   .seg-value (.font-mono.tabular-nums)
│ │       MODE       │  │     Copied ✓     │  │     SEQUENCE     │   │   On click: .seg-role dims -> .seg-copied-badge (1400ms)
│ │   Ocean Import   │  │   Seattle SEA    │  │    Shipment #    │   │   Tones: blue / amber / green / neutral (--tile-*-*)
│ └──────────────────┘  └──────────────────┘  └──────────────────┘   │
│ ────────────────────────────────────────────────────────────────── │ ← Subtle 1px top divider on .segments-explanation
│ Forwarder-issued House Bill of Lading linking an ocean import      │
│ shipment to a master consolidation.                                │
│ [ ⚡ Fetch Live Data ]                                     gh_cli  │ ← Optional shell .live-fetch-bar (manual liveHttp)
└────────────────────────────────────────────────────────────────────┘

Narrow Container (@container max-width: 370px)
  Multi-segment grids (:not([data-count="1"])) wrap cleanly to 2 equal columns (repeat(2, minmax(0, 1fr))).
```

#### Schema-to-UI Mapping Diagram
```mermaid
flowchart LR
    J1["data.segments[]\n(value, role, meaning, tone)"] --> V1["validateLayoutData (segments)\nMin 1 segment · all 4 fields required\ntone: blue | amber | green | neutral\nvalue/role/meaning indexed in FTS"]
    J2["data.explanation"] --> V2["Required non-empty string\nIndexed in FTS"]
    V1 --> UI1["div.segment-grid (role=group)\nbutton.segment-tile[data-tone]\nClick -> triggerCopy + .seg-copied-badge"]
    V2 --> UI2["p.segments-explanation\n(1px top border divider)"]
```

#### Field, Validation & Search Indexing Reference

| JSON Path | Type | Required | Validator Rule (`layouts.go` / `card.go`) | Indexed in FTS? | Rendered UI Slot |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `data.segments` | `SegmentTile[]` | Yes | Min 1 segment | — | `.segment-grid` (`role="group"`, `aria-label="Decoded segments"`) |
| `data.segments[].value` | `string` | Yes | Non-empty trimmed string | Yes | `.seg-value` (`.font-mono.tabular-nums`, 14px bold) |
| `data.segments[].role` | `string` | Yes | Non-empty trimmed string | Yes | `.seg-role` (10px uppercase; dimmed during `.seg-copied-badge`) |
| `data.segments[].meaning` | `string` | Yes | Non-empty trimmed string | Yes | `.seg-meaning` (11.5px semibold) |
| `data.segments[].tone` | `"blue" \| "amber" \| "green" \| "neutral"` | Yes | Must be in `ValidSegmentTones` | No | `[attr.data-tone]` mapping to `--tile-<tone>-bg/border/val/role` |
| `data.explanation` | `string` | Yes | Non-empty trimmed string | Yes | `p.segments-explanation` below 1px divider |

#### Interaction, Keyboard & Accessibility Contract
- Container uses `role="group"` with `aria-label="Decoded segments"` (zero invalid `role="listitem"` on buttons).
- Every tile is a native `<button type="button" class="segment-tile">` with `[attr.aria-label]="'Copy ' + seg.role + ' ' + seg.value"`.
- Clicking or pressing `Enter`/`Space` copies `seg.value`, applies `.is-copied` (`--chip-green-border` highlight), and overlays `.seg-copied-badge` (`Copied ✓`) centered over `.seg-role` for `1400ms`.
- Hovering highlights with `--glow-border` and `--shadow-card-hover` (zero `filter: brightness`).

#### Valid Copy-Paste JSON Example
```json
{
  "id": "pattern-hbl-example",
  "title": "House Bill · 7031234567",
  "collection": "patterns",
  "layout": "segments",
  "icon": "🧩",
  "chips": [
    { "label": "Valid ✓", "tone": "green" },
    { "label": "Origin: SEA", "tone": "blue" }
  ],
  "data": {
    "segments": [
      { "value": "7", "role": "MODE", "meaning": "Ocean Import", "tone": "blue" },
      { "value": "03", "role": "BRANCH", "meaning": "Seattle SEA", "tone": "amber" },
      { "value": "1234567", "role": "SEQUENCE", "meaning": "Shipment #", "tone": "green" }
    ],
    "explanation": "Forwarder-issued House Bill of Lading linking an ocean import shipment to a master consolidation."
  }
}
```

---

### 4.6 `steps` — N-Step Lifecycle Timeline (`StepsCardComponent`)

#### Purpose, Ideal Use Cases & Anti-Patterns
- **Purpose**: Numbered progression timeline with completed/active visual states, plain-English summary, and optional key takeaway bullets.
- **Ideal Use Cases**: Domain glossary lifecycles (HBL/MBL handoff), incident runbook checklists, onboarding flows, deployment pipelines, or live-hydrated order milestones.
- **Anti-Patterns**: Never omit `summary` or `steps[]` (validator requires both); never set `activeStep` outside `1..len(steps)` (0 or omitted means no step highlighted).

#### Annotated Visual Wireframe
```text
Horizontal Mode (<=4 steps AND container >340px) · .timeline uses var(--card-inner-surface)
┌────────────────────────────────────────────────────────────────────┐
│ 📖  What is a House Bill (HBL)?                               [▼]  │
│ [Step 2/4 · Origin]  [Dictionary]                                  │
├────────────────────────────────────────────────────────────────────┤
│ ┌────────────────────────────────────────────────────────────────┐ │
│ │ (✓)────────── (2)────────── (3)────────── (4)                  │ │ ← Step 1: green ✓ + .visually-hidden
│ │ Booking       Origin        Transit       Release              │ │   Step 2: blue active badge + accent ring
│ │ Quote         HBL issued    Vessel leg    DO & pickup          │ │   Optional .step-caption
│ └────────────────────────────────────────────────────────────────┘ │
│ A House Bill of Lading (HBL) is issued by a freight forwarder to   │ ← .steps-summary
│ the shipper for consolidated cargo moving under a carrier MBL.     │
│   • Links individual cargo lots to the carrier's Master Bill       │ ← .steps-bullets (accent ::marker)
│   • Used by destination customs brokers for entry filing           │
└────────────────────────────────────────────────────────────────────┘

Vertical Stepper Mode (automatically active when steps.length > 4 OR @container max-width: 340px)
┌────────────────────────────────────────┐
│ (✓)  Booking                           │ ← .timeline.is-vertical (20px track + 1fr content)
│  │   Quote confirmed                   │
│ (2)  Origin                            │ ← Vertical 2px .step-line connector
│  │   HBL issued                        │
│ (3)  Transit                           │
│  │   Vessel leg                        │
│ (4)  Release                           │
│      DO & pickup                       │
└────────────────────────────────────────┘
```

#### Schema-to-UI Mapping Diagram
```mermaid
flowchart LR
    J1["data.steps[]\n(label, caption)"] --> V1["validateLayoutData (steps)\nMin 1 step · label required\nlabel & caption indexed in FTS"]
    J2["data.activeStep"] --> V2["Optional int: 0 or 1..len(steps)\nNot indexed in FTS"]
    J3["data.summary · data.bullets[]"] --> V3["summary required\nsummary & bullets indexed in FTS"]
    V1 --> UI1["ol.timeline (.is-vertical if >4 or <=340px)\nli.timeline-step"]
    V2 --> UI2[".completed (✓ + sr-only)\n.active (aria-current=step + accent ring)"]
    V3 --> UI3["p.steps-summary\n+ ul.steps-bullets (accent ::marker)"]
```

#### Field, Validation & Search Indexing Reference

| JSON Path | Type | Required | Validator Rule (`layouts.go` / `card.go`) | Indexed in FTS? | Rendered UI Slot |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `data.steps` | `StepItem[]` | Yes | Min 1 step | — | `<ol class="timeline" aria-label="Process steps">` |
| `data.steps[].label` | `string` | Yes | Non-empty trimmed string | Yes | `.step-label` |
| `data.steps[].caption` | `string` | No | Optional string | Yes | `.step-caption` below label |
| `data.activeStep` | `integer` | No | `0` (none) or `1..len(steps)` | No | Marks `< activeStep` as `.completed` (`✓`) and `=== activeStep` as `.active` (`aria-current="step"`) |
| `data.summary` | `string` | Yes | Non-empty trimmed string | Yes | `p.steps-summary` |
| `data.bullets` | `string[]` | No | Optional string array | Yes | `<ul class="steps-bullets">` with accent `::marker` |

#### Interaction, Keyboard & Accessibility Contract
- Purely informational ordered list (`<ol aria-label="Process steps">`) inside the collapsible shell — zero extraneous tab stops.
- Completed steps render `<span aria-hidden="true">✓</span>` paired with `<span class="visually-hidden">Step N completed</span>` so screen readers announce step number and status.
- Active step carries `aria-current="step"` and a soft `color-mix` accent ring around `.step-badge`.
- Automatically switches from horizontal grid to compact vertical stepper (`.is-vertical`) whenever `steps().length > 4` or `@container (max-width: 340px)`.

#### Valid Copy-Paste JSON Example
```json
{
  "id": "guide-hbl-lifecycle",
  "entityKey": "guide:hbl",
  "title": "What is a House Bill (HBL)?",
  "collection": "dictionary",
  "layout": "steps",
  "icon": "📖",
  "chips": [
    { "label": "Step 2/4 · Origin", "tone": "blue" },
    { "label": "Dictionary", "tone": "neutral" }
  ],
  "data": {
    "steps": [
      { "label": "Booking", "caption": "Quote & space" },
      { "label": "Origin", "caption": "HBL issued" },
      { "label": "Transit", "caption": "Ocean leg" },
      { "label": "Release", "caption": "DO & pickup" }
    ],
    "activeStep": 2,
    "summary": "A House Bill of Lading is issued by a freight forwarder to the shipper for cargo consolidated under a carrier Master Bill.",
    "bullets": [
      "Links individual cargo lots to the carrier's Master Bill of Lading",
      "Used by destination customs brokers for entry filing and freight release"
    ]
  }
}
```

---

### 4.7 `convert` — `Input ⇄ Output` Strip (`ConvertCardComponent`)

#### Purpose, Ideal Use Cases & Anti-Patterns
- **Purpose**: Instant visual highlight of a source-to-target conversion (`Input ⇄ Output`) with 1-click `[Copy]` and clickable equivalent unit pills.
- **Ideal Use Cases**: Built-in `TryConvertQuery` unit & 3D cargo dimensional weight calculations (`100 kg to lbs`, `120x80x100 cm`), static reference conversions, or currency/tariff rate cards.
- **Anti-Patterns**: Never omit `input` or `output` (both required); never use `convert` for multi-row unit lookup matrices (use `table`).

#### Annotated Visual Wireframe
```text
Desktop (>340px container)
┌────────────────────────────────────────────────────────────────────┐
│ ⇄  100 kg = 220.46 lbs                                [📌]    [▼]  │
│ [Weight]  [Instant]                                                │
├────────────────────────────────────────────────────────────────────┤
│ ┌────────────────────────────────────────────────────────────────┐ │ ← .conv-strip (--chip-blue-bg / --chip-blue-border)
│ │ 100 kg   ⇄   220.46 lbs                             [Copied ✓] │ │   .conv-input + .conv-output (.font-mono.tabular-nums)
│ └────────────────────────────────────────────────────────────────┘ │   button.copy-btn (--card-inner-surface; 1400ms Copied ✓)
│ [Kilograms  100 kg ✓]   [Metric Tons  0.10 t]   [Ounces  3527 oz]  │ ← button.equiv-chip (--card-inner-surface; ✓ when copied)
└────────────────────────────────────────────────────────────────────┘

Narrow Container (@container max-width: 340px)
┌────────────────────────────────────────┐
│ 100 kg  ⇄  220.46 lbs                  │ ← .conv-strip wraps cleanly; .conv-output flexes
│                                 [Copy] │ ← button.copy-btn stays right-aligned (margin-inline-start: auto)
└────────────────────────────────────────┘
```

#### Schema-to-UI Mapping Diagram
```mermaid
flowchart LR
    J1["data.input · data.output"] --> V1["validateLayoutData (convert)\nBoth required non-empty\nBoth indexed in FTS"]
    J2["data.equivalents[]\n(label, value)"] --> V2["Optional array\nlabel & value required per item\nBoth indexed in FTS"]
    V1 --> UI1[".conv-strip (--chip-blue-*)\n.conv-input ⇄ .conv-output (.tabular-nums)\nbutton.copy-btn (1400ms Copied ✓)\nShell Enter copies output"]
    V2 --> UI2[".equiv-row\nbutton.equiv-chip (--card-inner-surface)\nClick -> triggerCopy + inline ✓"]
```

#### Field, Validation & Search Indexing Reference

| JSON Path | Type | Required | Validator Rule (`layouts.go` / `card.go`) | Indexed in FTS? | Rendered UI Slot |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `data.input` | `string` | Yes | Non-empty trimmed string | Yes | `.conv-input` (`.font-mono.tabular-nums`) |
| `data.output` | `string` | Yes | Non-empty trimmed string | Yes | `.conv-output` (`.font-mono.tabular-nums`, primary copy target) |
| `data.equivalents` | `ConvertEquivalent[]` | No | Optional array | — | `.equiv-row` flex-wrap list |
| `data.equivalents[].label` | `string` | Yes (in item) | Non-empty trimmed string | Yes | `.eq-label` inside `button.equiv-chip` |
| `data.equivalents[].value` | `string` | Yes (in item) | Non-empty trimmed string | Yes | `.eq-val` (`.font-mono.tabular-nums`, clipboard value) |

#### Interaction, Keyboard & Accessibility Contract
- **Primary `Enter` Shortcut**: When a `convert` card is selected at Level 0, pressing `Enter` (`RolodexCardShellComponent.triggerPrimaryAction`) immediately copies `data.output` to clipboard and records card usage.
- **Primary Copy Button**: `button.copy-btn` carries `[attr.aria-label]="'Copy ' + outputText()"` and toggles `.is-copied` (`Copied ✓`) for `1400ms`.
- **Equivalent Pills**: Each `button.equiv-chip` carries `[attr.aria-label]="'Copy ' + eq.label + ' ' + eq.value"`, copies `eq.value`, turns green (`.is-copied`), and appends `<span class="eq-copied" aria-hidden="true">✓</span>` without hiding label or value readability.
- **Responsive Wrapping**: `@container (max-width: 340px)` allows `.conv-strip` to wrap cleanly with `button.copy-btn` pushed right.

#### Valid Copy-Paste JSON Example
```json
{
  "id": "convert-100kg-lbs",
  "title": "100 kg = 220.46 lbs",
  "collection": "converters",
  "layout": "convert",
  "icon": "⇄",
  "chips": [
    { "label": "Weight", "tone": "blue" },
    { "label": "Instant", "tone": "neutral" }
  ],
  "data": {
    "input": "100 kg",
    "output": "220.46 lbs",
    "equivalents": [
      { "label": "Kilograms", "value": "100 kg" },
      { "label": "Metric Tons", "value": "0.10 t" },
      { "label": "Ounces", "value": "3,527.40 oz" }
    ]
  }
}
```

---

### 4.8 `table` — Sticky Data Table with CSV/MD Export (`TableCardComponent`)

#### Purpose, Ideal Use Cases & Anti-Patterns
- **Purpose**: Scannable 2–4 column reference table capped at ~8 visible rows (`max-block-size: 276px`) with a sticky header, subtle zebra striping, keyboard-scrollable container, and 1-click `[Copy CSV]` / `[Copy MD]` export.
- **Ideal Use Cases**: ISO container size codes, Incoterms comparison matrices, HTTP status/error tables, tariff tiers, or live-hydrated lists of issues/PRs.
- **Anti-Patterns**: Never author `< 2` or `> 4` columns (validator strictly enforces `2..4`); never mismatch row cell counts against `len(columns)` (validator rejects mismatched rows); never put non-HTTP(S) links in `sourceUrl`.

#### Annotated Visual Wireframe
```text
Desktop (2–4 columns · max 8 visible rows · .table-scroll uses var(--card-inner-surface))
┌────────────────────────────────────────────────────────────────────┐
│ 📊  ISO 6346 Size Codes                                       [▼]  │
│ [Reference]                                                        │
├────────────────────────────────────────────────────────────────────┤
│ ┌────────────────────────────────────────────────────────────────┐ │ ← .table-scroll (role="region", tabindex="0", max-block-size: 276px)
│ │ CODE     │ TYPE              │ VOLUME                          │ │ ← Sticky <thead> (--card-inner-header-bg + bottom shadow)
│ ├──────────┼───────────────────┼─────────────────────────────────┤ │
│ │ 22G1     │ 20' Dry           │ 33.2 CBM                        │ │ ← monoColumns [0,2] -> .font-mono.tabular-nums
│ │ 42G1     │ 40' Dry           │ 67.7 CBM                        │ │ ← Even rows: subtle zebra tint; hover: --card-inner-hover-bg
│ │ 45G1     │ 40' High Cube     │ 76.4 CBM                        │ │ ← 4-col tables add overflow-wrap: anywhere safeguard
│ └────────────────────────────────────────────────────────────────┘ │
│ 3 rows · 3 cols                  [Copied ✓] [Copy MD] [Source ↗]   │ ← .row-count (.font-mono.tabular-nums) + 1400ms Copied ✓
└────────────────────────────────────────────────────────────────────┘
```

#### Schema-to-UI Mapping Diagram
```mermaid
flowchart LR
    J1["data.columns[]"] --> V1["validateLayoutData (table)\n2..4 non-empty column headers\nIndexed in FTS"]
    J2["data.rows[][]"] --> V2["Min 1 row · len(row) == len(columns)\nNon-URL cells indexed in FTS"]
    J3["data.monoColumns[]\ndata.sourceUrl"] --> V3["monoColumns in 0..len-1\nsourceUrl http(s) if set\nExcluded from FTS"]
    V1 --> UI1["Sticky thead th (scope=col)\n--card-inner-header-bg + shadow"]
    V2 --> UI2["tbody td (zebra + hover)\nFooter count: R rows · C cols\ntoCsv() / toMarkdown() export"]
    V3 --> UI3["td.font-mono.tabular-nums\nOptional Source ↗ footer button"]
```

#### Field, Validation & Search Indexing Reference

| JSON Path | Type | Required | Validator Rule (`layouts.go` / `card.go`) | Indexed in FTS? | Rendered UI Slot |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `data.columns` | `string[]` | Yes | `2 <= len <= 4`; every header non-empty | Yes | Sticky `<thead><th scope="col">` |
| `data.rows` | `string[][]` | Yes | Min 1 row; every row length must equal `len(columns)` | Yes (cells that are not `http(s)://` URLs) | `<tbody><td>` (even-row zebra + `--card-inner-hover-bg`) |
| `data.monoColumns` | `integer[]` | No | Each index must be in `[0 .. len(columns)-1]` | No | Applies `.font-mono` & `.tabular-nums` to matching `<td>` cells |
| `data.sourceUrl` | `string` | No | If non-empty, valid `http://` or `https://` URL with host | No | Renders `Source ↗` footer button calling `openExternal(src)` |

#### Interaction, Keyboard & Accessibility Contract
- `.table-scroll` carries `role="region"`, `tabindex="0"`, `[attr.aria-label]="node().title + ' table'"`, `scrollbar-width: thin`, and a high-contrast `:focus-visible` ring so keyboard users can scroll overflowed tables with arrow keys.
- Header cells use `<th scope="col">`; 4-column tables (`[data-cols='4']`) enable `overflow-wrap: anywhere` to prevent cramped horizontal blowouts.
- Footer shows `<R> rows · <C> cols` (singular/plural aware, `.font-mono.tabular-nums`) and native buttons:
  - `Copy CSV` (`aria-label="Copy table as CSV"`, RFC 4180 escaping, `1400ms` inline `Copied ✓`, `triggerCopy('CSV', ..., 'csv')`).
  - `Copy MD` (`aria-label="Copy table as Markdown"`, pipe escaping, `1400ms` inline `Copied ✓`, `triggerCopy('Markdown', ..., 'md')`).
  - Optional `Source ↗` (`aria-label="Open table source"`).

#### Valid Copy-Paste JSON Example
```json
{
  "id": "iso-size-table",
  "title": "ISO 6346 Size Codes",
  "collection": "containers",
  "layout": "table",
  "icon": "📊",
  "chips": [
    { "label": "Reference", "tone": "neutral" }
  ],
  "data": {
    "columns": ["Code", "Type", "Volume"],
    "rows": [
      ["22G1", "20' Dry", "33.2 CBM"],
      ["42G1", "40' Dry", "67.7 CBM"],
      ["45G1", "40' High Cube", "76.4 CBM"]
    ],
    "monoColumns": [0, 2],
    "sourceUrl": "https://www.iso.org/standard/83558.html"
  }
}
```

---

### 4.9 `snippet` — Inline `{{var}}` Interpolated Code Block (`SnippetCardComponent`)

#### Purpose, Ideal Use Cases & Anti-Patterns
- **Purpose**: Monospace command, query, or template block with optional inline `{{var}}` input fields that live-interpolate and syntax-highlight values before 1-click `[Copy]`.
- **Ideal Use Cases**: `kubectl` / Docker / Git / SQL / KQL / JQL commands, parameterized curl requests, EDI test templates, or incident message templates.
- **Anti-Patterns**: Never duplicate `vars[].key` (strictly rejected by validator); never omit `data.body`; never use `snippet` for static 1-line copy-only hostnames without variables (use `action-list` or `facts` with `copyable: true`).

#### Annotated Visual Wireframe
```text
Desktop (auto-fit vars-grid minmax(140px, 1fr) · .code-box uses var(--card-inner-surface))
┌────────────────────────────────────────────────────────────────────┐
│ 💻  Tail Pod Logs                                             [▼]  │
│ [Kubernetes]                                                       │
├────────────────────────────────────────────────────────────────────┤
│ NAMESPACE                     POD                                  │ ← .vars-grid (.var-input uses --bg-input + :focus-visible)
│ ┌──────────────────────────┐  ┌──────────────────────────────────┐ │
│ │ staging                  │  │ api-0                            │ │   Typing live-updates .var-token spans in .code-pre
│ └──────────────────────────┘  └──────────────────────────────────┘ │
│ ┌────────────────────────────────────────────────────────────────┐ │ ← .code-box (--card-inner-surface)
│ │ BASH                                        [Reset] [Copied ✓] │ │ ← .code-header (--card-inner-header-bg); [Reset] ONLY when dirty
│ ├────────────────────────────────────────────────────────────────┤ │
│ │ kubectl logs -n [staging] [api-0] --tail=200                   │ │ ← .code-pre (max-block-size: 240px, scrollable)
│ └────────────────────────────────────────────────────────────────┘ │   Filled vars: --chip-blue-* · Empty {{var}}: --chip-amber-*
└────────────────────────────────────────────────────────────────────┘   .code-pre.textContent === renderedBody() (exact!)
```

#### Schema-to-UI Mapping Diagram
```mermaid
flowchart LR
    J1["data.language"] --> V1["Optional string\nIndexed in FTS"]
    J2["data.body"] --> V2["validateLayoutData (snippet)\nRequired non-empty\nIndexed in FTS"]
    J3["data.vars[]\n(key, label, defaultValue)"] --> V3["key & label required\nUnique keys enforced\nlabel indexed in FTS"]
    V1 --> UI1[".code-header .lang-badge\n(defaults to 'text')"]
    V3 --> UI2[".vars-grid input.var-input\nbutton.reset-btn (when isDirty)"]
    V2 --> UI3["pre.code-pre > code\nbodySegments() live spans:\n.var-token.is-filled / .is-empty\nbutton.copy-btn copies renderedBody()"]
```

#### Field, Validation & Search Indexing Reference

| JSON Path | Type | Required | Validator Rule (`layouts.go` / `card.go`) | Indexed in FTS? | Rendered UI Slot |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `data.language` | `string` | No | Optional string | Yes | `.lang-badge` (uppercased; falls back to `text`) |
| `data.body` | `string` | Yes | Non-empty trimmed string; `{{key}}` placeholders supported | Yes | `<pre class="code-pre"><code>` (`max-block-size: 240px`, scrollable) |
| `data.vars` | `SnippetVar[]` | No | Optional array | — | `.vars-grid` (`repeat(auto-fit, minmax(140px, 1fr))`) |
| `data.vars[].key` | `string` | Yes (in var) | Non-empty trimmed string; duplicate keys rejected | No | Matches `{{ key }}` regex `/\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g` |
| `data.vars[].label` | `string` | Yes (in var) | Non-empty trimmed string | Yes | `.var-label` + input `[attr.aria-label]` |
| `data.vars[].defaultValue` | `string` | No | Optional string | No | Initial `varValues` entry, input `placeholder`, and `Reset` target |

#### Interaction, Keyboard & Accessibility Contract
- Every variable input is wrapped in `<label class="var-field">` with explicit `[attr.aria-label]="v.label"` and a full `:focus-visible` outline (`2px solid var(--focus-ring)`, never `outline: none`).
- `bodySegments()` splits `data.body` into exact text + `.var-token.is-filled` (`--chip-blue-*`) / `.var-token.is-empty` (`--chip-amber-*`) spans while guaranteeing `.code-pre.textContent === renderedBody()` with zero extra whitespace or markup drift.
- `button.reset-btn` (`aria-label="Reset snippet variables to defaults"`) renders **only when `isDirty()` is true** (any input differs from `defaultValue`).
- `button.copy-btn` copies `renderedBody()`, displays `Copied ✓` (`.is-copied`) for `1400ms`, and preserves `[attr.aria-label]="'Copy snippet ' + node().title"`.

#### Valid Copy-Paste JSON Example
```json
{
  "id": "snippet-k8s-logs",
  "title": "Tail Pod Logs",
  "collection": "devops",
  "layout": "snippet",
  "icon": "💻",
  "chips": [
    { "label": "Kubernetes", "tone": "blue" }
  ],
  "data": {
    "language": "bash",
    "body": "kubectl logs -n {{namespace}} {{pod}} --tail=200",
    "vars": [
      { "key": "namespace", "label": "Namespace", "defaultValue": "prod" },
      { "key": "pod", "label": "Pod", "defaultValue": "api-0" }
    ]
  }
}
```

---

## 5. Cross-Module Flat-on-Disk Composition (`parentEntityKey` → `entityKey`, Max Depth 2)

Vex never requires duplicating or nesting JSON trees across files. Every module stores cards **flat** in `ModuleManifest.cards[]`. Any card can attach itself under another card—even one defined in a **different module**—by setting `"parentEntityKey"` equal to the parent's `"entityKey"`.

```mermaid
flowchart LR
    subgraph Disk["Separate Flat JSON Modules (~/.vex/modules/)"]
        M1["gateways.json\nL0: entityKey = loc:AMS\nlayout: group"]
        M2["ops-edi.json\nL1: entityKey = svc:ams-edi\nparentEntityKey = loc:AMS\nlayout: action-list"]
        M3["customs-links.json\nL2: parentEntityKey = svc:ams-edi\nlayout: link"]
    end

    subgraph Index["SQLite v3 (internal/indexer/store.go)"]
        Links["entity_links Table\nchild_of: svc:ams-edi -> loc:AMS\nchild_of: link-card -> svc:ams-edi"]
        Guard["Depth & Cycle Guard\nValidateModuleManifest\nRejects cycles & depth > 2"]
    end

    subgraph UI["Query-Time Hydration (CardNode Tree)"]
        L0["L0: Amsterdam Gateway (group · --surface-l0)\n.group-count-pill: 1"]
        L1["L1: AMS EDI Gateway (action-list · --surface-l1)"]
        L2["L2: Dutch Customs AGS Portal (link · --surface-l2 · ↗)"]
        L0 --> L1 --> L2
    end

    M1 --> Links
    M2 --> Links
    M3 --> Links
    Links --> Guard --> L0
```

### Flat-on-Disk Composition Rules
- **Case-Insensitive Matching**: `entity_key` and `parent_entity_key` are normalized to lowercase in SQLite `entity_links` (`relation_type = 'child_of'`).
- **Max Resolved Depth = 2**: `L0` (root) → `L1` (child) → `L2` (grandchild). `ValidateModuleManifest` rejects cycles (`A -> B -> A`), self-references (`entityKey == parentEntityKey`), and chains deeper than 2 (including combined `parentEntityKey` + inline `children[]` depth).
- **Clean Module Deletion**: Removing `ops-edi.json` automatically detaches its `L1` card on hot-reload without touching `gateways.json`.

### Valid Cross-Module Flat-on-Disk Examples (L0 → L1 → L2)

**L0 Root (`gateways.json`)**:
```json
{
  "id": "loc-ams-root",
  "entityKey": "loc:AMS",
  "title": "Amsterdam Schiphol Gateway",
  "collection": "gateways",
  "layout": "group",
  "icon": "🇳🇱",
  "chips": [
    { "label": "NLAMS · AMS", "tone": "mono" },
    { "label": "Europe/Amsterdam", "tone": "blue" }
  ],
  "data": {
    "meta": {
      "ianaTimezone": "Europe/Amsterdam",
      "lat": 52.3105,
      "lon": 4.7683
    }
  }
}
```

**L1 Child (`ops-edi.json`, attaches under `loc:AMS`)**:
```json
{
  "id": "svc-ams-edi-cluster",
  "entityKey": "svc:ams-edi",
  "parentEntityKey": "loc:AMS",
  "title": "AMS EDI Cluster",
  "collection": "ops",
  "layout": "action-list",
  "icon": "🖥️",
  "chips": [
    { "label": "SFTP", "tone": "neutral" },
    { "label": "AS2", "tone": "blue" }
  ],
  "data": {
    "rows": [
      {
        "badge": { "label": "PROD", "tone": "red", "dot": "red" },
        "primary": "edi-eu-ams01.internal:2222",
        "mono": true,
        "subtitle": "Primary customs interchange",
        "actions": [
          { "label": "Copy Host", "type": "copy", "value": "edi-eu-ams01.internal" }
        ]
      }
    ]
  }
}
```

**L2 Grandchild (`customs-links.json`, attaches under `svc:ams-edi`)**:
```json
{
  "id": "ams-customs-ags-link",
  "parentEntityKey": "svc:ams-edi",
  "title": "Dutch Customs AGS Portal",
  "collection": "customs",
  "layout": "link",
  "icon": "🌐",
  "chips": [
    { "label": "PROD", "tone": "red", "dot": "red" }
  ],
  "data": {
    "url": "https://douane.nl/zakelijk"
  }
}
```

---

## 6. PatternRule + `liveHttp` / `liveMcp` Dynamic Hydration

`PatternEngine` (`internal/search/patterns.go`) matches structured user queries with zero hardcoded Go rules—loading exclusively from enabled modules (`ModuleManifest.patterns[]`) and `~/.vex/patterns/*.json`. Matched rules emit a `segments` card (default) enriched locally via SQLite `dataLookups` & `linkRules`, plus optional read-only `liveHttp` GET enrichment or external `liveMcp` tool calls.

```mermaid
sequenceDiagram
    participant U as User (Search HUD)
    participant S as SearchService / PatternEngine
    participant DB as SQLite v3 Store
    participant Shell as RolodexCardShellComponent
    participant HTTP as mcp.LiveHTTPClient (GET + TTL Cache)
    participant MCP as mcp.ClientManager (External MCP)

    U->>S: Query e.g. "acme/vex#42" or "AB#12345"
    S->>S: Normalize -> RE2 Regex -> Optional Checksum
    S->>DB: Resolve dataLookups (fact.Label, meta.key) and linkRules
    alt liveHttp.trigger == "auto"
        S->>HTTP: GET urlTemplate (PathEscape/QueryEscape, <=5000ms, gh/az/env auth)
        HTTP-->>S: JSON payload (or timeout/error)
        S->>S: Project json dot-paths to nested facts/table/steps/link child (or append Live lookup unavailable chip)
    else liveHttp.trigger == "manual" (default)
        S->>S: Attach fetch-live-http action metadata to segments card
    else liveMcp configured & server connected
        S->>MCP: Call serverId/toolName with interpolated arguments
        MCP-->>S: Tool JSON -> nested child card
    end
    S-->>Shell: CardNode (segments + local children)
    opt User clicks "⚡ Fetch Live Data" on manual liveHttp rule
        U->>Shell: Click .live-fetch-btn
        Shell->>S: AppService.FetchPatternLiveHTTP(ruleID, rawQuery)
        S->>HTTP: Read-only GET + TTL cache + auth broker
        HTTP-->>S: JSON response
        S-->>Shell: Hydrated CardNode (nested resultCard appended)
        Shell->>Shell: activeNode.set(hydrated) + isExpanded.set(true)
    end
```

### Strict `liveHttp` Security & Validation Guardrails (`ValidatePatternLiveHTTP`)
- **GET-Only & Strict URL Guard**: `urlTemplate` must resolve to `http://` or `https://` with a non-empty host, zero control/shell characters, and zero embedded URL credentials (`userinfo`). Captures are escaped via `url.PathEscape` / `url.QueryEscape`.
- **Zero Inline Secrets**: `auth` must be `"none"`, `"gh_cli"`, `"az_devops"`, or `"env:VAR_NAME"`. Auth headers (`Authorization`, `Cookie`, `X-API-Key`, etc.) and secret-like header prefixes (`Bearer `, `ghp_`, `sk-`, etc.) are strictly rejected.
- **Bounded Resources**: `timeoutMs` defaults to `1500` (max `5000`); `cacheTtlSec` defaults to `60` (max `86400`); `trigger` defaults to `"manual"` (`"auto" | "manual"`).
- **Strict Projection Layouts**: `resultCard.layout` must be one of **`facts`**, **`table`**, **`steps`**, or **`link`**, projecting `{{json.<dot.path>}}` (supporting dotted keys and array indices) into a nested L1 child card. Any timeout/network failure preserves the local `segments` decode and appends a muted `Live lookup unavailable` chip.

### Valid Copy-Paste `liveHttp` Configuration Example
```json
{
  "liveHttp": {
    "urlTemplate": "https://api.github.com/repos/{{owner}}/{{repo}}/issues/{{num}}",
    "trigger": "manual",
    "timeoutMs": 1500,
    "cacheTtlSec": 60,
    "auth": "gh_cli",
    "headers": {
      "Accept": "application/vnd.github+json"
    },
    "resultCard": {
      "layout": "facts",
      "title": "{{json.title}}",
      "icon": "🐙",
      "defaultExpanded": true,
      "summary": "Opened by @{{json.user.login}}",
      "facts": [
        { "label": "State", "value": "{{json.state}}" },
        { "label": "Issue URL", "value": "{{json.html_url}}", "mono": true, "copyable": true }
      ]
    }
  }
}
```
