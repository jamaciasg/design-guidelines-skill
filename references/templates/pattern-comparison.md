# Pattern comparison template

Use for "compare / why do systems differ / which pattern fits?" Keep it compact and end with a decision.

```markdown
# <Question> — pattern comparison

## Short answer
<The recommendation in one or two sentences, with the condition that would change it.>

## How the systems compare

| Dimension | Apple HIG | Material 3 | Fluent 2 | Carbon | Atlassian | WCAG 2.2 AA |
|---|---|---|---|---|---|---|
| Core rule | | | | | | |
| Best fit | | | | | | |
| Watch out for | | | | | | |

## Where they agree — Consensus
- <shared principle with links>

## Where they disagree — and why
- <conflict> · <platform/goal/density/maturity reason> · <chosen resolution under the precedence ladder>

## Recommendation for this product
- **Choose:** <pattern>
- **Because:** <user goal + platform + project constraints>
- **Tradeoff:** <what is sacrificed>
- **Do not:** <common misapplication>

## Implementation notes
- Tokens/components to reuse:
- States/dismissal/focus:
- Accessibility checks:

## Sources
- <official page links>
```

## Rules

- Table cells stay short; put nuance below.
- Include only systems relevant to the decision if the user asks a narrow question; for a true cross-system comparison, cover all five.
- Label emerging/early-access guidance honestly.
- If the sources do not answer the question, say so rather than inventing a consensus.
