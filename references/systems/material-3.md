# Material Design 3

**Snapshot:** reviewed 2026-12-28 · 386 sitemap URLs indexed (150 components, 72 foundations, 38 styles, 5 develop, 113 blog, 7 articles, 1 overview); 83 grouped content pages fetched · Material content version `2026-12-17_12-20-16`  
**Owner:** Google LLC · **Access:** public sitemap + embedded page-data JSON  
**Use for:** adaptive layouts, color roles and theming, state layers, expressive typography/shape/color, physics-based motion, accessible Android/web components

## Why it matters

Material 3 is Google's open-source design system and the most explicit of the five about tokenized color roles, adaptive breakpoints, canonical pane layouts, and a modern physics-based motion system. M3 Expressive (not "M4") is an evolution of Material 3 — it adds expressive components, motion physics, color/shape/type flexibility, and desktop guidance without deprecating M3.

## Core model

- **Color roles:** 26 standard roles across primary, secondary, tertiary, error, surface, and outline, with `on-` pairs and container roles. Built-in pairs target at least 3:1 contrast; apply colors only in intended pairs/layers. [M3 · Color roles](https://m3.material.io/styles/color/roles)
- **Typography:** 30 type styles — 15 baseline and 15 emphasized — with variable fonts and tokens for font, line height, size, tracking, and weight. [M3 · Typography](https://m3.material.io/styles/typography)
- **Elevation:** distance along the z-axis expressed through tonal surface color or shadow; use few elevation levels and don't change default component elevations casually. [M3 · Elevation](https://m3.material.io/styles/elevation)
- **States:** enabled, disabled, hover, focused, pressed, dragged; state layers are semi-transparent overlays (40dp) inside a 48dp interactive target. [M3 · States](https://m3.material.io/foundations/interaction/states)
- **Layout:** five breakpoints (compact <600dp, medium 600–839dp, expanded 840–1199dp, large 1200–1599dp, extra-large ≥1600dp) and three canonical layouts: feed, list-detail, supporting pane. Layouts move from one pane to two/three as width grows. [M3 · Breakpoints](https://m3.material.io/foundations/layout/breakpoints), [M3 · Canonical layouts](https://m3.material.io/foundations/layout/canonical-examples)
- **Motion:** physics-based motion system with Expressive and Standard schemes; "expressive" is the opinionated default for most situations and hero moments, "standard" is more functional and suited to utilitarian products. The older easing/duration system is no longer maintained for component motion, though legacy values remain useful for transitions. [M3 · Motion physics](https://m3.material.io/styles/motion/overview), [M3 · Easing and duration](https://m3.material.io/styles/motion/easing-and-duration)

## Signature components and patterns

| Area | Material guidance |
|---|---|
| Navigation | Navigation bar (3–5 destinations, compact/medium), navigation rail (3–7 destinations, medium+), expanded/collapsed rails replacing the old drawer; search for query-based navigation. [M3 · Navigation bar](https://m3.material.io/components/navigation-bar), [M3 · Navigation rail](https://m3.material.io/components/navigation-rail), [M3 · Navigation drawer](https://m3.material.io/components/navigation-drawer) |
| Overlays | Basic/full-screen dialogs for a single task and high-risk confirmations; bottom sheets for secondary content at compact/medium widths; standard/modal side sheets for optional supporting content; snackbars non-interruptive, one at a time, one action. [M3 · Dialogs](https://m3.material.io/components/dialogs), [M3 · Bottom sheets](https://m3.material.io/components/bottom-sheets), [M3 · Side sheets](https://m3.material.io/components/side-sheets), [M3 · Snackbar](https://m3.material.io/components/snackbar) |
| Controls | Buttons and icon buttons distinguish size, emphasis, and state; small/extra-small icon buttons must keep a **48×48dp** target even when density is offered. [M3 · Buttons](https://m3.material.io/components/buttons), [M3 · Icon buttons](https://m3.material.io/components/icon-buttons) |
| Text fields | Labels must be visible and not truncated; supporting/error text replaces helper text without shifting layout height; error text names how to fix the most likely error and includes an error icon. [M3 · Text fields](https://m3.material.io/components/text-fields) |
| Toolbars and menus | M3 Expressive adds docked/floating toolbars and vertical menus with rounded shapes, standard/vibrant color styles, and refined submenu motion. [M3 · Toolbars](https://m3.material.io/components/toolbars), [M3 · Menus](https://m3.material.io/components/menus) |
| Transitions | Container transform, forward/backward, lateral, top-level, enter/exit, and skeleton loaders. [M3 · Transitions](https://m3.material.io/styles/motion/transitions) |

## Accessibility and inclusion

- "Accessibility by default" is a core Material value; honor individual adaptation, learn before designing, and treat requirements as starting points. [M3 · Accessibility overview](https://m3.material.io/foundations/overview)
- "Building for all" uses dimensions of experience (age, culture, disability, literacy, geography, technology proficiency, etc.) and co-design to broaden who benefits. [M3 · Building for all](https://m3.material.io/foundations/building-for-all)
- Inputs guidance covers mouse, trackpad, physical keyboard, and stylus; design for multiple input methods. [M3 · Inputs](https://m3.material.io/foundations/interaction/inputs)
- Content design guidance covers alt text, global writing, notifications, style, word choice, grammar, and punctuation. [M3 · Content design](https://m3.material.io/foundations/content-design/overview)

## Best use in this skill

- Borrow the **color-role/tonal model**, **state-layer rigor**, **breakpoint/pane model**, and **physics motion vocabulary**.
- For Android or Material-based web products, use Material as the primary system after WCAG and project constraints.
- For DragoNote, borrow the adaptive pane thinking and state modeling; keep iPadOS behavior and DragoNote tokens as the implementation layer.

## Cautions

- Material is not the default for iPadOS. Its own docs state layout guidance is implemented on Android and applies to web. Do not swap iPad sheet/popover behavior for Material dialogs just because Material documents them well.
- M3 Expressive has many new/updated components (May 2025 onward); check whether a pattern is Expressive, baseline-still-supported, or deprecated for the implementation you use.
- Dynamic color and expressive motion can be inappropriate for brand-controlled or low-power contexts. Treat them as tools, not requirements.
- The sitemap includes 113 blog posts; coverage lists them, but the curated guidance is distilled from the documentation pages.

## Key sources

- [Accessibility overview](https://m3.material.io/foundations/overview) · [Building for all](https://m3.material.io/foundations/building-for-all) · [Inputs](https://m3.material.io/foundations/interaction/inputs) · [States](https://m3.material.io/foundations/interaction/states)
- [Layout overview](https://m3.material.io/foundations/layout/layout-overview) · [Breakpoints](https://m3.material.io/foundations/layout/breakpoints) · [Canonical layouts](https://m3.material.io/foundations/layout/canonical-examples)
- [Color roles](https://m3.material.io/styles/color/roles) · [Typography](https://m3.material.io/styles/typography) · [Motion physics](https://m3.material.io/styles/motion/overview) · [Elevation](https://m3.material.io/styles/elevation)
- [Dialogs](https://m3.material.io/components/dialogs) · [Bottom sheets](https://m3.material.io/components/bottom-sheets) · [Icon buttons](https://m3.material.io/components/icon-buttons) · [Text fields](https://m3.material.io/components/text-fields)

Coverage index: `sources/coverage/material-3.json`.
