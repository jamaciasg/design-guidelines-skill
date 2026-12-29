Here's the interaction spec, grounded in the pen-shelf invariants (iPad-first floating shelf, anchored to the pen button) and the motion guidance. Assumption: this is the DragoNote-style floating pen shelf; if your live `UX_GUIDELINES.md` differs, it wins.

# Pen Shelf — Minimize / Expand Interaction Spec

## Decision

The shelf is a **pinned, anchored panel**, not a modal: it opens from the active pen button and minimizes back to it. Motion is short, anchored, transform/opacity-only, and never bounces — this is a frequent, per-tool-switch interaction, so it must feel instant (Apple HIG: keep frequent interactions brief and precise; [HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion)).

**Evidence:** Consensus (enter/exit easing split, anchored container transform) + house timing below · **Confidence:** high · **Assumptions:** iPad/touch + Pencil, floating shelf inside a pane.

## Behavior model (triggers)

| Action | Result |
|---|---|
| Select a writing pen (`Pen`, `Fountain`, `Calligraphy`, `Dragon Claw`, `Highlighter`) | Shelf **expands**, anchored to that pen button |
| Re-tap the active pen button | Shelf **minimizes** to the button |
| Switch to another primary tool (Lasso, Eraser, Image, Text, Laser, Hand) | Shelf **minimizes** |
| Tap outside, stroke on canvas, color change, canvas pan | **No collapse** — shelf stays pinned (existing invariant) |
| Timeout | Never auto-collapses |

Minimize/expand is a pure toggle on the pen button; no destructive state is lost (selected pen, size, and color persist for next expand).

## Motion — timing and easing

Small motion vocabulary (house recommendation; reuse across pane toggles):

| Token | Duration | Easing | Use |
|---|---|---|---|
| `shelf-enter` | **180ms** | ease-out `cubic-bezier(0.2, 0, 0.38, 0.9)` (Carbon productive standard) | Expand: scale/translate from the pen button + fade in |
| `shelf-exit` | **140ms** | ease-in | Minimize: reverse toward the button + fade out |
| `shelf-fade` | **≤90ms** | linear | Reduced-motion fallback (opacity only) |

- **Origin:** container-transform/shared-axis — the shelf grows out of the pen button, never from screen center. Exit returns to the same anchor.
- **Exit is faster than enter** (140ms vs 180ms): dismissals should feel snappier than arrivals (Consensus).
- **Properties:** animate only `transform` and `opacity`. Never animate `width`/`height`/layout; the shelf floats over the canvas, so the canvas never reflows.
- **No spring/bounce/overshoot** on this toggle — it fires on every tool switch.
- **No stagger** on swatches by default (frequent interaction). If you want entrance polish later, cap at ~15ms/item, ≤120ms total.
- **Interruptible:** re-tapping mid-animation reverses cleanly from current progress; rapid toggling must never queue or stack animations.
- **Layout shifts don't replay motion:** on sidebar toggle, split toggle, divider drag, rotation, or `folionote-layout-shift`, re-anchor the shelf instantly — no enter animation, since nothing "opened."

## Reduced motion

Respect both `prefers-reduced-motion: reduce` (CSS) and iPadOS **Reduce Motion** (WKWebView surfaces it to the media query):

- Replace enter/exit with **instant show/hide**, or an opacity-only fade at `shelf-fade` (≤90ms) if a fade reads better than a pop.
- **Remove:** translate, scale, any overshoot. Keep: the shelf's position (anchored to the button) and the pen button's pressed/selected state.
- The state change must never be motion-only — the button's selected state and the shelf's presence carry the meaning.

```css
@media (prefers-reduced-motion: reduce) {
  .pen-shelf { transition: opacity 90ms linear; transform: none; }
}
```

## States

| State | Behavior | Feedback |
|---|---|---|
| Collapsed | Shelf hidden; active pen button shows selected state | Button state is the only signal (≥44×44px target) |
| Expanding | `shelf-enter` from button | Swatches readable on arrival; active swatch marked by ring/check, **not color alone** |
| Pinned | Shelf visible; taps select pen/size/color; strokes and panning don't disturb it | Selected swatch highlighted; no auto-dismiss |
| Minimizing | `shelf-exit` to button | Button returns to selected state immediately (state flips at gesture time, not after animation) |
| Narrow pane / doesn't fit | Switch to pane-contained inline panel or sheet variant; same toggle behavior | Never overflow viewport or another pane |

## Accessibility

- **Touch/Pencil:** all targets ≥44×44px; Pencil taps toggle like fingers; pen **hover never commits** (preview only).
- **Keyboard:** pen button is a toggle (`aria-expanded` or equivalent); `Escape` minimizes; focus returns to the pen button on minimize.
- **VoiceOver:** shelf operable; state change announced via the button, not a live region (toggle semantics suffice).
- **Focus order:** shelf sits adjacent to its trigger in DOM order so focus doesn't jump across panes.
- Localized labels (`en`/`es`), e.g. "Minimize pen shelf" / "Expand pen shelf" — touch verbs, no concatenation.

## Acceptance checks

- [ ] Expand/minimize runs ≤180ms/140ms, anchored to the pen button, transform/opacity only, no bounce.
- [ ] Re-tap mid-animation reverses cleanly; rapid toggling never stacks animations.
- [ ] Outside taps, strokes, color changes, and panning never collapse the shelf.
- [ ] Layout shifts (`folionote-layout-shift`, sidebar/split/rotation) re-anchor instantly without replaying enter motion.
- [ ] With Reduce Motion on: instant show/hide (or ≤90ms fade), no scale/translate; state still legible.
- [ ] Shelf stays inside pane bounds in compact/medium/expanded widths, both orientations, split view; never covers its trigger.
- [ ] VoiceOver can toggle via the pen button; focus returns to it on minimize; targets ≥44×44px.
- [ ] Verified at 60fps on a real iPad/WebKit (static review can't prove this).

## Open questions

1. Should the **swatch area** stagger at all on first-ever open (onboarding moment) vs. steady-state toggles? Default here: no.
2. On very narrow panes, prefer an inline panel or a bottom sheet as the minimized-adjacent fallback? Depends on your current pane-width breakpoints.
