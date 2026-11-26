import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  HostListener,
  inject,
  OnInit,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RolodexCardShellComponent } from './components/rolodex-card-shell.component';
import { StudioShellComponent } from './components/studio-shell.component';
import { ToastRegionComponent } from './components/toast-region.component';
import {
  CardNode,
  HUDAnchorMode,
  HUDStyle,
  StudioSection,
  ThemePreference,
  UISizePreset,
  UserPrefs,
} from './models/card-node.model';
import { MAX_PINS, RolodexStateService, UI_SIZE_PRESETS } from './services/rolodex-state.service';
import { VexBridgeService } from './services/vex-bridge.service';

export interface ScopePill {
  key: string;
  label: string;
  count: number;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

const WINDOW_PADDING_PX = 20;
const DECK_COLLAPSE_DELAY_MS = 180;
const ACTIVE_SEARCH_IDLE_STOW_MS = 7000;
const WINDOW_SHRINK_SETTLE_MS = 270;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormsModule,
    RolodexCardShellComponent,
    StudioShellComponent,
    ToastRegionComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (isStudioWindow()) {
      <app-studio-shell />
    } @else {
      <div class="widget-viewport" (click)="onViewportBackdropClick($event)">
        <div
          class="widget-frame"
          #widgetFrameEl
          [class.is-jelly-resize]="resizeJelly()"
          [attr.data-hud-style]="state.hudStyle()"
          [attr.data-anchor]="effectiveAnchor()"
          [attr.data-cascade]="state.bottomCascadeDirection()"
          [style.width.px]="activeShellWidth()"
          (mouseenter)="onHudPointerEnter()"
          (mouseleave)="onHudPointerLeave()"
          (focusin)="onHudFocusIn()"
        >
          <header class="frame-header">
            <h1 class="visually-hidden">Vex</h1>

            <div class="search-row">
              <label for="rolodex-search" class="visually-hidden">
                Search cards, modules, patterns, or unit conversions
              </label>
              <div class="search-field">
                <svg class="search-icon" viewBox="0 0 20 20" aria-hidden="true">
                  <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="1.8" />
                  <line x1="13.6" y1="13.6" x2="17.5" y2="17.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                </svg>
                <input
                  #searchInputEl
                  id="rolodex-search"
                  type="search"
                  class="search-input"
                  autocomplete="off"
                  spellcheck="false"
                  placeholder="Search cards, patterns, conversions…"
                  [ngModel]="query()"
                  (ngModelChange)="onQueryChange($event)"
                />
                @if (query().length > 0) {
                  <button
                    type="button"
                    class="input-clear-btn"
                    (click)="clearQuery()"
                    aria-label="Clear search"
                    title="Clear search (Esc)"
                  >
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path
                        d="M4.5 4.5 11.5 11.5M11.5 4.5 4.5 11.5"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.6"
                        stroke-linecap="round"
                      />
                    </svg>
                  </button>
                }
              </div>

              <div class="header-actions">
                <button
                  type="button"
                  class="ghost-icon-btn stay-awake-btn"
                  [class.is-active]="state.stayAwake()"
                  [attr.aria-pressed]="state.stayAwake()"
                  aria-label="Stay Awake: keep Vex open on top"
                  title="Stay Awake: keep Vex open on top"
                  (click)="toggleStayAwake()"
                >
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path
                      d="M3 6.5h7.5v3.4a3.2 3.2 0 0 1-3.2 3.2H6.2A3.2 3.2 0 0 1 3 9.9V6.5Z"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.35"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M10.5 7.4h1.3a1.55 1.55 0 0 1 0 3.1h-1.3"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.35"
                      stroke-linecap="round"
                    />
                    <path
                      d="M5.4 4.2c0-.7.5-1 .5-1.6M8.1 4.2c0-.7.5-1 .5-1.6"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.2"
                      stroke-linecap="round"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  class="ghost-icon-btn studio-btn"
                  [class.is-active]="settingsOpen()"
                  aria-label="Settings"
                  aria-haspopup="dialog"
                  [attr.aria-expanded]="settingsOpen()"
                  title="Quick settings & Vex Studio"
                  (click)="toggleSettingsMenu($event)"
                >
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <circle cx="8" cy="8" r="2.2" fill="none" stroke="currentColor" stroke-width="1.4" />
                    <path
                      d="M8 2.2v1.3M8 12.5v1.3M2.2 8h1.3M12.5 8h1.3M3.9 3.9l.95.95M11.15 11.15l.95.95M12.1 3.9l-.95.95M4.85 11.15l-.95.95"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.4"
                      stroke-linecap="round"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div
              class="settings-popover"
              [class.is-open]="settingsOpen()"
              [attr.aria-hidden]="!settingsOpen()"
              [attr.inert]="!settingsOpen() ? '' : null"
              role="dialog"
              aria-label="Quick settings"
              (click)="$event.stopPropagation()"
            >
              <div class="popover-section">
                <button
                  type="button"
                  class="studio-launch-btn"
                  (click)="openStudioFromMenu('preferences')"
                >
                  <span class="studio-launch-copy">
                    <span class="studio-launch-title">Open Vex Studio</span>
                    <span class="studio-launch-sub">Modules, patterns, create &amp; full settings</span>
                  </span>
                  <span class="studio-launch-arrow" aria-hidden="true">↗</span>
                </button>

                <div class="popover-quick-links">
                  <button
                    type="button"
                    class="settings-item"
                    (click)="openStudioFromMenu('modules')"
                  >
                    <span>Modules &amp; MCP</span>
                    <span class="settings-count-badge font-mono">{{ installedModulesCount() }}</span>
                  </button>
                  <button
                    type="button"
                    class="settings-item"
                    (click)="openStudioFromMenu('patterns')"
                  >
                    <span>Pattern Rules</span>
                    <span class="settings-count-badge font-mono">{{ activePatternRulesCount() }}</span>
                  </button>
                </div>
              </div>

              <div class="settings-divider" role="separator"></div>

              <div class="popover-section">
                <div class="popover-section-label">HUD Style</div>
                <div class="segmented-control style-control" role="radiogroup" aria-label="HUD Style">
                  <button
                    type="button"
                    role="radio"
                    class="seg-btn"
                    [class.is-active]="state.hudStyle() === 'classic'"
                    [attr.aria-checked]="state.hudStyle() === 'classic'"
                    (click)="selectHUDStyle('classic')"
                  >
                    Classic
                  </button>
                  <button
                    type="button"
                    role="radio"
                    class="seg-btn"
                    [class.is-active]="state.hudStyle() === 'floating-deck'"
                    [attr.aria-checked]="state.hudStyle() === 'floating-deck'"
                    (click)="selectHUDStyle('floating-deck')"
                  >
                    Floating Deck
                  </button>
                </div>
              </div>

              <div class="settings-divider" role="separator"></div>

              <div class="popover-section">
                <div class="popover-section-label">Appearance</div>
                <div class="setting-row">
                  <span class="setting-row-label">Theme</span>
                  <div class="segmented-control theme-control" role="radiogroup" aria-label="Theme">
                    @for (opt of themeOptions; track opt.value) {
                      <button
                        type="button"
                        role="radio"
                        class="seg-btn"
                        [class.is-active]="state.themePreference() === opt.value"
                        [attr.aria-checked]="state.themePreference() === opt.value"
                        (click)="selectTheme(opt.value)"
                      >
                        {{ opt.label }}
                      </button>
                    }
                  </div>
                </div>
                <div class="setting-row">
                  <span class="setting-row-label">Animations</span>
                  <div class="segmented-control motion-control" role="radiogroup" aria-label="Animations">
                    <button
                      type="button"
                      role="radio"
                      class="seg-btn"
                      [class.is-active]="state.animationsEnabled()"
                      [attr.aria-checked]="state.animationsEnabled()"
                      (click)="selectAnimations(true)"
                    >
                      On
                    </button>
                    <button
                      type="button"
                      role="radio"
                      class="seg-btn"
                      [class.is-active]="!state.animationsEnabled()"
                      [attr.aria-checked]="!state.animationsEnabled()"
                      (click)="selectAnimations(false)"
                    >
                      Off
                    </button>
                  </div>
                </div>
              </div>

              <div class="settings-divider" role="separator"></div>

              <div class="popover-section">
                <div class="popover-section-label">UI Size</div>
                <div class="segmented-control size-control" role="radiogroup" aria-label="UI Size">
                  @for (preset of uiSizeOptions; track preset.size) {
                    <button
                      type="button"
                      role="radio"
                      class="seg-btn"
                      [class.is-active]="state.uiSize() === preset.size"
                      [attr.aria-checked]="state.uiSize() === preset.size"
                      [title]="preset.label"
                      (click)="selectUISize(preset.size)"
                    >
                      {{ preset.size }}
                    </button>
                  }
                </div>
              </div>
            </div>

            @if (state.hudStyle() === 'classic') {
              <div class="scope-strip-wrap" [class.is-open]="showScopePills()">
                <div class="scope-strip-inner">
                  @if (showScopePills()) {
                    <div class="scope-strip" role="group" aria-label="Filter by module">
                      <button
                        type="button"
                        class="scope-pill"
                        [class.is-active]="activeScope() === 'all'"
                        [attr.aria-pressed]="activeScope() === 'all'"
                        (click)="selectScope('all')"
                      >
                        All ({{ orderedSearchCards().length }})
                      </button>
                      @for (scope of matchedScopes(); track scope.key) {
                        <button
                          type="button"
                          class="scope-pill"
                          [class.is-active]="activeScope() === scope.key"
                          [attr.aria-pressed]="activeScope() === scope.key"
                          (click)="selectScope(scope.key)"
                        >
                          {{ scope.label }} ({{ scope.count }})
                        </button>
                      }
                    </div>
                  }
                </div>
              </div>
            }
          </header>

          @if (state.hudStyle() === 'floating-deck' && showScopePills()) {
            <div class="floating-scope-row" role="group" aria-label="Filter by module">
              <button
                type="button"
                class="scope-pill floating-scope-pill"
                [class.is-active]="activeScope() === 'all'"
                [attr.aria-pressed]="activeScope() === 'all'"
                (click)="selectScope('all')"
              >
                All ({{ orderedSearchCards().length }})
              </button>
              @for (scope of matchedScopes(); track scope.key) {
                <button
                  type="button"
                  class="scope-pill floating-scope-pill"
                  [class.is-active]="activeScope() === scope.key"
                  [attr.aria-pressed]="activeScope() === scope.key"
                  (click)="selectScope(scope.key)"
                >
                  {{ scope.label }} ({{ scope.count }})
                </button>
              }
            </div>
          }

          <div class="visually-hidden" aria-live="polite" aria-atomic="true">
            {{ resultCountAnnouncement() }}
          </div>

          <main
            class="frame-scroll rolodex-list"
            [class.is-loading]="loading()"
            [class.is-floating]="state.hudStyle() === 'floating-deck'"
            #rolodexListEl
            id="rolodex-main"
            (wheel)="onListWheel()"
          >
            @if (isEmptyQuery()) {
              @if (pinnedEmptyCards().length > 0 || recentEmptyCards().length > 0) {
                @if (state.hudStyle() === 'floating-deck') {
                  <section
                    class="floating-deck-stack"
                    #deckStackEl
                    [class.is-tucked]="isDeckTucked()"
                    [class.is-fanned]="!isDeckTucked()"
                    [style.--deck-card-h.px]="deckCardHeight()"
                    aria-label="Pinned and recent cards"
                    (mouseenter)="onDeckPointerEnter()"
                    (mouseleave)="onDeckPointerLeave()"
                    (focusin)="fanDeck()"
                  >
                    @for (card of visibleCards(); track card.id) {
                      <div
                        class="deck-item"
                        [style.--deck-i]="$index"
                        [attr.data-deck-index]="$index"
                        [class.deck-peek-1]="isDeckTucked() && $index === 1"
                        [class.deck-peek-2]="isDeckTucked() && $index === 2"
                        [class.deck-hidden]="isDeckTucked() && $index >= 3"
                        (mouseenter)="onCardHover(card.id)"
                        (click)="onCardInteract(card.id)"
                      >
                        <app-rolodex-card-shell
                          [node]="card"
                          [depth]="0"
                          [selected]="selectedIndex() === $index"
                          [stowed]="hudStowed()"
                        />
                      </div>
                    }
                  </section>
                } @else {
                  @if (pinnedEmptyCards().length > 0) {
                    <section class="card-section" aria-label="Pinned cards">
                      <div class="section-meta">
                        <span>Pinned ({{ pinnedEmptyCards().length }}/{{ maxPins }})</span>
                      </div>
                      <div class="card-stack">
                        @for (card of pinnedEmptyCards(); track card.id) {
                          <app-rolodex-card-shell
                            [node]="card"
                            [depth]="0"
                            [selected]="selectedIndex() === $index"
                            [stowed]="hudStowed()"
                          />
                        }
                      </div>
                    </section>
                  }

                  @if (recentEmptyCards().length > 0) {
                    <section class="card-section" aria-label="Recent cards">
                      <div class="section-meta">
                        <span>Recent</span>
                        <button
                          type="button"
                          class="section-clear-btn"
                          (click)="clearRecents()"
                          aria-label="Clear recent cards"
                        >
                          Clear
                        </button>
                      </div>
                      <div class="card-stack">
                        @for (card of recentEmptyCards(); track card.id) {
                          <app-rolodex-card-shell
                            [node]="card"
                            [depth]="0"
                            [selected]="selectedIndex() === pinnedEmptyCards().length + $index"
                            [stowed]="hudStowed()"
                          />
                        }
                      </div>
                    </section>
                  }
                }
              } @else if (totalIndexedCount() > 0) {
                <div class="empty-state ready-state">
                  <div class="empty-icon" aria-hidden="true">🔎</div>
                  <h2 class="empty-title">
                    {{ totalIndexedCount() }} indexed {{ totalIndexedCount() === 1 ? 'card' : 'cards' }} ready
                  </h2>
                  <p class="empty-desc">
                    Type to search cards, decode tracking IDs, or convert units. Cards you expand, open, or copy appear here under Recent.
                  </p>
                </div>
              } @else {
                <div class="empty-state">
                  <div class="empty-icon" aria-hidden="true">🗂️</div>
                  <h2 class="empty-title">No optional modules loaded</h2>
                  <p class="empty-desc">
                    All modules are optional and deletable. Install reference packs in Vex Studio or push cards via MCP.
                  </p>
                  <div class="empty-actions">
                    <button type="button" class="primary-btn" (click)="openStudio('modules')">
                      Open Modules in Studio
                    </button>
                  </div>
                </div>
              }
            } @else if (filteredSearchCards().length > 0) {
              @if (state.hudStyle() === 'floating-deck') {
                <section
                  class="floating-deck-stack"
                  #searchDeckStackEl
                  [class.is-tucked]="isSearchDeckTucked()"
                  [class.is-fanned]="!isSearchDeckTucked()"
                  [style.--deck-card-h.px]="deckCardHeight()"
                  aria-label="Search results"
                  (mouseenter)="onSearchDeckPointerEnter()"
                  (focusin)="onSearchDeckPointerEnter()"
                >
                  @for (card of displayedSearchCards(); track card.id) {
                    <div
                      class="deck-item"
                      [style.--deck-i]="$index"
                      [attr.data-deck-index]="$index"
                      [class.deck-peek-1]="isSearchDeckTucked() && $index === 1"
                      [class.deck-peek-2]="isSearchDeckTucked() && $index === 2"
                      [class.deck-hidden]="isSearchDeckTucked() && $index >= 3"
                      (mouseenter)="onCardHover(card.id)"
                      (click)="onCardInteract(card.id)"
                    >
                      <app-rolodex-card-shell
                        [node]="card"
                        [depth]="0"
                        [selected]="isCardSelected(card.id, $index)"
                        [autoExpand]="filteredSearchCards().length === 1"
                        [stowed]="hudStowed()"
                      />
                    </div>
                  }
                </section>
              } @else {
                <div class="card-stack">
                  @for (card of filteredSearchCards(); track card.id) {
                    <div (mouseenter)="onCardHover(card.id)" (click)="onCardInteract(card.id)">
                      <app-rolodex-card-shell
                        [node]="card"
                        [depth]="0"
                        [selected]="selectedIndex() === $index"
                        [autoExpand]="filteredSearchCards().length === 1"
                        [stowed]="hudStowed()"
                      />
                    </div>
                  }
                </div>
              }
            } @else {
              <div class="empty-state">
                <div class="empty-icon" aria-hidden="true">🗂️</div>
                <h2 class="empty-title">No matching cards</h2>
                <p class="empty-desc">
                  No indexed cards or active pattern rules matched your query.
                </p>
                <div class="empty-actions">
                  <button type="button" class="primary-btn" (click)="clearQuery()">
                    Reset Search
                  </button>
                  <button type="button" class="primary-btn" (click)="openStudio('modules')">
                    Open Modules in Studio
                  </button>
                </div>
              </div>
            }
          </main>

          @if (state.hudStyle() === 'classic') {
            <footer class="frame-footer" aria-label="Status and keyboard hints">
              <span class="footer-hints">↑↓ Move · Space Toggle · ↵ Open/Copy · Esc Clear</span>
              <span class="footer-count">
                @if (isEmptyQuery()) {
                  {{ totalIndexedCount() }} indexed
                } @else {
                  {{ filteredSearchCards().length }} / {{ filterDenominator() }} shown
                }
              </span>
            </footer>
          }
        </div>
      </div>

      <app-toast-region />
    }
  `,
  styles: [
    `
      .widget-viewport {
        padding: 20px;
        min-height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        background: transparent;
      }

      /* Classic boxed widget frame */
      .widget-frame {
        width: 480px;
        max-width: 100%;
        min-height: 0;
        max-height: 680px;
        display: flex;
        flex-direction: column;
        background: var(--bg-shell);
        border: 1px solid var(--border-l0);
        border-radius: 14px;
        box-shadow: var(--shadow-shell);
        overflow: visible;
        transition: width 220ms cubic-bezier(0.22, 1, 0.36, 1);
      }

      /* Bottom-anchor flips search bar to the bottom edge closest to taskbar */
      .widget-frame[data-anchor='bottom'] {
        flex-direction: column-reverse;
      }

      .widget-frame[data-anchor='bottom'] .frame-header {
        border-bottom: 0;
        border-top: 1px solid var(--border-divider);
        border-radius: 0 0 13px 13px;
      }

      .widget-frame[data-anchor='bottom'] .frame-footer {
        border-top: 0;
        border-bottom: 1px solid var(--border-divider);
        border-radius: 13px 13px 0 0;
      }

      /* Bottom-anchor + Cascade Up: Card #1 closest above search bar, stacking upward */
      .widget-frame[data-anchor='bottom'][data-cascade='up'] .frame-scroll {
        justify-content: flex-end;
      }

      .widget-frame[data-anchor='bottom'][data-cascade='up'] .card-stack,
      .widget-frame[data-anchor='bottom'][data-cascade='up'] .floating-deck-stack.is-fanned {
        flex-direction: column-reverse;
      }

      /* Floating Notification Stack ("floating-deck") mode: zero outer box, zero footer */
      .widget-frame[data-hud-style='floating-deck'] {
        background: transparent;
        border: 0;
        border-radius: 0;
        box-shadow: none;
        gap: 10px;
      }

      .widget-frame[data-hud-style='floating-deck'] .frame-header {
        padding: 10px;
        border: 1px solid var(--border-l0);
        border-radius: 14px;
        background: var(--surface-l0);
        box-shadow: var(--shadow-floating);
      }

      .frame-header {
        position: relative;
        padding: 10px 10px 9px;
        border-bottom: 1px solid var(--border-divider);
        border-radius: 13px 13px 0 0;
        background: var(--surface-l0);
        display: flex;
        flex-direction: column;
        gap: 0;
        flex-shrink: 0;
        --wails-draggable: drag;
      }

      .frame-header input,
      .frame-header button {
        --wails-draggable: no-drag;
      }

      .search-row {
        display: flex;
        align-items: center;
        gap: 5px;
      }

      .search-field {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 7px;
        padding: 0 7px 0 10px;
        min-block-size: 36px;
        border-radius: 9px;
        border: 1px solid var(--border-l0);
        background: var(--bg-input);
        transition: border-color 140ms ease;
      }

      .search-field:focus-within {
        border-color: var(--accent);
      }

      .search-icon {
        width: 15px;
        height: 15px;
        color: var(--text-muted);
        flex-shrink: 0;
      }

      .search-input {
        flex: 1;
        min-width: 0;
        border: 0;
        background: transparent;
        font-size: 13.5px;
        color: var(--text-primary);
        outline: none;
      }

      .search-input:focus-visible {
        outline: none;
      }

      .search-input::placeholder {
        color: var(--text-muted);
      }

      .search-input::-webkit-search-cancel-button {
        -webkit-appearance: none;
        appearance: none;
      }

      .input-clear-btn {
        width: 24px;
        height: 24px;
        padding: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        border: 0;
        background: transparent;
        color: var(--text-muted);
        cursor: pointer;
        flex-shrink: 0;
        transition: background-color 120ms ease, color 120ms ease;
      }

      .input-clear-btn:hover {
        background: var(--bg-subtle);
        color: var(--text-primary);
      }

      .input-clear-btn svg {
        width: 13px;
        height: 13px;
      }

      .header-actions {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        flex-shrink: 0;
      }

      .ghost-icon-btn {
        width: 28px;
        height: 28px;
        padding: 0;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--text-muted);
        cursor: pointer;
        transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
      }

      .ghost-icon-btn svg {
        width: 15px;
        height: 15px;
      }

      .ghost-icon-btn:hover,
      .ghost-icon-btn.is-active {
        background: var(--bg-subtle);
        color: var(--text-primary);
      }

      .stay-awake-btn.is-active,
      .stay-awake-btn[aria-pressed='true'] {
        background: var(--chip-amber-bg);
        border-color: var(--chip-amber-border);
        color: var(--stay-awake-ink);
      }

      /* Animated Quick-Settings Popover anchored to gear button */
      .settings-popover {
        position: absolute;
        top: calc(100% + 6px);
        inset-inline-end: 0;
        z-index: 40;
        width: 262px;
        padding: 9px;
        border-radius: 12px;
        border: 1px solid var(--border-l0);
        background: var(--surface-l0);
        box-shadow: var(--shadow-floating);
        display: none;
        flex-direction: column;
        gap: 7px;
        opacity: 0;
        transform: scale(0.95) translateY(-5px);
        transform-origin: top right;
        transition:
          opacity 150ms ease,
          transform 190ms cubic-bezier(0.22, 1.15, 0.36, 1),
          display 190ms allow-discrete;
        --wails-draggable: no-drag;
      }

      .widget-frame[data-anchor='bottom'] .settings-popover {
        top: auto;
        bottom: calc(100% + 6px);
        transform: scale(0.95) translateY(5px);
        transform-origin: bottom right;
      }

      .settings-popover.is-open {
        display: flex;
        opacity: 1;
        transform: scale(1) translateY(0);
      }

      @starting-style {
        .settings-popover.is-open {
          opacity: 0;
          transform: scale(0.95) translateY(-5px);
        }
      }

      .popover-section {
        display: flex;
        flex-direction: column;
        gap: 5px;
      }

      .popover-section-label {
        font-size: 10.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--text-muted);
        padding-inline: 4px;
      }

      .studio-launch-btn {
        width: 100%;
        padding: 8px 10px;
        border-radius: 9px;
        border: 1px solid var(--chip-blue-border);
        background: var(--chip-blue-bg);
        color: var(--chip-blue-text);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        cursor: pointer;
        text-align: start;
        transition: filter 120ms ease, transform 150ms cubic-bezier(0.22, 1.35, 0.36, 1);
      }

      .studio-launch-btn:hover {
        filter: brightness(1.04);
      }

      .studio-launch-btn:active {
        transform: scale(0.97);
      }

      .studio-launch-copy {
        display: flex;
        flex-direction: column;
        gap: 1px;
        min-width: 0;
      }

      .studio-launch-title {
        font-size: 13px;
        font-weight: 700;
        line-height: 1.25;
      }

      .studio-launch-sub {
        font-size: 11px;
        opacity: 0.85;
        line-height: 1.25;
      }

      .studio-launch-arrow {
        font-size: 14px;
        font-weight: 700;
        flex-shrink: 0;
      }

      .popover-quick-links {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }

      .settings-item {
        width: 100%;
        min-block-size: 28px;
        padding: 4px 8px;
        border: 0;
        border-radius: 7px;
        background: transparent;
        color: var(--text-primary);
        font-size: 12.5px;
        font-weight: 500;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        cursor: pointer;
        text-align: start;
        transition: background-color 120ms ease;
      }

      .settings-item:hover {
        background: var(--surface-hover);
      }

      .settings-count-badge {
        min-width: 22px;
        padding: 1px 7px;
        border-radius: 999px;
        border: 1px solid var(--border-nested);
        background: var(--bg-subtle);
        color: var(--text-secondary);
        font-size: 11px;
        font-weight: 600;
        text-align: center;
      }

      .settings-divider {
        height: 1px;
        margin: 1px 2px;
        background: var(--border-divider);
      }

      .segmented-control {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 1fr;
        gap: 2px;
        padding: 2px;
        border-radius: 8px;
        border: 1px solid var(--border-nested);
        background: var(--bg-subtle);
      }

      .seg-btn {
        min-block-size: 24px;
        padding: 2px 6px;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: var(--text-secondary);
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
        transition: background-color 120ms ease, color 120ms ease;
      }

      .seg-btn:hover {
        color: var(--text-primary);
      }

      .seg-btn.is-active {
        background: var(--surface-l0);
        color: var(--text-primary);
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
      }

      .setting-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 2px 4px;
      }

      .setting-row-label {
        font-size: 12.5px;
        font-weight: 500;
        color: var(--text-primary);
        flex-shrink: 0;
      }

      .theme-control {
        width: 152px;
      }

      .motion-control {
        width: 82px;
      }

      /* Classic Adaptive Scope Pills */
      .scope-strip-wrap {
        display: grid;
        grid-template-rows: 0fr;
        opacity: 0;
        margin-top: 0;
        pointer-events: none;
        transition:
          grid-template-rows 180ms cubic-bezier(0.2, 0.9, 0.3, 1),
          opacity 150ms ease,
          margin-top 180ms cubic-bezier(0.2, 0.9, 0.3, 1);
      }

      .scope-strip-wrap.is-open {
        grid-template-rows: 1fr;
        opacity: 1;
        margin-top: 7px;
        pointer-events: auto;
      }

      .scope-strip-inner {
        overflow: hidden;
        min-height: 0;
      }

      .scope-strip {
        height: 28px;
        display: flex;
        align-items: center;
        gap: 5px;
        overflow-x: auto;
        scrollbar-width: none;
      }

      .scope-strip::-webkit-scrollbar {
        display: none;
      }

      /* Floating Deck High-Contrast Scope Pills */
      .floating-scope-row {
        display: flex;
        align-items: center;
        gap: 6px;
        overflow-x: auto;
        padding: 2px 2px;
        scrollbar-width: none;
        flex-shrink: 0;
      }

      .floating-scope-row::-webkit-scrollbar {
        display: none;
      }

      .scope-pill {
        flex-shrink: 0;
        height: 24px;
        padding: 0 9px;
        border-radius: 999px;
        border: 1px solid var(--border-nested);
        background: var(--bg-subtle);
        color: var(--text-secondary);
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
      }

      .floating-scope-pill {
        height: 26px;
        padding: 0 11px;
        background: var(--floating-pill-bg);
        border-color: var(--floating-pill-border);
        color: var(--text-primary);
        box-shadow: var(--shadow-floating);
      }

      .scope-pill:hover {
        background: var(--surface-hover);
        color: var(--text-primary);
      }

      .floating-scope-pill:hover {
        background: var(--surface-hover);
        border-color: var(--glow-border);
      }

      .scope-pill.is-active {
        background: var(--chip-blue-bg);
        border-color: var(--chip-blue-border);
        color: var(--chip-blue-text);
      }

      .floating-scope-pill.is-active {
        background: var(--floating-pill-active-bg);
        border-color: var(--floating-pill-active-border);
        color: var(--floating-pill-active-text);
        box-shadow: var(--shadow-floating);
      }

      .frame-scroll {
        padding: 12px;
        overflow-y: auto;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 12px;
        scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
        transition: opacity 140ms ease;
      }

      .frame-scroll.is-loading {
        opacity: 0.72;
      }

      /* Shadow-bleed guard for detached Floating Deck cards — hide floating scrollbar in card view */
      .frame-scroll.is-floating {
        padding: 4px 18px 24px 18px;
        margin: -4px -18px -24px -18px;
        gap: 8px;
        scrollbar-width: none;
      }

      .frame-scroll.is-floating::-webkit-scrollbar {
        display: none;
      }

      .widget-frame[data-hud-style='floating-deck'] .rolodex-card[data-depth='0'],
      .widget-frame[data-hud-style='floating-deck'] .empty-state {
        box-shadow: var(--shadow-floating);
      }

      /* Floating Deck Resting Notification Stack + Silky Card-Deck Fan/Collapse */
      .floating-deck-stack {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 100%;
        padding-bottom: 0;
        transition:
          gap 260ms cubic-bezier(0.22, 1.08, 0.36, 1),
          padding 260ms cubic-bezier(0.22, 1.08, 0.36, 1);
      }

      .floating-deck-stack.is-tucked {
        gap: 0;
        padding-bottom: 18px;
        transition:
          gap 230ms cubic-bezier(0.32, 0.72, 0, 1),
          padding 230ms cubic-bezier(0.32, 0.72, 0, 1);
      }

      .widget-frame[data-anchor='bottom'][data-cascade='up'] .floating-deck-stack.is-tucked {
        padding-bottom: 0;
        padding-top: 18px;
      }

      .floating-deck-stack .deck-item {
        position: relative;
        width: 100%;
        margin-top: 0;
        margin-bottom: 0;
        transform: translateY(0) scale(1);
        transform-origin: top center;
        opacity: 1;
        filter: none;
        z-index: 5;
        will-change: transform, margin-top, opacity;
        transition:
          margin-top 280ms cubic-bezier(0.22, 1.12, 0.36, 1) calc(min(var(--deck-i, 0), 4) * 20ms),
          margin-bottom 280ms cubic-bezier(0.22, 1.12, 0.36, 1) calc(min(var(--deck-i, 0), 4) * 20ms),
          transform 280ms cubic-bezier(0.22, 1.12, 0.36, 1) calc(min(var(--deck-i, 0), 4) * 20ms),
          opacity 200ms ease calc(min(var(--deck-i, 0), 4) * 16ms);
      }

      .widget-frame[data-anchor='bottom'][data-cascade='up'] .floating-deck-stack .deck-item {
        transform-origin: bottom center;
      }

      .floating-deck-stack.is-tucked .deck-item {
        transition:
          margin-top 240ms cubic-bezier(0.32, 0.72, 0, 1),
          margin-bottom 240ms cubic-bezier(0.32, 0.72, 0, 1),
          transform 240ms cubic-bezier(0.32, 0.72, 0, 1),
          opacity 190ms ease;
      }

      .floating-deck-stack.is-tucked .deck-item[data-deck-index='0'] {
        z-index: 5;
        transform: translateY(0) scale(1);
        opacity: 1;
      }

      .floating-deck-stack.is-tucked .deck-item.deck-peek-1 {
        z-index: 4;
        margin-top: calc(var(--deck-card-h, 78px) * -1 + 9px);
        transform: scale(0.955);
        opacity: 0.95;
        filter: brightness(0.985);
        pointer-events: none;
      }

      .floating-deck-stack.is-tucked .deck-item.deck-peek-2 {
        z-index: 3;
        margin-top: calc(var(--deck-card-h, 78px) * -1 + 9px);
        transform: scale(0.91);
        opacity: 0.88;
        filter: brightness(0.97);
        pointer-events: none;
      }

      .widget-frame[data-anchor='bottom'][data-cascade='up'] .floating-deck-stack.is-tucked .deck-item.deck-peek-1 {
        margin-top: 0;
        margin-bottom: calc(var(--deck-card-h, 78px) * -1 + 9px);
        transform: scale(0.955);
      }

      .widget-frame[data-anchor='bottom'][data-cascade='up'] .floating-deck-stack.is-tucked .deck-item.deck-peek-2 {
        margin-top: 0;
        margin-bottom: calc(var(--deck-card-h, 78px) * -1 + 9px);
        transform: scale(0.91);
      }

      .floating-deck-stack.is-tucked .deck-item.deck-hidden {
        z-index: 1;
        margin-top: calc(var(--deck-card-h, 78px) * -1);
        transform: scale(0.87);
        opacity: 0;
        pointer-events: none;
      }

      .widget-frame[data-anchor='bottom'][data-cascade='up'] .floating-deck-stack.is-tucked .deck-item.deck-hidden {
        margin-top: 0;
        margin-bottom: calc(var(--deck-card-h, 78px) * -1);
        transform: scale(0.87);
      }

      .card-section {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .section-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--text-muted);
        padding-inline: 2px;
      }

      .section-clear-btn {
        padding: 1px 6px;
        border: 0;
        border-radius: 5px;
        background: transparent;
        color: var(--text-muted);
        font-size: 11px;
        font-weight: 600;
        text-transform: none;
        letter-spacing: normal;
        cursor: pointer;
        transition: background-color 0.12s ease, color 0.12s ease;
      }

      .section-clear-btn:hover {
        background: var(--bg-subtle);
        color: var(--text-primary);
      }

      .card-stack {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .floating-card-stack {
        gap: 8px;
      }

      .frame-footer {
        height: 26px;
        padding: 0 12px;
        border-top: 1px solid var(--border-divider);
        border-radius: 0 0 13px 13px;
        background: var(--surface-l0);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-shrink: 0;
        font-size: 11px;
        color: var(--text-muted);
      }

      .footer-hints {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .footer-count {
        flex-shrink: 0;
        font-variant-numeric: tabular-nums;
      }

      .empty-state {
        padding: 24px 16px;
        border-radius: 12px;
        border: 1px dashed var(--border-l0);
        background: var(--surface-l0);
        text-align: center;
      }

      .empty-icon {
        font-size: 24px;
        margin-block-end: 6px;
      }

      .empty-title {
        margin: 0;
        font-size: 14.5px;
        font-weight: 600;
        color: var(--text-primary);
      }

      .empty-desc {
        margin: 6px auto 0;
        font-size: 12.5px;
        line-height: 1.5;
        color: var(--text-muted);
      }

      .empty-actions {
        margin-block-start: 12px;
        display: inline-flex;
        gap: 8px;
      }

      .primary-btn {
        min-block-size: 30px;
        padding: 5px 12px;
        border-radius: 8px;
        border: 1px solid var(--chip-blue-border);
        background: var(--chip-blue-bg);
        color: var(--chip-blue-text);
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
      }
    `,
  ],
})
export class AppComponent implements OnInit {
  readonly bridge = inject(VexBridgeService);
  readonly state = inject(RolodexStateService);
  private readonly destroyRef = inject(DestroyRef);

  readonly maxPins = MAX_PINS;
  readonly isStudioWindow = signal<boolean>(AppComponent.detectStudioWindow());
  readonly uiSizeOptions: readonly { size: UISizePreset; label: string }[] = [
    { size: 460, label: 'Compact (460px)' },
    { size: 480, label: 'Standard (480px)' },
    { size: 560, label: 'Comfy (560px)' },
    { size: 620, label: 'Wide (620px)' },
  ];
  readonly themeOptions: readonly { value: ThemePreference; label: string }[] = [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'system', label: 'System' },
  ];

  readonly query = signal<string>('');
  readonly searchCards = signal<CardNode[]>([]);
  readonly recentCards = signal<CardNode[]>([]);
  readonly totalIndexedCount = signal<number>(0);
  readonly installedModulesCount = signal<number>(0);
  readonly activePatternRulesCount = signal<number>(0);
  readonly moduleNamesById = signal<Record<string, string>>({});
  readonly activeScope = signal<string>('all');
  readonly selectedIndex = signal<number>(-1);
  readonly loading = signal<boolean>(false);
  readonly settingsOpen = signal<boolean>(false);
  readonly deckFanned = signal<boolean>(false);
  readonly searchIdleTucked = signal<boolean>(false);
  readonly hudStowed = signal<boolean>(false);
  readonly resizeJelly = signal<boolean>(false);
  readonly deckCardHeight = signal<number>(78);
  readonly focusedCardId = signal<string | null>(null);

  private readonly widgetFrameEl = viewChild<ElementRef<HTMLElement>>('widgetFrameEl');
  private readonly searchInputEl = viewChild<ElementRef<HTMLInputElement>>('searchInputEl');
  private readonly rolodexListEl = viewChild<ElementRef<HTMLElement>>('rolodexListEl');
  private readonly deckStackEl = viewChild<ElementRef<HTMLElement>>('deckStackEl');
  private readonly searchDeckStackEl = viewChild<ElementRef<HTMLElement>>('searchDeckStackEl');
  private readonly cardShells = viewChildren(RolodexCardShellComponent);

  private searchTimer: ReturnType<typeof setTimeout> | null = null;
  private resizeTimer: ReturnType<typeof setTimeout> | null = null;
  private scrollGuardTimer: ReturnType<typeof setTimeout> | null = null;
  private autoTuckTimer: ReturnType<typeof setTimeout> | null = null;
  private searchIdleTimer: ReturnType<typeof setTimeout> | null = null;
  private jellyTimer: ReturnType<typeof setTimeout> | null = null;
  private pointerInsideHud = false;
  private pointerInsideDeck = false;
  private windowFocused = true;
  private lastWindowWidth = 0;
  private lastWindowHeight = 0;
  private scheduleResizeFn: ((immediate?: boolean) => void) | null = null;

  private cachedPrefs: UserPrefs = {
    onboardingCompleted: false,
    powerUserMode: false,
    hudStyle: 'classic',
    bottomCascadeDirection: 'up',
    uiSize: 480,
    theme: 'system',
    animationsEnabled: true,
    stayAwake: false,
  };

  readonly isEmptyQuery = computed(() => this.query().trim() === '');
  readonly activeShellWidth = computed<number>(() => this.state.uiSize());

  readonly effectiveAnchor = computed<'top' | 'bottom'>(() =>
    this.state.anchorMode() === 'bottom' ? 'bottom' : 'top'
  );

  readonly pinnedEmptyCards = computed<CardNode[]>(() => {
    const ids = this.state.pinnedIds().slice(0, MAX_PINS);
    if (ids.length === 0) return [];
    const cached = this.state.pinnedCardsMap();
    const recentById = new Map(this.recentCards().map((c) => [c.id, c]));
    const searchById = new Map(this.searchCards().map((c) => [c.id, c]));

    const resolved: CardNode[] = [];
    for (const id of ids) {
      const node = recentById.get(id) ?? searchById.get(id) ?? cached[id];
      if (node) resolved.push(node);
    }
    return resolved;
  });

  readonly recentEmptyCards = computed<CardNode[]>(() => {
    const pinnedSet = new Set(this.pinnedEmptyCards().map((c) => c.id));
    return this.recentCards()
      .filter((c) => !pinnedSet.has(c.id))
      .slice(0, 6);
  });

  readonly orderedSearchCards = computed<CardNode[]>(() => {
    const pinned = this.state.pinnedIds();
    const list = this.searchCards();
    if (!pinned.length) return list;

    const pinRank = new Map<string, number>();
    pinned.forEach((id, idx) => pinRank.set(id, idx));

    return [...list].sort((a, b) => {
      const aPinned = pinRank.has(a.id);
      const bPinned = pinRank.has(b.id);
      if (aPinned && bPinned) return (pinRank.get(a.id) ?? 0) - (pinRank.get(b.id) ?? 0);
      if (aPinned) return -1;
      if (bPinned) return 1;
      return 0;
    });
  });

  readonly matchedScopes = computed<ScopePill[]>(() => {
    if (this.isEmptyQuery()) return [];
    const names = this.moduleNamesById();
    const counts = new Map<string, number>();
    for (const card of this.orderedSearchCards()) {
      const key = this.scopeKeyForCard(card);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    const pills: ScopePill[] = [];
    for (const [key, count] of counts.entries()) {
      pills.push({
        key,
        label: names[key] || this.formatScopeLabel(key),
        count,
      });
    }
    return pills;
  });

  readonly showScopePills = computed(
    () => !this.isEmptyQuery() && this.matchedScopes().length >= 2
  );

  readonly filteredSearchCards = computed<CardNode[]>(() => {
    const list = this.orderedSearchCards();
    const scope = this.activeScope();
    if (scope === 'all' || !this.showScopePills()) {
      return list;
    }
    return list.filter((c) => this.scopeKeyForCard(c) === scope);
  });

  readonly filterDenominator = computed<number>(() => {
    if (this.activeScope() !== 'all' && this.showScopePills()) {
      return this.orderedSearchCards().length;
    }
    return Math.max(this.totalIndexedCount(), this.orderedSearchCards().length);
  });

  readonly visibleCards = computed<CardNode[]>(() => {
    if (this.isEmptyQuery()) {
      return [...this.pinnedEmptyCards(), ...this.recentEmptyCards()];
    }
    return this.filteredSearchCards();
  });

  readonly isDeckTucked = computed<boolean>(() => {
    if (this.state.hudStyle() !== 'floating-deck') return false;
    if (!this.isEmptyQuery()) return false;
    if (this.visibleCards().length <= 1) return false;
    if (this.state.isMotionReduced()) return false;
    return !this.deckFanned();
  });

  readonly isSearchDeckTucked = computed<boolean>(() => {
    if (this.state.hudStyle() !== 'floating-deck') return false;
    if (this.isEmptyQuery()) return false;
    if (this.filteredSearchCards().length <= 1) return false;
    if (this.state.isMotionReduced()) return false;
    return this.searchIdleTucked();
  });

  readonly displayedSearchCards = computed<CardNode[]>(() => {
    const list = this.filteredSearchCards();
    if (!this.isSearchDeckTucked() || list.length <= 1) {
      return list;
    }
    // Promote the currently focused/selected card to the top of the peeking stack
    const focusId = this.focusedCardId();
    let topIdx = focusId ? list.findIndex((c) => c.id === focusId) : -1;
    if (topIdx < 0) {
      const sel = this.selectedIndex();
      topIdx = sel >= 0 && sel < list.length ? sel : 0;
    }
    if (topIdx <= 0) return list;
    return [list[topIdx], ...list.slice(0, topIdx), ...list.slice(topIdx + 1)];
  });

  readonly resultCountAnnouncement = computed<string>(() => {
    if (this.loading()) return '';
    if (this.isEmptyQuery()) {
      const n = this.totalIndexedCount();
      return n > 0 ? `${n} indexed cards ready` : '';
    }
    const count = this.filteredSearchCards().length;
    return count === 1 ? '1 matching card' : `${count} matching cards`;
  });

  private static detectStudioWindow(): boolean {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('window') === 'studio') return true;
    const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    return hash === 'studio' || hash.startsWith('studio/');
  }

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.searchTimer) clearTimeout(this.searchTimer);
      if (this.resizeTimer) clearTimeout(this.resizeTimer);
      if (this.scrollGuardTimer) clearTimeout(this.scrollGuardTimer);
      if (this.autoTuckTimer) clearTimeout(this.autoTuckTimer);
      if (this.searchIdleTimer) clearTimeout(this.searchIdleTimer);
      if (this.jellyTimer) clearTimeout(this.jellyTimer);
    });
  }

  async ngOnInit(): Promise<void> {
    if (this.isStudioWindow()) {
      return;
    }

    this.setupWindowAutoResize();
    this.setupWindowEventListeners();
    this.setupScrollHoverGuard();
    this.focusSearchInput();

    const [prefs, anchor] = await Promise.all([
      this.bridge.getUserPrefs(),
      typeof this.bridge.getAnchorMode === 'function'
        ? this.bridge.getAnchorMode()
        : Promise.resolve<HUDAnchorMode>('top'),
    ]);
    this.cachedPrefs = { ...this.cachedPrefs, ...prefs };
    this.state.hydrateFromPrefs(this.cachedPrefs);
    this.state.setAnchorMode(anchor);

    if (typeof this.bridge.getStayAwake === 'function') {
      const awake = await this.bridge.getStayAwake();
      this.state.setStayAwake(awake);
      this.cachedPrefs.stayAwake = awake;
    }

    await Promise.all([this.refreshResults(), this.refreshMetadataCounts()]);
    this.scheduleResizeFn?.(true);

    if (!prefs.onboardingCompleted && this.totalIndexedCount() === 0 && this.visibleCards().length === 0) {
      this.openStudio('modules');
    }
  }

  openStudio(section: StudioSection = 'preferences'): void {
    this.settingsOpen.set(false);
    void this.bridge.openStudio?.(section);
  }

  toggleSettingsMenu(event: MouseEvent): void {
    event.stopPropagation();
    this.settingsOpen.update((open) => !open);
    if (this.settingsOpen()) {
      this.cancelAutoTuck();
      void this.refreshMetadataCounts();
    }
    this.scheduleResizeFn?.(true);
  }

  openStudioFromMenu(section: StudioSection): void {
    this.settingsOpen.set(false);
    this.scheduleResizeFn?.(true);
    this.openStudio(section);
  }

  selectHUDStyle(style: HUDStyle): void {
    this.state.setHUDStyle(style);
    this.persistPrefsPatch({ hudStyle: style });
    this.scheduleResizeFn?.(true);
  }

  selectUISize(size: UISizePreset): void {
    if (!UI_SIZE_PRESETS.includes(size)) return;
    const prevWidth = this.state.uiSize();
    this.state.setUISize(size);
    this.persistPrefsPatch({ uiSize: size });
    if (size !== prevWidth) {
      this.triggerResizeJelly();
    }
    this.scheduleResizeFn?.(true);
  }

  selectTheme(pref: ThemePreference): void {
    this.state.setThemePreference(pref);
    this.persistPrefsPatch({ theme: pref });
  }

  selectAnimations(enabled: boolean): void {
    this.state.setAnimationsEnabled(enabled);
    this.persistPrefsPatch({ animationsEnabled: enabled });
  }

  private persistPrefsPatch(patch: Partial<UserPrefs>): void {
    this.cachedPrefs = { ...this.cachedPrefs, ...patch };
    void this.bridge.setUserPrefs?.(this.cachedPrefs);
  }

  toggleStayAwake(): void {
    const next = !this.state.stayAwake();
    this.state.setStayAwake(next);
    this.cachedPrefs = { ...this.cachedPrefs, stayAwake: next };
    void this.bridge.setStayAwake?.(next);
    if (!next) {
      this.cancelAutoTuck();
    }
  }

  fanDeck(): void {
    this.cancelAutoTuck();
    this.measureDeckCardHeight();
    if (this.hudStowed()) {
      this.hudStowed.set(false);
    }
    if (!this.deckFanned()) {
      this.deckFanned.set(true);
      this.scheduleResizeFn?.(true);
    }
  }

  tuckDeck(): void {
    this.cancelAutoTuck();
    this.measureDeckCardHeight();
    if (this.deckFanned() && this.isEmptyQuery()) {
      this.deckFanned.set(false);
      this.scheduleResizeFn?.(false);
    }
  }

  onDeckPointerEnter(): void {
    this.pointerInsideDeck = true;
    this.fanDeck();
  }

  onDeckPointerLeave(): void {
    this.pointerInsideDeck = false;
    this.scheduleIdleStow();
  }

  onSearchDeckPointerEnter(): void {
    this.cancelAutoTuck();
    if (this.searchIdleTucked() || this.hudStowed()) {
      this.searchIdleTucked.set(false);
      this.hudStowed.set(false);
      this.scheduleResizeFn?.(true);
    }
  }

  onCardHover(cardId: string): void {
    this.focusedCardId.set(cardId);
    const idx = this.visibleCards().findIndex((c) => c.id === cardId);
    if (idx >= 0) {
      this.selectedIndex.set(idx);
    }
  }

  onCardInteract(cardId: string): void {
    this.focusedCardId.set(cardId);
    const idx = this.visibleCards().findIndex((c) => c.id === cardId);
    if (idx >= 0) {
      this.selectedIndex.set(idx);
    }
  }

  isCardSelected(cardId: string, index: number): boolean {
    if (this.isSearchDeckTucked()) {
      return index === 0;
    }
    const sel = this.selectedIndex();
    const list = this.filteredSearchCards();
    if (sel >= 0 && sel < list.length) {
      return list[sel]?.id === cardId;
    }
    return index === 0;
  }

  private measureDeckCardHeight(): void {
    const stack =
      this.deckStackEl()?.nativeElement ?? this.searchDeckStackEl()?.nativeElement;
    const firstItem = stack?.querySelector<HTMLElement>(
      '.deck-item[data-deck-index="0"] .rolodex-card'
    );
    if (!firstItem) return;
    const h = Math.round(firstItem.getBoundingClientRect().height);
    if (h >= 48 && h <= 140) {
      this.deckCardHeight.set(h);
    }
  }

  triggerResizeJelly(): void {
    if (this.jellyTimer !== null) {
      clearTimeout(this.jellyTimer);
      this.jellyTimer = null;
    }
    if (this.state.isMotionReduced()) {
      this.resizeJelly.set(false);
      return;
    }
    // Toggle off -> on so consecutive size clicks restart the jelly bounce
    this.resizeJelly.set(false);
    setTimeout(() => {
      this.resizeJelly.set(true);
      this.jellyTimer = setTimeout(() => {
        this.jellyTimer = null;
        this.resizeJelly.set(false);
      }, 380);
    }, 0);
  }

  onHudPointerEnter(): void {
    this.pointerInsideHud = true;
    this.cancelAutoTuck();
    if (this.hudStowed() || this.searchIdleTucked()) {
      this.hudStowed.set(false);
      this.searchIdleTucked.set(false);
      if (this.state.hudStyle() === 'floating-deck' && this.isEmptyQuery()) {
        this.deckFanned.set(true);
      }
      this.scheduleResizeFn?.(true);
    }
  }

  onHudFocusIn(): void {
    this.cancelAutoTuck();
    if (this.hudStowed() || this.searchIdleTucked()) {
      this.hudStowed.set(false);
      this.searchIdleTucked.set(false);
      this.scheduleResizeFn?.(true);
    }
  }

  onHudPointerLeave(): void {
    this.pointerInsideHud = false;
    this.pointerInsideDeck = false;
    this.scheduleIdleStow();
  }

  private scheduleIdleStow(): void {
    if (this.state.isMotionReduced()) {
      return;
    }

    // Active search with Stay Awake ON: after 7s away on other tasks, stow & tuck with focused card on top
    if (!this.isEmptyQuery()) {
      if (!this.state.stayAwake() || this.pointerInsideHud || this.windowFocused) {
        return;
      }
      this.cancelAutoTuck();
      this.searchIdleTimer = setTimeout(() => {
        this.searchIdleTimer = null;
        if (
          this.pointerInsideHud ||
          this.windowFocused ||
          !this.state.stayAwake() ||
          this.isEmptyQuery()
        ) {
          return;
        }
        this.measureDeckCardHeight();
        this.hudStowed.set(true);
        if (this.state.hudStyle() === 'floating-deck') {
          this.searchIdleTucked.set(true);
        }
        setTimeout(() => this.scheduleResizeFn?.(true), WINDOW_SHRINK_SETTLE_MS);
      }, ACTIVE_SEARCH_IDLE_STOW_MS);
      return;
    }

    const isFloatingDeck = this.state.hudStyle() === 'floating-deck';
    // In Floating Deck, collapse back into the peeking deck smoothly whenever pointer leaves
    // (matches hover-fanning notification stack); in Classic mode, stow on idle when Stay Awake is on.
    if (!isFloatingDeck && !this.state.stayAwake()) {
      return;
    }
    this.cancelAutoTuck();
    this.autoTuckTimer = setTimeout(() => {
      this.autoTuckTimer = null;
      if (
        this.pointerInsideDeck ||
        !this.isEmptyQuery() ||
        this.isFocusInsideDeck()
      ) {
        return;
      }
      if (!isFloatingDeck && (this.pointerInsideHud || !this.state.stayAwake())) {
        return;
      }
      this.measureDeckCardHeight();
      this.hudStowed.set(true);
      if (isFloatingDeck) {
        this.deckFanned.set(false);
      }
      // Let the glide-back animation complete before shrinking the OS window height
      setTimeout(() => this.scheduleResizeFn?.(true), WINDOW_SHRINK_SETTLE_MS);
    }, DECK_COLLAPSE_DELAY_MS);
  }

  onListWheel(): void {
    if (this.isDeckTucked()) {
      this.fanDeck();
    }
  }

  onViewportBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget && !this.state.stayAwake() && this.bridge.isDesktop()) {
      void this.bridge.hideWindow();
    }
  }

  selectScope(scopeKey: string): void {
    this.activeScope.set(scopeKey);
    this.selectedIndex.set(this.visibleCards().length > 0 ? 0 : -1);
    this.scheduleResizeFn?.();
  }

  async clearRecents(): Promise<void> {
    await this.bridge.clearRecentCards?.();
    this.recentCards.set([]);
    this.selectedIndex.set(this.visibleCards().length > 0 ? 0 : -1);
    this.scheduleResizeFn?.(true);
    this.focusSearchInput();
  }

  onQueryChange(next: string): void {
    this.query.set(next);
    this.cancelAutoTuck();
    this.searchIdleTucked.set(false);
    this.hudStowed.set(false);
    if (!next.trim()) {
      this.activeScope.set('all');
    }
    if (this.searchTimer) {
      clearTimeout(this.searchTimer);
    }
    this.searchTimer = setTimeout(() => {
      void this.refreshResults();
    }, 130);
  }

  clearQuery(): void {
    if (this.searchTimer) {
      clearTimeout(this.searchTimer);
      this.searchTimer = null;
    }
    this.query.set('');
    this.activeScope.set('all');
    this.deckFanned.set(false);
    this.searchIdleTucked.set(false);
    this.hudStowed.set(false);
    this.focusedCardId.set(null);
    void this.refreshResults();
    this.searchInputEl()?.nativeElement.focus();
  }

  focusSearchInput(): void {
    if (this.isStudioWindow()) return;
    this.searchInputEl()?.nativeElement.focus();
  }

  async refreshResults(): Promise<void> {
    this.loading.set(true);
    try {
      const q = this.query().trim();
      if (!q) {
        const [recents, cols] = await Promise.all([
          this.bridge.listRecentCards(6),
          this.bridge.listCollections(),
        ]);
        this.recentCards.set(recents);
        this.state.syncPinnedCards(recents);

        const total = cols.reduce((sum, col) => sum + (col.cardCount ?? 0), 0);
        this.totalIndexedCount.set(total);

        const pinnedIds = this.state.pinnedIds();
        const cached = this.state.pinnedCardsMap();
        const recentSet = new Set(recents.map((r) => r.id));
        const missingPinned = pinnedIds.some((id) => !recentSet.has(id) && !cached[id]);
        if (missingPinned && total > 0) {
          const fallback = await this.bridge.searchRolodex('', 50);
          this.state.syncPinnedCards(fallback);
        }

        this.selectedIndex.set(this.visibleCards().length > 0 ? 0 : -1);
      } else {
        const res = await this.bridge.searchRolodex(q, 10);
        this.searchCards.set(res);
        this.state.syncPinnedCards(res);
        if (
          this.activeScope() !== 'all' &&
          !this.matchedScopes().some((s) => s.key === this.activeScope())
        ) {
          this.activeScope.set('all');
        }
        this.selectedIndex.set(this.visibleCards().length > 0 ? 0 : -1);
      }
    } finally {
      this.loading.set(false);
      setTimeout(() => this.measureDeckCardHeight(), 0);
      this.scheduleResizeFn?.();
    }
  }

  @HostListener('window:focus')
  onWindowFocus(): void {
    this.windowFocused = true;
    if (!this.isStudioWindow()) {
      this.cancelAutoTuck();
      if (this.hudStowed() || this.searchIdleTucked()) {
        this.hudStowed.set(false);
        this.searchIdleTucked.set(false);
      }
      this.focusSearchInput();
    }
  }

  @HostListener('window:blur')
  onWindowBlur(): void {
    this.windowFocused = false;
    if (!this.isStudioWindow() && !this.pointerInsideHud) {
      this.scheduleIdleStow();
    }
  }

  @HostListener('document:click')
  onDocumentClick(): void {
    if (this.settingsOpen()) {
      this.settingsOpen.set(false);
      this.scheduleResizeFn?.(true);
    }
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (this.isStudioWindow()) {
      return;
    }

    // Local Stay Awake shortcut: Ctrl+Shift+P when HUD has focus
    if (event.ctrlKey && event.shiftKey && !event.altKey && (event.key === 'P' || event.key === 'p')) {
      event.preventDefault();
      this.toggleStayAwake();
      return;
    }

    // Circular HUD focus trap + auto-fanning Floating Deck on Tab / Shift+Tab
    if (event.key === 'Tab') {
      this.handleHudTabNavigation(event);
      return;
    }

    if (event.key === 'Escape') {
      if (this.settingsOpen()) {
        event.preventDefault();
        this.settingsOpen.set(false);
        this.scheduleResizeFn?.(true);
        return;
      }
      if (this.query().trim()) {
        event.preventDefault();
        this.clearQuery();
        return;
      }
      if (this.bridge.isDesktop()) {
        event.preventDefault();
        void this.bridge.hideWindow();
      }
      return;
    }

    const target = event.target as HTMLElement | null;
    const isSearchInput = target?.id === 'rolodex-search';
    const isOtherInput =
      !isSearchInput &&
      (target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT');

    if (isOtherInput) {
      return;
    }

    const list = this.visibleCards();
    if (list.length === 0) {
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (this.isDeckTucked()) {
        this.fanDeck();
      }
      this.selectedIndex.update((prev) => (prev < 0 ? 0 : (prev + 1) % list.length));
      this.scrollSelectedIntoView();
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (this.isDeckTucked()) {
        this.fanDeck();
      }
      this.selectedIndex.update((prev) => (prev <= 0 ? list.length - 1 : prev - 1));
      this.scrollSelectedIntoView();
      return;
    }

    if (event.key === 'Enter') {
      const isInteractiveTarget =
        !isSearchInput &&
        Boolean(target?.closest('button, a, [role="button"], input, textarea, select'));
      if (isInteractiveTarget) {
        return;
      }

      const idx = this.selectedIndex();
      if (idx >= 0 && idx < list.length) {
        const shells = this.cardShells();
        const targetShell = shells[idx];
        if (targetShell) {
          event.preventDefault();
          targetShell.triggerPrimaryAction();
        }
      }
    }
  }

  private handleHudTabNavigation(event: KeyboardEvent): void {
    const frame = this.widgetFrameEl()?.nativeElement;
    if (!frame) return;

    const focusables = this.getHudFocusables(frame);
    if (focusables.length === 0) return;

    const active = document.activeElement as HTMLElement | null;
    const idx = active ? focusables.indexOf(active) : -1;

    if (event.shiftKey) {
      if (idx <= 0) {
        event.preventDefault();
        if (this.isDeckTucked()) {
          this.fanDeck();
          setTimeout(() => {
            const updated = this.getHudFocusables(frame);
            updated[updated.length - 1]?.focus();
          }, 0);
        } else {
          focusables[focusables.length - 1]?.focus();
        }
      }
    } else {
      if (idx === focusables.length - 1) {
        event.preventDefault();
        focusables[0]?.focus();
      } else if (this.isDeckTucked() && active && !active.closest('.floating-deck-stack')) {
        // Check if next focusable is inside the tucked deck -> fan it open cleanly
        const nextEl = focusables[idx + 1];
        if (nextEl?.closest('.floating-deck-stack')) {
          this.fanDeck();
        }
      }
    }
  }

  private getHudFocusables(container: HTMLElement): HTMLElement[] {
    const candidates = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
    return candidates.filter((el) => {
      if (el.hasAttribute('disabled') || el.tabIndex < 0) return false;
      if (el.closest('[aria-hidden="true"]') || el.closest('[inert]')) return false;
      if (el.closest('.deck-hidden')) return false;
      const style = typeof window !== 'undefined' ? window.getComputedStyle(el) : null;
      if (style && (style.display === 'none' || style.visibility === 'hidden')) return false;
      return true;
    });
  }

  private isFocusInsideDeck(): boolean {
    if (typeof document === 'undefined') return false;
    const active = document.activeElement as HTMLElement | null;
    return Boolean(active?.closest('.floating-deck-stack'));
  }

  private cancelAutoTuck(): void {
    if (this.autoTuckTimer !== null) {
      clearTimeout(this.autoTuckTimer);
      this.autoTuckTimer = null;
    }
    if (this.searchIdleTimer !== null) {
      clearTimeout(this.searchIdleTimer);
      this.searchIdleTimer = null;
    }
  }

  private setupScrollHoverGuard(): void {
    const listEl = this.rolodexListEl()?.nativeElement;
    if (!listEl) return;

    const onScroll = () => {
      listEl.classList.add('is-scrolling');
      if (this.isDeckTucked()) {
        this.fanDeck();
      }
      if (this.scrollGuardTimer !== null) {
        clearTimeout(this.scrollGuardTimer);
      }
      this.scrollGuardTimer = setTimeout(() => {
        this.scrollGuardTimer = null;
        listEl.classList.remove('is-scrolling');
      }, 100);
    };

    listEl.addEventListener('scroll', onScroll, { passive: true });
    this.destroyRef.onDestroy(() => {
      listEl.removeEventListener('scroll', onScroll);
      listEl.classList.remove('is-scrolling');
    });
  }

  private setupWindowAutoResize(): void {
    const frameEl = this.widgetFrameEl()?.nativeElement;
    if (!frameEl || typeof ResizeObserver === 'undefined') return;

    const WINDOW_BUFFER = WINDOW_PADDING_PX * 2;

    const applyResize = () => {
      if (this.resizeTimer !== null) {
        clearTimeout(this.resizeTimer);
        this.resizeTimer = null;
      }
      if (!frameEl.isConnected) return;
      const targetShellWidth = this.activeShellWidth();
      let targetShellHeight = Math.ceil(frameEl.getBoundingClientRect().height);
      if (this.settingsOpen()) {
        targetShellHeight = Math.max(targetShellHeight, 450);
      }
      const nextWidth = targetShellWidth + WINDOW_BUFFER;
      const nextHeight = targetShellHeight > 0 ? targetShellHeight + WINDOW_BUFFER : 0;
      if (
        nextWidth !== this.lastWindowWidth ||
        (nextHeight > 0 && nextHeight !== this.lastWindowHeight)
      ) {
        const isShrinkingHeightOnly =
          nextWidth === this.lastWindowWidth &&
          nextHeight > 0 &&
          nextHeight < this.lastWindowHeight;
        this.lastWindowWidth = nextWidth;
        if (nextHeight > 0) {
          this.lastWindowHeight = nextHeight;
        }
        if (isShrinkingHeightOnly && !this.state.isMotionReduced()) {
          // Delay downward OS window trim slightly so collapse/tuck animations never clip mid-flight
          this.resizeTimer = setTimeout(() => {
            this.resizeTimer = null;
            void this.bridge.resizeWindow?.(nextWidth, nextHeight);
          }, WINDOW_SHRINK_SETTLE_MS);
        } else {
          void this.bridge.resizeWindow?.(nextWidth, nextHeight);
        }
      }
    };

    const scheduleResize = (immediate = false) => {
      if (immediate) {
        applyResize();
        return;
      }
      if (this.resizeTimer !== null) {
        clearTimeout(this.resizeTimer);
      }
      this.resizeTimer = setTimeout(() => {
        this.resizeTimer = null;
        applyResize();
      }, 60);
    };

    this.scheduleResizeFn = scheduleResize;

    const observer = new ResizeObserver(() => scheduleResize(false));
    observer.observe(frameEl);
    scheduleResize(true);

    this.destroyRef.onDestroy(() => {
      observer.disconnect();
      this.scheduleResizeFn = null;
    });
  }

  private setupWindowEventListeners(): void {
    const onVisibility = () => {
      if (typeof document !== 'undefined' && !document.hidden) {
        this.focusSearchInput();
      }
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', onVisibility);
    }

    const unsubs: (() => void)[] = [];
    if (typeof this.bridge.onEvent === 'function') {
      unsubs.push(
        this.bridge.onEvent('vex:focus', () => {
          this.focusSearchInput();
        })
      );
      unsubs.push(
        this.bridge.onEvent<string>('vex:anchor', (mode) => {
          this.state.setAnchorMode(mode);
          this.scheduleResizeFn?.(true);
        })
      );
      unsubs.push(
        this.bridge.onEvent<string>('vex:anchor-changed', (mode) => {
          this.state.setAnchorMode(mode);
          this.scheduleResizeFn?.(true);
        })
      );
      unsubs.push(
        this.bridge.onEvent<UserPrefs>('vex:prefs-changed', (prefs) => {
          if (prefs && typeof prefs === 'object') {
            const prevWidth = this.state.uiSize();
            this.cachedPrefs = { ...this.cachedPrefs, ...prefs };
            this.state.hydrateFromPrefs(this.cachedPrefs);
            if (this.state.uiSize() !== prevWidth) {
              this.triggerResizeJelly();
            }
            this.scheduleResizeFn?.(true);
            setTimeout(() => this.scheduleResizeFn?.(true), 60);
          }
        })
      );
      unsubs.push(
        this.bridge.onEvent<boolean>('vex:stay-awake-changed', (enabled) => {
          if (typeof enabled === 'boolean') {
            this.state.setStayAwake(enabled);
            this.cachedPrefs = { ...this.cachedPrefs, stayAwake: enabled };
          }
        })
      );
      unsubs.push(
        this.bridge.onEvent('vex:catalog-changed', () => {
          void Promise.all([this.refreshResults(), this.refreshMetadataCounts()]);
        })
      );
    }

    this.destroyRef.onDestroy(() => {
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', onVisibility);
      }
      for (const off of unsubs) off();
    });
  }

  private async refreshMetadataCounts(): Promise<void> {
    try {
      const [modules, rules] = await Promise.all([
        this.bridge.listModules?.() ?? Promise.resolve([]),
        this.bridge.listPatternRules?.() ?? Promise.resolve([]),
      ]);
      this.installedModulesCount.set(modules.length);
      const nameMap: Record<string, string> = {};
      for (const m of modules) {
        if (m.id && m.name) {
          nameMap[m.id] = m.name;
        }
      }
      this.moduleNamesById.set(nameMap);
      this.activePatternRulesCount.set(rules.filter((r) => r.enabled !== false).length);
    } catch {
      // ignore metadata count errors
    }
  }

  private scopeKeyForCard(card: CardNode): string {
    return (card.moduleId || card.collection || 'general').trim() || 'general';
  }

  private formatScopeLabel(key: string): string {
    return key
      .replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
  }

  private scrollSelectedIntoView(): void {
    const idx = this.selectedIndex();
    const shell = this.cardShells()[idx];
    shell?.scrollIntoViewIfNeeded();
  }
}
