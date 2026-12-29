The project has a `src/` directory, and the design-guidelines skill even has a worked example for exactly this component. Let me read the project context and the relevant references.

The workspace is a small React + TS notes app. Let me check the existing code for conventions (motion tokens, patterns) and load the design-spec template.

The repo has no pen shelf or motion tokens yet (just a sidebar, sync dialog, and a tiny store), so this spec proposes the defaults below — flag anything your host app already defines and defer to it. Here's the spec, based on the motion guidance in the design-guidelines skill (HIG, Fluent 2, Carbon, WCAG 2.2):

---

# Pen shelf — minimize / expand interaction spec

## Decision
Use a short, anchored **transform + opacity** transition: **180ms expand / 140ms minimize**, standard ease-out (enter) and ease-in (exit), **no overshoot or bounce**. The shelf grows from the active pen button and collapses back toward it. Under `prefers-reduced-motion`, it switches instantly (optionally an ≤80ms opacity-only fade). The shelf never auto-minimizes; motion only confirms the explicit action.

**Evidence:** House synthesis of [HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion), [Fluent · Motion](https://fluent2.microsoft.design/motion/), [Carbon · Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview) · **Confidence:** high · **Assumptions:** floating shelf over the canvas, anchored to the pen button, clamped inside its pane; Pencil/touch-first with keyboard parity.

**Why these numbers:** Carbon's component enter/exit tokens are 150ms and 240ms, and the guidance for popover-style opens is ≤150–200ms. 140–180ms feels immediate for a frequent toggle while remaining perceptible. Minimize is faster than expand because exits should feel snappier than entrances (exiting elements leave the user's path sooner).

## Behavior

| Moment | Trigger | Visual | Notes |
|---|---|---|---|
| **Expand** | Tap/click the active pen button, or switch a primary tool to a pen | Shelf scales/fades in from the pen button anchor; button shows pressed state while open | Focus stays on the pen button for pointer/Pencil opens |
| **Minimize** | Tap the active pen button again, or switch to another primary tool | Shelf scales/fades back toward the pen button | No auto-dismiss on timer, outside tap, or stroke end |
| **Reposition** | Pane resize, sidebar toggle, divider drag | Instant reposition, clamped to pane — no decorative animation | If the shelf must travel far, jump or crossfade rather than slide |
| **Change within shelf** | Tap a tip/ink/color | Immediate state change; no shelf re-entrance animation | Only the selection indicator transitions briefly |
| **Interrupt** | Re-tap during the animation | Reverse smoothly from current position (CSS transitions reverse naturally); snap instantly under reduced motion | Never block pointer/keyboard mid-transition |

## Motion tokens

| Property | Expand | Minimize | Reduced motion |
|---|---|---|---|
| Duration | 180ms | 140ms | 0ms (instant), or ≤80ms opacity-only |
| Easing | ease-out / decelerate, e.g. `cubic-bezier(0.2, 0, 0.38, 0.9)` (Carbon productive) | ease-in / accelerate toward button | `linear` for opacity, or none |
| Transform | `scale(0.92) translateY(4px)` → `scale(1) translateY(0)`, `transform-origin` at the pen button | reverse | none |
| Opacity | 0 → 1 | 1 → 0 | 0 → 1 / 1 → 0 in ≤80ms, or none |
| Overshoot / bounce | None | None | None |
| Stagger | None (optional ≤15ms per control only if it never delays interaction) | None | None |

## Implementation notes

- Animate **only `transform` and `opacity`** — never `width`, `height`, `top`, `left` on the shelf container.
- Compute the anchor from the pen button's bounding rect **relative to the shelf's pane**, not the viewport. Clamp with an 8–12px inset; if there's no room below the button, place above, then left/right. Allow internal scroll if it still can't fit; never scale below touch-target size.
- Reduced motion: read `matchMedia('(prefers-reduced-motion: reduce)')` and **listen for runtime changes** (the setting can flip mid-session). When hidden, also set `visibility: hidden` / `pointer-events: none` so invisible controls aren't interactive. Prefer a component-level rule over a blanket `transition-duration: 0.01ms` reset if you still want the short fade.
- Cancel pending timers/listeners on unmount; keep the transition interruptible.

## Accessibility and semantics

- Pen button keeps a constant accessible name ("Pen") with `aria-expanded="true|false"` and `aria-controls` pointing at the shelf; announce "Pen options expanded/collapsed" on explicit toggle only — never announce the animation itself.
- Don't steal keyboard focus on pointer/Pencil opens. Provide a keyboard path to focus the shelf; **Escape closes and returns focus to the pen button**.
- When minimized, controls must be removed from the tab order or marked `inert`.
- Touch targets ≥44×44pt (48×48 if Material-flavored); don't rely on the animation alone to communicate state.

## Acceptance checks

- [ ] Tap toggles expand/minimize; re-tapping mid-animation reverses cleanly.
- [ ] Switching primary tools minimizes; re-selecting pen restores.
- [ ] No timer, outside tap, pan, or stroke-end ever minimizes the shelf.
- [ ] Shelf opens from and closes toward the pen button; stays inside the pane after sidebar toggle, divider drag, and resize; first stroke after expanding is not delayed or offset.
- [ ] No bounce/overshoot; durations match spec or host tokens.
- [ ] With Reduce Motion on: no transform animation; controls remain reachable; hidden state is non-interactive.
- [ ] Keyboard: no focus steal on pointer open; Escape returns focus; hidden controls not tabbable; VoiceOver exposes `aria-expanded` in logical order.

## Open questions

1. Should selecting a pen tip/color change the anchor, or is the shelf fixed to the pen button? (Spec assumes fixed.)
2. Does the host app already have motion tokens? If so, map expand→"moderate enter", minimize→"fast exit" rather than hardcoding 180/140ms.
3. Is there a minimum pane width below which the shelf should dock instead of float?

---

Want me to save this as `docs/pen-shelf-interaction-spec.md` in the repo, or implement it as a React component with the reduced-motion hook?
