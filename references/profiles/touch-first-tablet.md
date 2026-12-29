# Illustrative profile: touch-first tablet

**Illustrative profile — adapt to your product.** This is generic MIT-licensed example content written in the style of the skill's house profile. It is not official guidance from Apple, Material, or any other system, and it is not DragoNote-specific. Replace every house recommendation with your product's real invariants and live repo docs.

**Snapshot:** 2026-12-28. Labels: **Platform** = target-platform convention (iPadOS / Apple HIG unless noted), **Consensus** = cross-system agreement, **House** = this example's recommendation.

## Product context

- iPad-first tablet app for creating, reading, and organizing content; also runs in WKWebView or as a native shell.
- Optional secondary inputs: hardware keyboard, trackpad, pointer, external display. Touch and stylus are primary.
- Local-first storage with optional cloud sync; work must survive offline, multitasking, and app switching.
- Design character: calm, content-first, low-chrome, tactile, precise, non-destructive. Controls appear when useful and never obscure the work.

## Canonical documents to consult at review time

- Product UX/interaction guide (`UX_GUIDELINES.md` or equivalent) — toolbars, gestures, modality, non-destructive flows.
- Agent/contributor guide (`AGENTS.md` or equivalent) — protected zones, technical invariants, default modes, commands.
- Design token file and shared components — reuse before inventing.
- Platform reference: [HIG · Designing for iPadOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados).

## Hard invariants

### Touch targets and chrome

- **Platform:** interactive controls need a hit region of at least **44×44 pt**. Visual size may be smaller than the hit area; enlarge with padding or an overlay rather than shrinking the target. ([HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons))
- **House:** apply 44×44 as the minimum for toolbar buttons, row actions, close buttons, segmented controls, and floating controls. Never treat WCAG's 24×24 CSS px floor as a touch goal. ([WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html))
- **Consensus:** no action may be hover-only. Primary and secondary actions stay reachable by touch; put secondary actions in a touch-accessible context menu with a persistent trigger, not `:hover`.
- **House:** avoid `window.alert` / `window.open` in web-backed UI; use in-app sheets, dialogs, and toasts so the experience matches the platform. Essential actions are never hidden behind long-press or a gesture alone.

### Touch and stylus separation

- **Platform:** marks begin immediately; do not require a mode tap before the first mark. Respond to pressure/tilt where the tool supports it. Hover predicts, never commits. Controls must work with the pen too. Design for either hand. ([HIG · Apple Pencil and Scribble](https://developer.apple.com/design/human-interface-guidelines/apple-pencil-and-scribble))
- **House:** define an explicit stylus-isolation mode (for example `pencilOnly`): pen input routes to marking/precision tools, fingers pan, zoom, and tap UI, and pen hover shows at most a non-committing preview. In a fingers-draw mode, preserve pinch/pan and standard undo gestures.
- **Consensus:** custom gestures are shortcuts, not the only route. Do not conflict with system edge gestures, and keep important controls out of palm-occlusion zones or let people move them. ([HIG · Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures))
- **Consensus:** functionality using multipoint/path gestures or dragging needs a single-pointer alternative (menu action, tap-to-move, explicit control). ([WCAG 2.5.1](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html), [WCAG 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html))
- **House:** any hardware shortcut (stylus double-tap, squeeze, keyboard command) must have a visible UI route and must act on the focused pane.

### Panes, split view, and floating surfaces

- **Platform:** layouts adapt across display sizes, orientations, and multitasking widths; iPadOS split views can show two or three panes with narrow, compact, and intermediate widths. ([HIG · Layout](https://developer.apple.com/design/human-interface-guidelines/layout), [HIG · Split views](https://developer.apple.com/design/human-interface-guidelines/split-views))
- **House:** choose a pane model (single pane, list-detail, or multi-pane workspace) and define compact, medium, and expanded behavior for each region. Selection, scroll position, and drafts must survive resizing, sidebar toggles, and divider drags. ([HIG · Multitasking](https://developer.apple.com/design/human-interface-guidelines/multitasking))
- **House:** floating toolbars, popovers, and menus belong to a **pane**, not just the viewport. Recompute bounds when the sidebar toggles, the split divider moves, the window resizes, the keyboard appears, or orientation changes. Never let a popover cover its trigger or essential content.
- **House:** when a pane is too narrow for a popover or floating toolbar, switch to a sheet or inline panel owned by that pane instead of overflowing into another pane.

### Sheets, popovers, alerts, and recovery

- **Platform:** use modality only when it has a clear benefit; sheets suit short, scoped tasks; popovers suit small transient content in regular-width contexts and should become sheets in compact widths. Alerts are for critical, actionable interruptions; action sheets suit choices tied to an intentional action. ([HIG · Modality](https://developer.apple.com/design/human-interface-guidelines/modality), [HIG · Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets), [HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers), [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [HIG · Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets))
- **Consensus:** one modal surface at a time; no stacked sheets or nested popovers. Opening a modal moves focus in and makes the background inert; closing restores focus to the trigger.
- **House:** **undo over confirm** for common reversible actions (trash, archive, move, delete stroke). Show a concise confirmation with a visible Undo action. Reserve confirmation for irreversible, bulk, security-sensitive, or hard-to-understand consequences, and name the object, count, and consequence.
- **House:** never silently overwrite local work in a sync conflict. Show local versus remote state and offer a clear choice (keep device copy, use cloud copy, merge). Save/sync status must be truthful: unsaved, saved on device, pending sync, syncing, synced, failed.

### Keyboard, pointer, and accessibility

- **House (secondary input):** hardware keyboard and pointer enrich the experience; they never gate core tasks. Expose shortcuts for common actions, show them in menus/tooltips, and keep every pointer action reachable by touch. ([HIG · Keyboards](https://developer.apple.com/design/human-interface-guidelines/keyboards), [HIG · Pointing devices](https://developer.apple.com/design/human-interface-guidelines/pointing-devices))
- **Consensus:** focus is visible, logical, and never obscured by bars or overlays; modal focus is trapped and restored; status changes are announced without stealing focus. ([WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), [WCAG 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html), [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html))
- **Platform:** support Dynamic Type / large text, VoiceOver, Reduce Motion, Increase Contrast, and orientation changes (unless orientation is essential). Text must survive 200% zoom and reflow without clipping. ([HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility))
- **Consensus:** 4.5:1 text contrast, 3:1 for large text and meaningful UI boundaries; status never conveyed by color alone.

### Motion

- **Platform:** motion is purposeful, optional, brief, and precise; it follows gestures and never delays action. ([HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion))
- **House:** keep frequent interactions immediate; use subtle transitions for sheets, pane changes, and tool state. Under Reduce Motion, replace sliding/scaling with instant changes or short opacity fades. Never rely on animation to announce a change.
- **House:** motion vocabulary: micro feedback is immediate; overlay enter/exit is brief (about 150–240ms); larger layout or pane transitions stay under ~400ms and remain interruptible. Never use motion as the only signal that something changed.

### Offline, local-first, and sync

- **House:** the app must open and remain usable offline. Read, edit, organize, and undo work locally; queue sync separately and never block the primary task on a network call.
- **House:** use a truthful, consistent status vocabulary instead of a generic cloud icon.

| State | Copy | Behavior |
|---|---|---|
| Saved on device | Saved on this device · Waiting to sync | Calm indicator; editing continues |
| Syncing | Syncing 3 changes… | Non-blocking progress; editing continues |
| Synced | All changes synced | Quiet confirmation; no focus steal |
| Offline | Offline — changes will sync when you reconnect | Persistent, low-alarm banner or status |
| Sync conflict | Sync conflict: choose which copy to keep | Compare local vs remote; never silently overwrite |
| Sync failed | Couldn't sync changes. Your local edits are safe. | Retry plus details; preserve local copy |

- **House:** never show "Saved" or a checkmark before local persistence is confirmed, and never discard drafts on backgrounding, app switch, or low-memory recovery.
- **Consensus:** sync state and errors are conveyed with text and icon, not color alone, and dynamic status is announced politely without moving focus. ([WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html))

### Tokens, components, and states

- **House:** reuse the product's token layer for color roles, type scale, spacing, radii, and elevation; do not paste another system's visual skin into platform chrome.
- **House:** define required states for every control: default, focus-visible, pressed, selected, disabled, loading, error. Selected and disabled states must remain distinguishable in light/dark mode and Increase Contrast.
- **House:** loading follows the wait ladder: no indicator for sub-second waits; labeled progress after that; skeletons that match final layout; keep existing content visible during refresh. ([Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/))
- **Consensus:** distinguish first-use empty ("No notebooks yet — create one"), no-results ("No notes match 'budget'" with Clear search), and load error (with Retry) states; each gives one clear next step. ([Carbon · Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states))
- **Consensus:** error copy states what happened, whether the person's work is safe, and the next action; permission requests explain why at the moment of need. ([HIG · Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy))

### AI features (if present)

- **Platform / Consensus:** AI involvement is labeled at the point of use; output is an editable draft; people can accept, edit, dismiss, undo, and turn the feature off. Consequential actions require a preview and explicit confirmation. ([HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai))
- **House:** AI is optional and degrades gracefully offline. If a feature needs the network, keep the manual workflow available and explain what is sent off-device.

## Platform-versus-web precedence

- **WCAG 2.2 AA is the floor, platform rules are the goal.** Web/WKWebView surfaces must satisfy WCAG, but touch chrome follows the HIG 44×44 pt baseline rather than using the 24×24 floor as a target.
- **Do not import desktop density.** Carbon-, Atlassian-, or Fluent-style 32px rows and compact icon targets are borrowed behavior at most; they do not belong on touch-first chrome.
- **Material 48dp targets** apply to Material/Android targets. On iPadOS, 44pt is the documented minimum; do not average the numbers.
- **WKWebView needs native web semantics** (real buttons, labels, focus-visible) but iPad presentation conventions (sheets, popovers in regular width, alerts sparingly) outrank generic web overlay patterns.
- **Repo documents win over this snapshot.** If the product's live UX or contributor guides differ, follow them and update the profile.

## Review workflow

1. Identify whether the change touches touch/stylus routing, pane-aware floating UI, sheets/overlays, default modes, sync/recovery, or accessibility.
2. Inspect the component and, where possible, run the app. Static class review cannot verify hover, gesture conflicts, focus order, or pane bounds.
3. Cite the relevant invariant and label the evidence (Platform / Consensus / House).
4. Prefer existing product patterns and tokens over new primitives; keep diffs minimal.
5. List device-only checks as follow-ups.

## Manual device checks to flag

- [ ] Pen-only mode: pen marks and operates controls; fingers pan/zoom/tap without leaving stray marks; hover does not commit.
- [ ] Two-finger tap undo, pinch, and pan still work in every drawing mode.
- [ ] Toolbar and floating controls stay inside the active pane after sidebar toggle, split toggle, divider drag, rotation, and keyboard show/hide.
- [ ] Popovers switch to sheets in narrow panes; no stacked modals; focus returns to the trigger.
- [ ] Trash/archive shows Undo; sync conflict never silently overwrites; offline edits survive.
- [ ] Reduce Motion and large text are enabled on device: no clipping, unwanted animation, or unreachable controls.
- [ ] VoiceOver can operate toolbars, sheets, and dismissal; focus order is sensible.

## Source overlap

This illustrative profile adapts the structure of the skill's house profile with platform guidance from Apple HIG and the skill's topic guides. It is original MIT-licensed example content, not official guidance, and contains no user data or secrets.
