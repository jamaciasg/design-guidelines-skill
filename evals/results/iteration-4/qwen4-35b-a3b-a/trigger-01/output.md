I'll start by understanding the existing toolbar implementation and loading the relevant design guidance.

This matches the iPad writing toolbar review case, and there's a project profile (DragoNote) plus a worked toolbar example. Let me explore the actual code and load the relevant references in parallel.

Now let me inspect the actual toolbar code in this workspace.

I've grasped the overall picture of the workspace. Notable point: **there is no existing writing toolbar in this repository** — what's here is only `Sidebar.tsx`, `SyncDialog.tsx`, and `workspaceStore.tsx`. In other words, this is a redesign task based on the product's established invariants (DragoNote's iPad-first rules), not a patch to existing code. To solidify the rationale for the recommendations, I'll load two more topic references.

All the necessary context is now in place. Important finding: **this workspace does not yet have a writing toolbar** (only `Sidebar`, `SyncDialog`, `workspaceStore`), so I'll design the redesign based on DragoNote's non-negotiable requirements (fixed tool order, 44×44 targets, pinned pen shelf, pencil/touch separation) and Apple HIG, and provide a reference implementation that can be compared against the actual toolbar.

Alright, let's create the redesigned toolbar component:

The redesigned toolbar is in place at `src/components/WritingToolbar.tsx`. Here's the full rethink:

## What I found

This workspace has no existing toolbar (only `Sidebar.tsx`, `SyncDialog.tsx`, `workspaceStore.tsx`), so I couldn't audit the real implementation — the diagnosis below is based on your two symptoms plus the product's hard invariants (iPad-first, fixed tool order, 44×44 targets, pinned pen shelf, pencil/touch isolation). Worth confirming against the live screen.

## Why it feels cramped and the eraser gets mis-tapped

| Symptom | Likely cause |
|---|---|
| Cramped | Targets below the 44×44 touch baseline, or visual glyphs doubling as hit areas; no wrap strategy for narrow split panes, so buttons shrink or pile up ([HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)) |
| Eraser mis-taps | Small, adjacent targets with no breathing room; **no obvious selected state** — people erase because they can't tell the eraser is already active, or miss the pen; the eraser being the *only* route forces precise taps |
| Eraser mis-taps (pencil) | Pencil users reaching for the toolbar instead of using **double-tap to toggle pen ↔ eraser**, which the product already supports but may not surface |

## The redesign

**Layout**
- Fixed spatial order preserved: `Lasso | Pen | Artist Brushes | Eraser | Image | Text | Laser Pointer | Hand` — stable order builds muscle memory.
- Every button is a true **44×44px hit target** with **8px gaps**; glyphs stay visually smaller (24px) inside the hit area.
- **Wraps to a second row (4+4) on narrow panes** instead of shrinking or hiding — all eight tools stay visible, order preserved. No `More` overflow needed: all eight are primary tools, and hiding any behind hover/long-press violates the no-hover-only rule.
- Low-chrome surface: hairline border, quiet background — no pill clusters.

**Controls — fixing the eraser problem from three angles**
1. **Make the state unmistakable:** the active tool gets a filled background, heavier glyph weight, and `aria-pressed`. You can always see at a glance whether you're in eraser mode — most mis-taps are mode confusion, not finger error.
2. **Give the eraser faster routes that don't touch the toolbar:** Pencil double-tap toggles last pen ↔ eraser; squeeze opens the radial menu. The toolbar button remains the visible alternative to both (gestures must never be the only route).
3. **Make mistakes cheap:** selecting the eraser is non-destructive until you stroke, and strokes are undoable (two-finger tap undo, floating undo/redo) — so no confirmation dialog is warranted; recovery is immediate.

**Accessibility floor:** `role="toolbar"`, accessible names on every icon-only button, visible `focus-visible` ring, selected state that isn't color-alone, `touch-manipulation` to kill tap delay.

## What the component covers vs. app wiring

The component is self-contained (inline SVG placeholders, Tailwind only). Deliberately left to the app layer, with notes in the file header:
- **Pane-aware anchoring** via `folionote-layout-shift` — the toolbar must stay inside its owning pane across divider drags/rotation.
- **Pen shelf contract** — Pen opens the floating shelf; it stays pinned through strokes and minimizes only on re-tap or tool switch.
- **i18n** — labels need to move to `src/lib/i18n.ts` (en/es).
- **Icons** — swap placeholders for the project icon set.
- **Handedness** — mirrors the *floating undo/redo*, not this toolbar (the fixed order must not mirror).

## Verify on device (can't be proven statically)

- [ ] Tap every button with fingertip and Pencil at full, half, and narrow split widths — no mis-taps, no shrinking.
- [ ] With eraser active, wait 10s, stroke, pan — selected state stays obvious; shelf stays pinned.
- [ ] Pencil double-tap toggles pen ↔ eraser in the focused pane; squeeze menu opens near the pen.
- [ ] Mis-select eraser → stroke → undo restores the exact ink.
- [ ] VoiceOver announces each tool's name and pressed state; Tab focus is visible and unobscured.
- [ ] Sidebar toggle / divider drag / rotation keeps the toolbar inside the pane.

**Sources:** [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) · [HIG · Apple Pencil and Scribble](https://developer.apple.com/design/human-interface-guidelines/apple-pencil-and-scribble) · [HIG · Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures) · [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · DragoNote invariants (fixed tool order, 44×44 targets, pinned shelf, pencil/touch isolation).

Want me to also spec the pen shelf behavior or the narrow-pane wrap threshold in more detail, or wire a demo harness so you can eyeball the toolbar?
