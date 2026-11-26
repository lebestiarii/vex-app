import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppComponent } from './app.component';
import { CardNode } from './models/card-node.model';
import { RolodexStateService } from './services/rolodex-state.service';
import { VexBridgeService } from './services/vex-bridge.service';

describe('AppComponent', () => {
  const makeFactsCard = (id: string, title: string, extra?: Partial<CardNode>): CardNode => ({
    id,
    layout: 'facts',
    icon: '📄',
    title,
    chips: [],
    data: { facts: [{ label: 'Code', value: id, copyable: true }] },
    ...extra,
  });

  const makeLinkCard = (id: string, title: string, url: string): CardNode => ({
    id,
    layout: 'link',
    icon: '🌐',
    title,
    chips: [],
    data: { url },
  });

  const makeConvertCard = (id: string, output: string): CardNode => ({
    id,
    layout: 'convert',
    icon: '⚖️',
    title: `Convert = ${output}`,
    chips: [],
    data: { input: '10 kg', output },
  });

  let eventHandlers: Record<string, (payload: unknown) => void>;
  let bridgeMock: {
    isDesktop: ReturnType<typeof signal<boolean>>;
    getAppInfo: ReturnType<typeof vi.fn>;
    getUserPrefs: ReturnType<typeof vi.fn>;
    searchRolodex: ReturnType<typeof vi.fn>;
    listRecentCards: ReturnType<typeof vi.fn>;
    recordCardUsed: ReturnType<typeof vi.fn>;
    clearRecentCards: ReturnType<typeof vi.fn>;
    listCollections: ReturnType<typeof vi.fn>;
    getLogInfo: ReturnType<typeof vi.fn>;
    listModules: ReturnType<typeof vi.fn>;
    listStarterModules: ReturnType<typeof vi.fn>;
    listPatternRules: ReturnType<typeof vi.fn>;
    setUserPrefs: ReturnType<typeof vi.fn>;
    getStayAwake: ReturnType<typeof vi.fn>;
    setStayAwake: ReturnType<typeof vi.fn>;
    getAnchorMode: ReturnType<typeof vi.fn>;
    openStudio: ReturnType<typeof vi.fn>;
    hideWindow: ReturnType<typeof vi.fn>;
    resizeWindow: ReturnType<typeof vi.fn>;
    onEvent: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-motion');
    eventHandlers = {};
    bridgeMock = {
      isDesktop: signal<boolean>(true),
      getAppInfo: vi.fn().mockResolvedValue({ name: 'Vex', version: '0.2.0' }),
      getUserPrefs: vi.fn().mockResolvedValue({
        onboardingCompleted: true,
        powerUserMode: false,
        hudStyle: 'classic',
        bottomCascadeDirection: 'up',
        uiSize: 480,
        theme: 'system',
        animationsEnabled: true,
        stayAwake: false,
      }),
      searchRolodex: vi.fn().mockResolvedValue([]),
      listRecentCards: vi.fn().mockResolvedValue([]),
      recordCardUsed: vi.fn().mockResolvedValue(undefined),
      clearRecentCards: vi.fn().mockResolvedValue(undefined),
      listCollections: vi.fn().mockResolvedValue([
        { collection: 'air-carriers', cardCount: 48 },
        { collection: 'containers', cardCount: 12 },
      ]),
      getLogInfo: vi.fn().mockResolvedValue({ filePath: '', level: 'info', sizeBytes: 0, metricsAddr: '' }),
      listModules: vi.fn().mockResolvedValue([
        { id: 'air-carriers', name: 'Air Carriers', enabled: true, cardCount: 48 },
        { id: 'containers', name: 'Containers', enabled: true, cardCount: 12 },
      ]),
      listStarterModules: vi.fn().mockResolvedValue([]),
      listPatternRules: vi.fn().mockResolvedValue([
        { id: 'awb', name: 'AWB', enabled: true },
        { id: 'disabled-rule', name: 'Disabled', enabled: false },
      ]),
      setUserPrefs: vi.fn().mockResolvedValue(undefined),
      getStayAwake: vi.fn().mockResolvedValue(false),
      setStayAwake: vi.fn().mockResolvedValue(undefined),
      getAnchorMode: vi.fn().mockResolvedValue('top'),
      openStudio: vi.fn().mockResolvedValue(undefined),
      hideWindow: vi.fn().mockResolvedValue(undefined),
      resizeWindow: vi.fn().mockResolvedValue(undefined),
      onEvent: vi.fn((name: string, cb: (payload: unknown) => void) => {
        eventHandlers[name] = cb;
        return () => {
          delete eventHandlers[name];
        };
      }),
    };
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-motion');
  });

  it('renders Pinned + Recent sections (deduplicated) and subtle total indexed count in Classic mode', async () => {
    const pinnedCard = makeFactsCard('air-176', 'Emirates SkyCargo (EK)');
    const recentCard = makeFactsCard('guide-hbl', 'What is an HBL?');
    bridgeMock.listRecentCards.mockResolvedValue([pinnedCard, recentCard]);

    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });

    const state = TestBed.inject(RolodexStateService);
    state.togglePin(pinnedCard);

    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    await fixture.componentInstance.refreshResults();
    await fixture.whenStable();

    expect(bridgeMock.listRecentCards).toHaveBeenCalledWith(6);
    expect(bridgeMock.listCollections).toHaveBeenCalled();

    const hint = fixture.nativeElement.querySelector('.footer-count')?.textContent?.trim();
    expect(hint).toContain('60 indexed');

    const sections = fixture.nativeElement.querySelectorAll('.section-meta');
    expect(sections.length).toBe(2);
    expect(sections[0].textContent?.trim()).toBe('Pinned (1/3)');
    expect(sections[1].querySelector('span')?.textContent?.trim()).toBe('Recent');
    expect(sections[1].querySelector('.section-clear-btn')?.textContent?.trim()).toBe('Clear');

    expect(fixture.componentInstance.pinnedEmptyCards().map((c) => c.id)).toEqual(['air-176']);
    expect(fixture.componentInstance.recentEmptyCards().map((c) => c.id)).toEqual(['guide-hbl']);
  });

  it('renders refined HUD header ([Search [X]] [☕] [⚙]), zero + button, animated quick-settings popover with Open Vex Studio at top, and wires Stay Awake', async () => {
    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });

    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();

    // Zero + button, zero dialogs, closed settings popover initially
    expect(fixture.nativeElement.querySelector('button[aria-label="Quick add"]')).toBeNull();
    expect(fixture.nativeElement.querySelector('.settings-popover.is-open')).toBeNull();
    expect(fixture.nativeElement.querySelector('dialog')).toBeNull();
    expect(fixture.nativeElement.querySelector('.input-clear-btn')).toBeNull();

    // Typing a query reveals [X] inside the search input
    fixture.componentInstance.query.set('176');
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.input-clear-btn')).not.toBeNull();

    // Header action buttons: [☕] left of [⚙]
    const actionBtns = Array.from(
      fixture.nativeElement.querySelectorAll('.header-actions > button')
    ) as HTMLButtonElement[];
    expect(actionBtns.length).toBe(2);
    expect(actionBtns[0].classList.contains('stay-awake-btn')).toBe(true);
    expect(actionBtns[0].getAttribute('aria-pressed')).toBe('false');
    expect(actionBtns[1].getAttribute('aria-label')).toBe('Settings');

    // Clicking [☕] toggles Stay Awake aria-pressed & calls bridge.setStayAwake
    actionBtns[0].click();
    await fixture.whenStable();
    expect(actionBtns[0].getAttribute('aria-pressed')).toBe('true');
    expect(actionBtns[0].classList.contains('is-active')).toBe(true);
    expect(bridgeMock.setStayAwake).toHaveBeenCalledWith(true);

    // Local Ctrl+Shift+P toggles Stay Awake back off
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'P', ctrlKey: true, shiftKey: true }));
    await fixture.whenStable();
    expect(actionBtns[0].getAttribute('aria-pressed')).toBe('false');
    expect(bridgeMock.setStayAwake).toHaveBeenCalledWith(false);

    // Clicking [⚙] opens animated quick-settings popover with compact Modules/Patterns/Cards stats and Open Vex Studio at bottom
    actionBtns[1].click();
    await fixture.whenStable();
    const popover = fixture.nativeElement.querySelector('.settings-popover.is-open') as HTMLElement | null;
    expect(popover).not.toBeNull();
    const stats = Array.from(popover!.querySelectorAll('.popover-stat')) as HTMLElement[];
    expect(stats.length).toBe(3);
    expect(stats.map((s) => s.querySelector('.popover-stat-lbl')?.textContent?.trim())).toEqual([
      'Modules',
      'Patterns',
      'Cards',
    ]);
    const popoverBtns = Array.from(popover!.querySelectorAll('button')) as HTMLButtonElement[];
    const studioBtn = popoverBtns[popoverBtns.length - 1];
    expect(studioBtn.classList.contains('studio-launch-btn')).toBe(true);
    expect(studioBtn.textContent).toContain('Open Vex Studio');

    // Quick UI Size button inside popover resizes & triggers jelly wiggle
    const sizeBtns = Array.from(popover!.querySelectorAll('.size-control .seg-btn')) as HTMLButtonElement[];
    sizeBtns[2].click(); // 560
    await fixture.whenStable();
    expect(fixture.componentInstance.state.uiSize()).toBe(560);
    expect(bridgeMock.setUserPrefs).toHaveBeenCalledWith(expect.objectContaining({ uiSize: 560 }));

    // Clicking Open Vex Studio closes popover and invokes bridge.openStudio
    studioBtn.click();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.settings-popover.is-open')).toBeNull();
    expect(bridgeMock.openStudio).toHaveBeenCalledWith('preferences');

    // Escape closes an open settings popover without clearing query or hiding HUD
    actionBtns[1].click();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.settings-popover.is-open')).not.toBeNull();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.settings-popover.is-open')).toBeNull();
    expect(fixture.componentInstance.query()).toBe('176');
    expect(bridgeMock.hideWindow).not.toHaveBeenCalled();
  });

  it('switches between Classic and Floating Deck styles, peeks/fans empty deck, and unstacks cleanly when data-motion="off"', async () => {
    const cards = [
      makeFactsCard('c1', 'KLM Cargo (KL)', { moduleId: 'air-carriers' }),
      makeFactsCard('c2', 'Atlas Air (5Y)', { moduleId: 'air-carriers' }),
      makeFactsCard('c3', '40ft High Cube', { moduleId: 'containers' }),
    ];
    bridgeMock.listRecentCards.mockResolvedValue(cards);
    bridgeMock.searchRolodex.mockResolvedValue(cards);

    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });

    const fixture = TestBed.createComponent(AppComponent);
    const state = TestBed.inject(RolodexStateService);
    await fixture.whenStable();
    await fixture.componentInstance.refreshResults();
    await fixture.whenStable();

    // Classic mode shows footer
    const frame = fixture.nativeElement.querySelector('.widget-frame') as HTMLElement;
    expect(frame.getAttribute('data-hud-style')).toBe('classic');
    expect(fixture.nativeElement.querySelector('.frame-footer')).not.toBeNull();

    // Live event switches to Floating Deck (no footer, peeking resting deck)
    eventHandlers['vex:prefs-changed']?.({
      onboardingCompleted: true,
      powerUserMode: false,
      hudStyle: 'floating-deck',
      bottomCascadeDirection: 'up',
      uiSize: 560,
      theme: 'system',
      animationsEnabled: true,
      stayAwake: false,
    });
    await fixture.whenStable();

    expect(frame.getAttribute('data-hud-style')).toBe('floating-deck');
    expect(fixture.nativeElement.querySelector('.frame-footer')).toBeNull();
    expect(fixture.componentInstance.activeShellWidth()).toBe(560);
    expect(fixture.nativeElement.querySelector('.floating-deck-stack.is-tucked')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('.deck-peek-1')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('.deck-peek-2')).not.toBeNull();

    // Hovering the deck fans it out smoothly
    const deck = fixture.nativeElement.querySelector('.floating-deck-stack') as HTMLElement;
    deck.dispatchEvent(new MouseEvent('mouseenter'));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.floating-deck-stack.is-fanned')).not.toBeNull();

    // Tuck back, then verify [data-motion="off"] forces unstacked resting cards
    fixture.componentInstance.tuckDeck();
    await fixture.whenStable();
    expect(fixture.componentInstance.isDeckTucked()).toBe(true);

    state.setAnimationsEnabled(false);
    await fixture.whenStable();
    expect(document.documentElement.getAttribute('data-motion')).toBe('off');
    expect(fixture.componentInstance.isDeckTucked()).toBe(false);
    expect(fixture.nativeElement.querySelector('.floating-deck-stack.is-fanned')).not.toBeNull();

    // Active search in Floating Deck never collapses and renders detached floating scope pills
    state.setAnimationsEnabled(true);
    fixture.componentInstance.query.set('cargo');
    await fixture.componentInstance.refreshResults();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.floating-deck-stack.is-tucked')).toBeNull();
    expect(fixture.nativeElement.querySelector('.floating-scope-row')).not.toBeNull();
    expect(fixture.nativeElement.querySelectorAll('.floating-scope-pill').length).toBe(3);
  });

  it('applies position-aware data-anchor (top|bottom) and bottomCascadeDirection (up|down) attributes', async () => {
    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });

    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();

    const frame = fixture.nativeElement.querySelector('.widget-frame') as HTMLElement;
    expect(frame.getAttribute('data-anchor')).toBe('top');
    expect(frame.getAttribute('data-cascade')).toBe('up');

    eventHandlers['vex:anchor-changed']?.('bottom');
    eventHandlers['vex:prefs-changed']?.({
      onboardingCompleted: true,
      powerUserMode: false,
      hudStyle: 'floating-deck',
      bottomCascadeDirection: 'down',
      uiSize: 480,
      theme: 'system',
      animationsEnabled: true,
      stayAwake: false,
    });
    await fixture.whenStable();

    expect(frame.getAttribute('data-anchor')).toBe('bottom');
    expect(frame.getAttribute('data-cascade')).toBe('down');
  });

  it('requests limit 10 for active queries and orders pinned cards ahead of unpinned results', async () => {
    bridgeMock.searchRolodex.mockResolvedValue([
      makeFactsCard('exact-ams', 'Amsterdam Gateway (AMS)'),
      makeFactsCard('pinned-card', 'Pinned Runbook'),
      makeFactsCard('ctx-edi', 'AMS EDI Servers'),
    ]);

    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });

    const state = TestBed.inject(RolodexStateService);
    state.togglePin('pinned-card');

    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();

    fixture.componentInstance.query.set('AMS');
    await fixture.componentInstance.refreshResults();
    await fixture.whenStable();

    expect(bridgeMock.searchRolodex).toHaveBeenLastCalledWith('AMS', 10);
    expect(fixture.componentInstance.orderedSearchCards().map((c) => c.id)).toEqual([
      'pinned-card',
      'exact-ams',
      'ctx-edi',
    ]);
  });

  it('supports ArrowDown/Up, Enter (link/convert/expand), single-result auto-expand, and two-stage Escape', async () => {
    const linkCard = makeLinkCard('lnk-1', 'ACE Portal', 'https://ace.cbp.dhs.gov');
    const convCard = makeConvertCard('conv-1', '22.05 lb');
    const factsCard = makeFactsCard('facts-1', 'Carrier 176');

    bridgeMock.searchRolodex.mockResolvedValue([linkCard, convCard, factsCard]);

    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });

    const state = TestBed.inject(RolodexStateService);
    const openSpy = vi.spyOn(state, 'openExternalUrl').mockImplementation(() => {});
    const copySpy = vi.spyOn(state, 'copyText').mockResolvedValue();

    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();

    fixture.componentInstance.query.set('test');
    await fixture.componentInstance.refreshResults();
    await fixture.whenStable();

    const searchInput = fixture.nativeElement.querySelector('#rolodex-search') as HTMLInputElement;

    expect(fixture.componentInstance.selectedIndex()).toBe(0);
    searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(openSpy).toHaveBeenCalledWith('https://ace.cbp.dhs.gov');
    expect(bridgeMock.recordCardUsed).toHaveBeenCalledWith('lnk-1');

    searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.selectedIndex()).toBe(1);
    searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(copySpy).toHaveBeenCalledWith('Converted Value', '22.05 lb');

    searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.selectedIndex()).toBe(2);
    searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('app-facts-card')).not.toBeNull();

    searchInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.selectedIndex()).toBe(1);

    // First Escape clears query
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(fixture.componentInstance.query()).toBe('');
    expect(bridgeMock.hideWindow).not.toHaveBeenCalled();

    // Second Escape hides window
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(bridgeMock.hideWindow).toHaveBeenCalledTimes(1);
  });

  it('enforces logical Tab order, Shift+Tab circular wrap, auto-fanning on focus-in, Spacebar toggle, and zero positive tabindex', async () => {
    const c1 = makeFactsCard('air-1', 'Emirates SkyCargo', { moduleId: 'air-carriers' });
    const c2 = makeFactsCard('box-1', '40ft High Cube', { moduleId: 'containers' });
    bridgeMock.listRecentCards.mockResolvedValue([c1, c2]);
    bridgeMock.searchRolodex.mockResolvedValue([c1, c2]);

    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });

    const fixture = TestBed.createComponent(AppComponent);
    const state = TestBed.inject(RolodexStateService);
    await fixture.whenStable();

    fixture.componentInstance.query.set('cargo');
    await fixture.componentInstance.refreshResults();
    await fixture.whenStable();

    // Zero positive tabindex anywhere in HUD
    const positiveTab = Array.from(
      fixture.nativeElement.querySelectorAll('[tabindex]')
    ).filter((el) => Number((el as HTMLElement).getAttribute('tabindex')) > 0);
    expect(positiveTab.length).toBe(0);

    // Verify visible (non-inert) DOM order matches logical Tab order:
    // Search Input -> [X] -> [☕] -> [⚙] -> Scope Pills -> Card #1 Header -> Pin -> Card #2 Header -> Pin
    const focusables = (
      Array.from(
        fixture.nativeElement.querySelectorAll('.widget-frame input, .widget-frame button')
      ) as HTMLElement[]
    ).filter((el) => !el.closest('[inert]') && !el.closest('[aria-hidden="true"]'));
    expect(focusables[0].id).toBe('rolodex-search');
    expect(focusables[1].classList.contains('input-clear-btn')).toBe(true);
    expect(focusables[2].classList.contains('stay-awake-btn')).toBe(true);
    expect(focusables[3].classList.contains('studio-btn')).toBe(true);
    expect(focusables[4].classList.contains('scope-pill')).toBe(true);

    // Shift+Tab from first control (#rolodex-search) wraps cleanly to last focusable control
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    first.focus();
    const shiftTabEvt = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, cancelable: true });
    window.dispatchEvent(shiftTabEvt);
    expect(shiftTabEvt.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(last);

    // Tab from last control wraps cleanly back to #rolodex-search
    const forwardTabEvt = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: false, cancelable: true });
    window.dispatchEvent(forwardTabEvt);
    expect(forwardTabEvt.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(first);

    // Space inside search input is NOT prevented (normal typing)
    first.focus();
    const inputSpace = new KeyboardEvent('keydown', { key: ' ', code: 'Space', bubbles: true, cancelable: true });
    first.dispatchEvent(inputSpace);
    expect(inputSpace.defaultPrevented).toBe(false);

    // Space on focused collapsed Card #1 header expands -> Space again collapses without losing focus
    const card1Header = fixture.nativeElement.querySelector('button.title-trigger') as HTMLButtonElement;
    card1Header.focus();
    const expandSpace = new KeyboardEvent('keydown', { key: ' ', code: 'Space', bubbles: true, cancelable: true });
    card1Header.dispatchEvent(expandSpace);
    await fixture.whenStable();
    expect(card1Header.getAttribute('aria-expanded')).toBe('true');
    expect(document.activeElement).toBe(card1Header);

    // Newly revealed Copy button inside expanded Facts card is now in focus order
    expect(fixture.nativeElement.querySelector('app-facts-card button')).not.toBeNull();

    const collapseSpace = new KeyboardEvent('keydown', { key: ' ', code: 'Space', bubbles: true, cancelable: true });
    card1Header.dispatchEvent(collapseSpace);
    await fixture.whenStable();
    expect(card1Header.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(card1Header);

    // In Floating Deck resting state, Shift+Tab wrap auto-fans the tucked deck
    state.setHUDStyle('floating-deck');
    fixture.componentInstance.clearQuery();
    await fixture.componentInstance.refreshResults();
    await fixture.whenStable();
    expect(fixture.componentInstance.isDeckTucked()).toBe(true);

    const searchInput = fixture.nativeElement.querySelector('#rolodex-search') as HTMLInputElement;
    searchInput.focus();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, cancelable: true }));
    await new Promise((r) => setTimeout(r, 20));
    await fixture.whenStable();
    expect(fixture.componentInstance.isDeckTucked()).toBe(false);
  });

  it('switches to StudioShellComponent when isStudioWindow is true', async () => {
    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });

    const fixture = TestBed.createComponent(AppComponent);
    fixture.componentInstance.isStudioWindow.set(true);
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('app-studio-shell')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('.widget-frame')).toBeNull();
  });

  it('triggers resize jelly wiggle on uiSize change and remembers expanded card state across idle stow + hover restore', async () => {
    const c1 = makeFactsCard('air-1', 'KLM Cargo (KL)');
    const c2 = makeFactsCard('air-2', 'Atlas Air (5Y)');
    bridgeMock.listRecentCards.mockResolvedValue([c1, c2]);

    TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });

    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    await fixture.componentInstance.refreshResults();
    await fixture.whenStable();

    // Changing uiSize via live prefs event triggers jelly wiggle & resizeWindow with new width
    eventHandlers['vex:prefs-changed']?.({
      onboardingCompleted: true,
      powerUserMode: false,
      hudStyle: 'floating-deck',
      bottomCascadeDirection: 'up',
      uiSize: 620,
      theme: 'system',
      animationsEnabled: true,
      stayAwake: true,
    });
    await new Promise((r) => setTimeout(r, 20));
    await fixture.whenStable();

    expect(fixture.componentInstance.activeShellWidth()).toBe(620);
    expect(fixture.componentInstance.resizeJelly()).toBe(true);
    expect(fixture.nativeElement.querySelector('.widget-frame.is-jelly-resize')).not.toBeNull();

    // Expand Card #1, then stow HUD -> card collapses visually while remembering expanded state
    fixture.componentInstance.fanDeck();
    await fixture.whenStable();
    const headerBtn = fixture.nativeElement.querySelector('button.title-trigger') as HTMLButtonElement;
    headerBtn.click();
    await fixture.whenStable();
    expect(headerBtn.getAttribute('aria-expanded')).toBe('true');

    fixture.componentInstance.hudStowed.set(true);
    await fixture.whenStable();
    expect(headerBtn.getAttribute('aria-expanded')).toBe('false');

    // Hovering back over HUD automatically restores remembered expanded state + fans deck
    const frame = fixture.nativeElement.querySelector('.widget-frame') as HTMLElement;
    frame.dispatchEvent(new MouseEvent('mouseenter'));
    await fixture.whenStable();
    expect(fixture.componentInstance.hudStowed()).toBe(false);
    expect(headerBtn.getAttribute('aria-expanded')).toBe('true');

    // Active search idle stow promotes the hovered/focused card to top of the peeking stack and restores on hover
    bridgeMock.searchRolodex.mockResolvedValue([c1, c2]);
    fixture.componentInstance.query.set('cargo');
    await fixture.componentInstance.refreshResults();
    await fixture.whenStable();

    fixture.componentInstance.onCardHover('air-2');
    fixture.componentInstance.searchIdleTucked.set(true);
    fixture.componentInstance.hudStowed.set(true);
    await fixture.whenStable();

    expect(fixture.componentInstance.displayedSearchCards()[0].id).toBe('air-2');
    expect(fixture.nativeElement.querySelector('section[aria-label="Search results"].is-tucked')).not.toBeNull();

    frame.dispatchEvent(new MouseEvent('mouseenter'));
    await fixture.whenStable();
    expect(fixture.componentInstance.searchIdleTucked()).toBe(false);
    expect(fixture.componentInstance.displayedSearchCards().map((c) => c.id)).toEqual(['air-1', 'air-2']);
  });
});
