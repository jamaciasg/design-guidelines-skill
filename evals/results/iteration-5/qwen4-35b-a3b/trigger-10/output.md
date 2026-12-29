I checked the repo before answering, and there's one important finding: **there is no onboarding flow in this codebase to change.** The workspace contains only three files:

- `src/components/Sidebar.tsx` — notebook list (first-run users just see an empty sidebar)
- `src/components/SyncDialog.tsx` — a sync modal
- `src/lib/workspaceStore.tsx` — active-note state

So the honest answer is: nothing exists yet — onboarding would need to be *designed and built*, not modified. (Side note while I was in there: `Sidebar.tsx` maps over `note.id`, but the `Note` type has no `id` field — that's a type error waiting to happen, and the sidebar is exactly where a first-run experience would live.)

That said, here's the design direction I'd take for a notes app that wants to feel **expressive and current without adding friction** — the core rule being: expressiveness comes from *craft* (motion, empty states, voice), never from *extra steps*:

1. **Empty state with personality** — replace the blank sidebar with a friendly illustration/icon, one clear CTA ("Create your first notebook"), and warm, specific microcopy. This is the single highest-leverage change and adds zero steps.
2. **Optional sample content** — a one-click "Try a sample notebook" that seeds 2–3 notes. The UI feels alive immediately, and users learn by doing rather than by watching a tour. Fully skippable.
3. **Motion as polish, not gatekeeping** — staggered list entrances, spring-based dialog transitions, smooth note-selection feedback. Never put animation in front of the core action (writing a note).
4. **Progressive disclosure** — surface features like sync contextually (e.g., a subtle status chip) instead of modal interruptions; keep the app's primary path one click from a note.
5. **Avoid the dated patterns** — no mandatory multi-step tours, no blocking welcome modals, no video intros, no account walls before first value.

Before I go further, one question:

This run is non-interactive, so I'll proceed with stated assumptions rather than asking: **I'm treating this repo as the app in question, and since it has no onboarding yet, "what should we change" becomes "what should we build, and in what order."** If onboarding actually lives in another repo or branch, point me at it and I'll re-ground this.

Here's the concrete, prioritized change list for this notes app:

## What to change (priority order)

**1. Give the empty sidebar a first-run identity — `src/components/Sidebar.tsx`**
This is the only surface a new user sees, and today it's blank. Add:
- A friendly empty state: icon/illustration, one line of warm copy ("Your notebooks live here"), and a primary "Create your first notebook" button.
- An optional "Try a sample notebook" action that seeds 2–3 demo notes — instant context, zero required steps, fully dismissible.
- While you're in the file: fix the latent bug — it renders `key={note.id}` but the `Note` type only has `title` and `folder`. Add `id` to the interface (or use a stable key) or this won't compile under strict TS.

**2. Make motion feel current without gating anything**
- Staggered entrance for notebook list items, smooth selection feedback on the active note (`workspaceStore.activeNoteId` is already tracked — use it for a visible active state, which today doesn't exist).
- Spring-based entrance for `SyncDialog` instead of it popping in.
- Rule: motion decorates the path to writing a note; it never stands in front of it.

**3. Demote sync from modal to context — `src/components/SyncDialog.tsx`**
A blocking dialog on a notes app's first run is the opposite of "easy to use." Surface sync as a subtle status indicator ("Synced 2 min ago") that opens the dialog on demand. Also note the dialog currently can't be dismissed by clicking the backdrop — the `stopPropagation` is on the inner card, but the overlay has no close handler.

**4. Voice and copy**
Replace generic labels with short, specific, warm microcopy throughout. Expressiveness is cheap here and costs nothing in usability.

## What to deliberately *not* do
- No mandatory multi-step tours, welcome modals, or video intros.
- No account wall or setup wizard before the user can write a note.
- No animation that delays time-to-first-note.

**Net effect:** time-to-first-value stays at one click; the expressiveness comes from the empty state, sample content, motion, and voice — the craft layer, not the flow layer.

If you'd like, I can implement items 1–3 now (including the `Note.id` fix) — just say the word.
