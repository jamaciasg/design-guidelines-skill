# Design spec template

Use for "design / redesign / specify / propose" requests. Scale down for quick questions; do not omit behavior and states.

```markdown
# <Feature or screen> — design spec

## Decision
<One paragraph: the recommended design and the main reason.>

**Evidence:** <Consensus / system-specific + links> · **Confidence:** <high/medium/low> · **Assumptions:** <platform, input, constraints>

## Context
- **User goal:** <what they are trying to accomplish>
- **Platform / inputs:** <device, orientation, touch / Pencil / keyboard / pointer>
- **Existing system:** <tokens/components/patterns to reuse>
- **Constraints:** <accessibility, performance, offline, frozen zones>

## Structure and hierarchy
<Regions, panes, primary/secondary actions, content order. Include an ASCII sketch or simple layout description if useful.>

## States and behavior

| State / moment | Behavior | Feedback / copy | Recovery |
|---|---|---|---|
| Default | | | |
| Loading / empty / error | | | |
| Focus / pressed / disabled | | | |
| Success / failure | | | |

## Interaction details
- **Trigger:** <what opens/activates it>
- **Dismissal:** <how it closes; what happens to unsaved work>
- **Focus:** <initial focus, trap (if modal), return focus>
- **Keyboard / touch / Pencil:** <shortcuts, alternatives, hover rules>
- **Responsive:** <compact / medium / expanded pane behavior>

## Accessibility
- <Target sizes, labels, contrast, announcements, reduced motion, zoom/reflow, screen-reader behavior>

## Motion
<Purpose, scheme/timing, reduced-motion alternative>

## Copy
<Labels, empty/error/success text, destructive consequences>

## Tradeoffs and rejected options
- **Option A:** <why rejected>
- **Option B:** <why not chosen>

## Acceptance checks
- [ ] <observable behavior check>
- [ ] <accessibility check>
- [ ] <device/manual check>

## Open questions
- <only real blockers or decisions for the user>
```

## Rules for filling it

- Every interaction element gets a state; every state-changing action gets a visible outcome.
- Cite platform-specific rules and note when the recommendation is a house choice.
- Keep options to 2–3; if the decision is obvious, state it directly and skip a long comparison.
- Never claim visual verification you did not perform.
