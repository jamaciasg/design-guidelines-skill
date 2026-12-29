The skill has a worked example on exactly this question. Let me load the relevant references and check what's in the repo.

**Recommendation: a pane-scoped modal sheet** — with an inline indicator only, and a dedicated flow for multiple conflicts. Here's the reasoning against the three options:

**Popover — no.** HIG reserves popovers for small, transient content in wide views ([HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)). A conflict UI needs two version summaries (timestamps, counts, what changed) plus three consequential choices — that exceeds the pattern's role, and in a narrow split-view pane a popover would either overflow its pane or cover its own trigger. It's also easy to dismiss accidentally, which is unsafe for a decision that changes data.

**Inline panel — not as the resolution surface.** An inline panel works when the task is non-blocking and the user can keep working around it. Resolving a sync conflict is the opposite: it's short, focused, and consequential — it must block editing of that note until resolved, or edits made "underneath" the panel get silently lost. An inline panel also leaves ambiguity about whether the rest of the pane stays interactive. Use inline *only* as the conflict indicator (a small badge/banner on the affected note that opens the sheet).

**Modal sheet — yes.** It's the iPad-native container for a short, focused, scoped task ([HIG · Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)), and it fits DragoNote's existing `ConflictResolverModal` flow, which the product rules already require to block and never silently overwrite local work. It can own the conflicted pane while leaving the reference pane usable, and Cancel/Escape closes without touching either copy.

Two things to keep it safe in split view:

1. **Multiple conflicts:** don't stack sheets or squeeze a queue into one modal. Use a full-screen list-detail flow ("Conflict 2 of 5") — HIG warns against modals that become apps-within-apps.
2. **Copy must name consequences:** "Restore Cloud Copy — replaces edits on this iPad…" with a recoverable backup; never preselect a destructive option; focus starts at the title or the safe default.

Want me to spec the sheet's layout/states (compact vs. regular pane, accessibility, motion) or review `src/components/SyncDialog.tsx` against this?
