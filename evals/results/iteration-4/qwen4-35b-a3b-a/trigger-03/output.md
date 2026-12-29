The design-guidelines skill is a perfect fit here — it has a DragoNote profile and an overlay-decision example. Let me load the relevant references and check what's in this workspace.

The workspace is a small React+TS notes app for UI review. Let me quickly check whether it already contains the sync conflict UI, so that my answer is grounded in the actual code.

**Modal sheet — scoped to the owning pane.** Not a popover, and not inline for resolution (though an inline indicator is useful). Here's the reasoning, grounded in the design guidelines, the DragoNote profile, and the current code in this workspace:

## Why modal sheet

A sync conflict is a **short, focused, consequential decision**: all three outcomes (Smart Merge, Keep Device Copy, Restore Cloud Copy) change data, and the conflicted note shouldn't be editable until it's resolved. All five design systems (HIG, Material 3, Fluent, Carbon, Atlassian) converge on an in-app modal surface with explicit action labels and blocked background interaction for exactly this class of task. On iPad, HIG's native modal container for a scoped task is a **sheet** — a desktop-style centered dialog would feel ported and can ignore pane geometry.

## Why not the others

- **Popover:** ruled out. HIG scopes popovers to small, transient, wide-view content. A conflict needs side-by-side local/remote summaries (timestamps, counts) plus three consequential choices — too much for a popover, and popovers are easy to dismiss accidentally, which is unsafe when the decision blocks edits. DragoNote's own pane-awareness invariants say that on narrow panes you should fall back to a sheet or inline panel rather than overflow — the opposite of a popover.
- **Inline panel:** viable only if conflicts were a normal, repeated part of the editing flow where the user keeps working. DragoNote's `ConflictResolverModal` is a blocking decision, so resolution stays in a dedicated surface. An inline **indicator/banner** showing "this note has a conflict" is still valuable — it's the trigger the sheet opens from, and where focus returns on cancel.

## Split-view specifics

1. **Scope the sheet to the pane that owns the conflicted note** — block that pane during resolution, keep the reference pane usable where possible.
2. **Track pane bounds** across sidebar toggles, divider drags, and orientation changes (subscribe to `folionote-layout-shift`), and stack the summaries vertically in compact panes.
3. **Multiple conflicts → a list/detail queue flow**, not stacked sheets or one modal holding a queue.
4. **Safety:** never preselect a destructive overwrite; Cancel/Escape leaves both copies untouched; "Restore Cloud Copy" must state it replaces local edits and whether a backup is kept; Smart Merge must flag ambiguous fields rather than silently overwrite.
5. **Accessibility:** `role="dialog"` + `aria-modal`, focus trap with restore-to-trigger, ≥44×44px targets, reduced-motion path.

## Note on the current code

This workspace has `src/components/SyncDialog.tsx`, but it's a generic sync-status dialog, not a conflict resolver — and as a prototype it's a **centered fixed-overlay modal** (`fixed inset-0`) with 24–28px-tall buttons, which would need to become a pane-scoped sheet with 44px targets to meet the invariants. There's no conflict UI yet, so the sheet is a greenfield decision — the recommendation above is the pattern to build toward.
