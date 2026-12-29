## Review: `.panel` motion CSS — DragoNote, frequently opened panel

Four findings, ranked by user impact. This is a DragoNote iPad-first context, so Apple HIG carries the most platform weight, with WCAG 2.2 AA as the floor.

### 1. No reduced-motion path (High — accessibility floor)

**Problem:** Neither the 600ms transition nor the infinite `pulse` animation respects `prefers-reduced-motion` / iPad Reduce Motion. This violates WCAG's floor, not polish, and DragoNote's own review checklist requires a reduced-motion check on device. Reduced motion is not "no feedback" — it's a lower-stimulation delivery of the same information. **Consensus** across [HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion), [Atlassian · Motion](https://atlassian.design/foundations/motion), and Carbon.

**Fix:** Add the CSS baseline (or a component-level opacity-only alternative, which the motion guide prefers over a blanket rule):

```css
@media (prefers-reduced-motion: reduce) {
  .panel {
    transition: opacity 100ms ease-out; /* short fade, no travel */
    animation: none;
  }
}
```

**Acceptance check:** With Reduce Motion on in iPad settings, the panel appears without bounce/slide/pulse, and state changes remain visible.

### 2. Infinite auto-playing `pulse` loop (High — WCAG 2.2.2 + distraction)

**Problem:** A `1s infinite` auto-starting animation that never stops is exactly what [WCAG 2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) covers: moving content lasting more than five seconds must be pausable/stoppable/hideable. Beyond compliance, HIG says avoid unnecessary motion on frequent interactions — a panel opened "many times per session" that pulses every open trains distraction, not communication. Carbon's productive/expressive split also reserves expressive motion for occasional moments. If the pulse signals something (e.g., unsaved or syncing), it must carry meaning paired with text/state, and a static status treatment is preferable in DragoNote's crisp-tabular style discipline.

**Fix:** Delete the loop. If attention direction is genuinely needed, use a small, brief, finite emphasis tied to a specific state change — or a static badge/status treatment (per DragoNote's anti-pill/status guidance), never an infinite loop. **House recommendation.**

### 3. Overshoot "bounce" easing on a frequent tap (Medium)

**Problem:** `cubic-bezier(.68,-0.55,.27,1.55)` is a back-ease with negative overshoot — decorative bounce on every open. HIG asks for brief, precise, gesture-matched motion and warns against unnecessary motion on frequent interactions; the motion guide's "Pen shelf minimize/expand" row explicitly says **no physics bounce on every tap** (instant or short anchored transform instead). Overshoot is also on the remove-under-reduced-motion list. For iPad-first DragoNote, avoid hand-rolled spring approximations; use ease-out for entering elements.

**Fix:** Use a decelerating curve, e.g. Carbon's productive standard `cubic-bezier(0.2, 0, 0.38, 0.9)` (or `ease-out`), matching whatever easing the rest of the app already uses — one consistent motion vocabulary, not per-component bespoke curves.

### 4. `transition: all 600ms` — wrong duration, wrong property scope (Medium)

**Problem:**
- **Duration:** 600ms sits in the "larger/expressive transition" band (Carbon slow tokens 400–700ms), reserved for occasional meaningful moments. Component enter/exit reference is **~150–240ms**. For a panel opened many times per session, HIG says frequent interactions should feel instant; 600ms every open adds up to real perceived lag.
- **Property:** `all` animates whatever changes, including layout properties (`width`, `height`, `top`, `left`), which the motion guide says to avoid in frequent interactions — animate `transform` and `opacity` instead. `all` also makes the transition non-deterministic and harder to make interruptible (closing mid-open must reverse cleanly).

**Fix:**

```css
.panel {
  transition: transform 180ms ease-out, opacity 180ms ease-out;
}
```

Open from its trigger with a short anchored transform (spatial continuity — the surface should originate from the control that opened it, per Fluent/M3 container-transform guidance).

### Consolidated fix

```css
.panel {
  transition: transform 180ms ease-out, opacity 180ms ease-out;
  transform-origin: <trigger anchor>;
}

@media (prefers-reduced-motion: reduce) {
  .panel {
    transition: opacity 100ms ease-out;
    animation: none;
  }
}
```

**Acceptance checks:**
- [ ] Panel opens in ≤240ms with a short fade/transform from the trigger; no bounce.
- [ ] No infinite animation anywhere in the panel; any status signal is static or time-boxed text.
- [ ] With Reduce Motion enabled (and `prefers-reduced-motion: reduce`), behavior is an opacity-only or instant appearance.
- [ ] Closing mid-open reverses cleanly (interruptible, no blocking wait).
- [ ] Verified on real iPad/WebKit — static code review cannot prove frame rate, per the motion guide.

One caveat: I reviewed the CSS as given. If the `pulse` conveys real state (e.g., sync pending), pair the replacement with an honest static status indicator per DragoNote's save/sync truthfulness rule — motion alone must never carry that meaning ([WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)).
