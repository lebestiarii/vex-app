import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { LinkLayoutData } from '../models/card-node.model';
import { BaseCardTemplate } from './base-card-template';

/**
 * LinkCardComponent (`link`):
 * Primarily rendered as a Single-Button clickable card with top-right ↗ (no chevron)
 * directly by RolodexCardShellComponent. This fallback template handles direct
 * instantiation or link cards that also carry nested children.
 */
@Component({
  selector: 'app-link-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (url(); as target) {
      <button
        type="button"
        class="link-fallback-btn"
        (click)="openExternal(target)"
        [attr.aria-label]="'Open ' + node().title"
        [attr.title]="target"
      >
        <span class="link-meta">
          @if (hostname(); as host) {
            <span class="link-host">{{ host }}</span>
          }
          <span class="link-url font-mono">{{ target }}</span>
        </span>
        <span class="link-arrow" aria-hidden="true">↗</span>
      </button>
    }
  `,
  styles: [
    `
      .link-fallback-btn {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 8px 10px;
        border-radius: 8px;
        border: 1px solid var(--border-divider);
        background: var(--card-inner-surface);
        color: var(--text-primary);
        cursor: pointer;
        text-align: start;
        transition:
          background-color 0.14s ease,
          border-color 0.14s ease,
          box-shadow 0.14s ease;
      }
      .link-fallback-btn:hover {
        border-color: var(--chip-blue-border);
        background: var(--chip-blue-bg);
      }
      .link-meta {
        display: flex;
        align-items: center;
        gap: 7px;
        min-width: 0;
        flex: 1;
      }
      .link-host {
        display: inline-flex;
        align-items: center;
        padding: 1.5px 6px;
        border-radius: 5px;
        border: 1px solid var(--chip-neutral-border);
        background: var(--chip-neutral-bg);
        color: var(--chip-neutral-text);
        font-size: 10.5px;
        font-weight: 600;
        white-space: nowrap;
        flex-shrink: 0;
        transition: border-color 0.14s ease, color 0.14s ease;
      }
      .link-fallback-btn:hover .link-host {
        border-color: var(--chip-blue-border);
        color: var(--chip-blue-text);
      }
      .link-url {
        font-size: 12px;
        color: var(--text-secondary);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        min-width: 0;
      }
      .link-arrow {
        color: var(--accent);
        font-weight: 700;
        flex-shrink: 0;
        transition: transform 0.16s cubic-bezier(0.22, 1.4, 0.36, 1);
      }
      .link-fallback-btn:hover .link-arrow {
        transform: translate(1.5px, -1.5px);
      }
      :host-context([data-motion='off']) .link-arrow {
        transition: none;
      }
      :host-context([data-motion='off']) .link-fallback-btn:hover .link-arrow {
        transform: none;
      }
      @media (prefers-reduced-motion: reduce) {
        .link-arrow {
          transition: none;
        }
        .link-fallback-btn:hover .link-arrow {
          transform: none;
        }
      }
    `,
  ],
})
export class LinkCardComponent extends BaseCardTemplate<LinkLayoutData> {
  readonly url = computed(() => (this.node().data?.url ?? '').trim());
  readonly hostname = computed(() => {
    const target = this.url();
    if (!target) return '';
    try {
      return new URL(target).hostname.replace(/^www\./, '');
    } catch {
      return '';
    }
  });
}
