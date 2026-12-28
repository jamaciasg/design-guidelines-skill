# Precedence and conflict resolution

The five systems were built for different platforms, eras, and product goals. Differences are often intentional, not mistakes. This guide explains how to resolve them without flattening them into generic advice.

## Why systems disagree

| Source of difference | Example | What to do |
|---|---|---|
| Input precision | Touch targets are larger than mouse targets; Material uses 48dp, Apple uses 44pt, Carbon sets 44px for interactive icons | Use the target platform's minimum and the primary input method |
| Product density | Carbon and Atlassian optimize dense, pointer-driven expert tools; Apple and Material optimize touch and ergonomics | Match density to input and task frequency, not to a screenshot you liked |
| Platform conventions | iOS/iPadOS sheets, popovers, and alerts differ from Android dialogs/sheets and Windows dialogs/drawers | Follow the target platform's navigation and presentation model |
| Design philosophy | Material's M3 Expressive favors emotion and physics; Carbon separates productive and expressive motion; Fluent emphasizes focus and calm | Choose the philosophy that fits the product and moment, then apply it consistently |
| Maturity | Material's physics motion is replacing its easing/duration system; Atlassian motion is Early Access | Distinguish established rules from emerging ones and label the maturity |
| Accessibility baseline | WCAG 2.2 AA sets a 24×24 CSS px minimum target; platform systems set larger touch targets | Treat WCAG as a floor; follow the stricter applicable platform/touch rule |

## The precedence ladder

Apply in order. Stop at the first level that settles the decision, then check lower levels for implementation detail.

### 1. User safety and accessibility

Non-negotiable. This includes WCAG 2.2 AA, operable controls, readable contrast, no color-only meaning, clear recovery from destructive actions, and honest disclosure of AI involvement.

If a design idea conflicts with this level, change the design idea.

### 2. Target platform conventions

For an iPad-first app, Apple HIG is the primary platform authority: sheets and popovers, modality, alerts and action sheets, Apple Pencil hover rules, sidebars, split views, multitasking, and platform accessibility. Material's own guidance also says its layout system is implemented on Android and applies to web; it is not a substitute for iPadOS conventions.

For Android-first work, Material is primary. For Windows/Microsoft-style productivity apps, Fluent is primary. For cross-platform web apps, use the project's design system first, with WCAG as the floor.

### 3. Project invariants and existing design system

A product's documented patterns, tokens, components, and UX rules outrank generic advice. This includes DragoNote's `UX_GUIDELINES.md` and `AGENTS.md`. Do not propose a new component or token when an existing one already covers the need.

### 4. Cross-system consensus

When the platform and project do not settle the question, use patterns supported across systems: clear focus, immediate feedback, undo, progressive disclosure, visible labels, and explicit states.

### 5. Borrowed patterns

Other systems are a source of ideas. Borrow the behavior and rationale, not the skin. For example, borrow Carbon's approach to table bulk actions for a desktop admin tool, but adapt the density and targets for the target device.

## Decision procedure

1. **Classify the claim.** Is it an accessibility requirement, platform convention, project constraint, aesthetic preference, or emerging experiment?
2. **Check the strongest applicable level.** Do not cite a weaker source to override a stronger one.
3. **Prefer the stricter requirement when safety or operability is at stake.** For cross-platform touch controls, 44×44 or larger satisfies both touch ergonomics and WCAG; do not use the 24px WCAG minimum as an excuse for a tiny touch target.
4. **Do not average numbers.** "Somewhere between 32 and 48" is not a decision. Pick the applicable platform baseline and explain it.
5. **State the tradeoff.** One sentence is enough: "Material uses 48dp targets; because this is iPad-first, I use 44pt minimum and keep the toolbar layout below the 48dp threshold."
6. **Label synthesis.** Use **Consensus**, **System-specific**, or **House recommendation**.

## Worked conflicts

### Touch targets

- Apple HIG: a button needs a hit region of at least **44×44 pt** (60×60 pt in visionOS). [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- Material 3: small/extra-small icon buttons must have a **48×48dp** target; state layers are 40dp inside a 48dp target. [M3 · Icon buttons](https://m3.material.io/components/icon-buttons), [M3 · States](https://m3.material.io/foundations/interaction/states)
- Fluent 2: layout guidance calls for **44×44** touch targets on iOS and web and **48×48** on Android. [Fluent · Layout](https://fluent2.microsoft.design/layout/)
- Carbon: interactive icon touch targets must be **44px or larger**, with padding added if needed. [Carbon · Icons](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines)
- WCAG 2.2 AA: Target Size (Minimum) is **24×24 CSS px** (2.5.8); there is a separate AAA 44×44 criterion (2.5.5). [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)

**House resolution.** Touch-first interfaces use at least 44×44 CSS px/pt; Material/Android surfaces use 48×48dp; desktop pointer-only controls may be smaller only when WCAG spacing/target rules are still met. DragoNote uses 44×44px as its documented minimum.

### Destructive actions: confirm or undo?

- Apple HIG says alerts should be used sparingly and avoided for common, undoable actions, even destructive ones. For choices related to an intentional action, use an action sheet rather than an alert. [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [HIG · Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets)
- Carbon distinguishes transactional and danger modals for destructive or irreversible actions, while also warning that modals are disruptive and should be used sparingly. [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines)
- Fluent recommends a dialog for confirmations such as deletion; toasts are for status that does not require action. [Fluent · Dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage), [Fluent · Toast](https://fluent2.microsoft.design/components/web/react/core/toast/usage)
- Atlassian uses modal dialogs for immediate tasks requiring a response, with clear destructive labeling and focus management. [Atlassian · Modal dialog](https://atlassian.design/components/modal-dialog/usage)

**House resolution.** Use **do + undo** for common reversible actions such as moving a note to Trash. Use **confirmation** for irreversible loss, security-sensitive changes, bulk actions, or actions whose consequences are hard to understand. Match the surface to the platform: action sheet/sheet on iOS/iPadOS when choosing among responses to an intentional action; alert only for critical, actionable interruption; modal dialog when the platform or desktop context calls for it. The confirmation must name the object and the consequence.

### Modal, sheet, popover, or inline?

- Apple HIG: use modality only when there is a clear benefit; keep modal tasks short and simple; popovers suit small, transient content and should be avoided in compact views. [HIG · Modality](https://developer.apple.com/design/human-interface-guidelines/modality), [HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)
- Material 3: dialogs are for focused single tasks, often high-risk confirmations; bottom sheets serve secondary content at compact/medium widths; side sheets provide optional content without interrupting the main content. [M3 · Dialogs](https://m3.material.io/components/dialogs), [M3 · Bottom sheets](https://m3.material.io/components/bottom-sheets), [M3 · Side sheets](https://m3.material.io/components/side-sheets)
- Fluent: use dialogs for focused tasks, toasts for non-critical status, popovers for nonessential context, and message bars for surface-level status. [Fluent · Dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage), [Fluent · Toast](https://fluent2.microsoft.design/components/web/react/core/toast/usage), [Fluent · Popover](https://fluent2.microsoft.design/components/web/react/core/popover/usage)
- Carbon: dialogs are for short tasks and relevant information; do not recreate a full app or page in a dialog; notifications range from inline to toast, actionable, and modal. [Carbon · Dialogs pattern](https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs), [Carbon · Notifications pattern](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications)
- Atlassian: modal dialogs are invasive and should be used sparingly; choose a drawer over a modal only for a secondary task that must keep people on the same page — and its docs flag drawer deprecation in favor of modal, so check the current page before implementing. [Atlassian · Modal dialog](https://atlassian.design/components/modal-dialog/usage), [Atlassian · Drawer](https://atlassian.design/components/drawer/usage)

**House resolution.** Choose the least interruptive surface that still protects the task. If people need to see or interact with the underlying content, prefer nonmodal/inline. If the task is short, focused, and benefits from blocking distraction, use a modal. On iPad, sheets are a first-class modal container; popovers belong to wide/regular contexts, not compact ones.

### Density vs comfort

- Carbon's 2x grid, compact controls, and productive type styles are built for complex enterprise work. [Carbon · 2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview), [Carbon · Typography](https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview)
- Fluent warns that too much dense information is disorienting and uses space to create focus. [Fluent · Layout](https://fluent2.microsoft.design/layout/)
- Material's compact/medium/expanded/large/extra-large breakpoints change panes and spacing with available width. [M3 · Breakpoints](https://m3.material.io/foundations/layout/breakpoints)
- Apple HIG expects layouts to adapt across display sizes, orientations, and multitasking configurations. [HIG · Layout](https://developer.apple.com/design/human-interface-guidelines/layout)

**House resolution.** Density is a property of the task and input method, not a brand trait. Dense defaults are acceptable in pointer/keyboard expert tools; touch-first chrome gets larger targets, generous separation, and progressive disclosure. Do not shrink touch controls to make a dense desktop layout fit.

### Motion: physics vs easing

- Material 3 introduced a physics-based motion system with expressive and standard schemes; its older easing/duration system remains for transitions and un-migrated surfaces. [M3 · Motion physics](https://m3.material.io/styles/motion/overview), [M3 · Easing and duration](https://m3.material.io/styles/motion/easing-and-duration)
- Carbon separates productive and expressive motion and choreographs multi-element entrances with staggering. [Carbon · Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview), [Carbon · Choreography](https://www.carbondesignsystem.com/building-blocks/foundations/motion/choreography)
- Fluent describes functional, natural, consistent, and appealing motion, and adjusts duration by element size and distance. [Fluent · Motion](https://fluent2.microsoft.design/motion/)
- Apple HIG asks for purposeful, optional, brief, precise motion that follows gestures and does not delay action. [HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- Atlassian's motion principles are human, clarity, accessible, and performant, and explicitly honor reduced-motion settings. [Atlassian · Motion](https://atlassian.design/foundations/motion)

**House resolution.** Use the target platform's motion language. Otherwise choose one consistent scheme for the product, reserve larger/expressive motion for meaningful moments, keep frequent interactions subtle, and always provide a reduced-motion alternative.

### AI capability vs user control

- Fluent's Responsible AI guidance: be transparent, set expectations, prevent overreliance, keep users in control, and collect feedback on output. It also names inaccurate, incomplete, biased, unsafe, non-transparent, and overreliance harms. [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/), [Fluent · AI harm](https://fluent2.microsoft.design/ai-harm/)
- Carbon for AI uses consistent labeling and explainability to make AI presence clear, and warns against using AI styling as decoration. [Carbon · Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai)
- Atlassian's AI interaction guidelines emphasize proactive-but-checked workflows, keeping people in flow, making work inspectable ("pop the hood"), and making clear who did what. [Atlassian · AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines)
- Apple HIG includes generative-AI guidance and human-interface expectations for intelligent features. [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai)

**House resolution.** AI suggestions start as drafts with visible provenance, editable output, and an easy exit. Consequential actions require confirmation or explicit delegation with clear scope. Never make AI presence or authorship ambiguous.

## Writing the resolution

Use this pattern in answers:

> **Recommendation:** [Choice].
> **Why:** [User goal + platform/project fit].
> **Conflict resolved:** [Source A] says X; [Source B] says Y. Because this is [platform/context], [chosen rule] applies.
> **Tradeoff:** [What is sacrificed].

Example:

> **Recommendation:** Use a modal sheet with a 44pt close target and a single primary action.
> **Why:** The conflict-resolution flow is a short, focused task in a regular-width iPad pane, and blocking the canvas prevents accidental edits.
> **Conflict resolved:** Material would use 48dp targets and a side sheet at expanded widths; this is an iPadOS app, so the 44pt HIG baseline and sheet convention apply.
> **Tradeoff:** A modal sheet temporarily hides the canvas, so the user must be able to cancel without losing changes.
