# Carbon Design System

**Snapshot:** reviewed 2026-12-28 · 306 sitemap URLs indexed (30 foundations, 189 component pages, 10 data-visualization pages, 22 experience/onboarding pages, 36 getting-started, 11 articles, plus tutorials/support/search) · 251 content pages fetched  
**Owner:** IBM Corporation · **Access:** public sitemap + static pages  
**Use for:** data-dense enterprise interfaces, grid and spacing discipline, productive vs expressive modes, theming layers, tables, forms, empty states, onboarding, AI labeling

## Why it matters

Carbon is built for complex, data-heavy product work. Its strongest contributions are a rigorous 2x Grid, an explicit split between productive and expressive typography/motion, a layered theming model, detailed data-table guidance, and well-developed pattern pages for dialogs, notifications, forms, and empty states.

## Core model

- **2x Grid:** an 8px mini unit; fluid grids divide space by twos, fixed grids multiply the mini unit, and hybrid layouts combine both. Alignment to the grid creates rhythm across dense interfaces. [Carbon · 2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview)
- **Spacing:** a scale built from multiples of 2, 4, and 8 for component spacing and layout. [Carbon · Spacing](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview)
- **Typography:** IBM Plex; **productive** type set for dense product surfaces, **expressive** type set for editorial/long-form scanning; headings and body styles have productive/expressive variants. [Carbon · Typography](https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview)
- **Color and theming:** themes use layers — base, layer 01, 02, 03 — with paired background, layer, field, border, and interactive tokens. Contextual tokens let reusable components adapt automatically to their layer; explicit layer tokens require a variant per layer. [Carbon · Color guidelines](https://www.carbondesignsystem.com/building-blocks/foundations/color/guidelines)
- **Motion:** **productive** motion is subtle and efficient for task focus; **expressive** motion is for occasional significant moments. Easing choices include standard, entrance, and exit; choreography uses grid-aligned paths, semantic/spatial consistency, continuity, and staggered entrances. [Carbon · Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview), [Carbon · Choreography](https://www.carbondesignsystem.com/building-blocks/foundations/motion/choreography)

### Motion tokens worth knowing

Carbon publishes static duration tokens for productive/expressive motion: fast (70ms, 110ms), moderate (150ms, 240ms), and slow (400ms, 700ms). It recommends dynamic duration based on size/distance when possible and says micro-interactions should fall within roughly 90–120ms. It also requires static/reduced alternatives for users who cannot handle motion. [Carbon · Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview)

## Signature patterns

### Data tables

Carbon's data table offers five row sizes (extra-small through extra-large), sortable headers, expandable rows, single/multi-select, batch actions, and a toolbar for search/filter/display settings. Toolbar, batch action bar, and pagination heights must match the table density. [Carbon · Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)

Accessibility notes: sortable column headers are reachable by Tab and activated with Space/Enter; `aria-sort` communicates sort state; interactive controls in cells stay in normal tab order; sort indicators remain visible for the sorted column. [Carbon · Data table accessibility](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/accessibility)

### Dialogs and notifications

- Modals are for short, non-frequent tasks or critical information; variants include passive, transactional, and danger (for destructive/irreversible actions). Dialog titles should be brief, action labels should be specific verbs, and dialogs are triggered by the user. [Carbon · Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines), [Carbon · Dialogs pattern](https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs)
- Notifications come in informational, success, warning, and error statuses, delivered inline, as toasts, actionable notifications, or callouts. Notifications should be relevant, timely, and informative; overuse drives users away. [Carbon · Notifications pattern](https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications), [Carbon · Notification](https://www.carbondesignsystem.com/building-blocks/core/components/notification/guidelines)

### Forms and empty states

- Forms: collect only necessary information, group by task sections, keep a logical order, minimize switching input methods, support password managers/browser autofill, and progressively disclose extra inputs. Labels are top-aligned, concise, and never helper text. Mark only the minority convention: `(optional)` when most fields are required, `(required)` when most are optional. [Carbon · Forms](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms)
- Empty states should explain what would be here, why, and the next step; use a positive title, short body, optional illustration, and one primary action. They are opportunities to teach and guide, not dead ends. [Carbon · Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states)

### AI: Carbon for AI

Carbon's AI visual language is explicitly for marking AI-generated/recommended content, not decoration. It emphasizes transparency at each level of the experience, explainability integrated into the workflow, and a consistent AI identity across products. [Carbon · Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai), [Carbon · AI label](https://www.carbondesignsystem.com/building-blocks/core/components/ai-label/guidelines)

### Accessibility and content

Carbon components follow IBM's accessibility checklist based on WCAG AA, Section 508, and European standards. Its accessibility guidance details blind, low-vision, color-blind, motor, deaf/hard-of-hearing, and cognitive user needs. [Carbon · Accessibility](https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/overview)

Contrast baseline: 4.5:1 standard text, 3:1 large text (at least 24px regular/light or 19px semibold), 3:1 UI components; never rely on color alone. Interactive icons need touch targets of 44px or larger. [Carbon · Color accessibility](https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/color), [Carbon · Icons](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines)

Content guidance covers language/grammar, sentence-style capitalization, terminology, punctuation, numbers, and accessible writing. [Carbon · Content](https://www.carbondesignsystem.com/building-blocks/foundations/content)

## Best use in this skill

- Borrow **2x Grid thinking, layered theming, productive/expressive modes, data-table rigor, form conventions, empty states, and AI labeling**.
- Use as primary reference for enterprise desktop/admin tools with high information density.
- Use the productive/expressive vocabulary when designing DragoNote's tool chrome vs content moments, but do not copy IBM Plex, Carbon visual styling, or compact mouse-sized targets onto iPad.

## Cautions

- Carbon is dense by design. Its row sizes, compact controls, and type sets assume pointer/keyboard productivity contexts; touch-first UI must keep 44×44+ targets and comfortable spacing.
- IBM Plex, Carbon blue, and IBM brand patterns are product-specific, not neutral.
- Carbon's tabs include "code", "specifications", and "accessibility" subpages; when checking a rule, use guidelines/accessibility pages rather than generated live-demo labels.
- Carbon's AI styling is brand-specific; borrow the labeling and explainability principles, not the visual treatment.

## Key sources

- [2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview) · [Spacing](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview) · [Typography](https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview) · [Color guidelines](https://www.carbondesignsystem.com/building-blocks/foundations/color/guidelines)
- [Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview) · [Choreography](https://www.carbondesignsystem.com/building-blocks/foundations/motion/choreography) · [Accessibility](https://www.carbondesignsystem.com/building-blocks/foundations/accessibility/overview) · [Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai)
- [Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines) · [Modal](https://www.carbondesignsystem.com/building-blocks/core/components/modal/guidelines) · [Dialogs pattern](https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs) · [Forms](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms) · [Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states)

Coverage index: `sources/coverage/carbon.json`.
