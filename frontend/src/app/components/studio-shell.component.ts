import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { StudioSection, UserPrefs } from '../models/card-node.model';
import { RolodexStateService } from '../services/rolodex-state.service';
import { VexBridgeService } from '../services/vex-bridge.service';
import { ModulesPanelComponent } from './modules-dialog.component';
import { PatternsPanelComponent } from './patterns-dialog.component';
import { StudioCreatePanelComponent } from './studio-create-panel.component';
import { StudioPreferencesPanelComponent } from './studio-preferences-panel.component';
import { ToastRegionComponent } from './toast-region.component';

@Component({
  selector: 'app-studio-shell',
  standalone: true,
  imports: [
    ModulesPanelComponent,
    PatternsPanelComponent,
    StudioCreatePanelComponent,
    StudioPreferencesPanelComponent,
    ToastRegionComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="studio-layout">
      <aside class="studio-sidebar" aria-label="Vex Studio navigation">
        <div class="studio-brand">
          <h1 class="brand-title">Vex Studio</h1>
          <span class="brand-version font-mono">v{{ appVersion() }}</span>
        </div>

        <nav class="studio-nav" role="tablist" aria-label="Studio sections" aria-orientation="vertical">
          <button
            type="button"
            role="tab"
            class="nav-item"
            [class.is-active]="activeSection() === 'modules'"
            [attr.aria-selected]="activeSection() === 'modules'"
            (click)="selectSection('modules')"
          >
            <span>Modules &amp; MCP</span>
            <span class="nav-badge font-mono">{{ modulesCount() }}</span>
          </button>

          <button
            type="button"
            role="tab"
            class="nav-item"
            [class.is-active]="activeSection() === 'patterns'"
            [attr.aria-selected]="activeSection() === 'patterns'"
            (click)="selectSection('patterns')"
          >
            <span>Pattern Rules</span>
            <span class="nav-badge font-mono">{{ patternsCount() }}</span>
          </button>

          <button
            type="button"
            role="tab"
            class="nav-item"
            [class.is-active]="activeSection() === 'create'"
            [attr.aria-selected]="activeSection() === 'create'"
            (click)="selectSection('create')"
          >
            <span>Create / Author</span>
          </button>

          <button
            type="button"
            role="tab"
            class="nav-item"
            [class.is-active]="activeSection() === 'preferences'"
            [attr.aria-selected]="activeSection() === 'preferences'"
            (click)="selectSection('preferences')"
          >
            <span>Preferences</span>
          </button>
        </nav>

        <div class="sidebar-footer">
          <div class="sync-note">Changes sync live to the Search HUD.</div>
        </div>
      </aside>

      <main class="studio-content" role="tabpanel">
        @switch (activeSection()) {
          @case ('modules') {
            <app-modules-panel
              #modulesPanel
              [onboardingMode]="onboardingMode()"
              (modulesChanged)="onCatalogChanged()"
            />
          }
          @case ('patterns') {
            <app-patterns-panel
              #patternsPanel
              (patternsChanged)="onCatalogChanged()"
            />
          }
          @case ('create') {
            <app-studio-create-panel (catalogChanged)="onCatalogChanged()" />
          }
          @default {
            <app-studio-preferences-panel #prefsPanel />
          }
        }
      </main>
    </div>

    <app-toast-region />
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
        height: 100%;
        background: var(--bg-canvas);
        color: var(--text-primary);
      }

      .studio-layout {
        display: grid;
        grid-template-columns: 224px minmax(0, 1fr);
        height: 100vh;
        width: 100%;
        background: var(--bg-canvas);
      }

      .studio-sidebar {
        display: flex;
        flex-direction: column;
        padding: 18px 12px 14px;
        border-right: 1px solid var(--border-divider);
        background: var(--surface-l0);
        gap: 16px;
      }

      .studio-brand {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        padding: 0 8px;
      }

      .brand-title {
        margin: 0;
        font-size: 15.5px;
        font-weight: 700;
        letter-spacing: -0.01em;
      }

      .brand-version {
        font-size: 11px;
        color: var(--text-muted);
      }

      .studio-nav {
        display: flex;
        flex-direction: column;
        gap: 4px;
        flex: 1;
      }

      .nav-item {
        width: 100%;
        min-block-size: 36px;
        padding: 6px 10px;
        border: 1px solid transparent;
        border-radius: 9px;
        background: transparent;
        color: var(--text-secondary);
        font-size: 13px;
        font-weight: 600;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        cursor: pointer;
        text-align: start;
        transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
      }

      .nav-item:hover {
        background: var(--surface-hover);
        color: var(--text-primary);
      }

      .nav-item.is-active {
        background: var(--chip-blue-bg);
        border-color: var(--chip-blue-border);
        color: var(--chip-blue-text);
      }

      .nav-badge {
        padding: 1px 7px;
        border-radius: 999px;
        background: var(--bg-subtle);
        border: 1px solid var(--border-nested);
        color: var(--text-secondary);
        font-size: 11px;
      }

      .nav-item.is-active .nav-badge {
        background: var(--surface-l0);
        border-color: var(--chip-blue-border);
        color: var(--chip-blue-text);
      }

      .sidebar-footer {
        padding: 10px 8px 0;
        border-top: 1px solid var(--border-divider);
      }

      .sync-note {
        font-size: 11.5px;
        color: var(--text-muted);
        line-height: 1.4;
      }

      .studio-content {
        overflow-y: auto;
        padding: 24px 28px 32px;
        min-width: 0;
        scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
      }
    `,
  ],
})
export class StudioShellComponent implements OnInit {
  readonly bridge = inject(VexBridgeService);
  readonly state = inject(RolodexStateService);
  private readonly destroyRef = inject(DestroyRef);

  readonly activeSection = signal<StudioSection>(this.resolveInitialSection());
  readonly onboardingMode = signal<boolean>(false);
  readonly appVersion = signal<string>('0.2.0');
  readonly modulesCount = signal<number>(0);
  readonly patternsCount = signal<number>(0);

  private readonly modulesPanel = viewChild<ModulesPanelComponent>('modulesPanel');
  private readonly patternsPanel = viewChild<PatternsPanelComponent>('patternsPanel');
  private readonly prefsPanel = viewChild<StudioPreferencesPanelComponent>('prefsPanel');

  ngOnInit(): void {
    this.setupLiveEvents();
    void this.hydrateStudio();
  }

  async hydrateStudio(): Promise<void> {
    const [info, prefs] = await Promise.all([
      this.bridge.getAppInfo(),
      this.bridge.getUserPrefs(),
    ]);
    this.appVersion.set(info.version || '0.2.0');
    this.state.hydrateFromPrefs(prefs);
    this.onboardingMode.set(!prefs.onboardingCompleted);
    await this.refreshCounts();
  }

  selectSection(section: StudioSection): void {
    this.activeSection.set(section);
  }

  async onCatalogChanged(): Promise<void> {
    await this.refreshCounts();
  }

  async refreshCounts(): Promise<void> {
    try {
      const [mods, rules] = await Promise.all([
        this.bridge.listModules(),
        this.bridge.listPatternRules(),
      ]);
      this.modulesCount.set(mods.length);
      this.patternsCount.set(rules.filter((r) => r.enabled !== false).length);
      if (mods.length > 0) {
        this.onboardingMode.set(false);
      }
    } catch {
      // ignore count refresh errors
    }
  }

  private setupLiveEvents(): void {
    if (typeof this.bridge.onEvent !== 'function') return;

    const offSection = this.bridge.onEvent<string>('vex:studio-section', (sec) => {
      this.activeSection.set(this.normalizeSection(sec));
      void this.refreshCounts();
    });

    const offPrefs = this.bridge.onEvent<UserPrefs>('vex:prefs-changed', (prefs) => {
      if (prefs && typeof prefs === 'object') {
        this.state.hydrateFromPrefs(prefs);
        void this.prefsPanel()?.refresh();
      }
    });

    const offAwake = this.bridge.onEvent<boolean>('vex:stay-awake-changed', (enabled) => {
      if (typeof enabled === 'boolean') {
        this.state.setStayAwake(enabled);
      }
    });

    const offCatalog = this.bridge.onEvent('vex:catalog-changed', () => {
      void this.refreshCounts();
      void this.modulesPanel()?.refresh();
      void this.patternsPanel()?.refresh();
    });

    this.destroyRef.onDestroy(() => {
      offSection();
      offPrefs();
      offAwake();
      offCatalog();
    });
  }

  private resolveInitialSection(): StudioSection {
    if (typeof window === 'undefined') return 'preferences';
    const params = new URLSearchParams(window.location.search);
    const sec = params.get('section');
    if (sec) return this.normalizeSection(sec);
    const hash = window.location.hash.replace(/^#\/?/, '');
    if (hash.startsWith('studio/')) {
      return this.normalizeSection(hash.slice('studio/'.length));
    }
    return 'preferences';
  }

  private normalizeSection(raw: string): StudioSection {
    const clean = (raw ?? '').toLowerCase().trim();
    if (clean === 'modules') return 'modules';
    if (clean === 'patterns') return 'patterns';
    if (clean === 'create' || clean === 'author') return 'create';
    return 'preferences';
  }
}
