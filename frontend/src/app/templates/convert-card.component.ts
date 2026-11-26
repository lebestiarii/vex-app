import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { ConvertEquivalent, ConvertLayoutData } from '../models/card-node.model';
import { BaseCardTemplate } from './base-card-template';

/**
 * ConvertCardComponent (`convert`):
 * Input ⇄ Output highlight strip + 1-click [Copy] + clickable equivalent pills.
 */
@Component({
  selector: 'app-convert-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="conv-wrap">
      <div class="conv-strip">
        <span class="conv-input font-mono tabular-nums">{{ inputText() }}</span>
        <span class="conv-arrow" aria-hidden="true">⇄</span>
        <span class="conv-output font-mono tabular-nums">{{ outputText() }}</span>
        <button
          type="button"
          class="copy-btn"
          [class.is-copied]="isCopied('converted')"
          (click)="triggerCopy('Converted Value', outputText(), 'converted')"
          [attr.aria-label]="'Copy ' + outputText()"
        >
          {{ isCopied('converted') ? 'Copied ✓' : 'Copy' }}
        </button>
      </div>

      @if (equivalents().length > 0) {
        <div class="equiv-row">
          @for (eq of equivalents(); track eq.label + eq.value + $index) {
            @let equivKey = equivFeedbackKey($index);
            @let equivCopied = isCopied(equivKey);
            <button
              type="button"
              class="equiv-chip"
              [class.is-copied]="equivCopied"
              (click)="triggerCopy(eq.label, eq.value, equivKey)"
              [attr.aria-label]="'Copy ' + eq.label + ' ' + eq.value"
            >
              <span class="eq-label">{{ eq.label }}</span>
              <span class="eq-val font-mono tabular-nums">{{ eq.value }}</span>
              @if (equivCopied) {
                <span class="eq-copied" aria-hidden="true">✓</span>
              }
            </button>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
        container-type: inline-size;
      }
      .conv-wrap {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .conv-strip {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 9px 11px;
        border-radius: 9px;
        border: 1px solid var(--chip-blue-border);
        background: var(--chip-blue-bg);
      }
      .conv-input {
        font-size: 13px;
        font-weight: 600;
        color: var(--text-secondary);
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .conv-arrow {
        color: var(--accent);
        font-weight: 700;
        font-size: 14px;
        flex-shrink: 0;
      }
      .conv-output {
        font-size: 14px;
        font-weight: 700;
        color: var(--chip-blue-text);
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .copy-btn {
        min-block-size: 26px;
        padding: 3px 10px;
        border-radius: 7px;
        border: 1px solid var(--border-nested);
        background: var(--card-inner-surface);
        color: var(--text-primary);
        font-size: 11.5px;
        font-weight: 600;
        cursor: pointer;
        flex-shrink: 0;
        white-space: nowrap;
        transition:
          background-color 0.14s ease,
          border-color 0.14s ease,
          color 0.14s ease;
      }
      .copy-btn:hover {
        border-color: var(--chip-blue-border);
        background: var(--card-inner-hover-bg);
        color: var(--chip-blue-text);
      }
      .copy-btn.is-copied,
      .copy-btn.is-copied:hover {
        border-color: var(--chip-green-border);
        background: var(--chip-green-bg);
        color: var(--chip-green-text);
      }
      .equiv-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .equiv-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 8px;
        border-radius: 7px;
        border: 1px solid var(--border-nested);
        background: var(--card-inner-surface);
        font-size: 11.5px;
        cursor: pointer;
        transition:
          background-color 0.14s ease,
          border-color 0.14s ease,
          color 0.14s ease;
      }
      .equiv-chip:hover {
        border-color: var(--chip-blue-border);
        background: var(--chip-blue-bg);
      }
      .equiv-chip.is-copied,
      .equiv-chip.is-copied:hover {
        border-color: var(--chip-green-border);
        background: var(--chip-green-bg);
        color: var(--chip-green-text);
      }
      .eq-label {
        color: var(--text-muted);
      }
      .eq-val {
        font-weight: 600;
        color: var(--text-primary);
      }
      .equiv-chip.is-copied .eq-label,
      .equiv-chip.is-copied .eq-val {
        color: var(--chip-green-text);
      }
      .eq-copied {
        font-weight: 700;
        color: var(--chip-green-text);
      }
      @container (max-width: 340px) {
        .conv-strip {
          flex-wrap: wrap;
          align-items: center;
          gap: 6px 8px;
        }
        .conv-output {
          flex: 1 1 120px;
        }
        .copy-btn {
          margin-inline-start: auto;
        }
      }
    `,
  ],
})
export class ConvertCardComponent extends BaseCardTemplate<ConvertLayoutData> {
  readonly inputText = computed(() => this.node().data?.input || this.node().title);
  readonly outputText = computed(() => this.node().data?.output || '');
  readonly equivalents = computed<ConvertEquivalent[]>(() => {
    const raw = this.node().data?.equivalents;
    return Array.isArray(raw) ? raw : [];
  });

  equivFeedbackKey(index: number): string {
    return `equiv-${index}`;
  }
}
