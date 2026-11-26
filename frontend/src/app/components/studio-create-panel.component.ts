import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  output,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ALL_CARD_LAYOUTS,
  CardLayoutType,
  PatternRule,
  SearchCardDraft,
} from '../models/card-node.model';
import { RolodexStateService } from '../services/rolodex-state.service';
import { VexBridgeService } from '../services/vex-bridge.service';

export type CreateMode = 'card' | 'module' | 'pattern';

const SAMPLE_MODULE_JSON = JSON.stringify(
  {
    id: 'my-team-links',
    name: 'My Team Links',
    category: 'Workspace',
    description: 'Editable team bookmarks and reference snippets.',
    icon: '🧭',
    version: '1.0.0',
    defaultEnabled: true,
    cards: [
      {
        title: 'Engineering Runbook',
        collection: 'workspace',
        layout: 'link',
        icon: '📘',
        chips: [{ label: 'Runbook', tone: 'blue' }],
        data: { url: 'https://example.com/runbook' },
      },
    ],
  },
  null,
  2
);

const SAMPLE_PATTERN_JSON = JSON.stringify(
  {
    id: 'ticket-ref',
    name: 'Support Ticket Decoder',
    enabled: true,
    priority: 60,
    normalize: ['trim', 'uppercase'],
    regex: '^(?P<proj>[A-Z]{2,5})-(?P<num>\\d{3,6})$',
    titleTemplate: 'Ticket · {{proj}}-{{num}}',
    layout: 'segments',
    icon: '🎫',
    defaultExpanded: true,
    chips: [
      { label: '{{proj}}', tone: 'blue' },
      { label: 'Ticket', tone: 'neutral' },
    ],
    segments: [
      { value: '{{proj}}', role: 'PROJECT', meaning: 'Team prefix', tone: 'blue' },
      { value: '{{num}}', role: 'NUMBER', meaning: 'Issue sequence', tone: 'green' },
    ],
    explanationTemplate: 'Structured ticket reference {{proj}}-{{num}}.',
  },
  null,
  2
);

@Component({
  selector: 'app-studio-create-panel',
  standalone: true,
  imports: [FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="studio-panel" aria-labelledby="create-panel-title">
      <header class="panel-header">
        <div class="header-copy">
          <h2 id="create-panel-title" class="panel-title">Create / Author</h2>
          <p class="panel-sub">
            Author individual cards, import strict 9-layout module packs, or register custom pattern rules.
            Changes index immediately and sync to the Search HUD.
          </p>
        </div>
      </header>

      <div class="mode-tabs" role="tablist" aria-label="Creation type">
        <button
          type="button"
          role="tab"
          class="mode-tab"
          [class.is-active]="mode() === 'card'"
          [attr.aria-selected]="mode() === 'card'"
          (click)="mode.set('card')"
        >
          New Card
        </button>
        <button
          type="button"
          role="tab"
          class="mode-tab"
          [class.is-active]="mode() === 'module'"
          [attr.aria-selected]="mode() === 'module'"
          (click)="mode.set('module')"
        >
          New Module JSON
        </button>
        <button
          type="button"
          role="tab"
          class="mode-tab"
          [class.is-active]="mode() === 'pattern'"
          [attr.aria-selected]="mode() === 'pattern'"
          (click)="mode.set('pattern')"
        >
          New Pattern Rule
        </button>
      </div>

      @if (mode() === 'card') {
        <form class="author-card" (ngSubmit)="saveCard()">
          <div class="field-grid">
            <div class="field">
              <label for="create-card-title" class="field-label">Title</label>
              <input
                id="create-card-title"
                name="title"
                type="text"
                class="text-input"
                placeholder="e.g. Production Grafana Dashboard"
                [ngModel]="cardTitle()"
                (ngModelChange)="cardTitle.set($event)"
                required
              />
            </div>

            <div class="field">
              <label for="create-card-collection" class="field-label">Collection</label>
              <input
                id="create-card-collection"
                name="collection"
                type="text"
                class="text-input font-mono"
                placeholder="e.g. bookmarks"
                [ngModel]="cardCollection()"
                (ngModelChange)="cardCollection.set($event)"
                required
              />
            </div>

            <div class="field">
              <label for="create-card-layout" class="field-label">Layout</label>
              <select
                id="create-card-layout"
                name="layout"
                class="text-input"
                [ngModel]="cardLayout()"
                (ngModelChange)="onLayoutChange($event)"
              >
                @for (layout of layouts; track layout) {
                  <option [value]="layout">{{ layout }}</option>
                }
              </select>
            </div>

            <div class="field">
              <label for="create-card-icon" class="field-label">Icon</label>
              <input
                id="create-card-icon"
                name="icon"
                type="text"
                class="text-input"
                placeholder="e.g. 🌐"
                [ngModel]="cardIcon()"
                (ngModelChange)="cardIcon.set($event)"
              />
            </div>
          </div>

          <div class="field">
            <label for="create-card-tags" class="field-label">Tags (comma-separated)</label>
            <input
              id="create-card-tags"
              name="tags"
              type="text"
              class="text-input"
              placeholder="ops, dashboards, metrics"
              [ngModel]="cardTags()"
              (ngModelChange)="cardTags.set($event)"
            />
          </div>

          @if (cardLayout() === 'link') {
            <div class="field">
              <label for="create-card-url" class="field-label">Target URL</label>
              <input
                id="create-card-url"
                name="url"
                type="url"
                class="text-input font-mono"
                placeholder="https://example.com"
                [ngModel]="cardUrl()"
                (ngModelChange)="cardUrl.set($event)"
                required
              />
            </div>
          } @else if (cardLayout() === 'snippet') {
            <div class="field-grid">
              <div class="field">
                <label for="create-snippet-lang" class="field-label">Language</label>
                <input
                  id="create-snippet-lang"
                  name="language"
                  type="text"
                  class="text-input font-mono"
                  placeholder="bash"
                  [ngModel]="snippetLang()"
                  (ngModelChange)="snippetLang.set($event)"
                />
              </div>
            </div>
            <div class="field">
              <label for="create-snippet-body" class="field-label">Snippet Body</label>
              <textarea
                id="create-snippet-body"
                name="snippetBody"
                rows="6"
                class="code-input font-mono"
                [placeholder]="snippetPlaceholder"
                [ngModel]="snippetBody()"
                (ngModelChange)="snippetBody.set($event)"
              ></textarea>
            </div>
          } @else {
            <div class="field">
              <label for="create-card-data" class="field-label">Layout Data JSON</label>
              <textarea
                id="create-card-data"
                name="cardData"
                rows="8"
                class="code-input font-mono"
                [ngModel]="cardDataJson()"
                (ngModelChange)="cardDataJson.set($event)"
              ></textarea>
            </div>
          }

          @if (cardError()) {
            <p class="err-msg" role="alert">{{ cardError() }}</p>
          }

          <div class="action-bar">
            <button type="submit" class="primary-btn" [disabled]="saving() || !canSaveCard()">
              {{ saving() ? 'Saving…' : 'Save Card' }}
            </button>
          </div>
        </form>
      } @else if (mode() === 'module') {
        <section class="author-card" aria-label="Import Module JSON">
          <div class="field-head">
            <label for="create-module-json" class="field-label">Module Manifest JSON (~/.vex/modules/)</label>
            <button type="button" class="mini-btn" (click)="resetModuleDraft()">Load Example</button>
          </div>
          <textarea
            id="create-module-json"
            rows="14"
            class="code-input font-mono"
            [ngModel]="moduleJson()"
            (ngModelChange)="moduleJson.set($event)"
          ></textarea>
          @if (moduleError()) {
            <p class="err-msg" role="alert">{{ moduleError() }}</p>
          }
          <div class="action-bar">
            <button type="button" class="primary-btn" [disabled]="saving()" (click)="saveModule()">
              {{ saving() ? 'Importing…' : 'Validate & Import Module' }}
            </button>
          </div>
        </section>
      } @else {
        <section class="author-card" aria-label="Create Pattern Rule">
          <div class="field-head">
            <label for="create-pattern-json" class="field-label">PatternRule JSON (~/.vex/patterns/)</label>
            <button type="button" class="mini-btn" (click)="resetPatternDraft()">Load Example</button>
          </div>
          <textarea
            id="create-pattern-json"
            rows="14"
            class="code-input font-mono"
            [ngModel]="patternJson()"
            (ngModelChange)="patternJson.set($event)"
          ></textarea>
          @if (patternError()) {
            <p class="err-msg" role="alert">{{ patternError() }}</p>
          }
          <div class="action-bar">
            <button type="button" class="primary-btn" [disabled]="saving()" (click)="savePattern()">
              {{ saving() ? 'Saving…' : 'Save Pattern Rule' }}
            </button>
          </div>
        </section>
      }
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
      .mode-tabs {
        display: inline-flex;
        gap: 4px;
        padding: 3px;
        border-radius: 10px;
        border: 1px solid var(--border-nested);
        background: var(--bg-subtle);
        align-self: flex-start;
      }
      .mode-tab {
        min-block-size: 30px;
        padding: 4px 12px;
        border: 0;
        border-radius: 7px;
        background: transparent;
        color: var(--text-secondary);
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
      }
      .mode-tab:hover {
        color: var(--text-primary);
      }
      .mode-tab.is-active {
        background: var(--surface-l0);
        color: var(--text-primary);
        box-shadow: var(--shadow-card);
      }
      .author-card {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 16px;
        border-radius: 12px;
        border: 1px solid var(--border-l0);
        background: var(--surface-l0);
      }
      .field-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }
      .field {
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .field-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .field-label {
        font-size: 11.5px;
        font-weight: 700;
        color: var(--text-secondary);
      }
      .text-input,
      .code-input {
        width: 100%;
        padding: 7px 10px;
        border-radius: 8px;
        border: 1px solid var(--border-nested);
        background: var(--bg-input);
        color: var(--text-primary);
        font-size: 12.5px;
      }
      .code-input {
        resize: vertical;
        line-height: 1.45;
      }
      .action-bar {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
      }
      .primary-btn {
        min-block-size: 32px;
        padding: 5px 14px;
        border-radius: 8px;
        border: 1px solid var(--chip-blue-border);
        background: var(--chip-blue-bg);
        color: var(--chip-blue-text);
        font-size: 12.5px;
        font-weight: 700;
        cursor: pointer;
      }
      .primary-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .mini-btn {
        min-block-size: 26px;
        padding: 2px 9px;
        border-radius: 7px;
        border: 1px solid var(--border-nested);
        background: var(--bg-subtle);
        color: var(--text-secondary);
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
      }
      .mini-btn:hover {
        background: var(--surface-hover);
        color: var(--text-primary);
      }
      .err-msg {
        margin: 0;
        font-size: 12px;
        color: var(--chip-red-text);
      }
    `,
  ],
})
export class StudioCreatePanelComponent {
  readonly catalogChanged = output<void>();

  readonly bridge = inject(VexBridgeService);
  readonly state = inject(RolodexStateService);

  readonly layouts = ALL_CARD_LAYOUTS;
  readonly snippetPlaceholder = 'kubectl get pods -n {{namespace}}';
  readonly mode = signal<CreateMode>('card');
  readonly saving = signal<boolean>(false);

  // Card form signals
  readonly cardTitle = signal<string>('');
  readonly cardCollection = signal<string>('bookmarks');
  readonly cardLayout = signal<CardLayoutType>('link');
  readonly cardIcon = signal<string>('🌐');
  readonly cardTags = signal<string>('');
  readonly cardUrl = signal<string>('');
  readonly snippetLang = signal<string>('bash');
  readonly snippetBody = signal<string>('');
  readonly cardDataJson = signal<string>(
    JSON.stringify({ summary: 'Quick reference', facts: [{ label: 'Key', value: 'Value', copyable: true }] }, null, 2)
  );
  readonly cardError = signal<string>('');

  // Module & Pattern draft signals
  readonly moduleJson = signal<string>(SAMPLE_MODULE_JSON);
  readonly moduleError = signal<string>('');
  readonly patternJson = signal<string>(SAMPLE_PATTERN_JSON);
  readonly patternError = signal<string>('');

  readonly canSaveCard = computed<boolean>(() => {
    if (!this.cardTitle().trim() || !this.cardCollection().trim()) return false;
    if (this.cardLayout() === 'link') return Boolean(this.cardUrl().trim());
    if (this.cardLayout() === 'snippet') return Boolean(this.snippetBody().trim());
    return Boolean(this.cardDataJson().trim());
  });

  onLayoutChange(next: CardLayoutType): void {
    this.cardLayout.set(next);
    this.cardError.set('');
    const defaults: Partial<Record<CardLayoutType, Record<string, unknown>>> = {
      group: { meta: {} },
      facts: { summary: '', facts: [{ label: 'Key', value: 'Value', copyable: true }] },
      'action-list': {
        rows: [{ primary: 'Primary Item', actions: [{ label: 'Copy', type: 'copy', value: 'value' }] }],
      },
      steps: { steps: [{ label: 'Step 1' }, { label: 'Step 2' }], activeStep: 0, summary: 'Workflow overview' },
      table: { columns: ['Column A', 'Column B'], rows: [['Row 1', 'Value 1']] },
      segments: {
        segments: [{ value: 'ABC', role: 'PREFIX', meaning: 'Example', tone: 'blue' }],
        explanation: 'Token breakdown.',
      },
      convert: { input: '1 unit', output: '2 units' },
    };
    const preset = defaults[next];
    if (preset) {
      this.cardDataJson.set(JSON.stringify(preset, null, 2));
    }
  }

  async saveCard(): Promise<void> {
    this.cardError.set('');
    const title = this.cardTitle().trim();
    const collection = this.cardCollection().trim();
    const layout = this.cardLayout();
    if (!title || !collection) {
      this.cardError.set('Title and collection are required.');
      return;
    }

    let data: Record<string, unknown>;
    if (layout === 'link') {
      const url = this.cardUrl().trim();
      if (!/^https?:\/\//i.test(url)) {
        this.cardError.set('Target URL must start with http:// or https://.');
        return;
      }
      data = { url };
    } else if (layout === 'snippet') {
      const body = this.snippetBody().trim();
      if (!body) {
        this.cardError.set('Snippet body cannot be empty.');
        return;
      }
      data = { language: this.snippetLang().trim() || 'text', body };
    } else {
      try {
        const parsed = JSON.parse(this.cardDataJson());
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          this.cardError.set('Layout data must be a JSON object.');
          return;
        }
        data = parsed as Record<string, unknown>;
      } catch (err) {
        this.cardError.set(err instanceof Error ? err.message : 'Invalid JSON payload');
        return;
      }
    }

    const tags = this.cardTags()
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const draft: SearchCardDraft = {
      title,
      collection,
      layout,
      icon: this.cardIcon().trim() || '📄',
      tags,
      data,
    };

    this.saving.set(true);
    try {
      await this.bridge.upsertCard(draft);
      this.state.showToast(`Saved card "${title}"`, 'info');
      this.cardTitle.set('');
      this.cardUrl.set('');
      this.snippetBody.set('');
      this.catalogChanged.emit();
    } catch (err) {
      this.cardError.set(err instanceof Error ? err.message : 'Failed to save card');
    } finally {
      this.saving.set(false);
    }
  }

  resetModuleDraft(): void {
    this.moduleJson.set(SAMPLE_MODULE_JSON);
    this.moduleError.set('');
  }

  async saveModule(): Promise<void> {
    this.moduleError.set('');
    const raw = this.moduleJson().trim();
    if (!raw) {
      this.moduleError.set('Module JSON cannot be empty.');
      return;
    }
    try {
      JSON.parse(raw);
    } catch (err) {
      this.moduleError.set(err instanceof Error ? err.message : 'Invalid JSON syntax');
      return;
    }

    this.saving.set(true);
    try {
      const mod = await this.bridge.importModuleJSON(raw);
      this.state.showToast(`Imported module "${mod?.name || 'Custom Module'}"`, 'info');
      this.catalogChanged.emit();
    } catch (err) {
      this.moduleError.set(err instanceof Error ? err.message : 'Module validation failed');
    } finally {
      this.saving.set(false);
    }
  }

  resetPatternDraft(): void {
    this.patternJson.set(SAMPLE_PATTERN_JSON);
    this.patternError.set('');
  }

  async savePattern(): Promise<void> {
    this.patternError.set('');
    let parsed: PatternRule;
    try {
      parsed = JSON.parse(this.patternJson()) as PatternRule;
    } catch (err) {
      this.patternError.set(err instanceof Error ? err.message : 'Invalid JSON syntax');
      return;
    }
    if (!parsed?.id?.trim() || !parsed?.regex?.trim() || !parsed?.titleTemplate?.trim()) {
      this.patternError.set('PatternRule requires id, regex, and titleTemplate.');
      return;
    }

    this.saving.set(true);
    try {
      await this.bridge.upsertPatternRule(parsed);
      this.state.showToast(`Saved pattern rule "${parsed.name || parsed.id}"`, 'info');
      this.catalogChanged.emit();
    } catch (err) {
      this.patternError.set(err instanceof Error ? err.message : 'Failed to save PatternRule');
    } finally {
      this.saving.set(false);
    }
  }
}
