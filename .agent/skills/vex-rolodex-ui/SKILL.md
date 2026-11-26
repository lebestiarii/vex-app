---
name: vex-rolodex-ui
description: Authoritative UI design system, two-window (Search HUD + Native Vex Studio) contract, 9-layout component rules, position-aware anchoring, keyboard accessibility, and Angular 22 (Zoneless + Signals) guide for Vex (Light/Dark Mode).
---

# Vex — Two-Window HUD & Vex Studio UI System (Angular 22 + Light/Dark Mode)

Use this skill whenever building, styling, or modifying Angular components, windows, cards, or keyboard/accessibility flows in `frontend/`.

## 1. Two-Window Desktop Architecture (No In-HUD Settings Modals)
Vex renders two distinct desktop windows from the same Angular 22 bundle and Go/Wails v3 backend:

1. **Search HUD Window (Daily Driver — `/`):**
   - **Frameless & transparent**, hidden from Dock/Taskbar, auto-hides on `Escape` (when query is empty) or window blur **unless `Stay Awake (☕)` is active**.
   - **Width Presets (`uiSize`):** `460` (Compact) · `480` (**Default**) · `560` (Comfy) · `620` (Wide), persisted in Go `UserPrefs` (`~/.vex/config.json`) with `localStorage` fallback.
   - **Zero Modal Resize Choreography:** Never auto-expand or shrink the Search HUD to `620×620` for management views; never wrap Modules or Patterns inside in-HUD `<dialog>` modals (use the compact `[⚙]` quick-settings popover with quick toggles, a compact `Modules / Patterns / Cards` index summary strip, and **Open Vex Studio ↗** at the bottom to launch the native **Vex Studio** window).
2. **Vex Studio Window (Management & Authoring — `/studio` or `?window=studio`):**
   - **Real native OS window** (standard macOS traffic lights / Windows min-max-close rendered natively by Wails v3 — **NEVER** render fake OS chrome or `⌘`/`⌥`/`Win` glyphs inside Angular components).
   - Visible in Taskbar/`Alt+Tab`/`Cmd+Tab` while open, freely resizable (`920×680` default, `720×540` min), stays open on blur, and opens **front and center** on the active monitor (single-instance; re-focuses if already open). While Vex Studio is focused, a Stay-Awake Search HUD yields `AlwaysOnTop` so the HUD never covers Studio, automatically restoring `AlwaysOnTop` on Studio blur/close.
   - Houses **Modules & MCP** (Installed Modules vs. Starter Catalog + live MCP status + `[Copy Client JSON]`), **Pattern Rules** (top Live Test bar, Enabled toggle, example/entity chips, `Live GET`/`Live MCP` badges, collapsible `Edit JSON`), **Create / Author** (new cards, modules, patterns), and **Preferences** (HUD Style, Width, Bottom Cascade Direction, Theme, Animations, Launch at Login, Stay Awake default).
   - Syncs preference/data changes to the Search HUD live via Wails v3 events.

---

## 2. Search HUD Header & Dual Presentation Styles

### Search HUD Header (`[Search [✕]] [☕] [⚙]`)
- **No `+` button** in the Search HUD (creation lives in Vex Studio).
- **Search Input (`flex: 1`):** Left search icon + input; inside far-right `[✕]` clear button rendered **only** when `query().length > 0`.
- **`[☕]` Stay Awake Toggle (`28×28px` borderless ghost button):** Directly left of `⚙`, wired to Go `SetStayAwake`/`GetStayAwake` (keeps the Search HUD pinned open on blur and toggles `window.SetAlwaysOnTop(enabled)`, wrapped in `application.InvokeAsync` on macOS — **not** OS sleep prevention). Uses `aria-pressed` and tooltip `"Stay Awake: keep Vex open on top"` — muted outline when off, subtle warm amber pill tint when active. Also supports local `Ctrl+Shift+P` when the HUD has focus.
- **`[⚙]` Quick Settings Popover (`28×28px` borderless ghost button):** Opens an animated quick-settings popover with quick toggles for HUD Style, Theme, Animations, and UI Size, followed by a compact `Modules / Patterns / Cards` count strip and **`Open Vex Studio ↗`** at the bottom (pops upward on `data-anchor="bottom"`).

### User-Selectable HUD Styles (`hudStyle`: `"classic"` | `"floating-deck"`)
1. **`"classic"`:** Unified boxed Rolodex container (`max-height: 680px` internal scroll, Light/Dark canvas surface, compact `26px` bottom status bar).
2. **`"floating-deck"` (Minimal Floating Search Bar + Expandable Notification Stack):**
   - Detached floating search bar with transparent gaps separating it from cards (no enclosing box, no footer bar, and hidden scrollbar in `.frame-scroll.is-floating` while preserving wheel/trackpad/keyboard scroll).
   - **Empty Query (Resting Deck):** Pinned + Recent cards tuck tightly behind Card #1 (measured dynamically via `--deck-card-h`, `9px` peeks at `scale(0.955)` / `scale(0.91)`). Hovering, scrolling, pressing `ArrowDown`, or `Tab`/`Shift+Tab` focusing into the deck smoothly fans cards out (`280ms` spring + `--deck-i` stagger) into separated full-width cards (`gap: 8px`); moving the pointer off the deck smoothly glides them back into the peeking stack (`180ms` anti-flicker delay, delaying downward OS window shrink by `270ms` so the glide never clips) while remembering expanded card state (`[stowed]`) to auto-restore on re-hover.
   - **Stay Awake (`☕`) Active-Search Idle Stow:** During an active search with `Stay Awake` enabled, leaving the HUD and working in another window for `7s` smoothly stows expanded cards and tucks the results into the 3-card peeking stack with the last-hovered/focused card promoted to the top; hovering or focusing back immediately fans the full ranked list out and restores remembered expanded cards.
   - **Active Query:** Immediately renders matches as separated, detached full-width floating cards (`gap: 8px`). Adaptive multi-module scope pills (`2+` modules) float in the gap with **100% opaque** high-contrast surfaces (`--floating-pill-bg` / `--floating-pill-active-bg`) so desktop/terminal text never bleeds through.
   - **Shadow-Bleed Guard:** Scrollable detached card lists must use generous inner padding paired with matching negative margins (`padding: 4px 18px 24px 18px; margin: -4px -18px -24px -18px`) inside a Wails window with `>=20px` transparent buffer so drop shadows never clip.

---

## 3. Screen- & Position-Aware Anchoring & Motion Rules
- **Anchor Modes (`data-anchor="top" | "bottom"`):**
  - **Top Tray / Global Hotkey (`data-anchor="top"`):** Search bar at top; cards cascade **downward**.
  - **Bottom Tray (`data-anchor="bottom"`):** Search bar anchored at bottom closest to the tray. Respects persisted `bottomCascadeDirection`:
    - **`"up"` (Default):** Card #1 sits immediately above the search bar; Cards #2, #3 stack upward above it.
    - **`"down"`:** Search bar stays anchored at the bottom while the card stack above reads top-to-bottom (Card #1 at top → #2 → #3 closest to search bar).
  - **Inner Card Invariant:** Content inside any expanded card (`L0 → L1 → L2`) **always** reads and unfolds top-to-bottom regardless of anchor or cascade direction.
- **Restrained Tactile Motion, Focus Glow & Reduced Motion:**
  - Zero hover shine and zero passive 3D mouse-tilt. Theme-aware soft focus glow (`--glow-border` / `--glow-shadow`) unifies hover, selection, and keyboard focus on L0 cards (suppressed during `.is-scrolling`).
  - L0 `:hover`/`:active` are isolated via `:not(:has(...))` so interacting with nested cards, pins, or inner buttons/links never squishes L0; nested `L1`/`L2` cards get a local pop jiggle (`.is-nested-pop`) on expand, inner clickable buttons/pills get a local spring pop-back (`scale(0.93) → 1.025`), and HUD width preset changes play `@keyframes vex-jelly-resize`.
  - Animated `grid-template-rows` expand (`180ms` grounded L0 / `210ms` spring L1–L2) and smooth `140ms` animated collapse (`bodyMounted` + `[attr.inert]`).
  - When `[data-motion="off"]` or `prefers-reduced-motion: reduce` is active, disable all transitions, jelly/pop animations, and fanning, and render Floating Deck cards cleanly unstacked.

---

## 4. Non-Negotiable Card Geometry & 9 Canonical Layouts
- **Light & Dark Mode:** `[data-theme="light"]` / `[data-theme="dark"]` (`<meta name="color-scheme" content="light dark">`).
- **Zero Accordion Tree Lines & Depth-Aware Inner Surfaces:** Never render `border-left` rails or indentation. Nested children span **100% width** in `.nested-stack` (`gap: 8px`), communicating depth `0 → 1 → 2` strictly via alternating inset surfaces (`--surface-l0`, `--surface-l1`, `--surface-l2`) and depth-aware `--card-inner-surface` (`L0`/`L2` → `--surface-l1`; `L1` → `--surface-l0`) plus `--card-inner-header-bg`, `--card-inner-hover-bg`, `--tile-neutral-*`, and `.tabular-nums` (`frontend/src/styles.css`).
- **Shell Controls (`RolodexCardShellComponent`) & Shared Feedback (`BaseCardTemplate<T>`):**
  - **Leaf Container Query Slot**: `.leaf-slot` sets `container-type: inline-size` so every template adapts cleanly across `460–620px` and nested depths.
  - **Group Child Count**: `group` cards with resolved children render `.group-count-pill` next to the chevron.
  - **Inline Copy Feedback**: `BaseCardTemplate.isCopied(key)` + `triggerCopy(label, value, feedbackKey?)` provides `1400ms` inline `Copied ✓` (`.is-copied` green tokens) with `DestroyRef` timer cleanup while keeping `aria-label` intact.
  - **Pin (subdued line-art SVG)**: Level 0 only (max 3 pins); muted outline when unpinned, `--chip-blue-bg` / `--chip-blue-border` / `--chip-blue-text` pill highlight with subtle tint fill when pinned (including on `link` cards).
  - **Expand Chevron (`▸` / `▼`)**: Omit if the card has neither leaf body nor `children[]` (zero empty accordions).
  - **`link` Layout**: Omit chevron; whole card is clickable via a native `<button type="button">` with top-right `↗` and a sibling native Pin `<button type="button">` (zero nested interactive controls).
- **9 Registered Layouts (`CardTemplateRegistry`, extending `BaseCardTemplate<T>` — see `docs/TEMPLATE_BLUEPRINTS.md` for full wireframes & schema maps):**
  1. `group` — Header-only container with `.group-count-pill`; renders only nested `children[]`.
  2. `link` — Single-Button card (`↗`); fallback `button.link-fallback-btn` displays extracted hostname chip + truncated URL + full URL tooltip.
  3. `action-list` — Full-width `--card-inner-surface` rows with stoplight badges, `@container (max-width: 359px)` vertical stack, crisp hover contrast (no `filter:brightness`), and inline `Copied ✓`.
  4. `facts` — Optional WAI-ARIA `views[]` tab switcher (`ArrowLeft`/`ArrowRight`/`Home`/`End`, `role="tabpanel"`) + read-only 2-col grid (1-col at `≤320px`, `.is-wide` auto-span for `>36` chars or multiline); `[Copy]` with inline `Copied ✓` rendered **only** when `fact.copyable === true`.
  5. `segments` — Equal-width Blue/Amber/Green/Neutral click-to-copy `<button>` tiles inside `role="group"` (`@container` 2-col wrap `≤370px`, inline `.seg-copied-badge`) + explanation below 1px divider + nested children.
  6. `steps` — N-step timeline (`--card-inner-surface`, completed `✓` + `.visually-hidden`, active accent ring, automatic `.is-vertical` stepper when `>4` steps or `≤340px`) + summary + bullets.
  7. `convert` — `Input ⇄ Output` strip (`@container` wrap `≤340px`) + `[Copy]` + clickable equivalent pills with inline `Copied ✓`.
  8. `table` — Keyboard-scrollable (`tabindex="0"`) sticky header (`--card-inner-header-bg`, 2–4 cols, ≤8 visible rows), optional mono/tabular-nums columns, `R rows · C cols` footer, and `[Copy CSV]` / `[Copy MD]` with inline `Copied ✓`.
  9. `snippet` — Compact inline `{{var}}` inputs (`:focus-visible`) + live `.var-token.is-filled`/`.is-empty` highlighted scrollable monospace block (`exact .code-pre.textContent`) + dirty-only `[Reset]` + 1-click `[Copy]` with inline `Copied ✓`.
- **Empty State:** Pinned (max 3) + Recent (max 6 via `listRecentCards()`); record usage via `recordCardUsed(id)` on expand, open, or copy.

---

## 5. Accessibility, Tab Order, Spacebar Toggle & Reverse Tab
- **Semantic HTML Only:** All interactive controls use native `<input>`, `<button type="button">`, or `<a>` with **zero positive `tabindex`** values, zero `outline: none` on inputs, and high-contrast `:focus-visible` rings in both Light and Dark mode.
- **ARIA & Live Regions:**
  - Collapsible card headers: `aria-expanded` + `aria-controls`.
  - Toggle buttons (`☕`, scope pills): `aria-pressed`.
  - `facts` views switcher: WAI-ARIA `role="tablist"` / `role="tab"` (roving `tabindex`, `ArrowLeft`/`ArrowRight`/`Home`/`End`) + `role="tabpanel"`.
  - `table` scroll viewport: `role="region"` + `tabindex="0"` for keyboard scrolling.
  - Result count and toast announcements: `aria-live="polite"`.
- **Logical Tab Order & Reverse Tab (`Shift+Tab`):**
  - `Search Input` → `[✕]` (when visible) → `[☕]` → `[⚙]` → `Scope Pills` (when visible) → `Card #1 Header` → (expanded card actions/children) → `Card #2 Header` → …
  - `Shift+Tab` traverses cleanly in reverse across all styles and anchor orientations, auto-fanning a resting Floating Deck if focus enters it, and wraps circularly inside the Search HUD so focus never leaks into invisible WebView chrome.
- **Spacebar Container Toggle:** When focus is on any collapsible card header (`L0`, `L1`, or `L2`), pressing `Space` (`e.preventDefault()`) toggles expand/collapse **while keeping focus on that header** (pressing `Space` again without tabbing forward collapses it; `Tab` moves into revealed controls). `Space` inside text inputs types literal spaces normally.
- **Quick Keys:** `ArrowUp`/`ArrowDown` moves L0 selection, `Enter` triggers primary action, `Escape` clears query first and hides HUD on second press.

---

## 6. Angular 22 & Verification Commands
- Standalone components, `ChangeDetectionStrategy.OnPush`, Signals, `linkedSignal`, explicit `[ngModel]` + `(ngModelChange)` (offline Vitest suite: 55 tests across 8 spec files).
- **macOS:** `cd frontend && /opt/homebrew/Cellar/deno/2.9.8/bin/deno task typecheck && /opt/homebrew/Cellar/deno/2.9.8/bin/deno task test && /opt/homebrew/Cellar/deno/2.9.8/bin/deno task build`
- **Windows:** `cd frontend; deno task typecheck; deno task test; deno task build`
