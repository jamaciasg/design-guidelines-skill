# Review: `evals/fixtures/toolbar-snippet.tsx` — DragoNote iPad toolbar

## P0 — Blocks core usability on iPad

### 1. Hover-only More button makes Laser Pointer and Hand unreachable
`opacity-0 group-hover:opacity-100` (line 14) relies on hover, which doesn't exist on iPad. The More button will be permanently invisible, so the Laser Pointer and Hand tools inside it are effectively dead on the target platform.

**Fix:** Always render it, or scope hover-hiding to devices that actually hover:
```tsx
<button
  className="h-11 w-11 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
  onClick={() => setMenuOpen(true)}
  aria-label="More tools"
>
  <MoreIcon />
</button>
```

### 2. Touch targets are 28pt — below Apple's 44pt minimum
`h-7 w-7` = 28×28pt on every button (lines 5, 8, 11, 14). HIG requires a 44×44pt minimum hit target for direct-touch/iPad; `gap-1` (4px) compounds the problem by making adjacent targets easy to mis-tap with a finger or palm-adjacent Pencil strokes.

**Fix:** `h-11 w-11` (44pt) minimum, with `gap-2`–`gap-3` spacing. If vertical space is tight, expand the touch area beyond the visual icon with padding rather than shrinking the target.

### 3. Clear is permanent, destructive, and guarded only by a blocking `window.confirm`
`clearInk()` permanently removes all ink (line 11). Two separate failures:
- **No undo:** an irreversible "delete everything" on a drawing canvas is the single most dangerous action in the app, sitting one tap from the Pen and Eraser.
- **`window.confirm`:** a blocking native browser dialog is off-platform for an iPad app, can't be styled, and on iOS/PWA contexts behaves inconsistently.

**Fix (concrete):**
- Make Clear undoable: after `clearInk()`, show a snackbar with Undo ("All ink cleared — Undo"), or support shake-to-undo within a few seconds. Keep the ink in a recoverable buffer until the undo window expires.
- Replace `window.confirm` with an in-app modal sheet: title "Delete all ink?", body "This removes all ink from this page.", destructive-styled "Delete" button and "Cancel".
- If undo isn't feasible short-term, at minimum move Clear into the More menu (see #5) so it's not adjacent to high-frequency tools.

## P1 — Significant UX/accessibility gaps

### 4. No active-tool indication
Nothing shows which tool is currently selected. On a drawing app this is critical — users must know whether the Pencil will draw, erase, or pan.

**Fix:** Track the active tool and render a selected state (filled background/accent ring) plus `aria-pressed={tool === 'pen'}` on each tool button.

### 5. Clear placement invites accidental destruction
Trash sits inline between Eraser and More at the top level — exactly where a palm or stray Pencil tap lands. Combined with #3, one mis-tap plus a reflexive "OK" nukes the page.

**Fix:** Move Clear into the More menu, or require a deliberate two-step (long-press, or confirm sheet with an explicit "Delete all ink" label). Also consider hiding/disabling Clear when the page has no ink.

### 6. Icon-only buttons have no accessible names
All four buttons expose only an icon; VoiceOver will announce "Button" four times.

**Fix:** Add `aria-label` to each: "Pen", "Eraser", "Clear all ink", "More tools".

### 7. Laser Pointer and Hand are mode tools and need toggle semantics + exit paths
Inside the More menu these act as modes, not one-shot actions. Burying mode entry behind an invisible menu (see #1) compounds the problem.

**Fix:** Present them as toggles with a persistent on-state (highlighted toolbar button or banner showing "Laser pointer — tap to exit"), and ensure the Hand mode still allows two-finger pan/zoom where supported so users can escape without hunting for the toolbar. Also verify Hand mode doesn't conflict with palm rejection while drawing.

## P2 — Polish / correctness

### 8. Snippet won't compile as written
`setTool`, `setMenuOpen`, `clearInk`, and the icon components are referenced but never defined or imported. Acceptable for a synthetic fixture, but the real change must wire this to actual tool-state management (e.g., a store or context) — and the undo buffer from #3 needs the same plumbing.

### 9. Pencil-specific ergonomics unaddressed
Consider: toolbar auto-hide during drawing to maximize canvas, and ensuring the toolbar doesn't intercept Pencil input intended for the canvas when the toolbar region overlaps the drawing surface.

## Summary

| Priority | Finding | Fix in one line |
|---|---|---|
| P0 | Hover-gated More button dead on iPad | Always visible / hover media query |
| P0 | 28pt targets below 44pt HIG minimum | `h-11 w-11`, wider gaps |
| P0 | Permanent Clear, no undo, `window.confirm` | Undo snackbar + in-app destructive confirm sheet |
| P1 | No active-tool state | Selected styling + `aria-pressed` |
| P1 | Destructive Clear adjacent to Pen/Eraser | Move to More menu or two-step |
| P1 | No accessible names | `aria-label` on all buttons |
| P1 | Mode tools lack toggle/exit semantics | Toggle state + visible mode indicator |
| P2 | Undefined handlers/icons | Wire to real tool state |
| P2 | Pencil ergonomics | Auto-hide toolbar, input routing |

The change as written is not shippable for iPad: the hover-gated More button silently removes two tools, the targets are undersized, and the one irreversible action in the app has the weakest possible guard.
