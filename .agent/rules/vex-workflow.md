# Vex — Antigravity Workspace Workflow & Guardrails

Always follow this rule alongside `AGENTS.md`, global workflow skills (`phase-planning-and-aar`, `doc-and-skill-drift-sweep`), and domain skills in `.agent/skills/`.

## 1. Architecture & Codebase Guardrails
- **Acyclic Go Packages:** `internal/models → internal/indexer → internal/search → internal/plugins → internal/mcp → main`. Never introduce circular imports; expose interfaces from `internal/search` when wiring higher layers.
- **UI & Feel Stability:** Preserve Light/Dark CSS tokens (`frontend/src/styles.css`), full-width stacked card geometry (zero vertical accordion tree lines, L0→L1→L2 alternating inset surfaces), and interaction feel unless UI changes are explicitly requested.
- **Platform-Agnostic UI:** Never render OS-specific window chrome (traffic lights, Windows buttons) or OS-specific key glyphs (`⌘`, `⌥`, `Win`) in UI components.
- **Zero Hardcoded Sample Data:** Never bake demo/sample cards into Go or `frontend/src/`. Optional starter packs live exclusively in `internal/indexer/starter_modules/*.json` and user modules in `~/.vex/modules/*.json`.
- **macOS Main-Thread Safety:** Wrap all Wails window, tray, and menu mutations inside GlobalShortcut or background callbacks with `application.InvokeAsync(func() { ... })`.
- **Clean `--mcp-stdio`:** Never write non-JSON-RPC bytes or logs to `stdout`.
- **Sandbox-Safe Tests:** Never bind loopback TCP ports in unit tests; use `http.RoundTripper`, `client.NewInProcessClient`, and `httptest.NewRecorder`.

## 2. Branching, Worktree & Merge Discipline
- **Isolate All Work:** Develop on a local `feat/<topic>` branch. Keep `main` clean at all times.
- **Worktrees for Parallel or High-Risk Phases:** Use `git worktree` when isolating risky refactors or running parallel phases while keeping the primary checkout runnable.
- **No Unapproved Merges or Pushes:** Never merge a worktree into a feature branch, never merge a feature branch into `main`, and never run `git push` until the user explicitly approves the Phase-End Verification Walkthrough.
- **Post-Approval Cleanup:** Once approved, merge worktree → `feat/<topic>` (if applicable), merge `feat/<topic>` → `main`, and list stale worktrees (`git worktree list`) and merged branches (`git branch --merged main`) for pruning.

## 3. Mandatory Phase Rhythm (Delegates to Global `phase-planning-and-aar` & `doc-and-skill-drift-sweep`)
1. **Pre-Phase Plan & Pause (`phase-planning-and-aar`):** Run Up-Front RCA (if bug/refactor), decompose into **Phases → Stories (`X.1`, `X.2`, …)** with `XS`–`XL` sizing (mandatory `XL` split), output the Execution Topology & Model Plan, confirm branch/worktree isolation (`git-branch-and-worktree-flow`), and **pause** for approval before coding.
2. **Phase-End Verification & Vex-Specific Drift Checks (`doc-and-skill-drift-sweep`):** Run the toolchain commands below plus a Diff Sweep (intermediate phases) or Full 7-Point Sweep (pre-merge), specifically verifying Vex invariants:
   - `docs/TEMPLATE_BLUEPRINTS.md` matches all 9 Angular layout components (`frontend/src/app/templates/`).
   - `models.CardJSONSchema()` (`schema://search-card`) matches `internal/models/` strict structs.
   - Registered MCP tool/resource counts in `internal/mcp/server.go` (20 tools, 7 resources/templates) and `buildinfo.go` (`AppVersion`) match `README.md`, `docs/ARCHITECTURE.md`, `llms.txt`, and `vex-architecture/SKILL.md`.
3. **Tiered AAR & User Walkthrough:** Deliver AAR-Lite (intermediate) or AAR-Full (pre-merge) + step-by-step **User Verification Walkthrough**, and **pause for user approval** before merging or pruning.

## 4. Build & Verification Toolchains
### macOS (Homebrew paths for sandboxed agents)
```bash
# 1. Frontend typecheck, offline Vitest suite & AOT/esbuild bundle
cd frontend && /opt/homebrew/Cellar/deno/2.9.8/bin/deno task typecheck && /opt/homebrew/Cellar/deno/2.9.8/bin/deno task test && /opt/homebrew/Cellar/deno/2.9.8/bin/deno task build

# 2. Go race-checked test suite
/opt/homebrew/Cellar/go/1.27.4/bin/go test -race -count=1 ./...

# 3. macOS desktop binary
/opt/homebrew/Cellar/go/1.27.4/bin/go build -tags private_mac_apis -o bin/macos/vex .
```

### Windows (`bin\windows\vex.exe` — PowerShell)
```powershell
cd frontend; deno task typecheck; deno task test; deno task build; cd ..
go test -race -count=1 ./...
go build -o bin\windows\vex.exe .
```
*(Node.js 22.22+ `npm run ng:test` / `npm run ng:build` is also supported on Windows hosts.)*