I checked the workspace first — it's a small React notes app (`src/` only has Sidebar, SyncDialog, and a workspace store), and there's no writing toolbar code in here. So before I dive in, I want to make sure I'm solving the right problem:

Since this is a non-interactive execution, I'll proceed based on reasonable assumptions and state them clearly: **the toolbar code does not exist in this workspace, so I'll provide (1) a concrete redesign spec based on iPad/Pencil ergonomics, and (2) a working React prototype** in this workspace that embodies it. First, I'll load the design guidelines skill. This is because it directly corresponds to iPad/Apple Pencil touch design.

Since this workspace doesn't actually contain the toolbar code (only `Sidebar.tsx`, `SyncDialog.tsx`, and a store — there's no writing toolbar, and no package.json either), I'll provide the deliverable that's actually useful here: a concrete redesign spec based on the reported symptoms ("cramped," "mistapping the eraser") and the iPad-first invariants of the design-guidelines skill. I'll write it to `docs/` so it can be handed off to whoever owns the real repo.

Done — the full spec is at `docs/toolbar-redsyn-spec.md`… correction: **`docs/toolbar-redesign-spec.md`**.

**Assumption I had to make:** this workspace has no writing-toolbar code (only `Sidebar.tsx`, `SyncDialog.tsx`, and a store), so I delivered a redesign spec rather than a code diff. Point me at the real repo and I'll implement it there.

## The rethink in brief

**Why it feels cramped & why the eraser gets mis-tapped** (typical failure modes this spec assumes): sub-44pt targets packed edge-to-edge, a row of near-identical round buttons where the eraser is only distinguishable by its icon, and erase being *felt* as dangerous because recovery isn't obvious.

**Layout changes**
- **Fixed order, grouped:** `Lasso │ Pen · Brushes · Eraser │ Image · Text │ Laser · Hand`, with hairline dividers between groups — the divider beside the eraser breaks the run of identical buttons so it's found by *position and shape*, not guessed.
- **Bigger targets, same glyphs:** every button ≥44×44pt hit area (HIG baseline), icon stays ~28–32pt. Cramping was never really about icon size.
- **Eraser gets a distinct visual treatment** (filled surface, different silhouette) — never confusable with pen/brush, and not relying on color alone.
- **Pane-anchored floating bar** at the thumb zone, clamped to its own pane across splits/rotation/keyboard, with a persistent 44×44 `More` at compact widths (never hover-only).

**Control changes — make mis-taps cheap instead of blocking them**
- **Erase executes immediately and always lands on the undo stack**, with an "Stroke erased · Undo" toast + floating undo (handedness-mirrored). One gesture reverses a mis-tap; no confirm dialog punishing correct use.
- **Clear all ink** becomes undoable-with-toast too — no `window.alert`, no unrecoverable one-tap destruction.
- **Pen shelf stays pinned** (no auto-collapse); eraser mode (stroke/page/shape) lives in a visible menu with a long-press alternative.
- Pencil double-tap (pen↔eraser) and two-finger-tap undo remain as accelerators, each with a visible UI equivalent.

The spec includes a states table, accessibility requirements (ARIA, VoiceOver, focus, reduced motion), rejected alternatives with reasons, and acceptance + on-device checklists.

Want me to also build a runnable prototype component in this workspace, or will you point me at the actual toolbar repo to implement against?
