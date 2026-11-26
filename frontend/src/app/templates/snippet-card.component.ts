import { ChangeDetectionStrategy, Component, computed, linkedSignal } from '@angular/core';
import { SnippetLayoutData, SnippetVar } from '../models/card-node.model';
import { BaseCardTemplate } from './base-card-template';

export interface SnippetSegment {
  kind: 'text' | 'filled' | 'empty';
  text: string;
}

/**
 * SnippetCardComponent (`snippet`):
 * Optional compact inline {{var}} text inputs that live-interpolate into
 * a monospace code block + 1-click [Copy].
 */
@Component({
  selector: 'app-snippet-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="snippet-wrap">
      @if (vars().length > 0) {
        <div class="vars-grid">
          @for (v of vars(); track v.key) {
            <label class="var-field">
              <span class="var-label">{{ v.label }}</span>
              <input
                type="text"
                class="var-input font-mono"
                [value]="varValues()[v.key] ?? ''"
                [placeholder]="v.defaultValue || v.key"
                (input)="updateVar(v.key, $any($event.target).value)"
                [attr.aria-label]="v.label"
              />
            </label>
          }
        </div>
      }

      <div class="code-box">
        <div class="code-header">
          <span class="lang-badge font-mono">{{ language() || 'text' }}</span>
          <div class="code-actions">
            @if (isDirty()) {
              <button
                type="button"
                class="reset-btn"
                (click)="resetVars()"
                aria-label="Reset snippet variables to defaults"
              >
                Reset
              </button>
            }
            <button
              type="button"
              class="copy-btn"
              [class.is-copied]="isCopied('snippet')"
              (click)="triggerCopy(node().title, renderedBody(), 'snippet')"
              [attr.aria-label]="'Copy snippet ' + node().title"
            >
              {{ isCopied('snippet') ? 'Copied ✓' : 'Copy' }}
            </button>
          </div>
        </div>
        <pre class="code-pre"><code class="font-mono">@for (seg of bodySegments(); track $index) {@if (seg.kind === 'text') {<ng-container>{{ seg.text }}</ng-container>} @else {<span class="var-token" [class.is-filled]="seg.kind === 'filled'" [class.is-empty]="seg.kind === 'empty'">{{ seg.text }}</span>}}</code></pre>
      </div>
    </div>
  `,
  styles: [
    `
      .snippet-wrap {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .vars-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
        gap: 6px;
      }
      .var-field {
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
      }
      .var-label {
        font-size: 10.5px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--text-muted);
      }
      .var-input {
        width: 100%;
        min-block-size: 28px;
        padding: 4px 8px;
        border-radius: 7px;
        border: 1px solid var(--border-nested);
        background: var(--bg-input);
        color: var(--text-primary);
        font-size: 12px;
      }
      .var-input:focus {
        border-color: var(--accent);
      }
      .var-input:focus-visible {
        outline: 2px solid var(--focus-ring);
        outline-offset: 2px;
      }
      .code-box {
        border-radius: 8px;
        border: 1px solid var(--border-divider);
        background: var(--card-inner-surface);
        overflow: hidden;
      }
      .code-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 5px 8px;
        border-bottom: 1px solid var(--border-divider);
        background: var(--card-inner-header-bg);
      }
      .lang-badge {
        font-size: 10.5px;
        font-weight: 600;
        text-transform: uppercase;
        color: var(--text-muted);
      }
      .code-actions {
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .reset-btn,
      .copy-btn {
        min-block-size: 22px;
        padding: 2px 8px;
        border-radius: 6px;
        border: 1px solid var(--border-nested);
        background: var(--card-inner-surface);
        color: var(--text-primary);
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
      }
      .reset-btn {
        color: var(--text-secondary);
      }
      .reset-btn:hover {
        background: var(--card-inner-hover-bg);
        border-color: var(--chip-neutral-border);
        color: var(--text-primary);
      }
      .copy-btn:hover {
        background: var(--chip-blue-bg);
        border-color: var(--chip-blue-border);
        color: var(--chip-blue-text);
      }
      .copy-btn.is-copied,
      .copy-btn.is-copied:hover {
        background: var(--chip-green-bg);
        border-color: var(--chip-green-border);
        color: var(--chip-green-text);
      }
      .code-pre {
        margin: 0;
        padding: 9px 10px;
        max-block-size: 240px;
        overflow-x: auto;
        overflow-y: auto;
        scrollbar-width: thin;
        scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
        font-size: 12px;
        line-height: 1.5;
        color: var(--text-primary);
        white-space: pre-wrap;
        word-break: break-word;
      }
      .var-token {
        border-radius: 3px;
        padding: 0 2px;
      }
      .var-token.is-filled {
        background: var(--chip-blue-bg);
        color: var(--chip-blue-text);
      }
      .var-token.is-empty {
        background: var(--chip-amber-bg);
        color: var(--chip-amber-text);
      }
    `,
  ],
})
export class SnippetCardComponent extends BaseCardTemplate<SnippetLayoutData> {
  readonly language = computed(() => (this.node().data?.language ?? '').trim());

  readonly vars = computed<SnippetVar[]>(() => {
    const raw = this.node().data?.vars;
    return Array.isArray(raw) ? raw : [];
  });

  readonly varValues = linkedSignal<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const v of this.vars()) {
      initial[v.key] = v.defaultValue ?? '';
    }
    return initial;
  });

  readonly isDirty = computed(() => {
    const values = this.varValues();
    return this.vars().some((v) => (values[v.key] ?? '') !== (v.defaultValue ?? ''));
  });

  readonly bodySegments = computed<SnippetSegment[]>(() => {
    const template = this.node().data?.body ?? '';
    const values = this.varValues();
    const segments: SnippetSegment[] = [];
    const re = /\{\{\s*([a-zA-Z0-9_.-]+)\s*\}\}/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = re.exec(template)) !== null) {
      if (match.index > lastIndex) {
        segments.push({ kind: 'text', text: template.slice(lastIndex, match.index) });
      }
      const full = match[0];
      const key = match[1];
      const val = values[key];
      if (val !== undefined && val !== '') {
        segments.push({ kind: 'filled', text: val });
      } else {
        segments.push({ kind: 'empty', text: full });
      }
      lastIndex = match.index + full.length;
    }

    if (lastIndex < template.length) {
      segments.push({ kind: 'text', text: template.slice(lastIndex) });
    }
    return segments;
  });

  readonly renderedBody = computed(() =>
    this.bodySegments()
      .map((seg) => seg.text)
      .join(''),
  );

  updateVar(key: string, value: string): void {
    this.varValues.update((prev) => ({ ...prev, [key]: value }));
  }

  resetVars(): void {
    const defaults: Record<string, string> = {};
    for (const v of this.vars()) {
      defaults[v.key] = v.defaultValue ?? '';
    }
    this.varValues.set(defaults);
  }
}
