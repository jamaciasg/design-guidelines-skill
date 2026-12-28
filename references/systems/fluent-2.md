# Fluent 2 Design System

**Snapshot:** reviewed 2026-12-28 · 131 sitemap URLs indexed (83 component pages across Web React/iOS/Android/React Native, 24 foundations, 15 content-engineering pages, 4 getting-started, 4 helpdesk, 1 overview)  
**Owner:** Microsoft Corporation · **Access:** public sitemap + server-rendered pages  
**Use for:** accessible desktop/web productivity, focus management, inclusive design, onboarding, wait UX, AI UX, content engineering, token ramps

## Why it matters

Fluent 2 is Microsoft's cross-platform design system and one of the most complete current sources for designing AI-era productivity experiences. Beyond colors and components, it covers Wait UX (loading/delay), Responsible AI, AI harm categories, content design, AI content engineering, and onboarding principles.

## Design principles

Fluent's principles are: **Natural on every platform** (adapt to the device and reuse familiar platform patterns), **Built for focus** (minimize clutter and noise), **One for all, all for one** (inclusive design), and **Unmistakably Microsoft** (signature experiences and brand). [Fluent · Design principles](https://fluent2.microsoft.design/design-principles/)

## Signature guidance

### Foundations

- **Spacing:** 4px base ramp with intentional 2/6/10 values for icon alignment; spacing communicates grouping and hierarchy. [Fluent · Layout](https://fluent2.microsoft.design/layout/)
- **Type:** Segoe-first ramp that switches to native platform fonts; web Body 1 is 14px/20px, Caption 10–12px, Display up to 68px; separate ramps for Windows/macOS/iOS/Android. [Fluent · Typography](https://fluent2.microsoft.design/typography/)
- **Color:** neutral, shared, and brand palettes; shared/semantic colors are reserved for meaning and must pair with other indicators, never decoration. [Fluent · Color](https://fluent2.microsoft.design/color/)
- **Elevation/materials:** elevation uses paired sharp/directional "key" shadows and soft/ambient shadows. Materials: solid (default), Mica (persistent window backdrop), Acrylic (transient light-dismiss surfaces like popovers and menus), and smoke. [Fluent · Elevation](https://fluent2.microsoft.design/elevation/), [Fluent · Material](https://fluent2.microsoft.design/material/)
- **Motion:** functional, natural, consistent, appealing; transitions include enter/exit, elevation, top-level (quick fade), container transform, with staggering and hierarchy choreography. [Fluent · Motion](https://fluent2.microsoft.design/motion/)

### Accessibility

Fluent components target WCAG 2.1 AA (this skill uses WCAG 2.2 AA as the current floor). Its accessibility guidance explicitly covers heading hierarchy, keyboard navigation and focus management, 4.5:1 text / 3:1 large text and non-text contrast, reflow at 400% zoom, 200% text zoom, 320px breakpoint, meaningful text, and alt text. [Fluent · Accessibility](https://fluent2.microsoft.design/accessibility/)

Touch baseline: 44×44 on iOS/web touch; 48×48 on Android. [Fluent · Layout](https://fluent2.microsoft.design/layout/)

### Components most relevant to review

- **Dialog:** modal, non-modal, and alert dialog types; use for important actions, not noncritical updates (try toast) or nonblocking context (try popover). [Fluent · Dialog](https://fluent2.microsoft.design/components/web/react/core/dialog/usage)
- **Drawer:** inline (side-by-side) or overlay; overlay drawers are modal by default; avoid multiple overlay drawers. [Fluent · Drawer](https://fluent2.microsoft.design/components/web/react/core/drawer/usage)
- **Toast:** confirmation, progress, and communication toasts; noncritical, timed dismissal after 7 seconds when no action exists. [Fluent · Toast](https://fluent2.microsoft.design/components/web/react/core/toast/usage)
- **Message bar:** status for a surface/product; error and warning message bars must include a button or link to resolve the issue. [Fluent · Message bar](https://fluent2.microsoft.design/components/web/react/core/messagebar/usage)
- **Popover:** small, nonblocking, contextual; no default size limits, so constrain dimensions to avoid covering essential content. [Fluent · Popover](https://fluent2.microsoft.design/components/web/react/core/popover/usage)
- **Nav / Breadcrumb / Tablist:** Nav supports one level of nesting and can be minimized; breadcrumbs are secondary and never replace primary navigation; tabs switch between closely related categories on the same page. [Fluent · Nav](https://fluent2.microsoft.design/components/web/react/core/nav/usage), [Fluent · Breadcrumb](https://fluent2.microsoft.design/components/web/react/core/breadcrumb/usage), [Fluent · Tablist](https://fluent2.microsoft.design/components/web/react/core/tablist/usage)

### Onboarding, wait UX, and content design

- **Onboarding** is relevant, non-distracting, optional, benefit-focused, and coherent; teach at moments of need instead of one upfront tour. [Fluent · Onboarding](https://fluent2.microsoft.design/onboarding/)
- **Wait UX** distinguishes under-one-second waits (no animation), short spinners with `-ing` labels, determinate progress bars for longer known waits, skeletons for content, and progress toasts for long background work. [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/)
- **Content design** starts from audience, goal, and emotion; prefers plain language, short direct sentences, active voice, and present tense. [Fluent · Content design](https://fluent2.microsoft.design/content-design/)

### AI and content engineering

- **Responsible AI:** transparent, set appropriate expectations, prevent overreliance, keep users in control, collect feedback on output. [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/)
- **AI harm taxonomy:** inaccurate, incomplete, biased, inappropriate/unsafe, non-transparent, overreliance. [Fluent · AI harm](https://fluent2.microsoft.design/ai-harm/)
- **AI components:** chat input/suggestions/attachments, chat output/citations/sensitivity/timestamps, Copilot message, prompt starters, system message, ghost text, entity cards. [Fluent components](https://fluent2.microsoft.design/components/web/react/)
- **Content engineering:** defines system/task behavior, output requirements, tone, prompts, interaction behavior, evals, and quality tracking — useful when designing prompts or AI assistance as product surface. [Fluent · Content engineering](https://fluent2.microsoft.design/content-engineering/)

## Best use in this skill

- Borrow **focus management, keyboard/zoom accessibility, Wait UX, onboarding principles, and Responsible AI**.
- Use as primary system for Windows/Microsoft-style desktop productivity work.
- Use its AI harm taxonomy as a review checklist for any AI feature, including DragoNote's.

## Cautions

- Fluent's brand signature (Segoe, Microsoft product colors) and Windows materials (Mica/Acrylic) are not neutral defaults.
- Fluent cites WCAG 2.1 AA in its component docs; this skill applies WCAG 2.2 AA as the current floor.
- Some foundations still describe behaviors (e.g., iOS-specific target sizes) that are platform-specific; resolve with the precedence ladder.
- Content engineering pages are extensive and evolve quickly; for a specific AI product task, read the relevant page on demand.

## Key sources

- [Design principles](https://fluent2.microsoft.design/design-principles/) · [Accessibility](https://fluent2.microsoft.design/accessibility/) · [Layout](https://fluent2.microsoft.design/layout/) · [Typography](https://fluent2.microsoft.design/typography/) · [Motion](https://fluent2.microsoft.design/motion/)
- [Responsible AI](https://fluent2.microsoft.design/responsible-AI/) · [AI harm](https://fluent2.microsoft.design/ai-harm/) · [Wait UX](https://fluent2.microsoft.design/wait-ux/) · [Onboarding](https://fluent2.microsoft.design/onboarding/) · [Content engineering](https://fluent2.microsoft.design/content-engineering/)

Coverage index: `sources/coverage/fluent-2.json`.
