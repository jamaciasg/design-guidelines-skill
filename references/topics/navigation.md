# Navigation, wayfinding, and settings

Navigation answers three questions at every moment: Where am I? What can I do here? How do I get somewhere else without losing my work?

## Choose the navigation model from the information architecture

| Need | Pattern | Notes |
|---|---|---|
| A few equally important top-level destinations | Bottom navigation bar (compact) or navigation rail (medium+) in Material; tab bar or sidebar on Apple platforms | Material: 3–5 destinations for a navigation bar, 3–7 plus optional FAB for a rail; keep destinations stable. [M3 · Navigation bar](https://m3.material.io/components/navigation-bar), [M3 · Navigation rail](https://m3.material.io/components/navigation-rail) |
| Many areas, hierarchy, or collections | Sidebar/side navigation, optionally in a split view | Apple recommends generally no more than two levels of hierarchy in a sidebar; deeper structures use a split view content list. [HIG · Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars) |
| Related categories of the same page | Tabs | Tabs switch between peers on the same page; do not use them as the primary navigation for unrelated areas. [Fluent · Tablist](https://fluent2.microsoft.design/components/web/react/core/tablist/usage), [Atlassian · Tabs](https://atlassian.design/components/tabs/usage) |
| Deep hierarchy on web/desktop | Breadcrumbs as secondary wayfinding | Breadcrumbs supplement, never replace, main navigation. [Fluent · Breadcrumb](https://fluent2.microsoft.design/components/web/react/core/breadcrumb/usage), [Atlassian · Breadcrumbs](https://atlassian.design/components/breadcrumbs/usage) |
| Large content set | Search as a primary entry point with local filters | Make scope explicit; see below. |
| Task-specific options | Inline controls, popovers, or a context panel near the task | Do not send people to a distant Settings page for options that affect the current view. [HIG · Settings](https://developer.apple.com/design/human-interface-guidelines/settings) |

## Navigation principles

1. **Stable landmarks.** Keep primary destinations in the same place and order across screens. Material says navigation-bar destinations should be consistent across app screens; Apple tab bars should remain visible across sections. [M3 · Navigation bar](https://m3.material.io/components/navigation-bar), [HIG · Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
2. **Show current location.** Selection state must be persistent and visually distinct, including in each pane of a split view. [HIG · Split views](https://developer.apple.com/design/human-interface-guidelines/split-views)
3. **Don't hide destinations when content is empty.** Apple says not to disable or hide tab bar buttons when content is unavailable; explain the empty state inside the section. [HIG · Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
4. **Navigation is not an action menu.** Use tabs/rails/sidebars for moving between areas, toolbars and menus for actions in the current area. [HIG · Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
5. **Avoid overflow tabs.** If desktop navigation produces a "More" bucket, rethink the destination count or use a sidebar/adapting tab bar. [HIG · Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
6. **Adapt structure, not identity.** Material's collapsed/expanded navigation rails replace the older navigation drawer at wider sizes in M3 Expressive; whatever pattern you use, keep labels and destinations recognizable across sizes. [M3 · Navigation rail](https://m3.material.io/components/navigation-rail)
7. **Respect depth.** Fluent's Nav supports one level of nesting; deeper hierarchies belong in a Tree or another structure. [Fluent · Nav](https://fluent2.microsoft.design/components/web/react/core/nav/usage)

## System notes

- **Apple HIG:** sidebars can be hidden and customized, with a maximum of about two hierarchy levels; use disclosure controls for long lists; let people hide/show the sidebar with familiar interactions and do not hide it by default. Split views preserve navigation selection across panes. [HIG · Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars), [HIG · Split views](https://developer.apple.com/design/human-interface-guidelines/split-views)
- **Material 3:** navigation bar (compact/medium, 3–5 destinations), navigation rail (medium+; 3–7 destinations), and search are the core patterns. The navigation drawer is no longer recommended after the M3 Expressive update in favor of the expanded navigation rail. [M3 · Navigation bar](https://m3.material.io/components/navigation-bar), [M3 · Navigation rail](https://m3.material.io/components/navigation-rail), [M3 · Navigation drawer](https://m3.material.io/components/navigation-drawer)
- **Fluent 2:** Nav provides persistent, minimizable high-level wayfinding; breadcrumbs provide secondary hierarchy and must be combined with primary navigation. [Fluent · Nav](https://fluent2.microsoft.design/components/web/react/core/nav/usage), [Fluent · Breadcrumb](https://fluent2.microsoft.design/components/web/react/core/breadcrumb/usage)
- **Carbon:** use the UI shell/navigation patterns and product-specific side navigation for large apps; keep 2x grid alignment and clear selected states. [Carbon · UI shell](https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell/guidelines)
- **Atlassian:** the navigation system is the current pattern; the older side navigation is deprecated. Breadcrumbs aid orientation in nested hierarchies. [Atlassian · Navigation system](https://atlassian.design/components/navigation-system/examples), [Atlassian · Side navigation](https://atlassian.design/components/side-navigation/usage), [Atlassian · Breadcrumbs](https://atlassian.design/components/breadcrumbs/usage)

Always check whether a cited component is deprecated or in Early Access on its live page before implementing it.

## Search and filtering

- **Make scope obvious.** State what is being searched (all notebooks, current folder, current document) using placeholder, title, or scope control. [HIG · Searching](https://developer.apple.com/design/human-interface-guidelines/searching)
- **Start filtering as people type when feasible** and rank the most relevant results first. [HIG · Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields)
- **Offer suggestions** (recent items, predicted terms) but make history privacy-sensitive: show a way to clear it or don't surface it publicly. [HIG · Searching](https://developer.apple.com/design/human-interface-guidelines/searching)
- **Separate search from filters.** Search matches text; filters narrow by structured attributes. Show active filters as removable chips/tokens and keep a clear "Clear all".
- **Always design the no-results state.** Explain what was searched, suggest a broader query or clearing filters, and offer the primary recovery action.
- **Do not let search replace coherent navigation.** Fluent explicitly warns that search and pinning are not substitutes for structured navigation. [Fluent · Nav](https://fluent2.microsoft.design/components/web/react/core/nav/usage)
- **Debounce network search but keep local search instant.** Preserve the query and results when navigating back; do not steal focus from the search field while typing.

## Settings and preferences

Apple's Settings guidance generalizes well:

- Provide good defaults; minimize the number of settings. [HIG · Settings](https://developer.apple.com/design/human-interface-guidelines/settings)
- Put general, infrequently changed options in Settings; keep task-specific options in the screen where they apply. [HIG · Settings](https://developer.apple.com/design/human-interface-guidelines/settings)
- Respect system-wide preferences (text size, reduce motion, dark mode, contrast) instead of duplicating them as custom toggles. [HIG · Settings](https://developer.apple.com/design/human-interface-guidelines/settings)
- Ask for setup data only when you cannot detect it; explain why when you must ask.
- Group settings by user goal, not by database schema; use plain labels and a short explanation for unfamiliar options.

## Navigation review checklist

- [ ] The navigation model matches the information architecture and destination count.
- [ ] Current location and selection are obvious in every pane.
- [ ] Primary destinations stay stable across screens; overflow/More is avoided or contains only secondary items.
- [ ] Empty sections remain navigable and explain what to do.
- [ ] Tabs group peer content; breadcrumbs supplement rather than replace navigation.
- [ ] Search scope is visible; no-results and clear-filter recovery exist; history privacy is handled.
- [ ] Task options live near the task; system preferences are respected.
- [ ] Mobile, split-view, and keyboard/assistive navigation all work.
