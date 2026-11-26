import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { SegmentsLayoutData, SegmentTile } from '../models/card-node.model';
import { BaseCardTemplate } from './base-card-template';

/**
 * SegmentsCardComponent (`segments`):
 * 2–4 equal-width Blue/Amber/Green/Neutral token tiles + 1–2 sentence explanation.
 * Nested children render below inside RolodexCardShellComponent's .nested-stack.
 */
@Component({
  selector: 'app-segments-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="segments-body">
      @if (segments().length > 0) {
        <div
          class="segment-grid"
          role="group"
          aria-label="Decoded segments"
          [attr.data-count]="columnCount()"
          [style.--seg-count]="columnCount()"
        >
          @for (seg of segments(); track seg.role + seg.value + $index) {
            <button
              type="button"
              class="segment-tile"
              [class.is-copied]="isCopied(segCopyKey(seg, $index))"
              [attr.data-tone]="seg.tone || defaultTone($index)"
              (click)="triggerCopy(seg.role, seg.value, segCopyKey(seg, $index))"
              [attr.aria-label]="'Copy ' + seg.role + ' ' + seg.value"
            >
              <span class="seg-value font-mono tabular-nums">{{ seg.value }}</span>
              <span class="seg-role-slot">
                <span class="seg-role" [class.is-dimmed]="isCopied(segCopyKey(seg, $index))">{{ seg.role }}</span>
                @if (isCopied(segCopyKey(seg, $index))) {
                  <span class="seg-copied-badge">Copied ✓</span>
                }
              </span>
              <span class="seg-meaning">{{ seg.meaning }}</span>
            </button>
          }
        </div>
      }

      @if (explanation()) {
        <p class="segments-explanation">{{ explanation() }}</p>
      }
    </div>
  `,
  styles: [
    `
      .segments-body {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .segment-grid {
        display: grid;
        grid-template-columns: repeat(var(--seg-count, 3), minmax(0, 1fr));
        gap: 8px;
      }
      @container (max-width: 370px) {
        .segment-grid:not([data-count='1']) {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      .segment-tile {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        gap: 3px;
        padding: 10px 6px;
        border-radius: 10px;
        border: 1px solid var(--tile-neutral-border);
        background: var(--tile-neutral-bg);
        cursor: pointer;
        transition: border-color 0.14s ease, box-shadow 0.14s ease, background-color 0.14s ease;
        min-width: 0;
      }
      .segment-tile:hover {
        border-color: var(--glow-border);
        box-shadow: var(--shadow-card-hover);
      }
      .segment-tile.is-copied,
      .segment-tile.is-copied:hover {
        border-color: var(--chip-green-border);
        box-shadow: 0 0 0 1px var(--chip-green-border), var(--shadow-card);
      }
      .segment-tile[data-tone='blue'] {
        background: var(--tile-blue-bg);
        border-color: var(--tile-blue-border);
      }
      .segment-tile[data-tone='blue'] .seg-value {
        color: var(--tile-blue-val);
      }
      .segment-tile[data-tone='blue'] .seg-role {
        color: var(--tile-blue-role);
      }
      .segment-tile[data-tone='amber'] {
        background: var(--tile-amber-bg);
        border-color: var(--tile-amber-border);
      }
      .segment-tile[data-tone='amber'] .seg-value {
        color: var(--tile-amber-val);
      }
      .segment-tile[data-tone='amber'] .seg-role {
        color: var(--tile-amber-role);
      }
      .segment-tile[data-tone='green'] {
        background: var(--tile-green-bg);
        border-color: var(--tile-green-border);
      }
      .segment-tile[data-tone='green'] .seg-value {
        color: var(--tile-green-val);
      }
      .segment-tile[data-tone='green'] .seg-role {
        color: var(--tile-green-role);
      }
      .segment-tile[data-tone='neutral'] {
        background: var(--tile-neutral-bg);
        border-color: var(--tile-neutral-border);
      }
      .segment-tile[data-tone='neutral'] .seg-value {
        color: var(--tile-neutral-val);
      }
      .segment-tile[data-tone='neutral'] .seg-role {
        color: var(--tile-neutral-role);
      }
      .seg-value {
        font-size: 14px;
        font-weight: 700;
        line-height: 1.2;
        word-break: break-all;
        font-variant-numeric: tabular-nums;
      }
      .seg-role-slot {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-block-size: 15px;
        max-width: 100%;
      }
      .seg-role {
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .seg-role.is-dimmed {
        opacity: 0;
      }
      .seg-copied-badge {
        position: absolute;
        inset-block-start: 50%;
        inset-inline-start: 50%;
        transform: translate(-50%, -50%);
        white-space: nowrap;
        padding: 1px 6px;
        border-radius: 999px;
        border: 1px solid var(--chip-green-border);
        background: var(--chip-green-bg);
        color: var(--chip-green-text);
        font-size: 9.5px;
        font-weight: 700;
        line-height: 1.25;
        pointer-events: none;
      }
      .seg-meaning {
        font-size: 11.5px;
        font-weight: 600;
        color: var(--text-primary);
        line-height: 1.25;
      }
      .segments-explanation {
        margin: 0;
        padding-block-start: 8px;
        border-block-start: 1px solid var(--border-divider);
        font-size: 12.5px;
        line-height: 1.5;
        color: var(--text-secondary);
      }
    `,
  ],
})
export class SegmentsCardComponent extends BaseCardTemplate<SegmentsLayoutData> {
  readonly segments = computed<SegmentTile[]>(() => {
    const raw = this.node().data?.segments;
    return Array.isArray(raw) ? raw : [];
  });

  readonly columnCount = computed(() => {
    const len = this.segments().length;
    if (len <= 2) return Math.max(1, len);
    return Math.min(4, len);
  });

  readonly explanation = computed(
    () => (this.node().data?.explanation ?? this.node().description ?? '').trim()
  );

  segCopyKey(seg: SegmentTile, index: number): string {
    return `seg-${index}-${seg.role}-${seg.value}`;
  }

  defaultTone(index: number): 'blue' | 'amber' | 'green' {
    const order: ('blue' | 'amber' | 'green')[] = ['blue', 'amber', 'green'];
    return order[index % order.length];
  }
}
