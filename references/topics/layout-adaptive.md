# Layout and adaptive design

Design for the space available, the input at hand, and the task — not for a single device mockup.

## Core model

**Consensus.** Apply the same content model across sizes, then decide what to reveal, divide, resize, reposition, or swap as space changes.

- Material uses five window breakpoints and recommends starting from a canonical layout: feed, list-detail, or supporting pane. [M3 · Breakpoints](https://m3.material.io/foundations/layout/breakpoints), [M3 · Canonical layouts](https://m3.material.io/foundations/layout/canonical-examples)
- Apple expects layouts to adapt across display sizes, orientations, and multitasking configurations. On iPadOS, split views can have two or three vertical panes and must account for narrow, compact, and intermediate window widths. [HIG · Layout](https://developer.apple.com/design/human-interface-guidelines/layout), [HIG · Split views](https://developer.apple.com/design/human-interface-guidelines/split-views)
- Fluent uses a responsive grid and notes that fixed, stretch, and hybrid grid behaviors suit different content. [Fluent · Layout](https://fluent2.microsoft.design/layout/)
- Carbon's 2x Grid is built from an 8px mini unit, with fluid, fixed, and hybrid layouts. [Carbon · 2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview)
- Atlassian's grid changes columns, gutters, and margins at defined breakpoints. [Atlassian · Grid](https://atlassian.design/foundations/grid)

## Breakpoint references (not universal constants)

| System | Breakpoints |
|---|---|
| Material 3 | Compact <600dp; Medium 600–839dp; Expanded 840–1199dp; Large 1200–1599dp; Extra-large ≥1600dp. Layouts typically move from one pane to two or three panes as width grows. [M3 · Breakpoints](https://m3.material.io/foundations/layout/breakpoints) |
| Fluent 2 | Web size classes: small 320–479px, medium 480–639px, large 640–1023px, x-large 1024–1365px, xx-large 1366–1919px, xxx-large ≥1920px. [Fluent · Layout](https://fluent2.microsoft.design/layout/) |
| Atlassian | Mobile xxs 320–479px; tablet xs 480–767px / s 768–1023px; desktop m 1024–1439px / l 1440–1767px / xl 1768px+ with 2, 6, or 12 columns. [Atlassian · Grid](https://atlassian.design/foundations/grid) |
| Apple HIG | Uses size classes, orientation, and window size rather than a single public breakpoint table. Design and test at compact, regular, and intermediate widths. [HIG · Layout](https://developer.apple.com/design/human-interface-guidelines/layout) |

Use the host product's breakpoints if it has them. If not, adopt one system's scale and document why.

## Choosing a pane model

| Model | Use when | Compact behavior | Watch for |
|---|---|---|---|
| **Single pane** | One focused task; navigation is shallow | Default | Hiding necessary context behind repeated back navigation |
| **List-detail** | Browsing items and inspecting one at a time (notes, mail, files) | List → detail; detail replaces list or pushes | Selection state must persist when resizing back to wide |
| **Supporting pane** | Primary work plus optional inspector, reference, or properties | Inspector becomes a sheet/popover/tab | Keep the primary surface usable; pane must not obscure the canvas unexpectedly |
| **Feed** | Browsing cards/visual content | Single column or stacked cards | Card density and reading order at larger widths |
| **Multi-pane workspace** | Editing with persistent navigation and tools (DragoNote-style studio) | Collapse sidebar/inspector to drawers or sheets; preserve task | Pane bounds, focus, and floating surfaces after resizes or toggles |

Sources: [M3 · Canonical layouts](https://m3.material.io/foundations/layout/canonical-examples), [HIG · Split views](https://developer.apple.com/design/human-interface-guidelines/split-views), [HIG · Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars).

## Adaptive rules that hold across systems

1. **Design mobile-first content order.** The DOM/reading order should make sense when panes stack; do not rely on visual repositioning to fix a broken order.
2. **Persist selection and workspace state.** When width changes, the selected item, scroll position, expanded sections, and unsaved work should survive. Apple expects apps to save and restore context around multitasking; tasks should continue when the person switches away. [HIG · Multitasking](https://developer.apple.com/design/human-interface-guidelines/multitasking)
3. **Keep navigation landmarks stable.** Do not move primary actions between top, bottom, and side solely because a breakpoint changed unless the platform pattern requires it (for example, navigation rail to drawer).
4. **Reveal, don't cram.** When width shrinks, prioritize the primary task and move secondary controls into menus, sheets, or an overflow surface with a visible trigger. Never hide essential actions behind hover.
5. **Respect safe areas and system UI.** Account for status bars, home indicators, toolbars, keyboards, and display cutouts. In iPad Split View and Stage Manager, the app may be resized to narrow widths; test those, not just full-screen landscape.
6. **Test with the keyboard shown.** On iPad, the software keyboard can cover bottom controls; ensure focused fields and primary actions remain reachable.
7. **Support both orientations** unless the task truly requires one. WCAG requires orientation flexibility unless essential. [WCAG 1.3.4](https://www.w3.org/WAI/WCAG22/Understanding/orientation.html)
8. **Mirror for RTL.** Material and Apple both document right-to-left layouts; mirror navigation, progress, and directional icons, but not universal symbols, media controls, or clocks. [M3 · Bidirectionality](https://m3.material.io/foundations/layout/bidirectionality-rtl), [HIG · Right to left](https://developer.apple.com/design/human-interface-guidelines/right-to-left)

## Floating surfaces and pane awareness

Floating toolbars, popovers, and bubbles must belong to a pane, not just the viewport.

- Anchor popovers to their trigger and keep them within the visible bounds of the owning pane. [HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)
- When a sidebar toggles, a split divider moves, the window resizes, or the keyboard appears, recompute pane bounds and reposition floating UI. DragoNote exposes this via its layout-shift event; see `references/profiles/dragonote.md`.
- Do not let a popover cover its trigger or essential content. If the pane is too narrow for a popover, switch to a sheet or inline panel.

## Density

- **Default:** comfortable spacing for touch.
- **Dense:** for pointer/keyboard expert surfaces, tables, or multi-pane desktop tools. Carbon, Fluent, and Atlassian document compact controls; Material warns that density must not push targets below 48dp. [M3 · Icon buttons](https://m3.material.io/components/icon-buttons)
- **Touch floor:** 44×44 CSS px/pt minimum (48×48 for Material/Android). Density changes padding and row height; it must not shrink the hit region below the baseline.
- **Transition:** when the same app adapts from touch to pointer, prefer keeping comfortable targets and adding keyboard shortcuts rather than jumping to a cramped layout.

## Layout review checklist

- [ ] The content model works at compact, medium, and expanded widths/pane sizes.
- [ ] Selection, scroll, and draft state survive resize and pane toggles.
- [ ] Primary navigation and landmarks remain stable; secondary actions move to accessible overflow surfaces.
- [ ] Split-view/narrow-window behavior is defined, not just full-screen tablet landscape.
- [ ] Floating elements stay inside their pane and respond to layout changes.
- [ ] No horizontal scrolling at 320px/400% zoom except for inherently two-dimensional content.
- [ ] Touch targets remain at least 44×44 where touch is possible.
- [ ] RTL, safe areas, keyboard, and orientation are covered.
