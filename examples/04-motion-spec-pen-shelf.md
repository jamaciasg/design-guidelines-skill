# Example 04 — Motion spec for the DragoNote pen shelf

## Input

> We removed the pen shelf's 2-second auto-minimize. Now give me a motion spec for minimizing and expanding the shelf from the active pen button. It floats over the canvas, must stay anchored inside its pane, and should feel calm and precise, not bouncy. Include reduced motion.

## Output

# Pen shelf minimize / expand — motion spec

## Decision
Use a short, anchored **transform + opacity** transition (~180ms expand, ~140ms minimize) with a standard ease-out/in-out curve and no overshoot. Minimize collapses visually toward the active pen button; expand grows from that button. Under Reduce Motion, switch instantly with a brief opacity fade (or no animation). The shelf never auto-minimizes; motion only confirms the explicit action.

**Evidence:** House synthesis of HIG, Fluent, and Carbon motion principles; implementation must follow the project's existing motion/tokens if present. **Confidence:** high.

## Behavior

| Moment | Trigger | Visual | Notes |
|---|---|---|---|
| Expand | Tap active pen button again, or switch from another primary tool to a pen | Shelf grows from the pen button anchor + fades in | Keep the button visually pressed while the shelf is open; focus stays on the button (or moves to the first shelf control only on keyboard command — see below) |
| Minimize | Tap the active pen button while shelf is open | Shelf scales down/fades toward the pen button anchor | No auto-dismiss on timer, outside tap, or stroke end |
| Reposition | Pane resize, sidebar toggle, divider drag, keyboard show/hide | Reposition without a decorative animation; clamp to pane | Use `folionote-layout-shift`; if shelf must move a large distance, crossfade or jump to avoid long sliding |
| Tool/color change inside shelf | Tap a tip/ink | Immediate state change; no shelf re-entrance animation | Only the state layer/indicator transitions briefly |

## Motion tokens

| Property | Expand | Minimize | Reduced motion |
|---|---|---|---|
| Duration | 180ms | 140ms | 0ms (instant) or ≤80ms opacity-only |
| Easing | Ease-out / decelerate | Ease-in / accelerate toward button | `linear` for opacity or none |
| Transform | `scale(0.92) translateY(4px)` → `scale(1) translateY(0)`, origin anchored to the pen button | reverse | none |
| Opacity | 0 → 1 | 1 → 0 | 1 → 1 or 0 → 1 in ≤80ms |
| Overshoot/bounce | None | None | None |
| Stagger | None for the shelf container; optional ≤15ms per control only if it never delays interaction | None | None |
| Blocking | Never blocks pointer/keyboard during transition | Immediately removable from tab order | Same |

Why these numbers: Carbon's moderate duration tokens sit at 150ms and 240ms, with fast tokens at 70ms and 110ms; Fluent says durations should be quick and scale with element size/distance. 140–180ms keeps a medium overlay feeling immediate while remaining perceptible. [Carbon · Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview) · [Fluent · Motion](https://fluent2.microsoft.design/motion/)

## Implementation notes

- Animate only `transform` and `opacity`. Do not animate `width`, `height`, `top`, or `left` for the shelf container.
- Compute the anchor from the pen button's bounding rect relative to the shelf's pane, not the viewport. Clamp shelf bounds inside the pane with 8–12px inset; if there isn't room below the button, place above, then left/right.
- The shelf should be interruptible: tapping the pen again during expand should reverse smoothly (or snap to closed under reduced motion). Cancel pending `transitionend`/timers on unmount.
- Keep the active pen button in the DOM with `aria-expanded` and `aria-controls`; the shelf can be a labeled region/menu depending on its role. Remove or mark inert controls when minimized so they are not tabbable/clickable while invisible.
- The shelf must not steal keyboard focus on pointer/Pencil open. For keyboard users, provide a shortcut/command to focus the shelf; Escape returns focus to the pen button.
- Reduced motion: use a `useReducedMotion` hook (`matchMedia('(prefers-reduced-motion: reduce)')`) and render no transform transition; if the shelf is hidden with `opacity: 0`, also set `visibility: hidden`/`pointer-events: none` so it isn't interactive.
- No auto-minimize timers. Minimize only via explicit re-tap or switching to another primary tool. Outside taps should not minimize the shelf; use them to close unrelated popovers if needed.
- If the shelf opens while a pane is narrow, reposition/clamp and allow vertical scroll inside the shelf if it cannot fit; do not scale below touch target size.

## Copy and semantics

- Pen button accessible name stays constant ("Pen"); `aria-expanded="true|false"` communicates the shelf state. Optionally `aria-describedby` points to a hint ("Pen options").
- Do not announce every shelf animation; announcing "Pen options expanded" on explicit toggle is enough.

## Acceptance checks
- [ ] Tapping the active pen button expands/minimizes the shelf; tapping again during the animation reverses cleanly.
- [ ] Switching to another primary tool minimizes the shelf; re-selecting Pen restores it.
- [ ] Timer/outside tap/pan/stroke end never minimizes the shelf.
- [ ] Shelf opens from, and closes toward, the pen button without covering the stroke area when there is room; stays within pane after sidebar toggle, split drag, resize, and keyboard.
- [ ] No bounce/overshoot; durations match the spec (or the project's existing tokens).
- [ ] With Reduce Motion enabled, no transform animation plays; controls remain reachable and visible/inert states are correct.
- [ ] Keyboard: shelf does not steal focus on pointer open; Escape/close path returns focus to the pen button; hidden controls are not tabbable.
- [ ] VoiceOver exposes `aria-expanded` and the shelf's controls in a logical order.

## Manual iPad checks
- [ ] Hold iPad in both orientations; open/close shelf repeatedly; motion feels calm and never blocks the next tap.
- [ ] Enable Settings → Accessibility → Motion → Reduce Motion; repeat and confirm no sliding/scaling.
- [ ] Open shelf in narrow split pane, rotate, toggle sidebar, drag divider; check clamping and no off-pane overflow.
- [ ] Draw immediately after expanding; the first stroke is not delayed or offset by the animation.

## Sources
- [HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- [M3 · Motion physics](https://m3.material.io/styles/motion/overview) · [M3 · Easing and duration](https://m3.material.io/styles/motion/easing-and-duration)
- [Fluent · Motion](https://fluent2.microsoft.design/motion/)
- [Carbon · Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview) · [Carbon · Choreography](https://www.carbondesignsystem.com/building-blocks/foundations/motion/choreography)
- DragoNote `UX_GUIDELINES.md` — persistent pen shelf and pane awareness
