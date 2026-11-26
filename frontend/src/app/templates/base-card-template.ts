import { DestroyRef, Directive, inject, input, output, signal } from '@angular/core';
import { CardNode } from '../models/card-node.model';
import { RolodexStateService } from '../services/rolodex-state.service';
import { VexBridgeService } from '../services/vex-bridge.service';

const COPY_FEEDBACK_MS = 1400;

@Directive()
export abstract class BaseCardTemplate<T = Record<string, unknown>> {
  readonly node = input.required<CardNode<T>>();
  readonly depth = input<number>(0);
  readonly copyValue = output<{ label: string; value: string }>();

  protected readonly state = inject(RolodexStateService);
  protected readonly bridge = inject(VexBridgeService);
  private readonly destroyRef = inject(DestroyRef);

  readonly copiedKey = signal<string | null>(null);
  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => {
      if (this.copyTimer !== null) {
        clearTimeout(this.copyTimer);
        this.copyTimer = null;
      }
    });
  }

  isCopied(key: string): boolean {
    return this.copiedKey() === key;
  }

  protected triggerCopy(label: string, value: string, feedbackKey?: string): void {
    this.copyValue.emit({ label, value });
    void this.state.copyText(label, value);
    void this.bridge.recordCardUsed(this.node().id);

    const key = feedbackKey ?? label;
    if (this.copyTimer !== null) {
      clearTimeout(this.copyTimer);
    }
    this.copiedKey.set(key);
    this.copyTimer = setTimeout(() => {
      this.copyTimer = null;
      if (this.copiedKey() === key) {
        this.copiedKey.set(null);
      }
    }, COPY_FEEDBACK_MS);
  }

  protected openExternal(url: string): void {
    this.state.openExternalUrl(url);
    void this.bridge.recordCardUsed(this.node().id);
  }
}
