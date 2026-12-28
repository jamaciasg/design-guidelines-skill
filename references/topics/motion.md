# Motion and reduced motion

Motion explains change. It shows where a surface came from, where it went, what is now active, and whether work is progressing. If removing an animation loses no information and gains no comfort, remove it.

## Principles across systems

- **Apple HIG:** add motion purposefully; make it optional; match feedback to gestures and expectations; keep it brief and precise; avoid unnecessary motion on frequent interactions; never make motion the only way to communicate important information. [HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- **Material 3:** a physics-based motion system with **Expressive** and **Standard** schemes now replaces the earlier easing/duration system for most component motion; the legacy easing/duration system remains for transitions and un-migrated surfaces. [M3 · Motion physics](https://m3.material.io/styles/motion/overview), [M3 · Easing and duration](https://m3.material.io/styles/motion/easing-and-duration)
- **Fluent 2:** motion is functional, natural, consistent, and appealing; it uses enter/exit, elevation, top-level, and container-transform patterns plus choreography (staggering, hierarchy). [Fluent · Motion](https://fluent2.microsoft.design/motion/)
- **Carbon:** separates **productive** motion (subtle, efficient, for task focus) from **expressive** motion (significant moments); choreographs entrances from static structure to dynamic content to primary action; warns that reduced/static alternatives are required. [Carbon · Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview), [Carbon · Choreography](https://www.carbondesignsystem.com/building-blocks/foundations/motion/choreography)
- **Atlassian:** motion is human, clarity-driven, accessible (honors reduced-motion settings), and performant; semantic motion tokens are grouped by behavior (avatar hover, flag reposition, blanket/modal enter). [Atlassian · Motion](https://atlassian.design/foundations/motion), [Atlassian · Applying motion](https://atlassian.design/foundations/motion/applying-motion)

## Choosing a motion scheme

| Context | Default scheme | Notes |
|---|---|---|
| iPadOS/iOS app, DragoNote | Native-feeling, brief motion; expressive only for meaningful transitions | Follow HIG: don't delay frequent interactions; respect Reduce Motion. Liquid Glass system components adapt automatically. [HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion) |
| Material/Android design | Material Expressive or Standard physics scheme | Choose one scheme for most motion; use Standard for utilitarian products [M3 · Motion physics](https://m3.material.io/styles/motion/overview) |
| Cross-platform productivity app | One consistent easing/spring system, mostly subtle; expressive for onboarding/success moments | Carbon/Fluent-style productive/expressive split. Avoid mixing Apple springs, Material emphasized curves, and bespoke CSS in one product |
| Data-heavy tool | Productive, low-distance motion; no decorative bounce in tables | Keep rows stable and legible during data updates |

**House rule:** use the platform's native motion for standard surfaces. For custom micro-interactions, define a small motion vocabulary (for example: fast/fade for hover, medium/emphasized for overlays, slow/shared-axis for major layout changes) and reuse it.

## Timing references

Use these as references, not universal constants. Element size and travel distance matter: larger objects and longer distances need more time; small frequent interactions need less.

| Motion type | Reference | Source |
|---|---|---|
| Micro-interaction (hover, press) | ~70–120ms | Carbon's fast tokens are 70ms and 110ms, and its checklist asks whether micro-interactions fall around 90–120ms; Fluent says quick natural durations [Carbon · Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview), [Fluent · Motion](https://fluent2.microsoft.design/motion/) |
| Component enter/exit | ~150–240ms | Carbon moderate tokens: 150ms, 240ms |
| Larger/expressive transition | ~400–700ms | Carbon slow tokens: 400ms, 700ms; reserve for occasional meaningful moments. Material's legacy emphasized transition example is 500ms begin/end, 400ms enter, 200ms exit [M3 · Easing and duration](https://m3.material.io/styles/motion/easing-and-duration) |
| List stagger | Short offsets (~20ms per item), total under ~500ms | Carbon says a 20ms stagger in table content reduces cognitive load and total time should remain within 500ms [Carbon · Choreography](https://www.carbondesignsystem.com/building-blocks/foundations/motion/choreography) |
| Loading indicator delay | Do not flash for sub-second waits | Fluent Wait UX: no animation for waits under one second [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/) |

### Easing

- Use **ease-out/decelerate** for entering elements, **ease-in/accelerate** for exiting, and **ease-in-out/standard** for elements moving between on-screen positions. Carbon's productive standard curve is `cubic-bezier(0.2, 0, 0.38, 0.9)`; expressive standard is `cubic-bezier(0.4, 0.14, 0.3, 1)`. [Carbon · Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview)
- Avoid linear easing except for continuous rotations or determinate progress. [Fluent · Motion](https://fluent2.microsoft.design/motion/)
- If the platform offers spring physics (Material), use its scheme rather than approximating springs by hand. [M3 · Motion physics](https://m3.material.io/styles/motion/overview)

## Choreography

When several elements move:

1. **Start with the most stable structure** (shell, navigation, container), then content, then dynamic data, then the primary action or result. Carbon's recommended sequence is static content → body content → dynamic content → primary action. [Carbon · Choreography](https://www.carbondesignsystem.com/building-blocks/foundations/motion/choreography)
2. **Use spatial continuity:** the incoming surface should originate from or connect to the control that triggered it (container transform/shared axis). [Fluent · Motion](https://fluent2.microsoft.design/motion/), [M3 · Transitions](https://m3.material.io/styles/motion/transitions)
3. **Stagger meaningful groups, not everything.** Too much stagger makes the UI feel slow. Keep total time under the threshold where people notice a delay. [Carbon · Choreography](https://www.carbondesignsystem.com/building-blocks/foundations/motion/choreography)
4. **Keep frequent interactions instant-feeling.** Hover, press, typing, and selection feedback should be immediate; long choreography belongs to occasional transitions. [HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion)

## Common moments

| Moment | Recommended motion | Reduced-motion alternative |
|---|---|---|
| Button press | Immediate state-layer/pressed feedback; no travel | Same; state change is static |
| Popover/menu open | Short fade/scale from trigger; ≤150–200ms | Instant appear or opacity-only fade |
| Modal sheet/dialog | Slide/fade tied to trigger; backdrop fades | Opacity-only fade or instant appearance |
| Pane toggle / sidebar | Width/transform transition with consistent direction; content stays stable | Instant layout change; no sliding |
| Pen shelf minimize/expand | Short anchored transform/opacity with clear origin; no physics bounce on every tap | Instant show/hide; no scale/bounce |
| Toast | Brief fade/slide in; no dramatic entrance | Instant appear/disappear |
| Page/top-level navigation | Quick fade or platform-native push; avoid large sliding transitions at top level [Fluent · Motion](https://fluent2.microsoft.design/motion/) | Instant transition |
| Loading skeleton | Subtle shimmer/pulse or static placeholder; never distracting | Static skeleton/placeholder with status text |
| Success moment | Small, brief emphasis (checkmark draw, light scale) | Static success state and announcement |

## Reduced motion

Reduced motion is not "no feedback"; it is a lower-stimulation way to deliver the same information.

- Respect `prefers-reduced-motion: reduce` in CSS and platform Reduce Motion settings. [Atlassian · Motion](https://atlassian.design/foundations/motion), [HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- Remove or replace: parallax, large sliding/zooming transitions, bounce/spring overshoot, auto-playing loops, animated backgrounds, scroll-jacking, and stagger that delays access to content.
- Keep: instant state changes, opacity fades (short), color/outline state, haptics/audio (where appropriate), and non-motion status text.
- Never rely on animation to announce a change. Pair it with text/state and, for dynamic updates, an ARIA live/status message. [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- Pause or hide moving/blinking content that lasts more than five seconds or auto-starts; no content should flash more than three times per second. [WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
- Avoid motion-triggered actions (shake/tilt) without a UI alternative and a way to disable them. [WCAG 2.5.4](https://www.w3.org/WAI/WCAG22/Understanding/motion-actuation.html)

CSS baseline:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Prefer component-level alternatives over a blanket rule when an opacity fade is still useful. A React example is in `examples/code/ReducedMotionSheet.tsx`.

## Performance and implementation

- Animate `transform` and `opacity` where possible; avoid animating layout properties (`width`, `height`, `top`, `left`) in frequent interactions.
- Keep animations interruptible: if someone closes an overlay mid-open, it should reverse cleanly. Apple says let people cancel motion rather than wait. [HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- Avoid JS-driven animation when CSS transitions or the platform's animation API suffice; clean up timers/listeners on unmount.
- Test on a real iPad/WebKit when motion involves canvas, blur, or many layers. Static code review cannot prove 60fps.
- Do not clear/resize a canvas backing store in effect cleanup to force redraws; see DragoNote's `AGENTS.md` invariant for `StrokeCanvas.tsx`.

## Motion review checklist

- [ ] Each animation explains a change, gives feedback, or directs attention; none are decorative-only.
- [ ] Frequency-appropriate: frequent interactions are immediate/subtle; expressive motion is reserved.
- [ ] Duration/easing or spring matches the host platform and one consistent vocabulary.
- [ ] Interruptible; no blocking wait; no motion-only meaning.
- [ ] `prefers-reduced-motion` / platform Reduce Motion has a complete alternative.
- [ ] Stagger/choreography does not delay content or actions.
- [ ] Performance is acceptable on target hardware; transform/opacity preferred.
