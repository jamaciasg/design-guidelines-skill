The workspace looks like it might be the DragoNote repo itself. Let me gather the relevant context.

The workspace is a DragoNote-style React app. Let me check the live repo docs and the existing conflict-resolution code before answering.

**Short answer: a modal sheet — scoped to the pane that owns the conflicted note.** Not a popover, and not an inline panel as the resolution surface (though an inline indicator is a good companion to it).

## Why

**Popover — no.** Apple's HIG treats popovers as small, transient, wide-view content ([HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)). A conflict screen needs to show local vs. remote timestamps/counts plus three consequential choices (Smart Merge / Keep Device Copy / Restore Cloud Copy) — that exceeds the pattern's role, and in split view a popover is easy to dismiss accidentally and risks spilling across pane bounds, which DragoNote's pane-awareness invariant explicitly forbids on narrow panes.

**Inline panel — not as the resolver.** An inline panel works when conflicts are a normal, repeatable part of the flow and the user can keep working around them. A sync conflict is a short, blocking decision: editing the note underneath is ambiguous until it's resolved. An inline surface that can be ignored invites silent divergence. This is also where DragoNote's existing pattern lives — the conflict resolver is an explicit blocking surface, and the product invariant is that it must never silently overwrite local work.

**Modal sheet — yes.** All five design systems converge: a short, focused, consequential decision gets an in-app modal with a title, explicit body copy, and labeled actions ([HIG · Modality](https://developer.apple.com/design/human-interface-guidelines/modality), [HIG · Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)). On iPadOS the native modal container for a scoped task is a **sheet**, not a desktop-style centered dialog — note that the current `SyncDialog.tsx` in this workspace is a centered dialog (`fixed inset-0 … justify-center`), which is the ported-desktop pattern you'd want to move away from for this surface.

## How it should behave in split view

- **Scope the sheet to the owning pane** (the canvas/note pane), blocking edits there while leaving the reference pane usable. It should track its pane via `folionote-layout-shift` across sidebar toggles, divider drags, and orientation changes.
- **Cancel/Escape changes nothing**; focus returns to the conflict indicator. Never preselect a destructive overwrite — "Restore Cloud Copy" replaces local edits, so its copy must say so, and needs a backup or confirmation if irreversible.
- **Multiple conflicted notes → a queue/list-detail flow**, not stacked sheets or one modal holding a hierarchy.
- Pair it with an **inline conflict banner/badge** in the pane as the trigger and persistent state indicator — that's where the inline idea belongs.
- Accessibility floor: `role="dialog"` + `aria-modal`, focus trap, ≥44×44px targets (the current dialog's close button is `h-6 w-6` = 24px, below DragoNote's touch floor), reduced-motion alternative, and VoiceOver must distinguish "This iPad" vs. "Cloud" without relying on color.

One open question worth settling before implementation: whether "Restore Cloud Copy" keeps a recoverable backup of the local copy. If not, it's an irreversible overwrite and needs danger treatment + confirmation.
