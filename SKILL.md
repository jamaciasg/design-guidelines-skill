---
name: design-guidelines
description: DEPRECATED (archived 2026-12-29, do not use for new work). Previously offered design, review, and improvement of UI/UX with a cited synthesis of Apple Human Interface Guidelines, Material Design 3, Microsoft Fluent 2, IBM Carbon, Atlassian Design System, and WCAG 2.2 AA. Use for interface design decisions, interaction and motion specs, component and interaction specs, design systems and house profiles, accessibility and usability audits of screens, components, screenshots, prototypes, or front-end diffs, layout, typography, color, content, AI assistant/agent feature design and reviews, and front-end UI implementation — including iPad and Apple Pencil, touch, desktop, web, and responsive apps. Do not use for backend-only, data, build/tooling, pure refactor, or non-interface visual work such as logos.
license: MIT
compatibility: Any Agent Skills-compatible harness. References are plain Markdown with no runtime dependencies. Optional source-sync, validation, and install scripts require Node.js 22.18+.
metadata:
  version: "1.0.1"
  source-reviewed: "2026-12-28"
  deprecated: "2026-12-29"
---

> **DEPRECATED (2026-12-29):** This skill is archived and no longer maintained. Its example, eval, and profile corpus was built around one product (DragoNote), so it should not be treated as a product-neutral design-guidelines skill. Do not load it for new work. See `DEPRECATED.md`.

# Design Guidelines

A portable field guide for making, reviewing, and implementing interface decisions. It synthesizes five major design systems plus the WCAG 2.2 AA accessibility floor into one opinionated workflow. It is not a copy of those systems and does not replace a project's own design system.

Use this skill when the task involves:

- choosing or specifying a UI pattern, component, layout, interaction, or flow;
- reviewing a screen, screenshot, prototype, or front-end diff for UX, accessibility, hierarchy, motion, copy, or platform fit;
- comparing what Apple HIG, Material 3, Fluent 2, Carbon, and Atlassian recommend;
- implementing a UI behavior in an existing codebase without importing another product's visual skin;
- designing AI-assisted, data-dense, touch, pen, or adaptive multi-pane experiences.

Do not trigger it for backend work, data pipelines, pure algorithm/build/tooling fixes, behavior-preserving refactors, or visual work with no interface component (for example, a logo or illustration), unless the request also asks for UI guidance.

## Operating contract

1. **Diagnose before prescribing.** Identify the user goal, platform, input methods, constraints, existing design system, and the specific decision to make. If key context is missing, state a reasonable assumption or ask one focused question.
2. **Read the minimum needed.** Load one or two topic guides, plus the platform/system digest or project profile that matters. Do not load all five systems by default.
3. **Recommend one path.** Compare at most two or three viable options, then make a recommendation. Do not answer a "what should I do?" question with five parallel encyclopedic answers.
4. **Use the precedence ladder below when sources disagree.** Never average conflicting rules into a vague compromise.
5. **Label the evidence.** Distinguish consensus, system-specific guidance, and a house recommendation. Link claims to the relevant reference or official page.
6. **Specify behavior, not just appearance.** Cover states (default, hover/focus, pressed, selected, disabled, loading, error, empty), timing, dismissal, recovery, and assistive-technology behavior where relevant.
7. **Accessibility is a floor.** WCAG 2.2 AA, keyboard/touch operability, readable contrast, text scaling, and reduced-motion support are not optional polish.
8. **Respect the host product.** Reuse its tokens, components, and conventions. Do not paste Material, Fluent, Carbon, or Atlassian styling into an iPad-first app.
9. **Match depth to the ask.** A quick question gets a few sentences. A review gets findings and, only if asked, a compact redesign of changed behavior. Do not expand every review into a full design spec with repeated state, copy, and acceptance tables — repetition buries the decision and multiplies cost.

## Precedence ladder

When guidance conflicts, resolve in this order:

1. **User safety and accessibility.** Legal and ethical floor: WCAG 2.2 AA, clear recovery, no deceptive patterns, no hidden essential actions.
2. **Target platform conventions.** iPadOS/iOS HIG carries the most weight for iPadOS/iOS work, Material for Android-first work, Fluent for Windows/Microsoft-style work, Carbon for dense enterprise web, and so on. A product's house profile (if it has one) refines this without overriding the platform.
3. **Project invariants and design system.** Existing tokens, components, product rules, and documented user expectations.
4. **Cross-system consensus.** Patterns all or most systems agree on.
5. **Borrowed patterns.** Other systems are a source of ideas, not a visual skin.

Read `references/synthesis/precedence-and-conflicts.md` when the platform choice is unclear or two sources pull in different directions.

## Workflow

### 1. Frame the problem

Write down, briefly:

- **Goal:** what the person is trying to accomplish.
- **Context:** device, orientation, input methods, windowing, offline state, audience.
- **Constraints:** existing components/tokens, performance, accessibility, platform rules.
- **Deliverable:** decision, spec, audit, code change, or explanation.

If reviewing an actual screen or code, inspect it first. Do not invent visual facts from a filename or summary.

### 2. Load only what you need

| Task | Start with | Add only if needed |
|---|---|---|
| Apple/iPad/Pencil design or review | `references/systems/apple-hig.md` | `controls-input.md`, `layout-adaptive.md`, `motion.md`; add `profiles/dragonote.md` only when working in DragoNote |
| Foundations: color, type, spacing, depth, icons | `references/topics/foundations.md` | System digest for token names |
| Layout, split view, breakpoints, density | `references/topics/layout-adaptive.md` | `navigation.md`, `data-dense-ui.md` |
| Navigation, sidebars, tabs, search | `references/topics/navigation.md` | `layout-adaptive.md` |
| Buttons, touch, Pencil, keyboard, focus, gestures | `references/topics/controls-input.md` | System digest; `accessibility.md` |
| Dialogs, sheets, popovers, alerts, loading, empty and error states | `references/topics/overlays-feedback.md` | `motion.md`, `content-trust.md` |
| Forms and validation | `references/topics/forms-validation.md` | `accessibility.md`, `content-trust.md` |
| Tables, filters, bulk actions, dense tools | `references/topics/data-dense-ui.md` | `layout-adaptive.md`, `navigation.md` |
| Accessibility audit | `references/topics/accessibility.md` | `references/systems/wcag-2.2-aa.md` |
| Motion and reduced motion | `references/topics/motion.md` | System digest; `accessibility.md` |
| UX writing, errors, destructive actions, trust | `references/topics/content-trust.md` | `overlays-feedback.md` |
| AI-assisted features | `references/topics/ai-interaction.md` | `content-trust.md`, `emerging-patterns.md` |
| Compare systems or explain a disagreement | `references/index.md` | Relevant system digests and topic |
| Create or update a product house profile | `references/templates/house-profile-template.md` | `references/profiles/dragonote.md` as a worked example |
| Refresh source coverage | `sources/README.md`; `references/synthesis/emerging-patterns.md` | `scripts/sync-sources.mjs` |

For a broad design request, use this default pairing: **one platform system digest + one topic guide + the project profile**. Load a second system only to resolve a real question.

### 3. Decide and reconcile

- Check whether the platform system, the project's design system, or the topic guide already settles the choice.
- If sources disagree, apply the precedence ladder. Record the tradeoff in one sentence rather than hiding it.
- Prefer a familiar pattern with excellent states over a novel pattern with missing edge cases.
- Treat emerging patterns as experiments unless they are marked established or the product is deliberately testing them.

### 4. Specify the solution

Apply the depth the user asked for:

- **Design spec:** use `references/templates/design-spec.md`. Include structure, states, responsive behavior, accessibility, motion, copy, and open questions.
- **Review:** use `references/templates/design-review.md`. Rank findings by user impact, tie each to evidence, and give a concrete fix and acceptance check.
- **Comparison or explanation:** use `references/templates/pattern-comparison.md`. Show agreements, disagreements, and a fit-based recommendation.
- **Implementation handoff:** use `references/templates/implementation-handoff.md`. Name components, tokens, state logic, keyboard/touch behavior, focus handling, and tests.

For code changes, inspect existing components and tokens before creating anything new. Match the codebase's patterns, cover focus/keyboard/touch/reduced-motion states, and run the project's own checks.

### 5. Verify before answering

Run the checklist for the work you did:

- The recommendation answers the actual question and names the tradeoff.
- Touch targets meet the platform baseline; keyboard focus is visible and ordered; no action is hover-only.
- Text, icons, and state indicators meet contrast requirements and do not rely on color alone.
- Loading, empty, error, disabled, and success states are defined where relevant.
- Destructive or interruptive actions have a proportionate recovery path.
- Motion has a reduced-motion path and never carries meaning alone.
- Source claims are attributed; house opinions are labeled as such.
- For any product with a house profile, its invariants are respected (DragoNote is the worked example in `references/profiles/dragonote.md`).
- If visual claims were not checked against a real render, say so.

## Modes

| Mode | Trigger | Output |
|---|---|---|
| Design | "Design/redesign/spec…" | Decision, rationale, structured spec, states, accessibility, next checks |
| Review / Audit | "Review/audit/critique this UI or file" | Severity-ranked findings with evidence, impact, fix, acceptance check |
| Implement | "Build/fix this component" | Minimal, system-consistent code change plus verification notes |
| Compare / Explain | "Why do these systems differ?" | Comparison table, conflict resolution, recommendation |
| Teach | "Explain this guideline" | Principle, why it exists, one or two concrete examples, common mistake |

If the user asks only for a quick opinion, stay brief. Do not force a full template onto a one-line question. For a review that also asks for a redesign, lead with prioritized findings and keep the redesign to a compact "what changes" model (flow, key states, safety, accessibility) plus acceptance checks; do not restate the same points under findings, full spec, copy table, and checklist. Expand to the full design-spec template only when the user requests a spec/implementation handoff or the risk genuinely needs it.

## Evidence rules

- Cite official pages with markdown links when a claim depends on a specific system's guidance. Source shorthand used in references: `HIG`, `M3`, `Fluent`, `Carbon`, `Atlassian`, `WCAG`.
- Every reference file was distilled from the source set listed in `sources/manifest.json`; the current coverage date is in `sources/coverage/`. If a user asks about something newer than that date, say the snapshot may lag and check the linked official source.
- Do not claim a page says something you cannot trace to the cited page. When synthesizing across systems, call it **Consensus** or **House recommendation**.
- Use current page language. Apple's HIG includes Liquid Glass and newer input technologies; Material 3 includes Expressive and its physics-based motion system. Do not present older rules as current unless the project is deliberately pinned to an older version.
- Never reproduce long passages from a source system. Paraphrase and link.

## Quick conflict rules

| Tension | Default resolution |
|---|---|
| Touch targets differ | Use the target platform minimum; for cross-platform touch use at least 44×44 CSS px/pt, use 48×48 for Material/Android; WCAG 2.2 AA 24×24 is a floor, not a touch goal. |
| Enterprise density vs touch comfort | Use dense layouts for pointer-driven expert tools; relax density and enlarge targets for touch, pen, and low-precision input. Do not copy Carbon/Atlassian density onto iPad chrome. |
| Spring physics vs easing curves | Use platform-native motion where possible. Follow Material's physics schemes for Material products; elsewhere choose clarity and restraint. Always respect reduced motion. |
| Confirm vs undo | Prefer immediate action plus undo for common reversible actions. Use confirmation for irreversible, high-impact, or hard-to-recover actions. Use the right surface: alert for critical/actionable interruption, action sheet/sheet for choices tied to an intentional action. |
| Modal vs inline | Modality must earn its interruption. Use inline or nonmodal surfaces when people need context or repeated access; use modal for short, focused, or critical tasks. |
| AI autonomy vs control | Start with suggestions the person can accept, edit, or undo. Show sources/limits, make AI involvement visible, and require review before consequential actions. |

## Project profiles

- **DragoNote (worked example):** read `references/profiles/dragonote.md`, then the live `UX_GUIDELINES.md` and `AGENTS.md` in the DragoNote repo. The profile adds iPad-first, stylus isolation, split-pane, and existing-code constraints. The live repo documents win if they differ from this skill's snapshot. DragoNote is one overlay, not the skill's base look — the core works for any product using the platform's own design system.
- For other products, capture invariants, platform precedence, tokens, pane/input rules, and safety policies with `references/templates/house-profile-template.md`. See `references/profiles/touch-first-tablet.md` and `references/profiles/dense-web-admin.md` for illustrative generic profiles (MIT example content, not official guidance), or simply state the platform and design-system constraints in the response.

## Reference map

```text
references/
├── index.md                         # Topic and system lookup
├── synthesis/                       # Precedence, principles, emerging patterns, anti-patterns
├── topics/                          # Decision guides, checklists, system comparisons
├── systems/                         # Five system digests + WCAG 2.2 AA
├── profiles/                        # One worked overlay (DragoNote) + two illustrative generic profiles
└── templates/                       # Output contracts + house profile template
examples/                            # 12 worked examples and code recipes
evals/                               # Trigger and task evaluation suites, results, claims audit
sources/                             # Manifest, coverage indexes, source policy
```

The quickest way to see expected quality is to read `examples/README.md` and one review plus one design example.
