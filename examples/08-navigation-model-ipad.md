# Example 08 — Navigation model for an iPad-first notes app

**Teaching example.** Hypothetical navigation exercise for a new notes app; it is not a description of DragoNote's current navigation.

## Input

> We're building a new iPad-first notes app (notebooks with folders, search, recent, and a capture action) that will also run on desktop web, including narrow browser windows. What navigation model should we use? Compare sidebar, tab bar, segmented control, and push navigation. Cover compact vs regular widths and Split View, state restoration, deep links, titles/back behavior, and keyboard.

## Output

# Navigation model — comparison and decision

## Short answer

Use an **adaptive split-view model**: a **sidebar** at pane widths ≥600pt (containing destinations plus a two-level notebook/folder tree), a **3-item bottom tab bar** (Notebooks, Recent, Search) in compact width (<600pt), and **push navigation** inside each tab stack. **Capture is an action, not a destination:** a persistent **New note** toolbar button. **Segmented controls** stay inside a screen for peer views (for example list/grid or note/outline), never for app-level navigation.

| Pane width (container, not device) | Layout | Primary navigation | Content behavior |
|---|---|---|---|
| Compact <600pt (Split View narrow pane, narrow web) | One pane | Bottom tab bar: Notebooks · Recent · Search | Push stack per tab: folder/notebook list → note list → note |
| Medium 600–1023pt (iPad portrait full screen, half split) | Two panes | Sidebar (default visible) | Sidebar selects destination/folder; list and editor share column 2 via push |
| Expanded ≥1024pt (iPad landscape, wide desktop web) | Three panes | Sidebar | Sidebar → note list → editor, each independently scrollable |

**Evidence:** HIG (sidebars, tab bars, split views, multitasking) + M3 (breakpoints, navigation bar/rail, list-detail) + cross-system consensus; WCAG 2.2 AA as floor. **Confidence:** high; open question: whether Settings deserves a 4th destination later.

## Comparison

| Pattern | Best for | Strengths | Breaks when | Verdict |
|---|---|---|---|---|
| **Sidebar** | Hierarchical collections and many areas at regular width | Shows destinations and notebook/folder tree at once; standard iPad split-view column; persistent selection across panes [HIG · Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars), [HIG · Split views](https://developer.apple.com/design/human-interface-guidelines/split-views) | Compact width: eats the whole screen; more than ~2 hierarchy levels gets cramped | Primary navigation at ≥600pt |
| **Tab bar** | 3–5 equally important top-level sections on compact screens | Always-visible landmarks; one tap between sections; respects safe areas [HIG · Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars), [M3 · Navigation bar](https://m3.material.io/components/navigation-bar/overview) | Doesn't scale to folder trees; too wide on desktop; wrong place for actions | Compact-width top level only; hides when sidebar appears |
| **Segmented control** | Switching peer views/modes on the same screen (list vs grid; note vs outline) | Clear mutually exclusive state, visible options [HIG · Segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls), [M3 · Segmented buttons](https://m3.material.io/components/segmented-buttons/overview) | Labels are short; cannot hold hierarchy or 3+ app areas with badges; doesn't replace navigation | Inside screens only (e.g., Notes / Grid in a notebook header) |
| **Push navigation** | Drilling from list to detail on compact width, and to editor within the middle column at medium | Familiar back stack, preserves context, system swipe-back [HIG · Navigation and search](https://developer.apple.com/design/human-interface-guidelines/navigation-and-search) | In wide three-pane layout, push hides the list and wastes space | Compact: per-tab stack. Medium: within column 2. Expanded: not used between list and editor |

Additional cross-system support: Material replaces compact navigation bars with a rail at medium+ and uses the list-detail canonical layout, so adapting the pattern to width is standard. [M3 · Navigation rail](https://m3.material.io/components/navigation-rail/overview), [M3 · List-detail](https://m3.material.io/foundations/layout/canonical-examples/list-detail) Fluent's Nav supports one level of nesting; deeper hierarchies belong in a tree. [Fluent · Nav](https://fluent2.microsoft.design/components/web/react/core/nav/usage) Atlassian's navigation system is the current pattern (its older side navigation is deprecated), with breadcrumbs as secondary wayfinding. [Atlassian · Navigation system](https://atlassian.design/components/navigation-system/examples), [Atlassian · Breadcrumbs](https://atlassian.design/components/breadcrumbs/usage)

## Architecture

- **Top-level destinations (3):** **Notebooks**, **Recent**, **Search**. Three keeps the compact tab bar uncrowded and matches Material's 3–5 guidance; Apple warns against overflow "More" tabs. [HIG · Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars), [M3 · Navigation bar](https://m3.material.io/components/navigation-bar/overview)
- **Notebooks:** sidebar tree shows notebooks plus their first-level folders; deeper folders open as rows in the content list with a "back" to the parent folder (Apple keeps sidebars to about two hierarchy levels). On desktop web/expanded, a breadcrumb in the content header ("Biology 201 / Unit 2 / Week 3") supplements the sidebar. [HIG · Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars), [Atlassian · Breadcrumbs](https://atlassian.design/components/breadcrumbs/usage)
- **Recent:** reverse-chronological notes grouped by Today / Yesterday / Previous 7 days; each row shows title + notebook path. An empty Recent explains that opened notes appear here.
- **Search:** a destination with a focused search field, visible scope control (**All notes** / **This notebook**), filters, and a no-results state. The note list also offers a scoped "Search in Biology 201" field; scope is always stated. Recent searches are clearable. [HIG · Searching](https://developer.apple.com/design/human-interface-guidelines/searching), [HIG · Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields)
- **Capture:** **New note** (`square.and.pencil`, accessible label "New note") in the top trailing toolbar at every width. Tap creates a note in the selected notebook/folder (or "Quick notes" if none) and opens the editor immediately. Additional capture types (Scan document, Import file, New ink page) live in the note-list "+" menu and the editor's attachment control. Never a tab: tabs are for places, not actions. [HIG · Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
- **Settings:** gear/avatar at the bottom of the sidebar (regular width) and in the Notebooks root toolbar (compact). Task-specific options stay near their task; system text size, reduce motion, and dark mode are obeyed rather than duplicated. [HIG · Settings](https://developer.apple.com/design/human-interface-guidelines/settings)

## Width changes and Split View

- **Container queries / pane bounds, not user-agent detection.** The same app in Split View narrows to <600pt and must switch to the tab bar layout; rotating back restores the three-pane layout without losing place. [HIG · Layout](https://developer.apple.com/design/human-interface-guidelines/layout), [HIG · Multitasking](https://developer.apple.com/design/human-interface-guidelines/multitasking)
- **Logical stack is the source of truth.** Compact state `[Notebooks → Biology 201 → Lecture 4]` maps at expanded width to sidebar selection Biology 201, note list scrolled to Lecture 4, editor showing Lecture 4. Shrinking again rebuilds the stack so Back returns to Biology 201.
- **Sidebar defaults:** shown by default at ≥600pt; the user can hide it and that choice persists per window. Never hide it by default. Sidebar 260–320pt, note list 300–360pt, editor takes the rest; persisted divider position. [HIG · Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars)
- **Medium-width editing:** the editor pushes into column 2 with a back button labelled with the list's title; the sidebar remains visible. In expanded width, selecting a note swaps the editor in place with no back chrome; the list keeps selection and scroll.
- **Empty panes:** an empty editor pane says "Select a note or create a new one" with a **New note** action; empty notebook/folder lists explain what to do. Never hide or disable destinations because content is empty. [HIG · Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)

## State restoration

Persist per **scene/window** (iPad multitasking can host multiple windows) [HIG · Multitasking](https://developer.apple.com/design/human-interface-guidelines/multitasking):

- selected destination and notebook/folder; sidebar visibility and width;
- note list sort, active filters, scroll offset; open note ID; editor scroll and unsaved draft;
- search query, scope, and scroll position when Search is active.

Rules:
- Restore only durable context, never transient surfaces (open sheets, menus, popovers) over a fresh launch.
- If the restored note was deleted, open the nearest surviving parent and explain: "That note was deleted, so we opened Biology 201." Deleted folder falls back to its notebook; missing search state opens an empty Search field.
- Window resize and Stage Manager changes preserve selection, scroll, and open note; they never reset navigation to root.
- Restoring a loading sync state shows the local copy immediately; sync status is honest ("Saved on this device · Waiting to sync").

## Deep links

| Route | Destination | Wide behavior | Compact behavior |
|---|---|---|---|
| `/notebooks/:notebookId` | Notebook note list | Select notebook in sidebar; list + editor empty state | Tab Notebooks, push notebook list |
| `/notebooks/:notebookId/folders/:folderId` | Folder in notebook | Select notebook, folder in content list; breadcrumb updated | Push folder list inside Notebooks stack |
| `/notes/:noteId` | Note editor | Load editor; highlight note in list; sidebar shows its notebook | Push stack `[Notebooks → notebook → note]` so Back works |
| `/search?q=...&scope=...` | Search results | Select Search in sidebar with query/scope applied | Tab Search with query filled and results shown |
| `/recent` | Recent list | Select Recent | Tab Recent |

- Unknown or deleted IDs show a specific in-app state ("This note isn't available. It may have been deleted.") with **Go to Notebooks** and **Recent** actions — not a blank pane, a generic 404, or a silent redirect home.
- Local-first: resolve links against local storage first; if a synced record is still downloading, show loading then retry/error, never flash "not found".
- Desktop web: the URL reflects destination/note/folder/search; browser Back/Forward follows navigation history; sidebar expand/collapse and pane focus changes do not create history entries. Opening a link in a new tab restores the same note and pane layout.
- On iPad, Universal Links/custom scheme route through the same resolver. Never encode arbitrary actions (delete, capture) in a link.

## Titles and back behavior

- **Titles:** top-level screens use large titles ("Notebooks", "Recent", "Search") that collapse to inline on scroll; pushed screens use inline titles (folder/notebook name, note title, "Untitled note" when blank). Long titles truncate in the bar but keep the full text in the accessible label. [HIG · Navigation and search](https://developer.apple.com/design/human-interface-guidelines/navigation-and-search)
- **Back button label = previous screen's title** ("Biology 201", "Search results"), not "Back"; use the native back chevron and let the edge-swipe gesture work where it doesn't collide with canvas drawing. Tapping the active tab again pops that tab to its root (iOS convention; house recommendation).
- **Back always preserves context:** returning from a note restores list scroll, selection, filters, and sort; returning from a note opened via Search restores the query and results. Autosave means Back never prompts about unsaved changes; a failed save shows a persistent inline status instead.
- **Nested folders:** Back moves one folder level; the breadcrumb on desktop web shows the full path and lets people jump up without replacing the sidebar.

## Keyboard and assistive technology

- Shortcuts: `⌘1` Notebooks, `⌘2` Recent, `⌘3` Search, `⌘N` New note, `⌘F` Search (focus field), `⌥⌘S` toggle sidebar, `⌘[` / `⌘]` back/forward, `Esc` clear search or dismiss field. List them in menus/help, not hover-only tooltips. [HIG · Keyboards](https://developer.apple.com/design/human-interface-guidelines/keyboards)
- Sidebar tree: Up/Down moves, Left/Right collapses/expands folders, Enter opens, typing selects. Tab order goes sidebar → note list → editor, with visible high-contrast focus rings.
- Landmarks: `<nav aria-label="Primary">` for the sidebar/tab bar, labelled regions/headings for note list and editor. Compact pushes move focus to the new screen's heading; the tab bar marks the active item with `aria-current="page"`. [WCAG 2.4.3](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)
- Touch: every tab, sidebar row, toolbar button, and disclosure control ≥44×44pt (DragoNote baseline; HIG minimum). Tab bar respects the home indicator safe area; labels stay visible (icon + text), selected state uses weight/shape + color. [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- Text scaling: sidebar rows and tab labels honor Dynamic Type/large text without clipping; row heights grow rather than truncate names. Reduced Motion swaps the push slide for a crossfade/instant transition. RTL mirrors the sidebar side, chevrons, and push direction.

## Why this answer follows the skill

- **Diagnose first:** the answer is driven by information architecture (hierarchy + 3 destinations), platform (iPad-first, Split View, desktop web), inputs (touch, Pencil, keyboard), and the capture action's nature.
- **Precedence ladder:** accessibility floor (focus order, 44pt targets, labels, no gesture-only back) → iPad HIG conventions (sidebar in regular width, tab bar in compact, native push/back, multitasking restoration) → host invariants (44pt, no browser dialogs, save state) → Material/Fluent/Atlassian consensus borrowed for behavior (adaptive rail, list-detail, breadcrumbs), not styling.
- **Only one path recommended, with a tradeoff:** tab bar → sidebar as width crosses 600pt changes the chrome, which is the platform-expected adaptation; it costs a small visual transition but keeps primary destinations visible at both sizes.
- **Behavior specified, not just layout:** restoration, deep-link fallbacks, back semantics, empty tabs, keyboard, and resize behavior are all defined.

## Acceptance checks

- [ ] At <600pt the app shows a 3-item tab bar and one-pane push stacks; at ≥600pt a sidebar replaces it; crossing the boundary mid-task preserves selection, scroll, and open note.
- [ ] Sidebar is visible by default at regular width, never more than two levels deep, and deeper folders navigate via content list/breadcrumb.
- [ ] Capture is a toolbar action at every width, creates a note in the selected notebook/folder (or Quick notes), and never appears as a tab.
- [ ] Segmented controls are used only for peer views within a screen.
- [ ] Relaunch and multitasking restore destination, folder, list filters/scroll, open note, and draft; deleted targets fall back with an explanatory message.
- [ ] Deep links open the right note/folder/search in the correct pane; invalid IDs show the "isn't available" state with recovery actions; desktop browser Back/Forward behaves.
- [ ] Back button names the parent screen; Back never prompts for unsaved changes; returning from Search restores query/results.
- [ ] All keyboard shortcuts work; sidebar tree arrows, focus order, visible focus, and VoiceOver announcements pass.
- [ ] Tabs remain visible when a section is empty and show an actionable empty state inside.
- [ ] Targets ≥44×44pt; Dynamic Type, Reduce Motion, and RTL behave as specified.

## Manual / device checks

- [ ] On iPad: run Split View at narrow, half, and full widths while a note is open; rotate and drag the divider across both breakpoints; confirm no state loss.
- [ ] Deep-link to a note from another app while offline and again after deleting that note locally.
- [ ] VoiceOver pass across tab bar, sidebar tree, push navigation, and resize transitions.
- [ ] Full-keyboard navigation on iPad with hardware keyboard and on desktop web (including browser Back/Forward).

## Sources

- [HIG · Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars) · [HIG · Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars) · [HIG · Segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls) · [HIG · Split views](https://developer.apple.com/design/human-interface-guidelines/split-views) · [HIG · Navigation and search](https://developer.apple.com/design/human-interface-guidelines/navigation-and-search) · [HIG · Searching](https://developer.apple.com/design/human-interface-guidelines/searching) · [HIG · Multitasking](https://developer.apple.com/design/human-interface-guidelines/multitasking)
- [M3 · Breakpoints](https://m3.material.io/foundations/layout/breakpoints/overview) · [M3 · Navigation bar](https://m3.material.io/components/navigation-bar/overview) · [M3 · Navigation rail](https://m3.material.io/components/navigation-rail/overview) · [M3 · List-detail](https://m3.material.io/foundations/layout/canonical-examples/list-detail) · [M3 · Segmented buttons](https://m3.material.io/components/segmented-buttons/overview)
- [Fluent · Nav](https://fluent2.microsoft.design/components/web/react/core/nav/usage) · [Atlassian · Navigation system](https://atlassian.design/components/navigation-system/examples) · [Atlassian · Breadcrumbs](https://atlassian.design/components/breadcrumbs/usage)
- [WCAG 2.4.3](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html) · [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- DragoNote `UX_GUIDELINES.md` / `AGENTS.md` — 44px targets, pane-aware state, no browser dialogs.
