# DragoNote profile

**Snapshot:** 2026-12-28. This profile distills how to apply the skill to DragoNote. The live `UX_GUIDELINES.md` and `AGENTS.md` in the DragoNote repository are canonical; if they differ from this file, the live repo documents win.

## Product context

- Offline-first, iPad-first study and digital stationery studio.
- React 19, TypeScript, Tailwind CSS v4, Vite 8; native iPad target via Capacitor 8 and WKWebView.
- CodeMirror 6 Markdown editor with ink overlay; PDF reading/annotation; split panes; local-first storage with optional cloud sync.
- Users write, draw, annotate, organize notebooks, and switch between pen/touch/keyboard across orientations and split view.
- Design character: calm, content-first studio; tactile and precise; low-chrome; legible; non-destructive.

## Canonical repo documents to consult at review time

Read these when working inside the DragoNote repository, rather than relying on this snapshot:

- `UX_GUIDELINES.md` — tactile UX rules, Pencil/gesture isolation, toolbar order, handedness, non-destructive flows.
- `AGENTS.md` — protected/frozen zones, core technical invariants, commands, default modes.
- `IPAD_NATIVE_GUIDE.md`, `ARCHITECTURE.md`, `docs/FILE_MAP.md` — implementation and ownership detail.
- `src/App.tsx`, `src/components/StrokeCanvas.tsx`, `src/components/Sidebar.tsx`, `src/lib/workspaceStore.tsx` are high-contention files; keep diffs minimal and surgical.

## Hard invariants

### Touch and chrome

- **44×44px minimum touch targets** for all interactive controls: sidebar row actions, toolbar buttons, modal close buttons, segmented toggles, floating undo/redo, etc.
- **No hover-only affordances.** Primary and secondary actions must be reachable by touch. Secondary actions live in the touch-accessible context menu (persistent `•••` trigger or long-press), not `:hover`/`group-hover`.
- **No `window.alert` / `window.open`** in UI code; use in-app modals, sheets, and toasts to preserve the native WKWebView feel.
- **Persistent actions where needed:** if a control is essential, don't hide it behind long-press or a gesture only.

### Apple Pencil and touch isolation

- Respect `pencilOnly` and `fingersDraw` flags:
  - `pencilOnly: true`: pen input routes exclusively to ink/eraser/shape/lasso (`touch-action: none` on active ink surface); fingers never create ink dots; fingers pan/scroll/zoom/tap UI.
  - `fingersDraw: true` with `pencilOnly: false`: single-finger drawing is allowed while multi-touch pinch/pan and two-finger tap undo are preserved.
- **Hover never commits.** Pen hover (`pointerType === 'pen'` with no contact) may render a non-committing preview only; do not add ink points, mutate strokes, or trigger actions on hover.
- **Immediate marks:** putting the pen down should draw without an extra mode tap, per HIG.
- **Handedness:** left/right setting mirrors floating undo/redo per pane (`App`, `ReferenceSplitPane`, `PdfAnnotator`) so palms don't cover controls. Keep essential controls out of occlusion zones or let users reposition.
- **Hardware shortcuts:** Pencil double-tap (`folionote-pencil-doubletap`) toggles last active writing tool ↔ eraser in the focused split pane; squeeze (`folionote-pencil-squeeze`, keyboard fallback `Alt+Shift+Q`) opens `PencilSqueezeRadialMenu` near the last pen coordinate. Always provide a visible UI route as an alternative to hardware shortcuts.

### Toolbars and the pen shelf

- Fixed spatial order of the drawing toolbar: `Lasso` | `Pen` `Artist Brushes` `Eraser` `Image` `Text` `Laser Pointer` `Hand`.
- Selecting a writing pen (`Pen`, `Fountain`, `Calligraphy`, `Dragon Claw`, `Highlighter`) opens the floating pen shelf. It stays pinned across strokes, color changes, and canvas panning; it minimizes only when the user re-taps the active pen button or switches to another primary tool. Do not auto-collapse it on outside taps or after a timeout.
- Keep the shelf inside its pane and clear of the content/cursor; `More` overflow may hold secondary tools, but the fixed primary order stays stable.

### Pane awareness and layout

- Floating popovers/toolbars must track their **own pane bounds** across sidebar toggles, split-pane toggles, divider drags, window resizes, and keyboard appearance. The app publishes `folionote-layout-shift`; subscribe/recompute bounds through it.
- Never let a popover cover its trigger or essential content. On narrow panes, switch to a sheet/inline panel or a pane-contained menu rather than overflowing the viewport or another pane.
- Test compact, medium, and expanded pane widths, both orientations, and split view. State (`selection`, open document, scroll position) must survive pane changes.

### Rendering and ink integrity

- **No GPU backing-store teardown on re-render.** In `StrokeCanvas.tsx`, setting canvas dimensions to zero belongs strictly in unmount cleanup — never in effect cleanups tied to redraw callbacks.
- **Frozen Dragon Claw v2.0 baseline:** never refactor, reformat, or "clean up" `src/engine/claw/v2_0_frozen/` or `src/lib/dragonClawV2/` during unrelated UI work.
- Keep **Dragon Claw v3.1 (`v3-flexnib` — Acrylic Marker)** intact and distinct when working on v3.2 (`v3-jagged`).
- Preserve per-stroke eraser masks and pixel-identical behavior for un-erased textured ink. UI fixes must not change stroke geometry, seeds, or timing.

### Modes, defaults, and recovery

- PDFs open in **Read Mode** by default; all other document types open in **Edit Mode**. The toggle label that returns to editing must read **`Edit Mode`**.
- Default sidebar posture: Notebooks mode (`notebooks`), Push Content (`push`), default list/icon size.
- Moving to Trash is recoverable for **30 days** in the sidebar Trash drawer with an immediate **Restore** undo toast. Do not replace this with a blocking confirmation unless the action is permanent (for example, empty Trash).
- `ConflictResolverModal` must never silently overwrite local work: show local vs remote hashes/counts/timestamps and offer Smart Merge, Keep Device Copy, or Restore Cloud Copy.
- Save/sync state must be truthful: distinguish saved-on-device, pending sync, syncing, synced, and sync failed. Never show "Saved" before persistence is confirmed.

### Styling and content

- Use Tailwind utilities and existing project tokens; avoid introducing a new UI library or raw values when existing tokens/components cover the need.
- Anti-pill discipline: status indicators, line/byte counts, and folder badges use crisp tabular monospace or plain hairline treatments rather than dense pill clusters.
- Localized copy exists in English (`en`) and Spanish (`es`) via `src/lib/i18n.ts`; new strings must be localizable (no concatenation, room for expansion).
- Copy uses touch verbs ("tap" on iPad), names outcomes, and avoids "we" in error messages.

## DragoNote review workflow

1. Read the canonical repo docs above if in the DragoNote repository.
2. Identify whether the change touches: toolbar/pen shelf, pane-aware floating UI, Pencil/touch routing, canvas/ink rendering, sync/trash safety, or mode/default behavior.
3. Inspect the actual component code and, where possible, run or view the app. Static class review cannot verify hover behavior, gesture conflicts, or focus trapping.
4. For each finding, cite the relevant invariant and source principle (HIG for platform behavior; skill topics for general rules).
5. Prefer existing DragoNote patterns (context menu, sheet/dialog, toast, `folionote-layout-shift`) over new primitives.
6. Run appropriate checks after implementation: `npm run typecheck`, `npm run lint`, `npm test`; `npm run check` before PRs. Note untracked/unrelated changes; do not sweep unrelated files.

## Manual iPad / Apple Pencil checks to flag

These cannot be proven by static review. List them as follow-ups when relevant:

- [ ] Pencil-only mode: pen draws/erases/selects; fingers pan/zoom/tap UI and never leave ink dots; hover preview does not commit.
- [ ] Fingers-draw mode: single-finger drawing works; pinch/pan and two-finger tap undo still work.
- [ ] Pencil double-tap switches last pen ↔ eraser in the focused split pane; squeeze radial menu opens near the pen and every action has a visible alternative.
- [ ] Pen shelf stays pinned through strokes/color changes/panning; re-tap or switching tools minimizes it; no auto-collapse on outside tap.
- [ ] Toolbar buttons and overflow items are comfortable to hit (≥44×44px) and reachable in left- and right-handed modes.
- [ ] Popovers/toolbars stay inside the active pane after sidebar toggle, split toggle, divider drag, orientation change, and keyboard show/hide.
- [ ] PDF opens in Read Mode; returning toggle reads "Edit Mode"; sidebar defaults are unchanged.
- [ ] Trash flow shows Restore toast; conflict resolver never silently overwrites; offline edits survive and sync state is honest.
- [ ] Reduced Motion and Dynamic Type/large text are set on device; no clipping, layout break, or unwanted animation.
- [ ] VoiceOver can operate toolbar, pen shelf, and overlay dismissal; focus returns to the triggering control.
- [ ] Ink strokes remain pixel-identical for un-erased areas; no GPU canvas reset when unrelated UI state changes.

## Source overlap

This profile adapts `AGENTS.md` and `UX_GUIDELINES.md` (DragoNote repo, snapshot 2026-12-28) with platform guidance from Apple HIG and the skill's topic guides. It contains no user data or secrets.
