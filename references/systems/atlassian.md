# Atlassian Design System

**Snapshot:** reviewed 2026-12-28 · 372 pages indexed via navigation crawl (32 foundations, 313 component/subpage URLs, 12 Rovo UI pages, 10 getting-started, 1 each amp/design-system/overview/release-phases/tools)  
**Owner:** Atlassian Pty Ltd · **Access:** public documentation site crawled from navigation  
**Use for:** collaboration and team workflows, navigation and messaging hierarchy, token systems, accessible content, AI/agent interaction guidelines

## License note (important)

Atlassian's license permits use of the ADS and its documentation under a limited license and restricts modifying, adapting, or redistributing it. Treat this digest as **reference-only**, link to official pages, and do not copy or adapt ADS text, assets, or components into this repository or the host product. [Atlassian · License](https://atlassian.design/license)

## Why it matters

Atlassian designs for team collaboration at scale: dense navigation, nested work items, frequent status messaging, and mixed human/agent workflows. Its current material adds a strong AI interaction framework (Rovo UI) and a clear messaging hierarchy (banner → section message → inline message → flag).

## Core model

- **Tokens first:** color, spacing, typography, elevation, motion, and radius are tokenized; choose tokens by meaning rather than raw values. [Atlassian · Tokens](https://atlassian.design/foundations/tokens)
- **Spacing:** 8px base unit, tokens from 0 to 80px; spacing scale is the main tool for layout rhythm. [Atlassian · Spacing](https://atlassian.design/foundations/spacing)
- **Grid:** responsive breakpoints from 320px mobile through 1768px+ desktop; 2 columns on mobile, 6 on tablet, 12 on desktop, with 12px/16px gutters and 16px/32px margins. [Atlassian · Grid](https://atlassian.design/foundations/grid)
- **Color:** saturated colors carry meaning, neutrals handle most backgrounds/text, alpha colors adapt to backgrounds and elevation; apply through tokens. [Atlassian · Color](https://atlassian.design/foundations/color)
- **Typography:** Atlassian Sans and Atlassian Mono for app experiences; priorities are readability, visual harmony, and contextual flexibility. [Atlassian · Typography](https://atlassian.design/foundations/typography)
- **Motion:** human, clarity, accessible, performant; reduced-motion settings are honored. Motion tokens are in Early Access — verify current availability before depending on them. [Atlassian · Motion](https://atlassian.design/foundations/motion)

## Messaging hierarchy

Atlassian offers a well-differentiated set of surfaces:

| Component | Use for | Persistence/behavior |
|---|---|---|
| **Banner** | Critical site-wide loss of data, functionality, or important information | One at a time, not dismissible, persists until no longer needed; pushes content down. [Atlassian · Banner](https://atlassian.design/components/banner/usage) |
| **Section message** | Important information for a section, including connectivity/auth issues, destructive consequences, or required action | Persistent; may disappear when the person resolves the situation. [Atlassian · Section message](https://atlassian.design/components/section-message/usage) |
| **Inline message** | In-context details/status next to the relevant item | Popup expands on trigger; keep under five lines; avoid truncation. [Atlassian · Inline message](https://atlassian.design/components/inline-message/usage) |
| **Flag** | Event-driven confirmations, alerts, acknowledgments | Default flags are dismissible; bold flags are persistent for success/loading/warning/error and can expand/collapse. [Atlassian · Flag](https://atlassian.design/components/flag/usage) |
| **Modal dialog** | Immediate task or critical information requiring response | Blocking; must have an accessible title; focus order and dismissal (close button, Esc, blanket click, optional Cancel/Close) are specified. [Atlassian · Modal dialog](https://atlassian.design/components/modal-dialog/usage) |
| **Empty state** | No data/no results | Optional illustration, concise title, description, optional primary/secondary actions; accessible alt text handling. [Atlassian · Empty state](https://atlassian.design/components/empty-state/usage) |

### Navigation and content

- **Navigation system** is the current navigation approach; **side navigation** is deprecated. **Drawer** usage guidance says it is planned for deprecation in favor of Modal. Always check the live page before choosing these components. [Atlassian · Navigation system](https://atlassian.design/components/navigation-system/examples), [Atlassian · Side navigation](https://atlassian.design/components/side-navigation/usage), [Atlassian · Drawer](https://atlassian.design/components/drawer/usage)
- **Breadcrumbs** support orientation in nested hierarchies but do not replace primary navigation. [Atlassian · Breadcrumbs](https://atlassian.design/components/breadcrumbs/usage)
- **Tabs** organize related content on the same page. [Atlassian · Tabs](https://atlassian.design/components/tabs/usage)
- **Content and accessibility:** aim for plain language around a 12–14-year reading level, consistent patterns, inclusive writing, and clear error/success/warning/information messages. [Atlassian · Accessibility](https://atlassian.design/foundations/accessibility), [Atlassian · Designing messages](https://atlassian.design/foundations/content/designing-messages)

## Rovo UI and AI interaction guidelines

Atlassian's Rovo UI defines an AI expression that is integrated into the work surface rather than a separate visual world. Its Rovo UI principles: integrated not segregated, earned expression (AI visual expression scales with need), motion with intent, color as signal (not whole surfaces), sentient/responsive, and familiar through consistency. [Atlassian · About Rovo UI](https://atlassian.design/rovo-ui/about-rovo-ui)

Its AI interaction guidelines add concrete product expectations:

- Create proactive workflows but know when to check first.
- Keep the flow state; don't make people babysit an agent; work should resume across surfaces/devices.
- Make content and form dynamic and editable.
- Make it easy to "pop the hood": show work during and after, explain what needs attention, keep a record across surfaces.
- Promote collective intelligence and make clear who did what (people, agents, tools; acting on whose behalf).
- Build on the real system (real components, tokens, and team data).
- Accelerate responsibly: show when AI is acting and for whom, let people adjust autonomy, allow direction changes, and apply independent quality checks. [Atlassian · AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines)

## Best use in this skill

- Borrow the **messaging hierarchy** (choose the right surface for severity), **plain-language content standards**, **token discipline**, and **AI actor/agency guidelines**.
- Useful for collaboration surfaces, notifications, and agent workflows in any product.
- Do not import ADS visual styling into DragoNote or reuse ADS text; link to official pages and synthesize the principle.

## Cautions

- License restrictions on adaptation/redistribution; reference-only.
- Some pages lag product changes (deprecation notices on Drawer/Side navigation; Early Access motion tokens). Check live status.
- Crawl coverage includes code/changelog/example subpages; curated guidance comes from usage, foundations, accessibility, and AI pages.
- Atlassian's spacing/typography specifics are optimized for web app suites; touch ergonomics still follow the target platform (iPadOS).

## Key sources

- [Accessibility](https://atlassian.design/foundations/accessibility) · [Spacing](https://atlassian.design/foundations/spacing) · [Grid](https://atlassian.design/foundations/grid) · [Color](https://atlassian.design/foundations/color) · [Motion](https://atlassian.design/foundations/motion)
- [Banner](https://atlassian.design/components/banner/usage) · [Section message](https://atlassian.design/components/section-message/usage) · [Inline message](https://atlassian.design/components/inline-message/usage) · [Flag](https://atlassian.design/components/flag/usage) · [Modal dialog](https://atlassian.design/components/modal-dialog/usage) · [Empty state](https://atlassian.design/components/empty-state/usage)
- [Rovo UI](https://atlassian.design/rovo-ui/about-rovo-ui) · [AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines)

Coverage index: `sources/coverage/atlassian.json`.
