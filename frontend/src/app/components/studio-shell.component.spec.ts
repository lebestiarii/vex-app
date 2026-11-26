import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RolodexStateService } from '../services/rolodex-state.service';
import { VexBridgeService } from '../services/vex-bridge.service';
import { StudioShellComponent } from './studio-shell.component';

describe('StudioShellComponent', () => {
  let eventHandlers: Record<string, (payload: unknown) => void>;
  let bridgeMock: {
    getAppInfo: ReturnType<typeof vi.fn>;
    getUserPrefs: ReturnType<typeof vi.fn>;
    setUserPrefs: ReturnType<typeof vi.fn>;
    getLaunchAtLogin: ReturnType<typeof vi.fn>;
    setLaunchAtLogin: ReturnType<typeof vi.fn>;
    setStayAwake: ReturnType<typeof vi.fn>;
    listModules: ReturnType<typeof vi.fn>;
    listStarterModules: ReturnType<typeof vi.fn>;
    listPatternRules: ReturnType<typeof vi.fn>;
    getLogInfo: ReturnType<typeof vi.fn>;
    probeCLIAuth: ReturnType<typeof vi.fn>;
    getConfiguredMCPServers: ReturnType<typeof vi.fn>;
    listMCPServers: ReturnType<typeof vi.fn>;
    upsertCard: ReturnType<typeof vi.fn>;
    importModuleJSON: ReturnType<typeof vi.fn>;
    upsertPatternRule: ReturnType<typeof vi.fn>;
    onEvent: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-motion');
    eventHandlers = {};
    bridgeMock = {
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
        launchAtLogin: false,
      }),
      setUserPrefs: vi.fn().mockResolvedValue(undefined),
      getLaunchAtLogin: vi.fn().mockResolvedValue(false),
      setLaunchAtLogin: vi.fn().mockImplementation(async (v: boolean) => v),
      setStayAwake: vi.fn().mockResolvedValue(undefined),
      listModules: vi.fn().mockResolvedValue([
        { id: 'air-carriers', name: 'Air Carriers', enabled: true, cardCount: 12, overlayCount: 0, patternCount: 0 },
      ]),
      listStarterModules: vi.fn().mockResolvedValue([]),
      listPatternRules: vi.fn().mockResolvedValue([
        { id: 'awb', name: 'AWB', enabled: true, regex: '^\\d{3}-\\d{8}$', titleTemplate: 'AWB' },
      ]),
      getLogInfo: vi.fn().mockResolvedValue({ filePath: '', level: 'info', sizeBytes: 0, metricsAddr: '' }),
      probeCLIAuth: vi.fn().mockResolvedValue([]),
      getConfiguredMCPServers: vi.fn().mockResolvedValue([]),
      listMCPServers: vi.fn().mockResolvedValue([]),
      upsertCard: vi.fn().mockResolvedValue({ id: 'card-1', title: 'Grafana', layout: 'link', chips: [], data: {} }),
      importModuleJSON: vi.fn().mockResolvedValue({ id: 'my-team-links', name: 'My Team Links', enabled: true }),
      upsertPatternRule: vi.fn().mockResolvedValue([]),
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

  it('navigates between Studio sections via sidebar and live vex:studio-section events with zero fake OS chrome', async () => {
    TestBed.configureTestingModule({
      imports: [StudioShellComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });

    const fixture = TestBed.createComponent(StudioShellComponent);
    await fixture.componentInstance.hydrateStudio();
    await fixture.whenStable();

    const text = fixture.nativeElement.textContent ?? '';
    expect(text).toContain('Vex Studio');
    expect(text).not.toContain('⌘');
    expect(text).not.toContain('⌥');

    // Switch via sidebar tab to Modules & MCP
    const navButtons = Array.from(
      fixture.nativeElement.querySelectorAll('.studio-nav button[role="tab"]')
    ) as HTMLButtonElement[];
    expect(navButtons.length).toBe(4);

    navButtons[0].click();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('app-modules-panel')).not.toBeNull();

    // Switch via Wails vex:studio-section event to Pattern Rules
    eventHandlers['vex:studio-section']?.('patterns');
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('app-patterns-panel')).not.toBeNull();

    // Switch to Create / Author
    eventHandlers['vex:studio-section']?.('create');
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('app-studio-create-panel')).not.toBeNull();
  });

  it('persists HUD Style, Width, Bottom Cascade Direction, Theme, Animations, Stay Awake, and Launch at Login in Preferences', async () => {
    TestBed.configureTestingModule({
      imports: [StudioShellComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });

    const fixture = TestBed.createComponent(StudioShellComponent);
    const state = TestBed.inject(RolodexStateService);
    await fixture.componentInstance.hydrateStudio();
    await fixture.whenStable();

    // Preferences is the default section
    const floatingBtn = Array.from(
      fixture.nativeElement.querySelectorAll('div[aria-label="HUD Style"] button')
    )[1] as HTMLButtonElement;
    floatingBtn.click();
    await fixture.whenStable();
    expect(state.hudStyle()).toBe('floating-deck');
    expect(bridgeMock.setUserPrefs).toHaveBeenCalledWith(expect.objectContaining({ hudStyle: 'floating-deck' }));

    // HUD Width -> 560
    const widthButtons = Array.from(
      fixture.nativeElement.querySelectorAll('div[aria-label="HUD Width"] button')
    ) as HTMLButtonElement[];
    expect(widthButtons.map((b) => b.textContent?.trim())).toEqual(['460', '480', '560', '620']);
    widthButtons[2].click();
    await fixture.whenStable();
    expect(state.uiSize()).toBe(560);
    expect(bridgeMock.setUserPrefs).toHaveBeenCalledWith(expect.objectContaining({ uiSize: 560 }));

    // Bottom-Anchor Cascade Direction -> Cascade Down
    const cascadeButtons = Array.from(
      fixture.nativeElement.querySelectorAll('div[aria-label="Bottom-Anchor Cascade Direction"] button')
    ) as HTMLButtonElement[];
    cascadeButtons[1].click();
    await fixture.whenStable();
    expect(state.bottomCascadeDirection()).toBe('down');
    expect(bridgeMock.setUserPrefs).toHaveBeenCalledWith(
      expect.objectContaining({ bottomCascadeDirection: 'down' })
    );

    // Animations -> Off sets data-motion="off"
    const animButtons = Array.from(
      fixture.nativeElement.querySelectorAll('div[aria-label="Animations"] button')
    ) as HTMLButtonElement[];
    animButtons[1].click();
    await fixture.whenStable();
    expect(document.documentElement.getAttribute('data-motion')).toBe('off');

    // Stay Awake & Launch at Login switches
    const awakeSwitch = fixture.nativeElement.querySelector(
      'button[aria-label="Stay Awake Default"]'
    ) as HTMLButtonElement;
    awakeSwitch.click();
    await fixture.whenStable();
    expect(bridgeMock.setStayAwake).toHaveBeenCalledWith(true);

    const loginSwitch = fixture.nativeElement.querySelector(
      'button[aria-label="Launch at Login"]'
    ) as HTMLButtonElement;
    loginSwitch.click();
    await fixture.whenStable();
    expect(bridgeMock.setLaunchAtLogin).toHaveBeenCalledWith(true);
  });

  it('authors new cards, imports module JSON, and saves pattern rules in Create / Author', async () => {
    TestBed.configureTestingModule({
      imports: [StudioShellComponent],
      providers: [{ provide: VexBridgeService, useValue: bridgeMock }],
    });

    const fixture = TestBed.createComponent(StudioShellComponent);
    fixture.componentInstance.selectSection('create');
    await fixture.whenStable();

    const titleInput = fixture.nativeElement.querySelector('#create-card-title') as HTMLInputElement;
    const urlInput = fixture.nativeElement.querySelector('#create-card-url') as HTMLInputElement;
    titleInput.value = 'Grafana';
    titleInput.dispatchEvent(new Event('input'));
    urlInput.value = 'https://grafana.internal';
    urlInput.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    const saveCardBtn = fixture.nativeElement.querySelector('form button[type="submit"]') as HTMLButtonElement;
    saveCardBtn.click();
    await fixture.whenStable();
    expect(bridgeMock.upsertCard).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Grafana',
        layout: 'link',
        data: { url: 'https://grafana.internal' },
      })
    );

    // Switch to New Module JSON tab & import
    const modeTabs = Array.from(
      fixture.nativeElement.querySelectorAll('.mode-tabs button[role="tab"]')
    ) as HTMLButtonElement[];
    modeTabs[1].click();
    await fixture.whenStable();
    const importBtn = fixture.nativeElement.querySelector('section[aria-label="Import Module JSON"] button.primary-btn') as HTMLButtonElement;
    importBtn.click();
    await fixture.whenStable();
    expect(bridgeMock.importModuleJSON).toHaveBeenCalledTimes(1);

    // Switch to New Pattern Rule tab & save
    modeTabs[2].click();
    await fixture.whenStable();
    const savePatternBtn = fixture.nativeElement.querySelector('section[aria-label="Create Pattern Rule"] button.primary-btn') as HTMLButtonElement;
    savePatternBtn.click();
    await fixture.whenStable();
    expect(bridgeMock.upsertPatternRule).toHaveBeenCalledTimes(1);
  });
});
