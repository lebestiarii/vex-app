import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { StepItem, StepsLayoutData } from '../models/card-node.model';
import { BaseCardTemplate } from './base-card-template';

/**
 * StepsCardComponent (`steps`):
 * N-step visual timeline (horizontal up to 4 steps, compact vertical stepper at >4 steps or narrow widths)
 * + summary + optional bullets.
 */
@Component({
  selector: 'app-steps-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="steps-body">
      @if (steps().length > 0) {
        <ol
          class="timeline"
          [class.is-vertical]="steps().length > 4"
          [style.--step-count]="steps().length"
          aria-label="Process steps"
        >
          @for (step of steps(); track step.label + $index) {
            <li
              class="timeline-step"
              [class.completed]="isCompleted($index)"
              [class.active]="isActive($index)"
              [attr.aria-current]="isActive($index) ? 'step' : null"
            >
              <div class="step-track">
                <span class="step-badge">
                  @if (isCompleted($index)) {
                    <span aria-hidden="true">✓</span>
                    <span class="visually-hidden">Step {{ $index + 1 }} completed</span>
                  } @else {
                    {{ $index + 1 }}
                  }
                </span>
                @if (!$last) {
                  <span class="step-line" aria-hidden="true"></span>
                }
              </div>
              <div class="step-content">
                <div class="step-label">{{ step.label }}</div>
                @if (step.caption) {
                  <div class="step-caption">{{ step.caption }}</div>
                }
              </div>
            </li>
          }
        </ol>
      }

      @if (summary()) {
        <p class="steps-summary">{{ summary() }}</p>
      }

      @if (bullets().length > 0) {
        <ul class="steps-bullets">
          @for (item of bullets(); track $index) {
            <li>{{ item }}</li>
          }
        </ul>
      }
    </div>
  `,
  styles: [
    `
      .steps-body {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .timeline {
        list-style: none;
        margin: 0;
        padding: 10px;
        display: grid;
        grid-template-columns: repeat(var(--step-count, 4), minmax(0, 1fr));
        gap: 6px;
        border-radius: 9px;
        border: 1px solid var(--border-divider);
        background: var(--card-inner-surface);
      }
      .timeline-step {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .step-track {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .step-content {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
      }
      .step-badge {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-family: var(--font-mono);
        font-size: 11px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        border: 1.5px solid var(--border-nested);
        background: var(--bg-subtle);
        color: var(--text-muted);
        flex-shrink: 0;
      }
      .timeline-step.completed .step-badge {
        background: var(--chip-green-bg);
        border-color: var(--chip-green-border);
        color: var(--chip-green-text);
      }
      .timeline-step.active .step-badge {
        background: var(--chip-blue-bg);
        border-color: var(--accent);
        color: var(--chip-blue-text);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 22%, transparent);
      }
      .step-line {
        flex: 1;
        height: 2px;
        background: var(--border-divider);
        border-radius: 2px;
      }
      .timeline-step.completed .step-line {
        background: var(--chip-green-border);
      }
      .timeline-step.active .step-line {
        background: var(--chip-blue-border);
      }
      .step-label {
        font-size: 11.5px;
        font-weight: 700;
        color: var(--text-primary);
        line-height: 1.25;
        overflow-wrap: anywhere;
      }
      .timeline-step.active .step-label {
        color: var(--chip-blue-text);
      }
      .step-caption {
        font-size: 10.5px;
        color: var(--text-muted);
        line-height: 1.3;
        overflow-wrap: anywhere;
      }
      .timeline.is-vertical {
        grid-template-columns: minmax(0, 1fr);
        gap: 0;
      }
      .timeline.is-vertical .timeline-step {
        display: grid;
        grid-template-columns: 20px minmax(0, 1fr);
        column-gap: 10px;
        align-items: stretch;
      }
      .timeline.is-vertical .step-track {
        flex-direction: column;
        align-items: center;
        gap: 3px;
      }
      .timeline.is-vertical .step-line {
        width: 2px;
        height: auto;
        min-block-size: 14px;
        flex: 1;
      }
      .timeline.is-vertical .step-content {
        padding-block-end: 10px;
      }
      .timeline.is-vertical .timeline-step:last-child .step-content {
        padding-block-end: 0;
      }
      @container (max-width: 340px) {
        .timeline {
          grid-template-columns: minmax(0, 1fr);
          gap: 0;
        }
        .timeline-step {
          display: grid;
          grid-template-columns: 20px minmax(0, 1fr);
          column-gap: 10px;
          align-items: stretch;
        }
        .step-track {
          flex-direction: column;
          align-items: center;
          gap: 3px;
        }
        .step-line {
          width: 2px;
          height: auto;
          min-block-size: 14px;
          flex: 1;
        }
        .step-content {
          padding-block-end: 10px;
        }
        .timeline-step:last-child .step-content {
          padding-block-end: 0;
        }
      }
      .steps-summary {
        margin: 0;
        font-size: 12.5px;
        line-height: 1.55;
        color: var(--text-secondary);
      }
      .steps-bullets {
        margin: 0;
        padding-inline-start: 18px;
        display: flex;
        flex-direction: column;
        gap: 5px;
        font-size: 12px;
        color: var(--text-secondary);
        line-height: 1.5;
      }
      .steps-bullets li::marker {
        color: var(--accent);
      }
      .visually-hidden {
        position: absolute;
        clip-path: inset(50%);
        overflow: hidden;
        width: 1px;
        height: 1px;
        margin: -1px;
        padding: 0;
        border: 0;
        white-space: nowrap;
      }
    `,
  ],
})
export class StepsCardComponent extends BaseCardTemplate<StepsLayoutData> {
  readonly activeStep = computed(() => this.node().data?.activeStep ?? 0);

  readonly steps = computed<StepItem[]>(() => {
    const raw = this.node().data?.steps;
    return Array.isArray(raw) ? raw : [];
  });

  readonly summary = computed(
    () => (this.node().data?.summary ?? this.node().description ?? '').trim()
  );

  readonly bullets = computed<string[]>(() => {
    const raw = this.node().data?.bullets;
    return Array.isArray(raw) ? raw : [];
  });

  isCompleted(index: number): boolean {
    const active = this.activeStep();
    return active > 0 && index + 1 < active;
  }

  isActive(index: number): boolean {
    const active = this.activeStep();
    return active > 0 && index + 1 === active;
  }
}
