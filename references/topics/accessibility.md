# Accessibility

Accessibility is the first rung of the precedence ladder. Treat it as design material from the start, not as a remediation pass.

## What the systems agree on

- **Apple HIG:** accessible interfaces are intuitive, perceivable, and adaptable; support larger text, VoiceOver, color independence, reduced motion, and customizable controls. [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- **Material 3:** accessibility by default is a core design value; honor individual needs, research before designing, and treat requirements as a starting point for better solutions. [M3 · Accessibility overview](https://m3.material.io/foundations/overview), [M3 · Building for all](https://m3.material.io/foundations/building-for-all)
- **Fluent 2:** structure, logical headings, keyboard focus management, contrast, reflow at 400% zoom, 200% text zoom, meaningful text, rich-media alternatives, and semantic code. [Fluent · Accessibility](https://fluent2.microsoft.design/accessibility/)
- **Carbon:** components follow an IBM accessibility checklist based on WCAG AA; design for blind, low-vision, color-blind, motor-impaired, deaf/hard-of-hearing, and cognitively diverse users. [Carbon · Accessibility](https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/overview)
- **Atlassian:** consistent components, simple language, inclusive design, clear focus, and end-to-end review of patterns and content. [Atlassian · Accessibility](https://atlassian.design/foundations/accessibility)
- **WCAG 2.2 AA:** the normative floor. See `../systems/wcag-2.2-aa.md`.

## Baseline numbers

| Requirement | Baseline | Notes |
|---|---|---|
| Touch target | ≥44×44 CSS px/pt for touch-first; 48×48dp for Material/Android | Carbon sets 44px+ for interactive icons; Fluent calls for 44×44 on iOS/web touch and 48×48 on Android; Apple's button baseline is 44×44 pt; WCAG 2.2 AA minimum is 24×24, a floor not a target |
| Standard text contrast | 4.5:1 | Large text (≥18pt regular or ≥14pt bold) is 3:1 |
| UI component / graphical contrast | 3:1 | State boundaries, icons that convey meaning, chart elements |
| Focus indicator | Visible and high contrast | Do not remove outlines without an equivalent; ensure focus is not hidden behind bars/overlays |
| Text zoom | 200% without loss | Reflow at 320 CSS px / 400% page zoom per WCAG; Fluent explicitly targets 400% zoom and 200% text zoom |
| Target size floor | 24×24 CSS px | WCAG 2.5.8 AA; keep spacing exception in mind. Do not use as a touch goal |
| Reduced motion | Supported | Provide a no/low-motion path for nonessential animation |

Sources: [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [M3 · Icon buttons](https://m3.material.io/components/icon-buttons), [Fluent · Layout](https://fluent2.microsoft.design/layout/), [Carbon · Icons](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines), [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

## Audit workflow

### 1. Check operability by input

- **Keyboard:** every interactive element is reachable, has a visible focus style, activates with expected keys, and has a logical order. Modals trap focus until closed, then return focus to the trigger.
- **Touch/pen:** targets meet the touch baseline with separation; no action depends on hover; gestures have visible alternatives for important actions; dragging has a tap/click/menu alternative where feasible.
- **Screen reader:** controls expose name, role, state, and value; headings and landmarks follow the visual hierarchy; icon-only buttons have accessible names; images have appropriate alt text; status changes are announced.
- **Pointer:** hover-only tooltips are dismissible, hoverable, and persistent; context menus are available by an alternate route where needed.

### 2. Check perception

- Contrast for text, icons, focus rings, disabled states, chart series, and state boundaries.
- Meaning never depends on color alone: pair status color with text, icon, or shape.
- Text survives 200% zoom and 320px reflow with long labels/localization; no clipping, overlap, or hidden actions.
- Important content is available without relying on a single sensory channel (for example, audio-only or color-only encoding).

### 3. Check state and feedback

- Loading, empty, error, success, offline, and permission-denied states exist and are conveyed by text.
- Form errors appear in text, identify the field, and explain how to fix the problem.
- Dynamic changes (filter results, save status, upload progress) are announced appropriately without stealing focus.
- Time limits can be extended or disabled; auto-dismissing nonessential messages do not hide required actions.

### 4. Check motion and timing

- Respect `prefers-reduced-motion` and platform reduce-motion settings.
- Avoid autoplaying, looping, or parallax motion that competes with content.
- No content flashes more than three times per second.
- Interaction feedback is immediate; no one must wait for an animation before acting.

### 5. Check content and comprehension

- Labels, instructions, and error messages use plain language and are placed near the relevant control.
- Multi-step processes avoid asking for the same information twice; allow review and correction for consequential submissions.
- Authentication supports password managers and paste; avoid cognitive tests without alternatives.
- Headings describe the section; link text describes its destination.

## Platform-specific notes

- **iPadOS:** VoiceOver, Dynamic Type, Reduce Motion, Reduce Transparency, Increase Contrast, Switch Control, and Voice Control all matter. Apple Pencil hover must never be required to complete an action. Do not hide controls behind Pencil-only gestures.
- **Web/WKWebView:** native HTML semantics beat ARIA patching. Ensure 44px CSS targets in WKWebView and test real WebKit focus behavior; `:focus-visible` must be visible on dark and light surfaces.
- **Material/Android:** 48dp targets, TalkBack semantics, system back behavior, font scaling, and high-contrast support.
- **Desktop:** keyboard shortcuts, focus order, window reflow, and pointer targets; compact sizes are acceptable only if targets still satisfy WCAG and the input is precise.

## Finding format

Report accessibility issues as findings with severity:

- **Blocker:** prevents a group from completing a core task (keyboard trap, unlabeled custom control, missing form label, focus lost after modal close, content clipped at zoom).
- **High:** significant friction or WCAG AA risk (low contrast, color-only status, target below platform baseline, drag with no alternative).
- **Medium:** weak resilience or discoverability (inconsistent focus style, missing status announcement, hover-dependent secondary action).
- **Low:** minor consistency or clarity improvements.

Every finding should include: evidence (selector/file/line or screenshot area), the user impact, the applicable rule, a concrete fix, and a way to verify it.

## Out of scope for static review

Say so when these are not verified:

- actual VoiceOver/TalkBack/NVDA announcement order;
- real color perception, magnification, or switch-control use;
- performance of animations on a physical iPad;
- whether a touch target feels comfortable in hand;
- legal conformance of the full product.

Ask for a device/browser pass or list the manual checks needed.
