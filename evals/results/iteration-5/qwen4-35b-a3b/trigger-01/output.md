This workspace has the app's basic components (Sidebar, SyncDialog, store), but there's no toolbar code yet — meaning I'll treat this as a design decision and ground it in the app's iPad-specific context. Let me load the relevant guidance.

I've reviewed the workspace and the product's iPad-specific invariants (44×44px targets, fixed toolbar order, Pencil double-tap, pinned pen shelf, non-destructive flows) plus the Apple HIG guidance for Pencil and touch. One caveat up front: this workspace contains only `Sidebar.tsx`, `SyncDialog.tsx`, and `workspaceStore.tsx` — there's no toolbar component or live render to inspect, so this is a design proposal grounded in your product invariants and platform guidance, not a critique of the current markup. If you point me at the real toolbar code, I can audit and implement against it.

## Diagnosis: two distinct problems, one shared root

**"Cramped"** is usually a density failure: visual glyphs are small, but so are the *interactive* boxes and gaps. On a tablet held with one hand and written on with the other, a 32px target with 4px gaps is a mis-tap generator. [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) sets 44×44pt as the touch baseline, and WCAG 2.2's 24×24 is a floor, not a goal ([WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)).

**Eraser mis-taps** are a *mode* problem, not just a size problem. The eraser is the only tool in the row that switches you into a content-destroying mode. When its neighbor is the tool you use 90% of the time, a fat-finger flips you into erase mode silently — and the next stroke you make without thinking eats ink. Two sub-causes to check:

1. **Spatial adjacency** — small targets packed next to each other.
2. **Mode ambiguity** — nothing unmistakable tells you "you are now in Eraser mode," so the mis-tap goes unnoticed until ink is gone.

## Recommended layout: keep the fixed order, add segmentation

Your invariants pin the spatial order (`Lasso | Pen, Artist Brushes, Eraser, Image, Text, Laser Pointer, Hand`), so muscle memory is an asset — don't reorder. Instead, group with whitespace and hairline dividers (which also fits your anti-pill discipline), and give the eraser its own visual segment:

```
┌─────────────────────────────────────────────────────────────────────┐
│  ⤾    │   ✎   ❊    ┊    ⌫    ┊    ▤  T    ┊    ⇱  ✋    │   ⋯    │ ⇔  │
│ Lasso │   Pen  Brushes   Eraser   │  Image Text  │  Laser Hand  │ More │ grab
└─────────────────────────────────────────────────────────────────────┘
  gap-8        gap-8      gap-20     gap-8       gap-8      gap-8
```

- **Every button is ≥44×44px interactive**, with the glyph allowed to stay visually ~28–32px inside it (visual size ≠ hit size — expand with padding, don't shrink the glyph into nothing).
- **8px gaps within groups, ~20px + a hairline divider between groups.** The eraser gets the widest separation on both sides. *Tradeoff, stated honestly:* deliberate eraser access gets ~12px slower. That's the point — and it's covered by the fast path below.
- **The eraser is visually "special" because it is:** the only destructive-mode switch. Segmentation signals that before the first mis-tap.
- **`⋯` is persistent, 44×44, labeled** (`aria-haspopup="menu"`) — never hover-revealed. It holds genuinely secondary tools only; the fixed primary order stays visible.
- **At compact pane widths, never shrink buttons.** Wrap to a second row or switch to a pane-contained sheet (per your narrow-pane rule), wired to `folionote-layout-shift` so it tracks its own pane across sidebar/split/divider changes.

## The eraser control stack (the mis-tap fix)

Layered, cheapest first:

1. **Unmistakable selected state.** When Eraser is active: filled segment background *plus* a non-color cue (icon swap or underline bar), a changed pen-hover preview showing the erase radius, and the eraser glyph in its "engaged" form. Selected must be identifiable without color ([WCAG 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/color-not-the-only-visual-indicator)); hover previews must never commit ([HIG · Apple Pencil and Scribble](https://developer.apple.com/design/human-interface-guidelines/apple-pencil-and-scribble)).
2. **Fast escape hatch stays as-is: Pencil double-tap** toggles last pen ↔ eraser in the focused pane. Surface it in the eraser's tooltip/long-press menu ("Double-tap Pencil to switch back") so the muscle-memory path is discoverable. This is the *intended* quick-erase route; the toolbar button becomes the deliberate route.
3. **Recovery is one gesture away.** Eraser strokes live on the undo stack (two-finger tap undo, floating undo/redo already mirrored per handedness). House recommendation: after the *first* erase stroke following a mode entry, show a one-line, auto-dismissing status toast — "Erasing · Undo" — not a modal, not a confirmation gate. HIG prefers immediate action + undo for reversible actions ([HIG · Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)); a confirm dialog before erasing would violate both that and your immediate-marks principle.
4. **Placement out of the writing zone.** Keep the toolbar off the edge where palms land while writing, keep it pane-aware, and let it be repositionable per handedness (you already mirror floating undo/redo for this — extend the same setting). The pen shelf must never cover the toolbar's trigger.

## What I deliberately did *not* change

- **Tool order** — invariant, and it's your muscle memory.
- **No confirmation gate on erasing** — the eraser is undoable; blocking it adds friction and violates immediate-marks. Confirmation is reserved for genuinely irreversible actions.
- **Pinned pen shelf contract** — no auto-collapse, minimize only by re-tap/tool switch.
- **Pencil-only routing** — fingers tap UI and pan/zoom; pen draws/erases; hover previews, never commits.

## Acceptance checks

- [ ] Every toolbar control measures ≥44×44px interactive, including in compact split width.
- [ ] Pen → Eraser mis-tap rate drops measurably (your original complaint is the metric); deliberate eraser use feels unhurried, not blocked.
- [ ] Eraser active state is identifiable with color disabled (e.g., grayscale screenshot test).
- [ ] Pencil double-tap toggles pen ↔ eraser in the focused split pane; squeeze radial menu still works; every hardware shortcut has a visible UI route.
- [ ] First erase stroke shows the Undo toast; Undo restores strokes pixel-identically; no canvas backing-store reset.
- [ ] Toolbar and shelf stay inside their pane across sidebar toggle, divider drag, rotation, keyboard show/hide.
- [ ] VoiceOver: every control has name/role/selected state; focus visible and returned after menu dismissal.

Want me to implement this? If you can share the actual toolbar component (or the DragoNote repo), I'll turn it into a concrete diff — Tailwind, existing tokens, pane-aware positioning — and run the typecheck/lint/test pass afterward.
