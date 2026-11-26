# Vex — Cross-Agent Project Instructions

**Vex** is a desktop-first, platform-agnostic, local-first knowledge Rolodex, configurable pattern decoder, and MCP hub built with **Go + Wails v3** and **Angular 22** (Standalone Components + Signals + Zoneless).

## Core Architecture & Guardrails
- **Acyclic Go Packages**: `internal/models → internal/indexer → internal/search → internal/plugins → internal/mcp → main`.
- **UI & Feel Stability**: Preserve Light/Dark CSS tokens (`frontend/src/styles.css`), full-width stacked card geometry (no vertical accordion tree lines, L0→L1→L2 alternating inset surfaces), and interaction feel unless UI changes are explicitly requested.
- **Platform-Agnostic UI**: Never render OS-specific window chrome (traffic lights, Windows buttons) or OS-specific key glyphs (`⌘`, `⌥`) in UI components.
- **Zero Hardcoded Sample Data**: Never hardcode demo/sample cards in Go or `frontend/src/`. Optional starter packs live in `internal/indexer/starter_modules/*.json`.
- **macOS Main-Thread Safety**: Wrap Wails window/tray/menu mutations inside GlobalShortcut or background callbacks with `application.InvokeAsync(func() { ... })`.
- **Clean `--mcp-stdio`**: Never write non-JSON-RPC bytes to stdout.
- **Sandbox-Safe Tests**: Never bind loopback TCP ports in unit tests; use `http.RoundTripper`, `client.NewInProcessClient`, and `httptest.NewRecorder`.

## Standard Project & Feature Rhythm (Mandatory)
Every new project, feature, or multi-step chat MUST follow the global `phase-planning-and-aar` and `doc-and-skill-drift-sweep` rhythm (plus Vex-specific drift checks in `.agent/rules/vex-workflow.md`) in this exact order:

1. **Plan & Scope First (Before Writing Code)**:
   - Run Up-Front RCA (if bug/refactor), decompose into **Phases → Stories** (`X.1`, `X.2`, …) with `XS`–`XL` sizing (mandatory `XL` split), output the **Execution Topology, Model & Thinking-Level Plan**, confirm local `feat/<topic>` branch (or `git worktree`), and **pause** for user approval.
2. **Execute & Verify**:
   - Implement stories cleanly, run the Verification Commands below, and run `doc-and-skill-drift-sweep` (Diff Sweep mid-feature; Full 7-Point Sweep pre-merge).
3. **Walkthrough & Tiered AAR**:
   - Deliver **AAR-Lite** (intermediate phase) or **AAR-Full** (pre-merge/milestone) plus a concrete **User Verification Walkthrough**, and **pause for user approval** before any merge.
4. **Post-Approval Merge & Hygiene**:
   - Only after user approval: merge worktree → feature branch (if used) → `main` (never push unless explicitly asked), and list stale worktrees/branches for pruning (`git-branch-and-worktree-flow`).

## Verification Commands
- **macOS (Homebrew paths for sandboxed agents)**:
  - Frontend: `cd frontend && /opt/homebrew/Cellar/deno/2.9.8/bin/deno task typecheck && /opt/homebrew/Cellar/deno/2.9.8/bin/deno task test && /opt/homebrew/Cellar/deno/2.9.8/bin/deno task build`
  - Go tests: `/opt/homebrew/Cellar/go/1.27.4/bin/go test -race -count=1 ./...`
  - macOS binary: `/opt/homebrew/Cellar/go/1.27.4/bin/go build -tags private_mac_apis -o bin/macos/vex .`
- **Windows (`bin\windows\vex.exe`)**:
  - PowerShell: `cd frontend; deno task typecheck; deno task test; deno task build; cd ..; go test -race -count=1 ./...; go build -o bin\windows\vex.exe .`

## Canonical References
- Overview & build/run: [README.md](README.md)
- System architecture & diagrams: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- Card layout blueprints: [docs/TEMPLATE_BLUEPRINTS.md](docs/TEMPLATE_BLUEPRINTS.md)
- Roadmap & open items: [TODO.md](TODO.md)
- LLM codebase index: [llms.txt](llms.txt)
- Workflow rules & skills: [.agent/rules/vex-workflow.md](.agent/rules/vex-workflow.md), [.agent/skills/](.agent/skills/)