import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  ActionListLayoutData,
  CardNode,
  ConvertLayoutData,
  FactsLayoutData,
  GroupLayoutData,
  LinkLayoutData,
  SegmentsLayoutData,
  SnippetLayoutData,
  StepsLayoutData,
  TableLayoutData,
} from '../models/card-node.model';
import { RolodexStateService } from '../services/rolodex-state.service';
import { VexBridgeService } from '../services/vex-bridge.service';
import { ActionListCardComponent } from './action-list-card.component';
import { ConvertCardComponent } from './convert-card.component';
import { FactsCardComponent } from './facts-card.component';
import { GroupCardComponent } from './group-card.component';
import { LinkCardComponent } from './link-card.component';
import { SegmentsCardComponent } from './segments-card.component';
import { SnippetCardComponent } from './snippet-card.component';
import { StepsCardComponent } from './steps-card.component';
import { TableCardComponent } from './table-card.component';

describe('9 Pure Generic Layout Components', () => {
  let bridgeMock: { recordCardUsed: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    localStorage.clear();
    bridgeMock = {
      recordCardUsed: vi.fn().mockResolvedValue(undefined),
    };
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('1. GroupCardComponent renders zero leaf body', async () => {
    TestBed.configureTestingModule({
      imports: [GroupCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(GroupCardComponent);
    const node: CardNode<GroupLayoutData> = {
      id: 'grp-1',
      layout: 'group',
      icon: '📦',
      title: '40ft High Cube',
      chips: [],
      data: { meta: { iso: '45G1' } },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent?.trim()).toBe('');
  });

  it('2. LinkCardComponent opens external URL and records usage when instantiated directly', async () => {
    TestBed.configureTestingModule({
      imports: [LinkCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(LinkCardComponent);
    const state = TestBed.inject(RolodexStateService);
    const openSpy = vi.spyOn(state, 'openExternalUrl').mockImplementation(() => {});

    const node: CardNode<LinkLayoutData> = {
      id: 'lnk-1',
      layout: 'link',
      icon: '🌐',
      title: 'SkyCargo Track',
      chips: [],
      data: { url: 'https://www.skycargo.com/track' },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();

    const btn = fixture.nativeElement.querySelector('button.link-fallback-btn') as HTMLButtonElement;
    btn.click();
    expect(openSpy).toHaveBeenCalledWith('https://www.skycargo.com/track');
    expect(bridgeMock.recordCardUsed).toHaveBeenCalledWith('lnk-1');
  });

  it('3. ActionListCardComponent renders stoplight badges, mono primary, subtitle, and copy/open_url buttons', async () => {
    TestBed.configureTestingModule({
      imports: [ActionListCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(ActionListCardComponent);
    const state = TestBed.inject(RolodexStateService);
    const copySpy = vi.spyOn(state, 'copyText').mockResolvedValue();
    const openSpy = vi.spyOn(state, 'openExternalUrl').mockImplementation(() => {});

    const node: CardNode<ActionListLayoutData> = {
      id: 'act-1',
      layout: 'action-list',
      icon: '🖥️',
      title: 'AMS EDI Servers',
      chips: [],
      data: {
        rows: [
          {
            badge: { label: 'DEV', tone: 'green', dot: 'green' },
            primary: 'ams-dev-edi01.local:2222',
            mono: true,
            subtitle: 'Sandbox SFTP',
            actions: [
              { label: 'Copy', type: 'copy', value: 'ams-dev-edi01.local' },
              { label: 'SSH', type: 'copy', value: 'ssh ops@ams-dev-edi01.local -p 2222' },
              { label: 'Portal', type: 'open_url', value: 'https://ams-dev-edi01.local', tone: 'green', dot: 'green' },
            ],
          },
        ],
      },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.row-badge')?.textContent?.trim()).toBe('DEV');
    expect(fixture.nativeElement.querySelector('.row-primary')?.classList.contains('font-mono')).toBe(true);
    expect(fixture.nativeElement.querySelector('.row-subtitle')?.textContent?.trim()).toBe('Sandbox SFTP');

    const btns = fixture.nativeElement.querySelectorAll('button.row-action-btn') as NodeListOf<HTMLButtonElement>;
    expect(btns.length).toBe(3);

    btns[0].click();
    expect(copySpy).toHaveBeenCalledWith('DEV Copy', 'ams-dev-edi01.local');
    btns[1].click();
    expect(copySpy).toHaveBeenCalledWith('DEV SSH', 'ssh ops@ams-dev-edi01.local -p 2222');
    btns[2].click();
    expect(openSpy).toHaveBeenCalledWith('https://ams-dev-edi01.local');
    expect(bridgeMock.recordCardUsed).toHaveBeenCalledWith('act-1');
  });

  it('4. FactsCardComponent switches views[] and renders [Copy] ONLY when fact.copyable === true', async () => {
    TestBed.configureTestingModule({
      imports: [FactsCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(FactsCardComponent);
    const state = TestBed.inject(RolodexStateService);
    const copySpy = vi.spyOn(state, 'copyText').mockResolvedValue();

    const node: CardNode<FactsLayoutData> = {
      id: 'facts-1',
      layout: 'facts',
      icon: '📐',
      title: '40ft HC Dimensions',
      chips: [],
      data: {
        summary: 'Internal & door clearance.',
        views: [
          {
            label: 'Metric',
            facts: [
              { label: 'Length', value: '12.03 m', mono: true },
              { label: 'Spec Sheet', value: 'ISO-45G1-1203x235x269', mono: true, copyable: true },
            ],
          },
          {
            label: 'Imperial',
            facts: [
              { label: 'Length', value: `39' 6"`, mono: true },
            ],
          },
        ],
      },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.facts-summary')?.textContent?.trim()).toBe(
      'Internal & door clearance.'
    );
    // Only the 1 copyable fact gets a Copy button
    const copyBtns = fixture.nativeElement.querySelectorAll('button.fact-copy-btn') as NodeListOf<HTMLButtonElement>;
    expect(copyBtns.length).toBe(1);
    copyBtns[0].click();
    expect(copySpy).toHaveBeenCalledWith('Spec Sheet', 'ISO-45G1-1203x235x269');
    expect(bridgeMock.recordCardUsed).toHaveBeenCalledWith('facts-1');

    // Switch to Imperial view
    const viewTabs = fixture.nativeElement.querySelectorAll('button.view-pill') as NodeListOf<HTMLButtonElement>;
    expect(viewTabs.length).toBe(2);
    viewTabs[1].click();
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain(`39' 6"`);
    expect(fixture.nativeElement.querySelectorAll('button.fact-copy-btn').length).toBe(0);
  });

  it('5. SegmentsCardComponent renders 2-4 Blue/Amber/Green tiles, click-to-copy, and explanation', async () => {
    TestBed.configureTestingModule({
      imports: [SegmentsCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(SegmentsCardComponent);
    const state = TestBed.inject(RolodexStateService);
    const copySpy = vi.spyOn(state, 'copyText').mockResolvedValue();

    const node: CardNode<SegmentsLayoutData> = {
      id: 'seg-1',
      layout: 'segments',
      icon: '🧩',
      title: 'House Bill · 7031234567',
      chips: [],
      data: {
        segments: [
          { value: '7', role: 'MODE', meaning: 'Ocean Import', tone: 'blue' },
          { value: '03', role: 'BRANCH', meaning: 'Seattle SEA', tone: 'amber' },
          { value: '1234567', role: 'SEQUENCE', meaning: 'Shipment #', tone: 'green' },
        ],
        explanation: 'Forwarder-issued House Bill of Lading.',
      },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();

    const tiles = fixture.nativeElement.querySelectorAll('button.segment-tile') as NodeListOf<HTMLButtonElement>;
    expect(tiles.length).toBe(3);
    expect(tiles[0].getAttribute('data-tone')).toBe('blue');
    expect(tiles[1].getAttribute('data-tone')).toBe('amber');
    expect(tiles[2].getAttribute('data-tone')).toBe('green');
    expect(fixture.nativeElement.querySelector('.segments-explanation')?.textContent?.trim()).toBe(
      'Forwarder-issued House Bill of Lading.'
    );

    tiles[1].click();
    expect(copySpy).toHaveBeenCalledWith('BRANCH', '03');
  });

  it('6. StepsCardComponent renders 1-based timeline, active/completed states, summary, and bullets', async () => {
    TestBed.configureTestingModule({
      imports: [StepsCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(StepsCardComponent);

    const node: CardNode<StepsLayoutData> = {
      id: 'steps-1',
      layout: 'steps',
      icon: '📖',
      title: 'What is an HBL?',
      chips: [],
      data: {
        activeStep: 2,
        steps: [
          { label: 'Booking', caption: 'Reserved' },
          { label: 'Origin HBL', caption: 'Issued' },
          { label: 'Transit', caption: 'Vessel' },
        ],
        summary: 'Issued by a freight forwarder.',
        bullets: ['Must match ISF filing'],
      },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();

    const items = fixture.nativeElement.querySelectorAll('li.timeline-step') as NodeListOf<HTMLLIElement>;
    expect(items.length).toBe(3);
    expect(items[0].classList.contains('completed')).toBe(true);
    expect(items[1].classList.contains('active')).toBe(true);
    expect(items[1].getAttribute('aria-current')).toBe('step');
    expect(items[2].classList.contains('completed')).toBe(false);
    expect(fixture.nativeElement.querySelector('.steps-summary')?.textContent?.trim()).toBe(
      'Issued by a freight forwarder.'
    );
    expect(fixture.nativeElement.querySelectorAll('.steps-bullets li').length).toBe(1);
  });

  it('7. ConvertCardComponent renders Input ⇄ Output strip, Copy button, and equivalent pills', async () => {
    TestBed.configureTestingModule({
      imports: [ConvertCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(ConvertCardComponent);
    const state = TestBed.inject(RolodexStateService);
    const copySpy = vi.spyOn(state, 'copyText').mockResolvedValue();

    const node: CardNode<ConvertLayoutData> = {
      id: 'conv-1',
      layout: 'convert',
      icon: '⚖️',
      title: '100 kg = 220.46 lb',
      chips: [],
      data: {
        input: '100 kg',
        output: '220.46 lb',
        equivalents: [
          { label: 'Metric Ton', value: '0.10 t' },
          { label: 'Ounces', value: '3,527.40 oz' },
        ],
      },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.conv-input')?.textContent?.trim()).toBe('100 kg');
    expect(fixture.nativeElement.querySelector('.conv-output')?.textContent?.trim()).toBe('220.46 lb');

    (fixture.nativeElement.querySelector('button.copy-btn') as HTMLButtonElement).click();
    expect(copySpy).toHaveBeenCalledWith('Converted Value', '220.46 lb');

    const equivs = fixture.nativeElement.querySelectorAll('button.equiv-chip') as NodeListOf<HTMLButtonElement>;
    equivs[0].click();
    expect(copySpy).toHaveBeenCalledWith('Metric Ton', '0.10 t');
  });

  it('8. TableCardComponent renders mono columns and exports RFC-4180 CSV & GFM Markdown', async () => {
    TestBed.configureTestingModule({
      imports: [TableCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(TableCardComponent);
    const state = TestBed.inject(RolodexStateService);
    const copySpy = vi.spyOn(state, 'copyText').mockResolvedValue();

    const node: CardNode<TableLayoutData> = {
      id: 'tbl-1',
      layout: 'table',
      icon: '📊',
      title: 'Container Matrix',
      chips: [],
      data: {
        columns: ['Code', 'Type', 'Notes'],
        rows: [
          ['22G1', `20' Dry`, 'Standard, dry'],
          ['45G1', `40' HC`, 'Extra | height'],
        ],
        monoColumns: [0],
      },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();

    const firstRowCells = fixture.nativeElement.querySelectorAll('tbody tr:first-child td');
    expect(firstRowCells[0].classList.contains('font-mono')).toBe(true);
    expect(firstRowCells[1].classList.contains('font-mono')).toBe(false);

    const csvBtn = fixture.nativeElement.querySelector('button[aria-label="Copy table as CSV"]') as HTMLButtonElement;
    csvBtn.click();
    expect(copySpy).toHaveBeenCalledWith(
      'CSV',
      `Code,Type,Notes\n22G1,20' Dry,"Standard, dry"\n45G1,40' HC,Extra | height`
    );

    const mdBtn = fixture.nativeElement.querySelector('button[aria-label="Copy table as Markdown"]') as HTMLButtonElement;
    mdBtn.click();
    expect(copySpy).toHaveBeenCalledWith(
      'Markdown',
      `| Code | Type | Notes |\n| --- | --- | --- |\n| 22G1 | 20' Dry | Standard, dry |\n| 45G1 | 40' HC | Extra \\| height |`
    );
  });

  it('9. SnippetCardComponent live-interpolates {{vars}} and copies rendered monospace block', async () => {
    TestBed.configureTestingModule({
      imports: [SnippetCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(SnippetCardComponent);
    const state = TestBed.inject(RolodexStateService);
    const copySpy = vi.spyOn(state, 'copyText').mockResolvedValue();

    const node: CardNode<SnippetLayoutData> = {
      id: 'snip-1',
      layout: 'snippet',
      icon: '💻',
      title: 'Kubectl Pod Logs',
      chips: [],
      data: {
        language: 'bash',
        body: 'kubectl logs -n {{namespace}} {{pod}} --tail=200',
        vars: [
          { key: 'namespace', label: 'Namespace', defaultValue: 'prod' },
          { key: 'pod', label: 'Pod Name', defaultValue: 'api-0' },
        ],
      },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.code-pre')?.textContent?.trim()).toBe(
      'kubectl logs -n prod api-0 --tail=200'
    );

    const inputs = fixture.nativeElement.querySelectorAll('input.var-input') as NodeListOf<HTMLInputElement>;
    expect(inputs.length).toBe(2);
    inputs[0].value = 'staging';
    inputs[0].dispatchEvent(new Event('input'));
    inputs[1].value = 'worker-3';
    inputs[1].dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.code-pre')?.textContent?.trim()).toBe(
      'kubectl logs -n staging worker-3 --tail=200'
    );

    (fixture.nativeElement.querySelector('button.copy-btn') as HTMLButtonElement).click();
    expect(copySpy).toHaveBeenCalledWith(
      'Kubectl Pod Logs',
      'kubectl logs -n staging worker-3 --tail=200'
    );
    expect(bridgeMock.recordCardUsed).toHaveBeenCalledWith('snip-1');
  });
});

describe('Phase 12A Template Polish & Accessibility Behaviors', () => {
  let bridgeMock: { recordCardUsed: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    localStorage.clear();
    bridgeMock = {
      recordCardUsed: vi.fn().mockResolvedValue(undefined),
    };
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('LinkCardComponent renders extracted hostname badge and full URL tooltip on link-fallback-btn', async () => {
    TestBed.configureTestingModule({
      imports: [LinkCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(LinkCardComponent);
    const node: CardNode<LinkLayoutData> = {
      id: 'lnk-polish-1',
      layout: 'link',
      icon: '🌐',
      title: 'SkyCargo Track',
      chips: [],
      data: { url: 'https://www.skycargo.com/track/awb/176-12345675' },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();

    const btn = fixture.nativeElement.querySelector('button.link-fallback-btn') as HTMLButtonElement;
    expect(btn.getAttribute('title')).toBe('https://www.skycargo.com/track/awb/176-12345675');
    expect(fixture.nativeElement.querySelector('.link-host')?.textContent?.trim()).toBe('skycargo.com');
    expect(fixture.nativeElement.querySelector('.link-url')?.textContent?.trim()).toBe(
      'https://www.skycargo.com/track/awb/176-12345675'
    );
  });

  it('ActionListCardComponent shows inline Copied ✓ state on copy button and preserves aria-label & title', async () => {
    TestBed.configureTestingModule({
      imports: [ActionListCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(ActionListCardComponent);
    const state = TestBed.inject(RolodexStateService);
    vi.spyOn(state, 'copyText').mockResolvedValue();
    vi.spyOn(state, 'openExternalUrl').mockImplementation(() => {});

    const node: CardNode<ActionListLayoutData> = {
      id: 'act-polish-1',
      layout: 'action-list',
      icon: '🖥️',
      title: 'EDI Hosts',
      chips: [],
      data: {
        rows: [
          {
            badge: { label: 'PRD', tone: 'red', dot: 'red' },
            primary: 'edi-prd-01.internal:2222',
            mono: true,
            actions: [
              { label: 'Copy Host', type: 'copy', value: 'edi-prd-01.internal' },
              { label: 'Portal', type: 'open_url', value: 'https://edi-prd-01.internal' },
            ],
          },
        ],
      },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();

    const btns = fixture.nativeElement.querySelectorAll('button.row-action-btn') as NodeListOf<HTMLButtonElement>;
    expect(btns[0].getAttribute('title')).toBe('edi-prd-01.internal');
    expect(btns[0].getAttribute('aria-label')).toBe('Copy edi-prd-01.internal:2222 (Copy Host)');
    expect(btns[0].classList.contains('is-copied')).toBe(false);

    btns[0].click();
    await fixture.whenStable();

    expect(btns[0].classList.contains('is-copied')).toBe(true);
    expect(btns[0].textContent?.trim()).toBe('Copied ✓');
    expect(btns[0].getAttribute('aria-label')).toBe('Copy edi-prd-01.internal:2222 (Copy Host)');
    expect(btns[1].classList.contains('is-copied')).toBe(false);

    btns[1].click();
    await fixture.whenStable();
    expect(btns[1].classList.contains('is-copied')).toBe(false);
  });

  it('FactsCardComponent marks long/multiline values .is-wide, supports WAI-ARIA tab keyboard navigation, and shows inline Copied ✓', async () => {
    TestBed.configureTestingModule({
      imports: [FactsCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(FactsCardComponent);
    const state = TestBed.inject(RolodexStateService);
    const copySpy = vi.spyOn(state, 'copyText').mockResolvedValue();

    const node: CardNode<FactsLayoutData> = {
      id: 'facts-polish-1',
      layout: 'facts',
      icon: '📐',
      title: 'Container Specs',
      chips: [],
      data: {
        views: [
          {
            label: 'Metric',
            facts: [
              { label: 'Length', value: '12.03 m', mono: true },
              {
                label: 'Notes',
                value: 'Requires heavy-lift chassis for overweight port drayage operations.',
                copyable: true,
              },
              {
                label: 'Multiline',
                value: 'Line one\nLine two',
              },
            ],
          },
          {
            label: 'Imperial',
            facts: [{ label: 'Length', value: `39' 6"`, mono: true }],
          },
          {
            label: 'Payload',
            facts: [{ label: 'Max Gross', value: '30,480 kg', mono: true }],
          },
        ],
      },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();

    // .is-wide applied only to long (>36 chars) and multiline facts
    const tiles = fixture.nativeElement.querySelectorAll('.fact-tile') as NodeListOf<HTMLElement>;
    expect(tiles.length).toBe(3);
    expect(tiles[0].classList.contains('is-wide')).toBe(false);
    expect(tiles[1].classList.contains('is-wide')).toBe(true);
    expect(tiles[2].classList.contains('is-wide')).toBe(true);

    // Inline Copied ✓ on copyable fact
    const copyBtn = fixture.nativeElement.querySelector('button.fact-copy-btn') as HTMLButtonElement;
    expect(copyBtn.getAttribute('aria-label')).toBe('Copy Notes');
    copyBtn.click();
    await fixture.whenStable();
    expect(copySpy).toHaveBeenCalledWith(
      'Notes',
      'Requires heavy-lift chassis for overweight port drayage operations.'
    );
    expect(copyBtn.classList.contains('is-copied')).toBe(true);
    expect(copyBtn.textContent?.trim()).toBe('Copied ✓');

    // WAI-ARIA tablist + tabpanel wiring and ArrowRight/ArrowLeft/End/Home navigation
    const tabs = fixture.nativeElement.querySelectorAll('button.view-pill[role="tab"]') as NodeListOf<HTMLButtonElement>;
    const panel = fixture.nativeElement.querySelector('.facts-grid') as HTMLElement;
    expect(tabs.length).toBe(3);
    expect(panel.getAttribute('role')).toBe('tabpanel');
    expect(panel.getAttribute('aria-labelledby')).toBe(tabs[0].id);
    expect(tabs[0].getAttribute('tabindex')).toBe('0');
    expect(tabs[1].getAttribute('tabindex')).toBe('-1');
    expect(tabs[2].getAttribute('tabindex')).toBe('-1');

    // ArrowRight -> tab 1 (Imperial)
    tabs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    expect(tabs[1].getAttribute('aria-selected')).toBe('true');
    expect(tabs[1].getAttribute('tabindex')).toBe('0');
    expect(panel.getAttribute('aria-labelledby')).toBe(tabs[1].id);
    expect(fixture.nativeElement.textContent).toContain(`39' 6"`);

    // End -> tab 2 (Payload)
    tabs[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    await fixture.whenStable();
    expect(tabs[2].getAttribute('aria-selected')).toBe('true');
    expect(panel.getAttribute('aria-labelledby')).toBe(tabs[2].id);
    expect(fixture.nativeElement.textContent).toContain('30,480 kg');

    // ArrowLeft -> tab 1 (Imperial)
    tabs[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    await fixture.whenStable();
    expect(tabs[1].getAttribute('aria-selected')).toBe('true');

    // Home -> tab 0 (Metric)
    tabs[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    await fixture.whenStable();
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(panel.getAttribute('aria-labelledby')).toBe(tabs[0].id);
  });

  it('SegmentsCardComponent renders neutral tone, omits role="listitem" on buttons, and shows inline Copied ✓', async () => {
    TestBed.configureTestingModule({
      imports: [SegmentsCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(SegmentsCardComponent);
    const state = TestBed.inject(RolodexStateService);
    vi.spyOn(state, 'copyText').mockResolvedValue();

    const node: CardNode<SegmentsLayoutData> = {
      id: 'seg-polish-1',
      layout: 'segments',
      icon: '🧩',
      title: 'AWB · 176-12345675',
      chips: [],
      data: {
        segments: [
          { value: '176', role: 'PREFIX', meaning: 'Emirates SkyCargo', tone: 'blue' },
          { value: '1234567', role: 'SERIAL', meaning: 'Document #', tone: 'neutral' },
          { value: '5', role: 'CHECK', meaning: 'Mod-7 digit', tone: 'green' },
        ],
        explanation: 'Standard IATA 11-digit Air Waybill breakdown.',
      },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();

    const grid = fixture.nativeElement.querySelector('.segment-grid') as HTMLElement;
    expect(grid.getAttribute('role')).toBe('group');
    expect(grid.getAttribute('role')).not.toBe('list');

    const tiles = fixture.nativeElement.querySelectorAll('button.segment-tile') as NodeListOf<HTMLButtonElement>;
    expect(tiles.length).toBe(3);
    expect(tiles[1].getAttribute('data-tone')).toBe('neutral');
    for (const tile of Array.from(tiles)) {
      expect(tile.getAttribute('role')).toBeNull();
    }

    tiles[1].click();
    await fixture.whenStable();

    expect(tiles[1].classList.contains('is-copied')).toBe(true);
    expect(tiles[1].querySelector('.seg-copied-badge')?.textContent?.trim()).toBe('Copied ✓');
    expect(tiles[0].classList.contains('is-copied')).toBe(false);
  });

  it('StepsCardComponent renders completed ✓ checkmark and enables .is-vertical when >4 steps', async () => {
    TestBed.configureTestingModule({
      imports: [StepsCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(StepsCardComponent);

    const shortNode: CardNode<StepsLayoutData> = {
      id: 'steps-short',
      layout: 'steps',
      icon: '📖',
      title: 'Short SOP',
      chips: [],
      data: {
        activeStep: 2,
        steps: [
          { label: 'Step A' },
          { label: 'Step B' },
          { label: 'Step C' },
          { label: 'Step D' },
        ],
        summary: 'Standard 4-step workflow.',
      },
    };
    fixture.componentRef.setInput('node', shortNode);
    await fixture.whenStable();

    const shortTimeline = fixture.nativeElement.querySelector('ol.timeline') as HTMLOListElement;
    expect(shortTimeline.classList.contains('is-vertical')).toBe(false);

    const badges = fixture.nativeElement.querySelectorAll('.timeline-step .step-badge') as NodeListOf<HTMLElement>;
    expect(badges[0].textContent).toContain('✓');
    expect(badges[0].querySelector('.visually-hidden')?.textContent?.trim()).toBe('Step 1 completed');
    expect(badges[1].textContent?.trim()).toBe('2');
    expect(badges[2].textContent?.trim()).toBe('3');

    const longNode: CardNode<StepsLayoutData> = {
      id: 'steps-long',
      layout: 'steps',
      icon: '📖',
      title: '5-Step Clearance SOP',
      chips: [],
      data: {
        activeStep: 3,
        steps: [
          { label: 'Booking' },
          { label: 'ISF Filing' },
          { label: 'Customs Entry' },
          { label: 'Terminal Release' },
          { label: 'Final Delivery' },
        ],
        summary: '5-step clearance workflow switches to vertical mode.',
      },
    };
    fixture.componentRef.setInput('node', longNode);
    await fixture.whenStable();

    const longTimeline = fixture.nativeElement.querySelector('ol.timeline') as HTMLOListElement;
    expect(longTimeline.classList.contains('is-vertical')).toBe(true);
    const longBadges = fixture.nativeElement.querySelectorAll('.timeline-step .step-badge') as NodeListOf<HTMLElement>;
    expect(longBadges[0].textContent).toContain('✓');
    expect(longBadges[1].textContent).toContain('✓');
    expect(longBadges[2].textContent?.trim()).toBe('3');
  });

  it('ConvertCardComponent shows inline Copied ✓ state on main Copy button and equivalent pills', async () => {
    TestBed.configureTestingModule({
      imports: [ConvertCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(ConvertCardComponent);
    const state = TestBed.inject(RolodexStateService);
    vi.spyOn(state, 'copyText').mockResolvedValue();

    const node: CardNode<ConvertLayoutData> = {
      id: 'conv-polish-1',
      layout: 'convert',
      icon: '⚖️',
      title: '100 kg = 220.46 lb',
      chips: [],
      data: {
        input: '100 kg',
        output: '220.46 lb',
        equivalents: [
          { label: 'Metric Ton', value: '0.10 t' },
          { label: 'Ounces', value: '3,527.40 oz' },
        ],
      },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();

    const copyBtn = fixture.nativeElement.querySelector('button.copy-btn') as HTMLButtonElement;
    copyBtn.click();
    await fixture.whenStable();
    expect(copyBtn.classList.contains('is-copied')).toBe(true);
    expect(copyBtn.textContent?.trim()).toBe('Copied ✓');

    const equivs = fixture.nativeElement.querySelectorAll('button.equiv-chip') as NodeListOf<HTMLButtonElement>;
    equivs[1].click();
    await fixture.whenStable();
    expect(copyBtn.classList.contains('is-copied')).toBe(false);
    expect(equivs[1].classList.contains('is-copied')).toBe(true);
    expect(equivs[1].querySelector('.eq-label')?.textContent?.trim()).toBe('Ounces');
    expect(equivs[1].querySelector('.eq-val')?.textContent?.trim()).toBe('3,527.40 oz');
    expect(equivs[1].querySelector('.eq-copied')?.textContent?.trim()).toBe('✓');
  });

  it('TableCardComponent sets tabindex="0" on .table-scroll, displays row/col summary, and shows inline Copied ✓', async () => {
    TestBed.configureTestingModule({
      imports: [TableCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(TableCardComponent);
    const state = TestBed.inject(RolodexStateService);
    vi.spyOn(state, 'copyText').mockResolvedValue();

    const node: CardNode<TableLayoutData> = {
      id: 'tbl-polish-1',
      layout: 'table',
      icon: '📊',
      title: 'Container Matrix',
      chips: [],
      data: {
        columns: ['Code', 'Type', 'Notes'],
        rows: [
          ['22G1', `20' Dry`, 'Standard'],
          ['45G1', `40' HC`, 'High cube'],
        ],
        monoColumns: [0],
      },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();

    const scroll = fixture.nativeElement.querySelector('.table-scroll') as HTMLElement;
    expect(scroll.getAttribute('tabindex')).toBe('0');
    expect(scroll.getAttribute('role')).toBe('region');

    expect(fixture.nativeElement.querySelector('.row-count')?.textContent?.trim()).toBe('2 rows · 3 cols');

    const csvBtn = fixture.nativeElement.querySelector('button[aria-label="Copy table as CSV"]') as HTMLButtonElement;
    const mdBtn = fixture.nativeElement.querySelector('button[aria-label="Copy table as Markdown"]') as HTMLButtonElement;

    csvBtn.click();
    await fixture.whenStable();
    expect(csvBtn.classList.contains('is-copied')).toBe(true);
    expect(csvBtn.textContent?.trim()).toBe('Copied ✓');
    expect(mdBtn.classList.contains('is-copied')).toBe(false);

    mdBtn.click();
    await fixture.whenStable();
    expect(mdBtn.classList.contains('is-copied')).toBe(true);
    expect(mdBtn.textContent?.trim()).toBe('Copied ✓');
    expect(csvBtn.classList.contains('is-copied')).toBe(false);
  });

  it('SnippetCardComponent highlights filled/unresolved tokens with exact .code-pre textContent, toggles Reset when dirty, and shows inline Copied ✓', async () => {
    TestBed.configureTestingModule({
      imports: [SnippetCardComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });
    const fixture = TestBed.createComponent(SnippetCardComponent);
    const state = TestBed.inject(RolodexStateService);
    vi.spyOn(state, 'copyText').mockResolvedValue();

    const node: CardNode<SnippetLayoutData> = {
      id: 'snip-polish-1',
      layout: 'snippet',
      icon: '💻',
      title: 'Deploy Script',
      chips: [],
      data: {
        language: 'bash',
        body: 'deploy --env {{env}} --tag {{tag}}',
        vars: [
          { key: 'env', label: 'Environment', defaultValue: 'prod' },
          { key: 'tag', label: 'Release Tag' },
        ],
      },
    };
    fixture.componentRef.setInput('node', node);
    await fixture.whenStable();

    // Initially: env is filled, tag is unresolved, Reset button is hidden
    expect(fixture.nativeElement.querySelector('.code-pre')?.textContent).toBe(
      'deploy --env prod --tag {{tag}}'
    );
    expect(fixture.nativeElement.querySelectorAll('.var-token.is-filled').length).toBe(1);
    expect(fixture.nativeElement.querySelector('.var-token.is-filled')?.textContent).toBe('prod');
    expect(fixture.nativeElement.querySelectorAll('.var-token.is-empty').length).toBe(1);
    expect(fixture.nativeElement.querySelector('.var-token.is-empty')?.textContent).toBe('{{tag}}');
    expect(fixture.nativeElement.querySelector('button.reset-btn')).toBeNull();

    // Edit inputs -> both tokens filled, Reset appears, exact .code-pre textContent preserved
    const inputs = fixture.nativeElement.querySelectorAll('input.var-input') as NodeListOf<HTMLInputElement>;
    inputs[0].value = 'staging';
    inputs[0].dispatchEvent(new Event('input'));
    inputs[1].value = 'v2.4.1';
    inputs[1].dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.code-pre')?.textContent).toBe(
      'deploy --env staging --tag v2.4.1'
    );
    expect(fixture.nativeElement.querySelectorAll('.var-token.is-filled').length).toBe(2);
    expect(fixture.nativeElement.querySelectorAll('.var-token.is-empty').length).toBe(0);

    const resetBtn = fixture.nativeElement.querySelector('button.reset-btn') as HTMLButtonElement;
    expect(resetBtn).not.toBeNull();

    // Click Copy -> inline Copied ✓
    const copyBtn = fixture.nativeElement.querySelector('button.copy-btn') as HTMLButtonElement;
    copyBtn.click();
    await fixture.whenStable();
    expect(copyBtn.classList.contains('is-copied')).toBe(true);
    expect(copyBtn.textContent?.trim()).toBe('Copied ✓');

    // Click Reset -> restores defaults and hides Reset button
    resetBtn.click();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.code-pre')?.textContent).toBe(
      'deploy --env prod --tag {{tag}}'
    );
    expect(fixture.nativeElement.querySelectorAll('.var-token.is-filled').length).toBe(1);
    expect(fixture.nativeElement.querySelectorAll('.var-token.is-empty').length).toBe(1);
    expect(fixture.nativeElement.querySelector('button.reset-btn')).toBeNull();
  });
});
