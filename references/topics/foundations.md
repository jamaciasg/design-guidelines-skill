# Foundations: color, type, spacing, shape, depth, icons

Visual foundations exist to make hierarchy and state legible — not to decorate. This guide gives the cross-system rules and the points where systems differ.

## Tokens before values

**Consensus.** Define raw values once, then use semantic or role-based tokens in components.

- Material maps 26 color roles to components and tokens; apply colors only in intended pairs/layers. [M3 · Color roles](https://m3.material.io/styles/color/roles)
- Carbon themes use layering and contextual tokens: base, layer 01, layer 02, and layer 03. A component's color tokens should match the layer it sits on. [Carbon · Color guidelines](https://www.carbondesignsystem.com/building-blocks/foundations/color/guidelines)
- Atlassian applies colors through tokens rather than individual shades; spacing and typography are tokenized too. [Atlassian · Color](https://atlassian.design/foundations/color), [Atlassian · Spacing](https://atlassian.design/foundations/spacing)
- Fluent defines global spacing, color, type, and elevation ramps. [Fluent · Design tokens](https://fluent2.microsoft.design/design-tokens/)
- Apple exposes system colors, materials, type styles, and controls that adapt automatically to appearance and accessibility settings. [HIG · Color](https://developer.apple.com/design/human-interface-guidelines/color), [HIG · Typography](https://developer.apple.com/design/human-interface-guidelines/typography)

**Rule:** use the host product's semantic tokens (`surface`, `text-muted`, `danger`, `space.400`) before raw hex values or pixel numbers. Add a component-level token only when a new reusable decision exists.

## Color

### What is consistent

- Color supports hierarchy, status, identity, and grouping. It should not be the only carrier of meaning. [WCAG 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)
- Meet contrast minimums: 4.5:1 normal text, 3:1 large text, 3:1 meaningful non-text/UI boundaries. [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [WCAG 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- Use a small set of semantic roles consistently: background/surface, primary text, secondary text, accent/primary action, danger, warning, success, borders, focus.

### System notes

| System | Model worth borrowing |
|---|---|
| Apple HIG | Use color judiciously to communicate; system colors adapt to light/dark and accessibility settings. Liquid Glass color should preserve legibility over rich content. [HIG · Color](https://developer.apple.com/design/human-interface-guidelines/color) |
| Material 3 | Color roles: primary, secondary, tertiary, error, surface, outline, plus `on-` and `container` pairs. Built-in pairs target at least 3:1 contrast. Dynamic color can derive schemes from user/content sources. [M3 · Color roles](https://m3.material.io/styles/color/roles), [M3 · Dynamic color](https://m3.material.io/styles/color/dynamic) |
| Fluent 2 | Neutral palette grounds surfaces/text; shared palette carries cross-product meaning; brand palette identifies products. Semantic colors must pair with other indicators. [Fluent · Color](https://fluent2.microsoft.design/color/) |
| Carbon | Four layers (base, 01, 02, 03) with paired surface, border, field, and interactive tokens. Do not mix tokens from different layer sets on the same component. [Carbon · Color guidelines](https://www.carbondesignsystem.com/building-blocks/foundations/color/guidelines) |
| Atlassian | Saturated colors carry meaning; neutrals handle surfaces/text; alpha colors adapt to backgrounds and elevation. Apply through tokens. [Atlassian · Color](https://atlassian.design/foundations/color) |

### House rules

- For status, pair color with an icon, label, or shape.
- Do not use a brand accent as a large background unless its text/icon pairing has been contrast-tested.
- Dark mode is a separate set of tokens, not an automatic inversion. Test shadows, images, charts, and disabled states in both modes.
- Never use disabled text as a placeholder for explained unavailable actions; low contrast plus no explanation is a dead end.

## Typography

### Hierarchy, not decoration

Use a small number of roles (display, title, heading, body, label, caption, mono/data) and rely on size, weight, spacing, and position consistently. Apple recommends supporting larger text sizes — ideally at least 200% — and using Dynamic Type where available. [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)

| System | Type facts worth knowing |
|---|---|
| Apple HIG | System fonts and Dynamic Type; iOS/iPadOS default 17pt, minimum 11pt for custom text styles. Respect accessibility text sizes. [HIG · Typography](https://developer.apple.com/design/human-interface-guidelines/typography), [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) |
| Material 3 | 30 type styles: 15 baseline and 15 emphasized; use variable fonts and type tokens for expression without breaking roles. [M3 · Typography](https://m3.material.io/styles/typography) |
| Fluent 2 | Segoe-first ramp that switches to native platform fonts; web Body 1 is 14px/20px, Caption is 10–12px, display sizes step up to 68px. [Fluent · Typography](https://fluent2.microsoft.design/typography/) |
| Carbon | IBM Plex; productive type set for dense product surfaces, expressive set for editorial/marketing and long-form scanning; base scale starts at 12px. [Carbon · Typography](https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview) |
| Atlassian | Atlassian Sans and Atlassian Mono for app experiences; prioritize readability, visual harmony, and user context. [Atlassian · Typography](https://atlassian.design/foundations/typography) |

### House rules

- Body text is at least 16px for reading surfaces where the host system allows it (DragoNote's web/WebKit UI); dense tool chrome may use smaller roles only if contrast and zoom remain intact. (House recommendation.)
- Avoid all-caps for long labels; reserve it for short overlines or compact tabular headers with adequate letter spacing.
- Use tabular numerals for counts, timers, sync metadata, and table columns that change.
- Let text wrap and containers grow. Test 200% text zoom with long labels; fixed heights are a common failure.
- Use one typeface family for UI unless the product's design system defines a pairing.

## Spacing, grids, and density

**Consensus.** A constrained spacing scale creates rhythm and makes relatedness visible. Space is a grouping tool; you often do not need dividers.

- Fluent: 4px base with intentional exceptions (2, 6, 10) and a global spacing ramp. [Fluent · Layout](https://fluent2.microsoft.design/layout/)
- Carbon: spacing in multiples of 2, 4, and 8; 2x Grid's mini unit is 8px. [Carbon · Spacing](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview), [Carbon · 2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview)
- Atlassian: 8px base unit with space tokens from 0 to 80px. [Atlassian · Spacing](https://atlassian.design/foundations/spacing)
- Material: spacing tokens and adaptive layout grids; density should be a deliberate choice, not squeezed into touch targets. [M3 · Spacing](https://m3.material.io/styles/spacing/overview), [M3 · Grids and spacing](https://m3.material.io/foundations/layout/grids-spacing/overview)
- Apple: use layout margins and safe areas; let content adapt across sizes, orientations, and multitasking. [HIG · Layout](https://developer.apple.com/design/human-interface-guidelines/layout)

**House rules**

- Pick one spacing base for the host product (4px or 8px) and stick to its scale; do not mix scales ad hoc.
- Increase spacing between groups before adding a divider.
- Keep touch targets at least 44×44 even when the visible glyph/control is smaller; use padding or an expanded hit area.
- Density is for repeated, pointer/keyboard-heavy expert work. Do not shrink touch chrome to fit more controls.

## Shape, elevation, and materials

- **Material 3:** elevation is distance along the z-axis; express it with tonal surface or shadow, avoid changing default component elevation, and use a small number of levels. [M3 · Elevation](https://m3.material.io/styles/elevation)
- **Fluent 2:** elevation combines sharp key shadows and soft ambient shadows; solid material is default, Acrylic is for transient light-dismiss surfaces such as popovers and menus, Mica for persistent window backgrounds. [Fluent · Elevation](https://fluent2.microsoft.design/elevation/), [Fluent · Material](https://fluent2.microsoft.design/material/)
- **Apple HIG:** Liquid Glass is a functional layer for controls and navigation over content — not a content-layer decoration — and should be used sparingly; standard materials belong to the content layer. [HIG · Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
- **House rule:** every elevation or translucency layer must answer "what is above what, and why?" Use platform-native materials when available. Always verify text contrast over the busiest and lightest/darkest real content, with increased contrast and reduced transparency.

## Icons

- Use a single icon family per product. Apple points to SF Symbols and familiar standard icons; Fluent has system/product/file collections; Carbon and Material publish icon libraries. [HIG · SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols), [Fluent · Iconography](https://fluent2.microsoft.design/iconography/), [Carbon · Icons](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines)
- Icons that represent a standard action (share, search, close, delete) should use the familiar metaphor. Unfamiliar icons need a visible label or tooltip.
- Icon-only controls require an accessible name and a hit region that meets the touch baseline; Carbon explicitly sets interactive icon targets at 44px or larger. [Carbon · Icons](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines)
- Do not mix filled, outlined, and duotone styles in the same toolbar unless the style difference communicates state (for example, selected vs unselected).

## Foundation review checklist

- [ ] Semantic tokens are used for color, type, spacing, radius, and elevation.
- [ ] Text and meaningful non-text contrast meet 4.5:1 / 3:1 in every theme.
- [ ] Status never relies on color alone.
- [ ] Type roles are limited and consistent; body text is readable and scales without clipping.
- [ ] Spacing follows one scale; grouping is understandable without decorative lines.
- [ ] Elevation/material layers have a functional reason and survive reduced transparency/high contrast.
- [ ] Icons come from one family, have accessible names, and meet target sizes.
