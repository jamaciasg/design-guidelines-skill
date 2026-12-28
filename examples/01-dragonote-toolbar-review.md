# Example 01 — DragoNote toolbar review (synthetic)

**Teaching example.** The input below is a synthetic snippet illustrating common issues; it is not a claim about the current DragoNote codebase. It shows a review-mode answer in the `templates/design-review.md` format.

## Input

> Review this proposed DragoNote writing-toolbar change. It is rendered inside a split pane on iPad.
>
> ```tsx
> <div className="group flex items-center gap-1">
>   <button onClick={() => setTool('pen')} className="h-8 w-8 rounded-full">
>     <PenIcon />
>   </button>
>   <button onClick={() => setTool('eraser')} className="h-8 w-8 rounded-full">
>     <EraserIcon />
>   </button>
>   <button onClick={clearAllInk} className="h-8 w-8 rounded-full" title="Clear ink">
>     <TrashIcon />
>   </button>
>   <button className="h-8 w-8 rounded-full opacity-0 group-hover:opacity-100">
>     <MoreHorizontalIcon />
>   </button>
> </div>
> ```
>
> Selecting a pen opens the pen shelf, which auto-minimizes after 2 seconds. `More` contains Laser Pointer and Hand. `clearAllInk` runs `window.alert('Clear all ink?')` and then clears immediately. The change is not wired to `folionote-layout-shift` yet.

## Output

# DragoNote writing toolbar — design review

## Verdict
The toolbar is too small for touch, hides essential tools behind hover, and makes an irreversible-sounding action both blocking and unrecoverable. These are blockers for an iPad-first editing surface.

**Scope:** synthetic JSX and behavior description above. No live render or device behavior was inspected.  
**Not verified:** real hit areas, hover/focus behavior, pane resizing, Pencil/squeeze routing, VoiceOver order, animation smoothness.

## Findings

### Blocker

- **Hover-only `More` hides Laser Pointer and Hand** — fourth button / `opacity-0 group-hover:opacity-100`
  - **Evidence:** The only trigger for the overflow is invisible until hover; Laser Pointer and Hand live inside it.
  - **Why it matters:** Touch and keyboard users cannot discover or reliably open these tools. DragoNote forbids hover-only affordances, and the fixed toolbar order requires Laser Pointer and Hand as visible primary tools. This also conflicts with HIG's requirement to make controls work across input modes. [DragoNote · UX Guidelines], [HIG · Designing for iPadOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados)
  - **Fix:** Keep Laser Pointer and Hand in the visible primary toolbar in the fixed order (`Lasso | Pen | Artist Brushes | Eraser | Image | Text | Laser Pointer | Hand`). If a `More` overflow is still needed for secondary tools, make it a persistent 44×44 button with an accessible name and `aria-haspopup="menu"`.
  - **Verify:** In touch, keyboard, and Pencil-only modes, all primary tools are visible or reachable through a persistent overflow trigger; Laser Pointer and Hand are directly reachable.

- **`window.alert` + immediate clear is destructive and unrecoverable** — `clearAllInk`
  - **Evidence:** The action shows a blocking browser alert, then immediately clears ink. There is no undo or confirmation state, and `window.alert` is disallowed in the DragoNote WKWebView experience.
  - **Why it matters:** A single mis-tap can destroy ink work with no way back. The alert offers no choice (it only acknowledges), and browser alerts break the native feel. Apple HIG says alerts should be reserved for critical information and should not be used merely to confirm something; destructive actions need recovery or confirmation proportional to the loss. [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [HIG · Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)
  - **Fix:** Remove `window.alert`. If the action should be undoable, perform the clear immediately and add the clear operation to the undo stack with a visible "Ink cleared · Undo" status/action. If clearing is truly irreversible (e.g., flushes the page's stored ink without history), use an in-app modal sheet or dialog that names the scope ("Clear all ink on this page?"), explains that it cannot be undone, offers Cancel and a danger-styled "Clear ink" button, and requires focus management.
  - **Verify:** Clear either (a) can be undone from the in-app UI and restores the exact ink, or (b) requires an explicit in-app confirm with consequence text. No `window.alert` calls remain.

### High

- **32×32 targets fail the 44×44 touch baseline** — `h-8 w-8` on every button
  - **Evidence:** The visual and interactive boxes are 32×32px (Tailwind `h-8 w-8`).
  - **Why it matters:** DragoNote requires 44×44px minimum touch targets for toolbar buttons; HIG's button baseline is 44×44pt. Small icon buttons are easy to miss or mis-tap while holding a tablet.[HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [DragoNote · UX Guidelines]
  - **Fix:** Keep the visual pill/glyph if desired, but make the button at least `min-h-11 min-w-11` (44px) with adequate separation, and ensure the actual hit area is 44×44. Verify the toolbar still fits at compact pane widths, using overflow for secondary actions only.
  - **Verify:** Measure each interactive button's bounding box in the running app: ≥44×44px, including in compact split width.

- **Icon-only buttons have no accessible names** — four `<button>` elements contain only icons
  - **Evidence:** Only the Trash button has a `title`; the others have no `aria-label` or visible text. `title` is not a reliable accessible name on touch devices.
  - **Why it matters:** Screen-reader users hear "button" with no purpose; voice control cannot target the controls. [WCAG 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html), [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
  - **Fix:** Add `aria-label` ("Pen", "Eraser", "Clear ink", "More tools") and `aria-pressed` for the tool toggles where selection applies. Keep tooltip/hint for pointer users. Do not rely on `title` alone.
  - **Verify:** Accessible name is announced for every control; `aria-pressed` reflects the selected tool.

- **Pen shelf auto-minimizes after 2 seconds, breaking the pinned-shelf contract**
  - **Evidence:** The behavior description says the shelf auto-minimizes after 2 seconds.
  - **Why it matters:** The pen shelf is required to stay pinned across strokes, color changes, and canvas panning, minimizing only on an explicit re-tap of the active pen or a switch to another primary tool. Auto-minimizing hides tip/color controls while someone is adjusting them and creates unexpected movement. [DragoNote · UX Guidelines]
  - **Fix:** Remove the timeout. Keep the shelf open until the explicit minimize gesture/action. If the concern is canvas occlusion, make the shelf draggable within the pane or position it adaptively, not auto-dismissed.
  - **Verify:** Select Pen, wait 10 seconds, change color, draw a stroke, pan the canvas — shelf remains open until the explicit minimize action.

### Medium

- **No visible keyboard focus or selected state** — `button` classes have no focus-visible or active styling
  - **Evidence:** The synthetic classes only size and round the buttons; no focus ring, pressed state, or selected tool state is defined.
  - **Why it matters:** Keyboard and Pencil users cannot see where they are or which tool is active; custom buttons need press feedback. [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
  - **Fix:** Add a clearly visible `focus-visible` ring with sufficient contrast on both light and dark toolbar surfaces, an active/pressed state, and a persistent selected state (icon + background/underline, not color alone) for the current tool.
  - **Verify:** Tab through the toolbar; focus is always visible and not covered by the shelf. Selected tool is identifiable without color.

- **Floating shelf/popovers are not pane-aware yet**
  - **Evidence:** The description says the change is not wired to `folionote-layout-shift`.
  - **Why it matters:** Toggling the sidebar, dragging the split divider, or resizing the window can leave the pen shelf or overflow menu outside its pane or covering the trigger.
  - **Fix:** Recompute anchored positions from the owning pane's bounds on `folionote-layout-shift`, resize, and keyboard changes; clamp within the pane and flip above/below when needed. On narrow panes, switch the overflow to a pane-contained menu/sheet. [DragoNote · UX Guidelines]
  - **Verify:** In split view, toggle the sidebar and drag the divider while the shelf and overflow menu are open; both remain inside the pane and keep their trigger visible.

## What works
- Grouping Pen/Eraser/Clear/More in one compact toolbar makes the action set easy to scan.
- Moving Laser Pointer and Hand into a secondary group could be reasonable only if they were secondary — but DragoNote's fixed order treats them as primary, so keep them visible.

## Recommended next pass
1. Restore primary tools to the visible fixed order and make `More` persistent, 44×44, and labeled.
2. Replace `window.alert` + immediate clear with undo, or an in-app consequence-specific confirmation if irreversible.
3. Enforce 44×44 hit areas, accessible names, selected/pressed/focus states, and the pinned pen-shelf contract.

## Manual / device checks
- [ ] Touch: tap each toolbar button and `More` with a fingertip and with the Pencil; no mis-taps.
- [ ] Keyboard: Tab/Shift+Tab, Enter/Space, Escape on overflow; focus visible and returned.
- [ ] VoiceOver: every control has name, role, and selected state; clear flow is understandable.
- [ ] Split view: shelf and overflow stay inside the pane across sidebar toggle, divider drag, and orientation change.
- [ ] Pen shelf: stays pinned through strokes/color/pan; explicit minimize works; no auto-collapse after timeout or outside tap.
- [ ] Ink integrity: clear + undo restores exact stroke appearance; unrelated toolbar state does not reset canvas backing store.

## Sources
- [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) · [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts) · [HIG · Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo) · [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- [WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) · [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [WCAG 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
- DragoNote `UX_GUIDELINES.md` and `AGENTS.md` (canonical repo documents; snapshot 2026-12-28)
