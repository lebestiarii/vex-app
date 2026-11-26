import { NgComponentOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import {
  ActionListLayoutData,
  CardAction,
  CardNode,
  ConvertLayoutData,
  FactsLayoutData,
  GlanceChip,
  LinkLayoutData,
  SegmentsLayoutData,
  SnippetLayoutData,
  StepsLayoutData,
  TableLayoutData,
} from '../models/card-node.model';
import { CardTemplateRegistry } from '../services/card-template-registry.service';
import { RolodexStateService } from '../services/rolodex-state.service';
import { VexBridgeService } from '../services/vex-bridge.service';

function hasRenderableLayoutBody(node: CardNode<any>): boolean {
  const data = node.data ?? {};
  switch (node.layout) {
    case 'group':
      return false;
    case 'link': {
      const d = data as LinkLayoutData;
      return Boolean(d.url?.trim());
    }
    case 'action-list': {
      const d = data as ActionListLayoutData;
      return Array.isArray(d.rows) && d.rows.length > 0;
    }
    case 'facts': {
      const d = data as FactsLayoutData;
      return (
        Boolean(d.summary?.trim()) ||
        (Array.isArray(d.facts) && d.facts.length > 0) ||
        (Array.isArray(d.views) && d.views.some((v) => Array.isArray(v.facts) && v.facts.length > 0)) ||
        (Array.isArray(node.actions) && node.actions.length > 0)
      );
    }
    case 'segments': {
      const d = data as SegmentsLayoutData;
      return (
        (Array.isArray(d.segments) && d.segments.length > 0) ||
        Boolean(d.explanation?.trim()) ||
        Boolean(node.description?.trim())
      );
    }
    case 'steps': {
      const d = data as StepsLayoutData;
      return (
        (Array.isArray(d.steps) && d.steps.length > 0) ||
        Boolean(d.summary?.trim()) ||
        (Array.isArray(d.bullets) && d.bullets.length > 0)
      );
    }
    case 'convert': {
      const d = data as ConvertLayoutData;
      return Boolean(d.input?.trim()) || Boolean(d.output?.trim());
    }
    case 'table': {
      const d = data as TableLayoutData;
      return Array.isArray(d.columns) && d.columns.length > 0;
    }
    case 'snippet': {
      const d = data as SnippetLayoutData;
      return Boolean(d.body?.trim());
    }
    default:
      return false;
  }
}

@Component({
  selector: 'app-rolodex-card-shell',
  standalone: true,
  imports: [NgComponentOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (singleLinkUrl(); as directUrl) {
      @if (canPin()) {
        <!-- L0 Pinnable Link Card: stretched native button + sibling native Pin button (zero nested interactive controls) -->
        <article
          class="rolodex-card single-link-card has-pin-sibling"
          [attr.data-depth]="depthClamped()"
          [class.selected]="selected()"
        >
          <div class="header-row-1">
            <div class="identity">
              <span class="card-icon" aria-hidden="true">{{ activeNode().icon || '🌐' }}</span>
              <button
                type="button"
                class="title-trigger link-card-trigger"
                [class.title-l0]="depth() === 0"
                [class.title-nested]="depth() > 0"
                [attr.aria-label]="'Open ' + activeNode().title"
                [attr.title]="singleLinkTooltip()"
                (click)="openSingleLink(directUrl)"
              >
                {{ activeNode().title }}
              </button>
            </div>
            <div class="right-controls">
              <button
                type="button"
                class="pin-btn"
                [class.pinned]="isPinned()"
                [class.pin-shake]="isShaking()"
                [attr.aria-pressed]="isPinned()"
                [attr.aria-label]="isPinned() ? 'Unpin ' + activeNode().title : 'Pin ' + activeNode().title"
                (click)="onPinClick($event)"
              >
                <span class="pin-glyph" [class.muted]="!isPinned()" aria-hidden="true">
                  <svg viewBox="0 0 16 16" class="pin-svg">
                    <path
                      d="M9.8 2.6 13.4 6.2 12.1 7.5 10.6 7 8.4 9.2 8.9 11.4 7.7 12.6 5.5 10.4 2.7 13.3 5.6 10.5 3.4 8.3 4.6 7.1 6.8 7.6 9 5.4 8.5 3.9Z"
                      fill="currentColor"
                      [attr.fill-opacity]="isPinned() ? 0.24 : 0"
                      stroke="currentColor"
                      stroke-width="1.3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
              </button>
              <span class="external-arrow" aria-hidden="true">↗</span>
            </div>
          </div>

          @if (displayChips().length > 0) {
            <div class="header-row-2">
              @for (chip of displayChips(); track chip.label + $index) {
                <span
                  class="glance-chip"
                  [attr.data-tone]="chip.tone"
                  [class.is-mono]="shouldUseMono(chip)"
                >
                  @if (chip.dot) {
                    <span class="chip-dot" [attr.data-dot]="chip.dot" aria-hidden="true"></span>
                  }
                  {{ chip.renderedLabel }}
                </span>
              }
            </div>
          }
        </article>
      } @else {
        <!-- Link Layout without Pin: Single-Button clickable card with top-right ↗, no chevron -->
        <button
          type="button"
          class="rolodex-card single-link-card"
          [attr.data-depth]="depthClamped()"
          [class.selected]="selected()"
          (click)="openSingleLink(directUrl)"
          [attr.aria-label]="'Open ' + activeNode().title"
          [attr.title]="singleLinkTooltip()"
        >
          <div class="header-row-1">
            <div class="identity">
              <span class="card-icon" aria-hidden="true">{{ activeNode().icon || '🌐' }}</span>
              <span class="title-text" [class.title-l0]="depth() === 0" [class.title-nested]="depth() > 0">
                {{ activeNode().title }}
              </span>
            </div>
            <div class="right-controls">
              <span class="external-arrow" aria-hidden="true">↗</span>
            </div>
          </div>

          @if (displayChips().length > 0) {
            <div class="header-row-2">
              @for (chip of displayChips(); track chip.label + $index) {
                <span
                  class="glance-chip"
                  [attr.data-tone]="chip.tone"
                  [class.is-mono]="shouldUseMono(chip)"
                >
                  @if (chip.dot) {
                    <span class="chip-dot" [attr.data-dot]="chip.dot" aria-hidden="true"></span>
                  }
                  {{ chip.renderedLabel }}
                </span>
              }
            </div>
          }
        </button>
      }
    } @else {
      <!-- Standard Stacked Card (expandable ONLY when leaf body or children exist) -->
      <article
        class="rolodex-card"
        [attr.data-depth]="depthClamped()"
        [class.expanded]="isExpandable() && effectiveExpanded()"
        [class.selected]="selected()"
        [class.is-nested-pop]="nestedPop()"
      >
        <div
          class="header-strip"
          [class.is-static]="!isExpandable()"
          (click)="isExpandable() && toggleExpanded()"
        >
          <div class="header-row-1">
            <div class="identity">
              <span class="card-icon" aria-hidden="true">{{ activeNode().icon || '📄' }}</span>
              @if (isExpandable()) {
                <button
                  type="button"
                  class="title-trigger"
                  [class.title-l0]="depth() === 0"
                  [class.title-nested]="depth() > 0"
                  [attr.aria-expanded]="effectiveExpanded()"
                  [attr.aria-controls]="panelId()"
                  (click)="onTitleClick($event)"
                  (keydown)="onHeaderTriggerKeydown($event)"
                >
                  {{ activeNode().title }}
                </button>
              } @else {
                <span
                  class="title-text"
                  [class.title-l0]="depth() === 0"
                  [class.title-nested]="depth() > 0"
                >
                  {{ activeNode().title }}
                </span>
              }
            </div>

            <div class="right-controls">
              @if (canPin()) {
                <button
                  type="button"
                  class="pin-btn"
                  [class.pinned]="isPinned()"
                  [class.pin-shake]="isShaking()"
                  [attr.aria-pressed]="isPinned()"
                  [attr.aria-label]="isPinned() ? 'Unpin ' + activeNode().title : 'Pin ' + activeNode().title"
                  (click)="onPinClick($event)"
                >
                  <span class="pin-glyph" [class.muted]="!isPinned()" aria-hidden="true">
                    <svg viewBox="0 0 16 16" class="pin-svg">
                      <path
                        d="M9.8 2.6 13.4 6.2 12.1 7.5 10.6 7 8.4 9.2 8.9 11.4 7.7 12.6 5.5 10.4 2.7 13.3 5.6 10.5 3.4 8.3 4.6 7.1 6.8 7.6 9 5.4 8.5 3.9Z"
                        fill="currentColor"
                        [attr.fill-opacity]="isPinned() ? 0.24 : 0"
                        stroke="currentColor"
                        stroke-width="1.3"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </span>
                </button>
              }

              @if (activeNode().layout === 'group' && nestedChildren().length > 0) {
                <span class="group-count-pill font-mono" aria-hidden="true">{{ nestedChildren().length }}</span>
              }

              @if (isExpandable()) {
                <span class="chevron" [class.open]="effectiveExpanded()" aria-hidden="true">
                  <svg viewBox="0 0 12 12" class="chevron-svg">
                    <path d="M4 2.5L8.5 6L4 9.5Z" fill="currentColor" />
                  </svg>
                </span>
              }
            </div>
          </div>

          @if (displayChips().length > 0) {
            <div class="header-row-2">
              @for (chip of displayChips(); track chip.label + $index) {
                <span
                  class="glance-chip"
                  [attr.data-tone]="chip.tone"
                  [class.is-mono]="shouldUseMono(chip)"
                >
                  @if (chip.dot) {
                    <span class="chip-dot" [attr.data-dot]="chip.dot" aria-hidden="true"></span>
                  }
                  {{ chip.renderedLabel }}
                </span>
              }
            </div>
          }
        </div>

        @if (isExpandable()) {
          <div
            class="nested-wrapper"
            [attr.id]="panelId()"
            [class.is-expanded]="effectiveExpanded()"
            [attr.inert]="!effectiveExpanded() ? '' : null"
          >
            <div class="nested-wrapper-inner">
              @if (bodyMounted()) {
                <div class="expanded-body" [class.is-collapsing]="!effectiveExpanded()">
                  @if (showLeafBody()) {
                    <div class="leaf-slot">
                      <ng-container
                        *ngComponentOutlet="templateComponent(); inputs: outletInputs()"
                      />
                    </div>
                  }

                  @if (manualLiveHttpAction(); as liveAct) {
                    <div class="live-fetch-bar">
                      <button
                        type="button"
                        class="live-fetch-btn"
                        [disabled]="fetchingLive()"
                        (click)="fetchLiveHttp(liveAct)"
                      >
                        <span aria-hidden="true">⚡</span>
                        {{ fetchingLive() ? 'Fetching…' : (liveAct.label || 'Fetch Live Data') }}
                      </button>
                      @if (liveAct.env?.['liveHttpAuth'] && liveAct.env?.['liveHttpAuth'] !== 'none') {
                        <span class="live-auth-tag font-mono">{{ liveAct.env?.['liveHttpAuth'] }}</span>
                      }
                    </div>
                  }

                  @if (nestedChildren().length > 0) {
                    <div class="nested-stack" role="group" [attr.aria-label]="activeNode().title + ' items'">
                      @for (child of nestedChildren(); track child.id) {
                        <app-rolodex-card-shell [node]="child" [depth]="depth() + 1" [stowed]="stowed()" />
                      }
                    </div>
                  }
                </div>
              }
            </div>
          </div>
        }
      </article>
    }
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
      }

      .rolodex-card {
        display: block;
        width: 100%;
        border: 1px solid var(--border-l0);
        transition:
          background-color 150ms ease,
          border-color 150ms ease,
          box-shadow 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }

      /* Depth-driven alternating inset surfaces (NO left-rail lines) */
      .rolodex-card[data-depth='0'] {
        --card-inner-surface: var(--surface-l1);
        background: var(--surface-l0);
        border-color: var(--border-l0);
        border-radius: 12px;
        padding: 12px;
        box-shadow: var(--shadow-card);
        transition:
          transform 150ms cubic-bezier(0.2, 0.8, 0.2, 1),
          background-color 150ms ease,
          border-color 150ms ease,
          box-shadow 150ms cubic-bezier(0.2, 0.8, 0.2, 1);
      }

      .rolodex-card[data-depth='0']:hover:not(:has(.rolodex-card:hover)) {
        transform: translateY(-1px);
        border-color: var(--glow-border);
        box-shadow: var(--glow-shadow), var(--shadow-card-hover);
      }

      .rolodex-card[data-depth='0']:active:not(:has(.rolodex-card:active, .expanded-body :is(button, a):active, .pin-btn:active)) {
        transform: scale(0.994);
        transition-duration: 80ms;
        transition-timing-function: ease-out;
      }

      .rolodex-card[data-depth='1'] {
        --card-inner-surface: var(--surface-l0);
        background: var(--surface-l1);
        border-color: var(--border-nested);
        border-radius: 10px;
        padding: 10px;
        transform-origin: center top;
        transition:
          transform 150ms cubic-bezier(0.22, 1.25, 0.36, 1),
          border-color 140ms ease,
          box-shadow 140ms ease;
      }

      .rolodex-card[data-depth='2'] {
        --card-inner-surface: var(--surface-l1);
        background: var(--surface-l2);
        border-color: var(--border-nested);
        border-radius: 10px;
        padding: 10px;
        transform-origin: center top;
        transition:
          transform 150ms cubic-bezier(0.22, 1.25, 0.36, 1),
          border-color 140ms ease,
          box-shadow 140ms ease;
      }

      .rolodex-card[data-depth='1']:hover:not(:has(.rolodex-card:hover)),
      .rolodex-card[data-depth='2']:hover {
        border-color: var(--glow-border);
        box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.14);
      }

      .rolodex-card[data-depth='1']:active:not(:has(.rolodex-card:active)),
      .rolodex-card[data-depth='2']:active {
        transform: scale(0.985);
        transition-duration: 75ms;
      }

      /* Level 0 focus / selection glow */
      .rolodex-card[data-depth='0'].selected {
        border-color: var(--glow-border);
        box-shadow: var(--glow-shadow), var(--shadow-card);
      }

      /* Single-button Link mode */
      .single-link-card {
        position: relative;
        text-align: start;
        cursor: pointer;
      }

      .single-link-card:hover {
        border-color: var(--glow-border);
        background: var(--surface-hover);
        box-shadow: var(--glow-shadow), var(--shadow-card-hover);
      }

      .single-link-card.has-pin-sibling:has(.link-card-trigger:focus-visible) {
        border-color: var(--glow-border);
        box-shadow: var(--glow-shadow), var(--shadow-card);
      }

      .link-card-trigger::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
      }

      .link-card-trigger:focus-visible {
        outline: none;
      }

      .single-link-card.has-pin-sibling .pin-btn {
        position: relative;
        z-index: 2;
      }

      .rolodex-card:has(> .header-strip .title-trigger:focus-visible) {
        border-color: var(--glow-border);
        box-shadow: var(--glow-shadow), var(--shadow-card);
      }

      .title-trigger:focus-visible {
        outline: 2px solid var(--focus-ring);
        outline-offset: 2px;
        border-radius: 5px;
      }

      .header-strip {
        cursor: pointer;
        user-select: none;
      }

      .header-strip.is-static {
        cursor: default;
      }

      .header-row-1 {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .identity {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        flex: 1;
      }

      .card-icon {
        font-size: 17px;
        line-height: 1;
        flex-shrink: 0;
      }

      .title-trigger,
      .title-text {
        appearance: none;
        background: transparent;
        border: 0;
        padding: 0;
        margin: 0;
        text-align: start;
        font-weight: 600;
        color: var(--text-primary);
        line-height: 1.3;
        min-width: 0;
        overflow-wrap: anywhere;
      }

      .title-trigger {
        cursor: pointer;
      }

      .title-l0 {
        font-size: 15px;
      }

      .title-nested {
        font-size: 14px;
      }

      .right-controls {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }

      .pin-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-inline-size: 28px;
        min-block-size: 28px;
        padding: 3px;
        border-radius: 8px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--text-muted);
        cursor: pointer;
        transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;
      }

      .pin-btn:hover {
        background: var(--bg-subtle);
        color: var(--text-secondary);
      }

      .pin-btn.pinned,
      .pin-btn.pinned:hover {
        background: var(--chip-blue-bg);
        border-color: var(--chip-blue-border);
        color: var(--chip-blue-text);
      }

      .pin-glyph {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        transition: opacity 0.14s ease;
      }

      .pin-svg {
        width: 14px;
        height: 14px;
      }

      .pin-glyph.muted {
        opacity: 0.45;
      }

      .pin-btn:hover .pin-glyph.muted {
        opacity: 0.82;
      }

      .group-count-pill {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-inline-size: 20px;
        padding: 1px 6px;
        border-radius: 999px;
        border: 1px solid var(--chip-neutral-border);
        background: var(--chip-neutral-bg);
        color: var(--text-muted);
        font-size: 10.5px;
        font-weight: 700;
        line-height: 1.3;
        font-variant-numeric: tabular-nums;
      }

      .chevron {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        color: var(--text-muted);
        transition: transform 180ms cubic-bezier(0.22, 1.3, 0.36, 1);
      }

      .chevron.open {
        transform: rotate(90deg);
      }

      .external-arrow {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        border-radius: 6px;
        color: var(--accent);
        font-size: 14px;
        font-weight: 700;
        transition: transform 150ms cubic-bezier(0.22, 1.3, 0.36, 1);
      }

      .single-link-card:hover .external-arrow,
      .single-link-card:focus-within .external-arrow {
        transform: translate(1.5px, -1.5px);
      }

      @media (prefers-reduced-motion: reduce) {
        .chevron,
        .external-arrow {
          transition: none;
        }
        .single-link-card:hover .external-arrow,
        .single-link-card:focus-within .external-arrow {
          transform: none;
        }
      }

      .chevron-svg {
        width: 10px;
        height: 10px;
      }

      .header-row-2 {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        margin-block-start: 8px;
      }

      .glance-chip {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 2px 8px;
        border-radius: 7px;
        font-size: 12px;
        font-weight: 600;
        line-height: 1.3;
        border: 1px solid var(--chip-neutral-border);
        background: var(--chip-neutral-bg);
        color: var(--chip-neutral-text);
      }

      .glance-chip[data-tone='blue'] {
        background: var(--chip-blue-bg);
        border-color: var(--chip-blue-border);
        color: var(--chip-blue-text);
      }

      .glance-chip[data-tone='amber'] {
        background: var(--chip-amber-bg);
        border-color: var(--chip-amber-border);
        color: var(--chip-amber-text);
      }

      .glance-chip[data-tone='green'] {
        background: var(--chip-green-bg);
        border-color: var(--chip-green-border);
        color: var(--chip-green-text);
      }

      .glance-chip[data-tone='red'] {
        background: var(--chip-red-bg);
        border-color: var(--chip-red-border);
        color: var(--chip-red-text);
      }

      .glance-chip[data-tone='mono'],
      .glance-chip.is-mono {
        font-family: var(--font-mono);
        font-size: 11.5px;
        letter-spacing: 0.01em;
        font-variant-numeric: tabular-nums;
      }

      .glance-chip:has(.chip-dot) {
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.02em;
      }

      .chip-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        flex-shrink: 0;
      }

      .chip-dot[data-dot='green'] {
        background: var(--dot-green);
      }

      .chip-dot[data-dot='amber'] {
        background: var(--dot-amber);
      }

      .chip-dot[data-dot='red'] {
        background: var(--dot-red);
      }

      /* Smooth grounded L0 expand; snappy pop-spring on nested L1/L2 */
      .nested-wrapper {
        display: grid;
        grid-template-rows: 0fr;
        transition: grid-template-rows 140ms cubic-bezier(0.4, 0, 0.2, 1);
      }

      .nested-wrapper.is-expanded {
        grid-template-rows: 1fr;
        transition: grid-template-rows 180ms cubic-bezier(0.22, 1, 0.36, 1);
      }

      .rolodex-card[data-depth='1'] > .nested-wrapper.is-expanded,
      .rolodex-card[data-depth='2'] > .nested-wrapper.is-expanded {
        transition: grid-template-rows 210ms cubic-bezier(0.22, 1.24, 0.36, 1);
      }

      .nested-wrapper-inner {
        overflow: hidden;
        min-height: 0;
      }

      /* Expanded section separated by subtle 1px top border; full-width 8px vertical stack */
      .expanded-body {
        margin-block-start: 10px;
        padding-block-start: 10px;
        border-block-start: 1px solid var(--border-divider);
        display: flex;
        flex-direction: column;
        gap: 10px;
        opacity: 1;
        transform: translateY(0) scale(1);
        transform-origin: top center;
        transition:
          opacity 150ms ease,
          transform 190ms cubic-bezier(0.22, 1.18, 0.36, 1);
      }

      .expanded-body.is-collapsing {
        opacity: 0;
        transform: translateY(-5px) scale(0.985);
        transition:
          opacity 115ms ease-in,
          transform 135ms cubic-bezier(0.4, 0, 0.2, 1);
      }

      @starting-style {
        .expanded-body {
          opacity: 0;
          transform: translateY(-6px) scale(0.985);
        }
      }

      .leaf-slot {
        container-type: inline-size;
        width: 100%;
      }

      .nested-stack {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 100%;
      }

      .live-fetch-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .live-fetch-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        min-block-size: 28px;
        padding: 4px 10px;
        border-radius: 8px;
        border: 1px solid var(--chip-blue-border);
        background: var(--chip-blue-bg);
        color: var(--chip-blue-text);
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
        transition: background-color 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
      }

      .live-fetch-btn:hover:not(:disabled) {
        border-color: var(--accent);
        box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.14);
      }

      .live-fetch-btn:disabled {
        opacity: 0.6;
        cursor: progress;
      }

      .live-auth-tag {
        font-size: 10.5px;
        color: var(--text-muted);
      }
    `,
  ],
})
export class RolodexCardShellComponent {
  readonly node = input.required<CardNode<any>>();
  readonly depth = input<number>(0);
  readonly selected = input<boolean>(false);
  readonly autoExpand = input<boolean>(false);
  readonly stowed = input<boolean>(false);

  private readonly hostEl = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private readonly registry = inject(CardTemplateRegistry);
  private readonly state = inject(RolodexStateService);
  private readonly bridge = inject(VexBridgeService);

  readonly activeNode = linkedSignal<CardNode<any>>(() => this.node());
  readonly fetchingLive = signal<boolean>(false);

  readonly isExpanded = linkedSignal<boolean>(() =>
    Boolean(this.node().defaultExpanded || this.autoExpand())
  );
  readonly effectiveExpanded = computed<boolean>(() => this.isExpanded() && !this.stowed());
  readonly bodyMounted = signal<boolean>(false);
  readonly nestedPop = signal<boolean>(false);

  private unmountTimer: ReturnType<typeof setTimeout> | null = null;
  private popTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      const open = this.effectiveExpanded();
      if (this.unmountTimer !== null) {
        clearTimeout(this.unmountTimer);
        this.unmountTimer = null;
      }
      if (open) {
        this.bodyMounted.set(true);
      } else if (this.bodyMounted()) {
        if (this.state.isMotionReduced()) {
          this.bodyMounted.set(false);
        } else {
          this.unmountTimer = setTimeout(() => {
            this.unmountTimer = null;
            if (!this.effectiveExpanded()) {
              this.bodyMounted.set(false);
            }
          }, 150);
        }
      }
    });

    this.destroyRef.onDestroy(() => {
      if (this.unmountTimer !== null) {
        clearTimeout(this.unmountTimer);
        this.unmountTimer = null;
      }
      if (this.popTimer !== null) {
        clearTimeout(this.popTimer);
        this.popTimer = null;
      }
    });
  }

  readonly depthClamped = computed(() => Math.min(2, Math.max(0, this.depth())));
  readonly panelId = computed(() => {
    const clean = (this.activeNode().id || 'card').replace(/[^a-zA-Z0-9_-]+/g, '-');
    return `card-panel-${this.depth()}-${clean}`;
  });
  readonly canPin = computed(() => this.depth() === 0 && this.activeNode().pinnable !== false);
  readonly isPinned = computed(() => this.state.isPinned(this.activeNode().id));
  readonly isShaking = computed(() => this.state.shakingPinId() === this.activeNode().id);

  readonly templateComponent = computed(() => this.registry.resolve(this.activeNode().layout));

  readonly outletInputs = computed(() => ({
    node: this.activeNode(),
    depth: this.depth(),
  }));

  readonly nestedChildren = computed(() => {
    if (this.depth() >= 2) return [];
    return this.activeNode().children ?? [];
  });

  readonly manualLiveHttpAction = computed<CardAction | null>(() => {
    const n = this.activeNode();
    if (n.layout !== 'segments') return null;
    const act = (n.actions ?? []).find(
      (a) => a.id === 'fetch-live-http' && Boolean(a.env?.['liveHttpRuleId']) && Boolean(a.env?.['liveHttpRawQuery'])
    );
    return act ?? null;
  });

  /**
   * Link Single-Button Mode:
   * A `link` card with a valid URL and no nested children renders as a direct launch button
   * with top-right ↗ and no chevron.
   */
  readonly singleLinkUrl = computed<string | null>(() => {
    const n = this.activeNode();
    if (n.layout !== 'link') return null;
    if (this.nestedChildren().length > 0) return null;
    const url = ((n.data ?? {}) as LinkLayoutData).url?.trim();
    return url ? url : null;
  });

  readonly singleLinkTooltip = computed<string>(() => {
    const url = this.singleLinkUrl();
    if (!url) return '';
    try {
      const host = new URL(url).hostname.replace(/^www\./, '');
      return host ? `Open ${host} (${url})` : url;
    } catch {
      return url;
    }
  });

  readonly showLeafBody = computed(() => hasRenderableLayoutBody(this.activeNode()));

  readonly isExpandable = computed(
    () => !this.singleLinkUrl() && (this.showLeafBody() || this.nestedChildren().length > 0)
  );

  readonly displayChips = computed(() => {
    this.state.clockNow();
    const raw = (this.activeNode().chips ?? []).slice(0, 4);
    return raw.map((chip) => {
      const isClock = this.state.isClockChip(chip.label);
      return {
        ...chip,
        isClock,
        renderedLabel: isClock ? this.state.formatClockChip(chip.label) : chip.label,
      };
    });
  });

  shouldUseMono(chip: GlanceChip & { renderedLabel: string; isClock: boolean }): boolean {
    if (chip.tone === 'mono' || chip.isClock) return true;
    const text = chip.renderedLabel;
    return (
      /^[A-Z]{5}\s*·\s*[A-Z]{3}$/.test(text) ||
      /^\d{2}:\d{2}$/.test(text) ||
      /^-?\d+(\.\d+)?°[CF]$/.test(text) ||
      /^ISO\s+/i.test(text) ||
      /^\d+'×\d+'/.test(text)
    );
  }

  async fetchLiveHttp(action: CardAction): Promise<void> {
    const ruleID = action.env?.['liveHttpRuleId']?.trim();
    const rawQuery = action.env?.['liveHttpRawQuery']?.trim();
    if (!ruleID || !rawQuery || this.fetchingLive()) return;

    this.fetchingLive.set(true);
    try {
      const hydrated = await this.bridge.fetchPatternLiveHTTP(ruleID, rawQuery);
      if (hydrated) {
        this.activeNode.set(hydrated);
        this.isExpanded.set(true);
      } else {
        this.markLiveUnavailable();
      }
    } catch {
      this.markLiveUnavailable();
    } finally {
      this.fetchingLive.set(false);
    }
  }

  private markLiveUnavailable(): void {
    this.activeNode.update((prev) => {
      const chips = [...(prev.chips ?? [])];
      const already = chips.some((c) => c.label.toLowerCase() === 'live lookup unavailable');
      if (!already) {
        const muted: GlanceChip = { label: 'Live lookup unavailable', tone: 'neutral' };
        if (chips.length >= 4) {
          chips[3] = muted;
        } else {
          chips.push(muted);
        }
      }
      return { ...prev, chips };
    });
  }

  toggleExpanded(): void {
    if (!this.isExpandable()) return;
    const next = !this.isExpanded();
    this.isExpanded.set(next);
    if (next) {
      if (this.depth() > 0 && !this.state.isMotionReduced()) {
        this.triggerNestedPop();
      }
      void this.bridge.recordCardUsed(this.activeNode().id);
    }
  }

  private triggerNestedPop(): void {
    if (this.popTimer !== null) {
      clearTimeout(this.popTimer);
      this.popTimer = null;
    }
    this.nestedPop.set(false);
    setTimeout(() => {
      this.nestedPop.set(true);
      this.popTimer = setTimeout(() => {
        this.popTimer = null;
        this.nestedPop.set(false);
      }, 260);
    }, 0);
  }

  triggerPrimaryAction(): void {
    const directUrl = this.singleLinkUrl();
    if (directUrl) {
      this.openSingleLink(directUrl);
      return;
    }

    const n = this.activeNode();
    if (n.layout === 'convert') {
      const output = ((n.data ?? {}) as ConvertLayoutData).output?.trim();
      if (output) {
        void this.state.copyText('Converted Value', output);
        void this.bridge.recordCardUsed(n.id);
        return;
      }
    }

    if (this.isExpandable()) {
      this.toggleExpanded();
    }
  }

  scrollIntoViewIfNeeded(): void {
    const el = this.hostEl.nativeElement;
    if (typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ block: 'nearest' });
    }
  }

  onTitleClick(event: MouseEvent): void {
    event.stopPropagation();
    this.toggleExpanded();
  }

  onHeaderTriggerKeydown(event: KeyboardEvent): void {
    if (event.key === ' ' || event.code === 'Space') {
      event.preventDefault();
      event.stopPropagation();
      this.toggleExpanded();
    }
  }

  focusHeader(): void {
    const host = this.hostEl.nativeElement as HTMLElement;
    const trigger = host.querySelector(
      ':scope > .rolodex-card > .header-strip .title-trigger, :scope > .single-link-card .link-card-trigger, :scope > button.single-link-card'
    ) as HTMLElement | null;
    trigger?.focus();
  }

  onPinClick(event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    this.state.togglePin(this.activeNode());
  }

  openSingleLink(url: string): void {
    this.state.openExternalUrl(url);
    void this.bridge.recordCardUsed(this.activeNode().id);
  }
}
