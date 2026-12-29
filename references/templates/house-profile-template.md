# House profile template

Use to capture how the `design-guidelines` skill applies to one product. A house profile is a product overlay: it records invariants, platform precedence, tokens, and review checks that generic guidance cannot know. The live repository documents always outrank a profile snapshot.

Copy the block below into `references/profiles/<product>.md` (or the product repo) and replace every placeholder. Keep an illustrative starter clearly labeled as illustrative; keep an official profile owned by the product team.

```markdown
# <Product> profile

**Snapshot:** YYYY-MM-DD. <One line: what this profile is, which live repo docs are canonical, and that they win if they differ.>
**Status:** <official internal profile | illustrative starter — not official guidance>

## Product context
- **What it is:** <one sentence, plain language>
- **Surfaces / platforms:** <iPadOS app, WKWebView, web admin console, desktop, ...>
- **Stack:** <framework, styling, storage, native shell, sync>
- **Primary users and jobs:** <who uses it, what they repeat daily>
- **Input modes:** <touch, stylus, keyboard, pointer, voice, screen reader>
- **Design character:** <3–6 adjectives; what it should feel like, and what it should not>

## Platform targets and precedence

| Surface | Platform authority | Default input | Accessibility floor | Notes |
|---|---|---|---|---|
| <surface> | <Apple HIG / Material 3 / Fluent 2 / WCAG 2.2 AA / host system> | <touch, mouse+keyboard, ...> | <WCAG 2.2 AA + platform baseline> | <devices, viewports, constraints> |

- **Authority order:** <where platform, project design system, web standards, and house rules conflict, which wins>
- **Borrowed-pattern rule:** <which outside system may be borrowed for behavior only; never its visual skin>
- **Labels used in reviews:** **Platform**, **Consensus**, **House recommendation**, with official links for Platform claims.

## Hard invariants

Number each invariant (INV-01, INV-02, …) so reviews can cite it. State observable behavior and any exception, not taste.

### <Area — e.g. touch and chrome>
- **INV-01 — <rule>:** <observable rule, number, exception>. (<Platform | House recommendation>; <official link>)
- **INV-02 — <rule>:** …

### <Area — e.g. stylus and direct manipulation>
- …

### <Area — e.g. panes and layout>
- …

### <Area — e.g. data, sync, or rendering integrity>
- …

## Tokens and components
- **Reuse inventory (paths):** <design tokens, component library, primitives>
- **Tokens:** <color roles, type scale, spacing unit, radii, elevation, motion tokens>
- **Required states:** default, hover, focus-visible, pressed, selected, disabled, loading, error, empty
- **Banned patterns / raw values:** <new UI library, off-scale spacing, inline hex, hover-only actions>

## Layout and pane model
- **Pane model:** <single pane / list-detail / supporting pane / multi-pane workspace>
- **Breakpoints or size classes:** <host values; if none exist, the chosen system and why>
- **Compact / medium / expanded behavior:** <what collapses, what persists, what becomes a sheet>
- **Pane-owned surfaces:** <popovers, toolbars, floating controls — and what bounds they track>
- **State that must survive resize:** <selection, scroll position, drafts, open item, expanded rows>
- **Safe areas and keyboard:** <system UI, keyboard appearance, orientation, RTL>

## Input modes

| Input | Primary use | Minimum target | Rules |
|---|---|---|---|
| Touch | <navigation, selection, primary actions> | <e.g. 44×44 pt> | <no hover-only actions; spacing> |
| Stylus / pen | <marking, precision, hover> | <size> | <hover never commits; visible alternative> |
| Keyboard | <power use, data entry> | <focus ring> | <shortcuts, tab order, focus return> |
| Pointer / trackpad | <secondary enrichment> | <size> | <hover not required; pointer cancellation> |
| Screen reader / voice | <all core tasks> | <labels, roles, states> | <announcements, focus order> |

- **Target size baseline:** <platform number; WCAG 2.2 AA 24×24 is a floor, not a touch goal>
- **Gestures and dragging:** <visible single-pointer alternatives, no conflict with system gestures>
- **Shortcuts and hardware features:** <shortcut map, hardware buttons, always-visible alternative route>

## Accessibility baseline
- **Floor:** WCAG 2.2 AA, plus <platform accessibility features>
- **Contrast:** 4.5:1 text, 3:1 large text and UI components; state never by color alone
- **Text scaling / zoom / reflow:** <200% text, 320 CSS px reflow, Dynamic Type, no clipping>
- **Focus:** visible high-contrast focus, logical order, not obscured, restored after overlays
- **Screen reader:** names, roles, values, headings, landmarks, status announcements
- **Reduced motion and contrast settings:** <prefers-reduced-motion, Reduce Motion, Increase Contrast>
- **Localization:** <supported locales, expansion room, ICU formatting, RTL>
- **Manual checks required:** <device, browser, screen-reader passes that static review cannot prove>

## Destructive-flow policy

| Reversibility | Default pattern | Surface | Copy requirement |
|---|---|---|---|
| Reversible and common | Act immediately + Undo | Toast / inline confirmation | Name what changed and the undo path |
| Reversible but disruptive or bulk | Undo if possible; otherwise confirm | Inline status + Undo, or dialog/sheet | Count, scope, and consequence |
| Irreversible or high-impact | Confirm before acting | Alert, action sheet, or modal dialog per platform | Name object, count, scope, and permanence |
| Recoverable conflict | Offer a choice with preview | Sheet, panel, or dialog | Show both copies; never silently overwrite |

- **Undo window:** <duration; whether undo survives navigation or reload>
- **Danger styling:** destructive button uses danger treatment, never the misleading default
- **Confirmation copy pattern:** <title names action + object; safe action "Cancel"; destructive verb repeats consequence>

## Motion policy
- **Scheme and vocabulary:** <platform-native, easing or physics; micro / component / page timing>
- **What may move:** <meaningful transitions only; frequent interactions stay immediate>
- **Reduced-motion alternative:** <instant or opacity-only path; never motion-only meaning>
- **Never:** <decorative loops, bounce in data views, blocking animation, motion-triggered actions without alternative>

## AI policy
- **Default autonomy level:** <suggest / draft / act with confirmation / scoped delegation; see `ai-interaction.md`>
- **Labeling and provenance:** <AI mark at point of use, sources, limits, who did what>
- **Output handling:** <editable draft; accept, edit, dismiss, regenerate, undo>
- **Consequential actions:** <preview of effects, scope, explicit confirmation; no destructive automation>
- **Data and privacy:** <what is sent off-device, retention, memory controls, consent>
- **Fallback and off switch:** <non-AI path; behavior when offline or model unavailable>

## Canonical docs

- `<repo path>` — <what it owns and overrides in this snapshot>
- `<repo path>` — <…>
- **High-contention files (minimal diffs):** <paths>

## Do not

- Do not <specific forbidden pattern, with the reason>
- Do not <…>
- Do not <…>

## Manual checks to flag

- [ ] <device / input / mode check that static code review cannot verify>
- [ ] <screen-reader / zoom / reduced-motion check>
```

## Generating a profile from a repo

1. **Inventory surfaces and inputs.** List every target (native shell, web view, desktop browser), the devices/viewports, and which inputs are primary versus secondary.
2. **Read the existing docs and code before writing rules.** Start with `AGENTS.md`, `UX_GUIDELINES.md`, `README`, architecture notes, token files, and the components that already encode product patterns. Note which document wins when two disagree.
3. **Mine invariants from code and tests, not memory.** Look for constraints expressed in components, event handlers, CSS, feature flags, and test names. Quote repo paths in the canonical docs section. If an invariant exists only verbally, mark it as a **House recommendation** to confirm with the owner.
4. **Map the design system.** Record token file paths, spacing/type/color sources, required states, and the patterns reviewers should reuse instead of rebuilding.
5. **Describe layout and input behavior per breakpoint.** For each pane size, say what collapses, what stays reachable, and what happens to floating surfaces and selection state.
6. **State safety, motion, and AI policy explicitly.** Convert vague "be careful" guidance into undo windows, confirmation triggers, reduced-motion alternatives, and AI autonomy levels.
7. **Write the do-not list last.** Every entry should correspond to a real failure mode or rejected pattern, not a preference.
8. **Validate and date the snapshot.** Confirm every external link is an official page present in `sources/coverage/`; label illustrative examples; store the profile next to the repo docs it summarizes.

## Quality checklist

- [ ] Snapshot date, status (official or illustrative), and canonical repo docs are stated.
- [ ] Platform authority and precedence order are explicit for each surface.
- [ ] Invariants are numbered, observable, testable, and include known exceptions.
- [ ] Platform, Consensus, and House recommendations are labeled distinctly.
- [ ] Touch, stylus, keyboard, pointer, and assistive-technology rules are all covered where relevant.
- [ ] Target sizes cite the platform baseline; the WCAG 24×24 floor is not used as a touch goal.
- [ ] Tokens, components, and required states point to existing sources; banned patterns are named.
- [ ] Layout covers compact, medium, and expanded sizes, pane-owned overlays, and state persistence.
- [ ] Accessibility includes focus management, screen-reader behavior, zoom/reflow, and reduced motion.
- [ ] Destructive flows distinguish undo from confirmation and cover bulk, irreversible, and conflict cases.
- [ ] Motion has a reduced-motion alternative; AI has labeling, limits, confirmation, and a fallback.
- [ ] Every official citation is a real page linked in `sources/coverage/`; no invented numbers or quotes.
- [ ] The profile contains no secrets, user data, or private repo content, and is short enough to consult during review.

## Reference anchors for filling it

Use the platform digest and topic guide for detail rather than copying them into the profile: `../synthesis/precedence-and-conflicts.md`, `../topics/layout-adaptive.md`, `../topics/controls-input.md`, `../topics/accessibility.md`, `../topics/overlays-feedback.md`. Numeric anchors to cite when relevant: 44×44 pt touch baseline ([HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)), 24×24 CSS px accessibility floor ([WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)), undo for common reversible actions ([HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)), purposeful and optional motion ([HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion)), and user control for AI ([HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai)).
