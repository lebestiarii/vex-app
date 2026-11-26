import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import {
  BottomCascadeDirection,
  HUDStyle,
  ThemePreference,
  UISizePreset,
  UserPrefs,
} from '../models/card-node.model';
import { RolodexStateService, UI_SIZE_PRESETS } from '../services/rolodex-state.service';
import { VexBridgeService } from '../services/vex-bridge.service';

@Component({
  selector: 'app-studio-preferences-panel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="studio-panel" aria-labelledby="prefs-panel-title">
      <header class="panel-header">
        <div class="header-copy">
          <h2 id="prefs-panel-title" class="panel-title">Preferences</h2>
          <p class="panel-sub">
            Customize the Search HUD presentation style, width, anchoring behavior, theme, and startup defaults.
            All changes apply immediately to the Search HUD.
          </p>
        </div>
      </header>

      <div class="prefs-sections">
        <section class="pref-card" aria-label="Search HUD Presentation">
          <h3 class="card-heading">Search HUD Presentation</h3>

          <div class="pref-row">
            <div class="pref-copy">
              <div class="pref-label">HUD Style</div>
              <div class="pref-desc">
                Choose between the classic boxed Rolodex or the borderless Floating Notification Stack.
              </div>
            </div>
            <div class="segmented-control" role="radiogroup" aria-label="HUD Style">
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

          <div class="pref-divider" role="separator"></div>

          <div class="pref-row">
            <div class="pref-copy">
              <div class="pref-label">HUD Width</div>
              <div class="pref-desc">
                Width preset applied to the Search HUD in both Classic and Floating Deck modes.
              </div>
            </div>
            <div class="segmented-control size-group" role="radiogroup" aria-label="HUD Width">
              @for (opt of uiSizeOptions; track opt.size) {
                <button
                  type="button"
                  role="radio"
                  class="seg-btn"
                  [class.is-active]="state.uiSize() === opt.size"
                  [attr.aria-checked]="state.uiSize() === opt.size"
                  [title]="opt.label"
                  (click)="selectUISize(opt.size)"
                >
                  {{ opt.size }}
                </button>
              }
            </div>
          </div>

          <div class="pref-divider" role="separator"></div>

          <div class="pref-row">
            <div class="pref-copy">
              <div class="pref-label">Bottom-Anchor Cascade Direction</div>
              <div class="pref-desc">
                When invoked from a bottom taskbar tray, choose whether top matches stack upward from the bar or read top-to-bottom.
              </div>
            </div>
            <div class="segmented-control" role="radiogroup" aria-label="Bottom-Anchor Cascade Direction">
              <button
                type="button"
                role="radio"
                class="seg-btn"
                [class.is-active]="state.bottomCascadeDirection() === 'up'"
                [attr.aria-checked]="state.bottomCascadeDirection() === 'up'"
                (click)="selectBottomCascade('up')"
              >
                Cascade Up
              </button>
              <button
                type="button"
                role="radio"
                class="seg-btn"
                [class.is-active]="state.bottomCascadeDirection() === 'down'"
                [attr.aria-checked]="state.bottomCascadeDirection() === 'down'"
                (click)="selectBottomCascade('down')"
              >
                Cascade Down
              </button>
            </div>
          </div>
        </section>

        <section class="pref-card" aria-label="Appearance and Motion">
          <h3 class="card-heading">Appearance &amp; Motion</h3>

          <div class="pref-row">
            <div class="pref-copy">
              <div class="pref-label">Theme</div>
              <div class="pref-desc">Follow OS appearance automatically or lock Light / Dark mode.</div>
            </div>
            <div class="segmented-control" role="radiogroup" aria-label="Theme">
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

          <div class="pref-divider" role="separator"></div>

          <div class="pref-row">
            <div class="pref-copy">
              <div class="pref-label">Animations</div>
              <div class="pref-desc">
                Disable spring transitions and Floating Deck fanning (renders resting cards cleanly unstacked).
              </div>
            </div>
            <div class="segmented-control compact-group" role="radiogroup" aria-label="Animations">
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
        </section>

        <section class="pref-card" aria-label="Desktop Behavior">
          <h3 class="card-heading">Desktop Behavior</h3>

          <div class="pref-row">
            <div class="pref-copy">
              <div class="pref-label">Stay Awake Default</div>
              <div class="pref-desc">
                Keep the Search HUD open on top when focus moves to another application.
              </div>
            </div>
            <button
              type="button"
              role="switch"
              class="switch-btn"
              [class.is-on]="state.stayAwake()"
              [attr.aria-checked]="state.stayAwake()"
              aria-label="Stay Awake Default"
              (click)="toggleStayAwake()"
            >
              <span class="switch-track" aria-hidden="true">
                <span class="switch-thumb"></span>
              </span>
              <span class="switch-label">{{ state.stayAwake() ? 'On' : 'Off' }}</span>
            </button>
          </div>

          <div class="pref-divider" role="separator"></div>

          <div class="pref-row">
            <div class="pref-copy">
              <div class="pref-label">Launch at Login</div>
              <div class="pref-desc">Start Vex in the system tray automatically when you sign in.</div>
            </div>
            <button
              type="button"
              role="switch"
              class="switch-btn"
              [class.is-on]="launchAtLogin()"
              [attr.aria-checked]="launchAtLogin()"
              aria-label="Launch at Login"
              (click)="toggleLaunchAtLogin()"
            >
              <span class="switch-track" aria-hidden="true">
                <span class="switch-thumb"></span>
              </span>
              <span class="switch-label">{{ launchAtLogin() ? 'On' : 'Off' }}</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
      }
      .studio-panel {
        display: flex;
        flex-direction: column;
        gap: 16px;
        color: var(--text-primary);
      }
      .panel-header {
        padding-bottom: 12px;
        border-bottom: 1px solid var(--border-divider);
      }
      .panel-title {
        margin: 0;
        font-size: 18px;
        font-weight: 700;
      }
      .panel-sub {
        margin: 4px 0 0;
        font-size: 12.5px;
        color: var(--text-muted);
        line-height: 1.45;
      }
      .prefs-sections {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .pref-card {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 16px;
        border-radius: 12px;
        border: 1px solid var(--border-l0);
        background: var(--surface-l0);
      }
      .card-heading {
        margin: 0;
        font-size: 11.5px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--text-muted);
      }
      .pref-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }
      .pref-copy {
        flex: 1;
        min-width: 0;
      }
      .pref-label {
        font-size: 13.5px;
        font-weight: 600;
        color: var(--text-primary);
      }
      .pref-desc {
        margin-top: 2px;
        font-size: 12px;
        color: var(--text-muted);
        line-height: 1.4;
      }
      .pref-divider {
        height: 1px;
        background: var(--border-divider);
      }
      .segmented-control {
        display: inline-grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(74px, 1fr);
        gap: 2px;
        padding: 3px;
        border-radius: 9px;
        border: 1px solid var(--border-nested);
        background: var(--bg-subtle);
        flex-shrink: 0;
      }
      .size-group {
        grid-auto-columns: 52px;
      }
      .compact-group {
        grid-auto-columns: 58px;
      }
      .seg-btn {
        min-block-size: 28px;
        padding: 3px 10px;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: var(--text-secondary);
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
      }
      .seg-btn:hover {
        color: var(--text-primary);
      }
      .seg-btn.is-active {
        background: var(--surface-l0);
        color: var(--text-primary);
        box-shadow: var(--shadow-card);
      }
      .switch-btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 4px 6px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--text-secondary);
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        flex-shrink: 0;
      }
      .switch-track {
        width: 34px;
        height: 19px;
        border-radius: 999px;
        background: var(--border-nested);
        position: relative;
        transition: background-color 140ms ease;
      }
      .switch-btn.is-on .switch-track {
        background: var(--accent);
      }
      .switch-thumb {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 15px;
        height: 15px;
        border-radius: 50%;
        background: var(--surface-l0);
        transition: transform 140ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .switch-btn.is-on .switch-thumb {
        transform: translateX(15px);
      }
      .switch-label {
        min-width: 24px;
        text-align: start;
      }
    `,
  ],
})
export class StudioPreferencesPanelComponent implements OnInit {
  readonly bridge = inject(VexBridgeService);
  readonly state = inject(RolodexStateService);

  readonly launchAtLogin = signal<boolean>(false);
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

  private cachedPrefs: UserPrefs = {
    onboardingCompleted: true,
    powerUserMode: false,
    hudStyle: 'classic',
    bottomCascadeDirection: 'up',
    uiSize: 480,
    theme: 'system',
    animationsEnabled: true,
    stayAwake: false,
  };

  ngOnInit(): void {
    void this.refresh();
  }

  async refresh(): Promise<void> {
    const [prefs, autostart] = await Promise.all([
      this.bridge.getUserPrefs(),
      typeof this.bridge.getLaunchAtLogin === 'function'
        ? this.bridge.getLaunchAtLogin()
        : Promise.resolve(false),
    ]);
    this.cachedPrefs = { ...this.cachedPrefs, ...prefs };
    this.state.hydrateFromPrefs(this.cachedPrefs);
    this.launchAtLogin.set(autostart);
  }

  selectHUDStyle(style: HUDStyle): void {
    this.state.setHUDStyle(style);
    this.persistPatch({ hudStyle: style });
  }

  selectUISize(size: UISizePreset): void {
    if (!UI_SIZE_PRESETS.includes(size)) return;
    this.state.setUISize(size);
    this.persistPatch({ uiSize: size });
  }

  selectBottomCascade(dir: BottomCascadeDirection): void {
    this.state.setBottomCascadeDirection(dir);
    this.persistPatch({ bottomCascadeDirection: dir });
  }

  selectTheme(pref: ThemePreference): void {
    this.state.setThemePreference(pref);
    this.persistPatch({ theme: pref });
  }

  selectAnimations(enabled: boolean): void {
    this.state.setAnimationsEnabled(enabled);
    this.persistPatch({ animationsEnabled: enabled });
  }

  toggleStayAwake(): void {
    const next = !this.state.stayAwake();
    this.state.setStayAwake(next);
    this.cachedPrefs = { ...this.cachedPrefs, stayAwake: next };
    void this.bridge.setStayAwake?.(next);
  }

  async toggleLaunchAtLogin(): Promise<void> {
    const next = !this.launchAtLogin();
    const applied = await this.bridge.setLaunchAtLogin(next);
    this.launchAtLogin.set(applied);
    this.cachedPrefs = { ...this.cachedPrefs, launchAtLogin: applied };
  }

  private persistPatch(patch: Partial<UserPrefs>): void {
    this.cachedPrefs = { ...this.cachedPrefs, ...patch };
    void this.bridge.setUserPrefs?.(this.cachedPrefs);
  }
}
