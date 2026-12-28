# Implementation handoff template

Use when the user wants code or a build-ready spec. Inspect the codebase first and reuse its components, tokens, and conventions.

```markdown
# <Change> — implementation handoff

## Scope
- **In scope:** <files/behaviors>
- **Out of scope / non-goals:** <explicit>
- **Protected zones:** <frozen files/contracts to leave untouched>

## Reuse inventory
- Components: <existing component(s) to use>
- Tokens / CSS variables: <names>
- Utilities/helpers: <existing>
- New primitives needed: <keep to zero unless justified>

## Behavior
- State model: <states and transitions>
- Open/close or trigger logic:
- Keyboard / focus:
- Touch / pen / pointer:
- Reduced motion:
- Persistence / offline / error handling:

## Markup / code notes
<Component tree, props, key handlers, ARIA roles/labels. Keep snippets minimal.>

## Acceptance checks
- [ ] <interaction check>
- [ ] <keyboard/focus check>
- [ ] <touch target check>
- [ ] <screen reader/status check>
- [ ] <reduced-motion / zoom check>
- [ ] <project checks run>

## Manual checks
- [ ] <device/browser/assistive tech verification not possible statically>

## Evidence
- <platform/topic references + project invariants>
```

## Rules for implementation work

- Make the smallest coherent change; do not refactor unrelated files or reformat frozen zones.
- Do not introduce a UI library, icon set, or token system without explicit need.
- Add tests where the behavior is testable (state transitions, focus, labels, shortcuts, validation).
- If the environment prevents running checks, say which checks were not run.
