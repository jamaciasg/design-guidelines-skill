# Cross-system principles

These are the durable ideas the five systems agree on, translated into review and design questions. Use them as the conceptual layer beneath the specific topic guides.

## 1. Purpose before ornament

**Consensus.** Every system frames design as helping people accomplish a goal with less friction. Apple's motion guidance warns against motion for its own sake; Carbon's AI guidance says not to use AI styling as decoration; Fluent's principles start with keeping technology out of the way. A visual choice should have a user-job reason.

- [HIG · Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles)
- [Fluent · Design principles](https://fluent2.microsoft.design/design-principles/)
- [Carbon · Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai)

**Ask:** What task gets easier, faster, safer, or clearer because of this choice? If the answer is "it looks more modern," keep looking.

## 2. Hierarchy through space, type, and contrast

**Consensus.** People scan before they read. Strong hierarchy makes the next action and grouping obvious without painting everything as important.

- Fluent uses spacing, type ramps, and neutral values to create hierarchy and grouping ([Fluent · Layout](https://fluent2.microsoft.design/layout/), [Fluent · Typography](https://fluent2.microsoft.design/typography/)).
- Carbon's 2x grid and spacing scale organize dense information ([Carbon · Spacing](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview)).
- Atlassian's spacing system uses an 8px base and tokenized multiples ([Atlassian · Spacing](https://atlassian.design/foundations/spacing)).
- Apple's layout guidance asks for layouts that adapt across sizes, orientations, and multitasking ([HIG · Layout](https://developer.apple.com/design/human-interface-guidelines/layout)).
- Material separates emphasis into color roles, type roles, and elevation ([M3 · Color roles](https://m3.material.io/styles/color/roles), [M3 · Typography](https://m3.material.io/styles/typography)).

**Ask:** Squint at the screen. Can you still tell the primary action, the active section, the grouping, and the status? If everything is bold, colored, or elevated, nothing is.

## 3. Consistency is a contract

**Consensus.** The same action should look and behave the same way across the product. Platform conventions exist so people can transfer what they already know.

- Atlassian: use the same components, patterns, and interactions for the same experiences ([Atlassian · Accessibility](https://atlassian.design/foundations/accessibility)).
- Carbon: semantic and spatial consistency in motion reinforces meaning ([Carbon · Choreography](https://www.carbondesignsystem.com/building-blocks/foundations/motion/choreography)).
- Fluent: a consistent motion language strengthens familiarity ([Fluent · Motion](https://fluent2.microsoft.design/motion/)).

**Ask:** Does this introduce a one-off pattern? If yes, what user problem does the existing pattern fail to solve?

## 4. Feedback and visible state

**Consensus.** Interactive elements must acknowledge input and communicate their state: enabled, disabled, hover, focus, pressed, selected, loading, error, and success.

- Material documents state layers and requires states to be applied consistently ([M3 · States](https://m3.material.io/foundations/interaction/states)).
- Apple requires a press state for custom buttons and immediate gesture feedback ([HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [HIG · Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures)).
- Carbon's notification guidance defines informational, success, warning, and error statuses ([Carbon · Notifications](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications)).
- Atlassian's message system distinguishes information, error, success, warning, and feature discovery ([Atlassian · Designing messages](https://atlassian.design/foundations/content/designing-messages)).

**Ask:** For every interactive element, what happens on press, after success, on failure, while waiting, and when the user cannot use it? If a state is undefined, the component is unfinished.

## 5. User control and reversible actions

**Consensus.** People should be able to back out, undo, dismiss, or recover. Interruptions should be proportionate to the stakes.

- Apple recommends undo for many actions, multi-step undo, and alerts only when interruption is warranted ([HIG · Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo), [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)).
- Fluent separates dialogs, toasts, and popovers by how much attention an action deserves ([Fluent · Dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage), [Fluent · Toast](https://fluent2.microsoft.design/components/web/react/core/toast/usage)).
- Carbon recommends modals sparingly and provides distinct transactional and danger variants ([Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines)).
- Atlassian prescribes dismiss paths and focus behavior for modals ([Atlassian · Modal dialog](https://atlassian.design/components/modal-dialog/usage)).

**Ask:** What is the cheapest path back? Does the UI interrupt only when the cost of a mistake exceeds the cost of the interruption?

## 6. Recognition over recall and progressive disclosure

**Consensus.** Show what people need at the moment; reveal complexity as it becomes relevant.

- Apple popovers expose only a small amount of transient information and functionality ([HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)).
- Carbon empty states explain what would be there and give a next step ([Carbon · Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states)).
- Material separates primary, secondary, and tertiary color roles and emphasizes fewer elevation levels ([M3 · Color roles](https://m3.material.io/styles/color/roles), [M3 · Elevation](https://m3.material.io/styles/elevation)).
- Fluent onboarding recommends in-context, optional teaching rather than a single upfront tour ([Fluent · Onboarding](https://fluent2.microsoft.design/onboarding/)).

**Ask:** Is this choice needed now? Could it live in an inline detail, a secondary panel, or a progressive step instead of the main surface?

## 7. Accessibility is part of the design, not a checklist at the end

**Consensus.** Build for keyboard, screen reader, touch, zoom, contrast, reduced motion, and diverse cognition from the start.

- Apple HIG: accessibility makes information and interactions available to everyone; interfaces should be intuitive, perceivable, and adaptable. [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- Material: accessibility by default is a core design value; honor individual needs and treat requirements as a starting point. [M3 · Accessibility overview](https://m3.material.io/foundations/overview)
- Fluent: components meet or surpass WCAG 2.1 AA, and layouts should reflow at 400% zoom and support 200% text zoom. [Fluent · Accessibility](https://fluent2.microsoft.design/accessibility/)
- Carbon follows the IBM Accessibility Checklist based on WCAG AA and requires 4.5:1 standard text contrast, 3:1 large text, and 3:1 UI component contrast. [Carbon · Accessibility](https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/overview), [Carbon · Color accessibility](https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/color)
- Atlassian's principles emphasize consistency, plain language, inclusion, and built-in component accessibility. [Atlassian · Accessibility](https://atlassian.design/foundations/accessibility)
- WCAG 2.2 AA is the normative floor used by this skill ([WCAG 2.2](https://www.w3.org/TR/WCAG22/), [WCAG 2.2 AA summary](../systems/wcag-2.2-aa.md)).

**Ask:** Can this be completed with a keyboard, touch, and a screen reader? Does it survive 200% text zoom and 400% page zoom? Is every status conveyed by more than color?

## 8. Content is interface

**Consensus.** Labels, empty states, errors, and confirmations are design material, not decoration added after layout.

- Apple has dedicated guidance for writing in interfaces ([HIG · Writing](https://developer.apple.com/design/human-interface-guidelines/writing)).
- Fluent's content design guidance asks who the audience is, what they want to do, and how they might feel ([Fluent · Content design](https://fluent2.microsoft.design/content-design/)).
- Carbon's content foundations cover language, grammar, capitalization, terminology, punctuation, and numbers ([Carbon · Content](https://www.carbondesignsystem.com/building-blocks/foundations/content)).
- Atlassian's content guidance covers voice and tone, inclusive writing, designing messages, and date/time ([Atlassian · Content](https://atlassian.design/foundations/content)).
- Material's content design guidance covers style, word choice, grammar, punctuation, notifications, and alt text ([M3 · Content design](https://m3.material.io/foundations/content-design/overview)).

**Ask:** Would a distracted person know what happened, what to do next, and whether their data is safe after reading only the visible text?

## 9. Motion communicates change

**Consensus.** Motion explains where things came from, where they went, and what changed. It is not a layer of decoration applied after the interaction works.

- Material's transition patterns connect views and elements (container transform, forward/backward, top-level, enter/exit, skeletons) ([M3 · Transitions](https://m3.material.io/styles/motion/transitions)).
- Carbon separates productive motion for focus from expressive motion for significant moments, and staggers entrances to reduce cognitive load ([Carbon · Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview), [Carbon · Choreography](https://www.carbondesignsystem.com/building-blocks/foundations/motion/choreography)).
- Apple: "make motion optional"; avoid using it as the only way to communicate important information ([HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion)).
- Atlassian: motion must be human, clear, accessible, and performant ([Atlassian · Motion](https://atlassian.design/foundations/motion)).

**Ask:** Does this animation explain a relationship, confirm an action, or direct attention? If not, remove it or reduce it. What happens under `prefers-reduced-motion`?

## 10. Trust is designed

**Consensus, especially for AI and data-heavy features.** People need to know what is happening, who or what did it, what will happen next, and how to correct it.

- Fluent Responsible AI: transparent, set expectations, prevent overreliance, keep users in control, collect feedback ([Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/)).
- Carbon for AI: consistent AI labeling and explainability; never decorative ([Carbon · Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai)).
- Atlassian Rovo UI: clear actor/agent identity, inspectable work, adjustable autonomy, and building on the real product system ([Atlassian · AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines)).

**Ask:** Who did this? Can I check it? Can I undo or override it? Is the system honest about uncertainty and limits?

## What is *not* consensus

Do not present these as universal rules:

- exact target sizes, corner radii, font ramps, or shadow tokens;
- one navigation pattern (tab bar vs rail vs sidebar vs drawer);
- one overlay primitive (dialog vs sheet vs popover vs drawer);
- one density level;
- one brand personality or material effect;
- specific AI wording, disclaimers, or visual treatments.

Those are system-specific or product-specific choices. Resolve them with the precedence ladder in `precedence-and-conflicts.md`.
