# Reference index

Use this page to find the smallest set of references that answers the task. Paths are relative to the skill root.

## By task

| You need to… | Read | Often paired with |
|---|---|---|
| Set color, type, spacing, shape, icons, or tokens | `topics/foundations.md` | System digest |
| Choose a layout, breakpoint, pane model, or density | `topics/layout-adaptive.md` | `topics/navigation.md`, `topics/data-dense-ui.md` |
| Design or review navigation, sidebars, tabs, search | `topics/navigation.md` | `topics/layout-adaptive.md` |
| Capture a product's invariants, tokens, inputs, and review rules | `templates/house-profile-template.md` | `profiles/dragonote.md` as a worked example |
| Specify buttons, input methods, touch/Pencil/keyboard, focus, gestures | `topics/controls-input.md` | `topics/accessibility.md`, DragoNote profile |
| Choose between dialog, sheet, popover, drawer, alert, banner, toast, or inline message | `topics/overlays-feedback.md` | `topics/motion.md`, `topics/content-trust.md` |
| Design forms, validation, errors, or save flows | `topics/forms-validation.md` | `topics/accessibility.md`, `topics/content-trust.md` |
| Work on tables, filters, bulk actions, dense tools | `topics/data-dense-ui.md` | `topics/layout-adaptive.md` |
| Audit or improve accessibility | `topics/accessibility.md` | `systems/wcag-2.2-aa.md` |
| Design motion or reduced-motion behavior | `topics/motion.md` | `topics/accessibility.md` |
| Write UI copy, errors, destructive-action text, trust cues | `topics/content-trust.md` | `topics/overlays-feedback.md` |
| Design an AI feature or agent surface | `topics/ai-interaction.md` | `topics/content-trust.md`, `synthesis/emerging-patterns.md` |
| Resolve conflicting guidance | `synthesis/precedence-and-conflicts.md` | Relevant topic and systems |
| Scan for common failure modes | `synthesis/anti-patterns.md` | `topics/accessibility.md` |
| Understand what is genuinely new | `synthesis/emerging-patterns.md` | System digests |

## By system

| System | Digest | Strongest for | Watch for |
|---|---|---|---|
| Apple Human Interface Guidelines | `systems/apple-hig.md` | iPadOS/iOS platform behavior, touch, Apple Pencil, sheets, popovers, alerts, accessibility, Liquid Glass | Apple-platform conventions do not automatically transfer to web/Android |
| Material Design 3 | `systems/material-3.md` | Adaptive layouts, color roles, state layers, expressive typography/shape, physics motion, Android/web components | Expressive styling and token names are Material-specific |
| Fluent 2 | `systems/fluent-2.md` | Accessible desktop/web productivity, focus, inclusive design, AI UX, wait UX, content engineering | Microsoft brand cues and Windows materials are not neutral defaults |
| Carbon Design System | `systems/carbon.md` | Data-dense enterprise UI, 2x grid, productive/expressive modes, theming layers, tables, forms, AI labeling | High enterprise density and IBM Plex are not touch-first defaults |
| Atlassian Design System | `systems/atlassian.md` | Collaboration workflows, navigation, messaging hierarchy, tokens, AI interaction guidelines | License restricts adaptation; use as linked reference, not copied text |
| WCAG 2.2 AA | `systems/wcag-2.2-aa.md` | Normative accessibility floor and conformance criteria | A floor, not a complete design system |

## By output

- Design spec → `templates/design-spec.md`
- Review/audit → `templates/design-review.md`
- System comparison or explanation → `templates/pattern-comparison.md`
- Implementation handoff → `templates/implementation-handoff.md`
- House profile (create one) → `templates/house-profile-template.md`
- DragoNote context → `profiles/dragonote.md`
- Illustrative generic profiles → `profiles/touch-first-tablet.md`, `profiles/dense-web-admin.md` (MIT examples, not official guidance)
- Worked answers → `../examples/README.md`

## Coverage and freshness

- Source list: `../sources/manifest.json`
- Page-level coverage: `../sources/coverage/*.json`
- Source access and refresh policy: `../sources/README.md`
- Current source review date: **2026-12-28**

If the user asks about a change newer than the reviewed date, verify against the official URL before making a definitive claim.
