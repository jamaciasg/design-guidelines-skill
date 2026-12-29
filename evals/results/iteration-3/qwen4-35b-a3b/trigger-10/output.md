This is a UI/UX design direction question for an app workspace — let me load the design guidance skill first, then ground my recommendations in what's actually in the repo.

The skill has been loaded. Key finding from checking the repository: **there is no onboarding flow in this codebase at all** — only `Sidebar.tsx`, `SyncDialog.tsx`, and a small store exist. In other words, "what should we change" starts from zero. Before I make any recommendations, I'll load the two topic guides that are most relevant to "expressive yet easy" onboarding (overlays/empty states, and motion).

## First, a finding that changes the question

There is no onboarding flow in this workspace. The first-run experience is currently: an empty `src/components/Sidebar.tsx` (it maps over `notes` with no empty branch, so a new user sees a "Notebooks" header and nothing else) and an on-demand `SyncDialog`. So the decision isn't how to polish an existing flow — it's what shape onboarding should take here.

## Recommendation: one path — progressive first-run, not a tour

The "expressive but not harder to use" tension is resolved by moving expression into **motion and empty states** instead of into **extra steps**. Concretely, in priority order:

1. **Give the empty sidebar a real empty state** — biggest win, zero added friction. Positive-framed title, one sentence, one primary action ("Create your first note"). Distinguish first-use empty from no-results and load-error. ([Carbon · Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states))
2. **Seed a starter note or template** — explain what it is and let people delete it; don't automate the empty state away.
3. **Spend the "expressive" budget on meaningful moments only.** Choreograph the first-run entrance (shell → note list → primary action, ~20ms stagger, total under ~500ms) and a small success moment on first note creation. Keep everyday interactions instant (70–120ms micro-interactions). This is the Carbon productive/expressive split; [Material 3's Expressive motion scheme](https://m3.material.io/styles/motion/overview) is the "current" reference, but pick **one** motion vocabulary for the product, don't mix. ([HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion) agrees: brief, purposeful, optional.)
4. **What not to build:** modal tours, forced multi-step wizards, "Next" carousels, auto-playing animation. These are exactly the "harder to use" risk — they gate the product behind a sequence, and users skip them. Reserve modals for short, focused decisions that genuinely need them.
5. **Accessibility floor (not polish):** `prefers-reduced-motion` fallback (instant or opacity-only), no meaning carried by motion alone, visible focus order, `aria-live` for status changes.

## Two code fixes needed if we touch these files

- `Sidebar.tsx` uses `key={note.id}` but the `Note` type only declares `title` and `folder` — that's a type error waiting to happen; fix it while adding the empty state.
- `SyncDialog.tsx` has no `role="dialog"`, focus trap, or Escape handling. If onboarding reuses this dialog shell, it needs the full overlay behavior contract first.

Want me to implement #1–#3 (empty state + starter content + first-run motion with reduced-motion support)? It's a small, self-contained change to `Sidebar.tsx` plus one new component.
