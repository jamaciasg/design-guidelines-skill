# Design review template

Use for "review / audit / critique this screen, component, flow, or diff". Findings are ranked by user impact, not by ease of fixing.

```markdown
# <Surface> — design review

## Verdict
<One or two sentences: overall assessment and the biggest risk.>  
**Scope:** <what was inspected: code, screenshot, live page>  
**Not verified:** <device/assistive tech/visual details you could not check>

## Findings

### Blocker
- **<Title>** — `path:line` or <screen area>
  - **Evidence:** <what is there now>
  - **Why it matters:** <user impact + rule/source>
  - **Fix:** <specific change>
  - **Verify:** <how to confirm>

### High
- ...

### Medium
- ...

### Low / polish
- ...

## What works
- <2–4 things worth keeping; avoids a purely negative review>

## Recommended next pass
1. <highest-leverage fix>
2. <second>
3. <third>

## Manual / device checks
- [ ] <VoiceOver / keyboard / Pencil / reduced motion / real iPad check>
```

## Severity definitions

| Severity | Definition |
|---|---|
| **Blocker** | Prevents a group from completing a core task, loses data, violates safety/legal floor, or breaks the platform catastrophically (keyboard trap, unlabeled critical control, focus lost after modal, silent overwrite) |
| **High** | Significant friction, accessibility AA failure, missing recovery, or pattern that will cause errors (low contrast, color-only status, hover-only action, tiny touch targets, toast for critical error) |
| **Medium** | Inconsistent or fragile experience that users can work around (weak hierarchy, unclear empty state, missing loading label, imprecise copy) |
| **Low** | Polish/consistency that improves quality without changing task success |

## Rules for findings

- Tie each finding to evidence: file and line, selector, measured value, or observed screenshot behavior.
- Do not claim a visual behavior you did not inspect.
- If a finding needs a real-device check, say what to test rather than asserting it fails.
- Cap the list at the findings that matter; group repetitive issues.
- If the user asks for a fix, implement the minimal changes consistent with the host design system and run its checks.
- If the user also asks for a redesign, add one compact **Redesigned interaction** section (the new flow + only the states/safety/accessibility behavior that changes + 3–6 acceptance checks). Do not turn the review into a full design spec or repeat every finding in a second table unless a full spec was requested.
