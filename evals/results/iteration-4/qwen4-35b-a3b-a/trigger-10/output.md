There's a small project here — let me look at it before giving advice.

Quick note first: I looked through this workspace (a small React notes app — `Sidebar`, `SyncDialog`, `workspaceStore`) and there's no onboarding flow in it, so I can't point at specific code. Here's the guidance for a product like this; if your onboarding lives elsewhere, point me at it and I'll review it concretely.

**The core reframe:** expressiveness and usability aren't a trade-off when expressiveness is carried by *visual language, motion, and copy* rather than by *extra steps*. Onboarding gets harder when you add mandatory screens, unskippable tours, or animation that delays interaction. It gets more expressive when the first run feels alive and human. So the one path I'd recommend: keep the flow as short as it is today, and spend the expressiveness budget on these five changes, in order of impact:

1. **Product-embedded empty state instead of a welcome/tour.** For a notes app: a genuinely useful empty state in the sidebar and note list — "Nothing here yet — create your first note" with one primary button, plus an optional sample notebook that demonstrates the features. People learn by doing; this is the biggest win because it teaches value while delivering value. (Consensus across modern design systems.)

2. **Give motion a job, not decoration.** Animate state changes: a new note settling into the sidebar, a sync completing with a check mark rather than a fake progress bar (the current `SyncDialog` simulates one). Keep durations short (~150–250ms) and honor `prefers-reduced-motion` — that's a WCAG 2.2 floor, not polish. Material 3's "Expressive" motion is a good idea source, but borrow the principle, not its skin.

3. **Rewrite the copy so it has a voice.** Specific, warm microcopy is the cheapest expressiveness lever and adds zero friction: "Create your first note" beats "New", "All your notes are safe and synced" beats "Sync complete".

4. **If you keep any multi-step setup: slim progress, always-skippable, resumable.** Save state so someone can leave mid-setup and return. Never gate the app behind it.

5. **One optional personalization question** ("What will you use this for?") that adapts defaults or suggested templates — feels current and helpful, but only if it's skippable and doesn't block anything.

What would make it *worse*: unskippable carousels, feature tours before first value, decorative animation that blocks input, or hiding the close/skip affordance.

If you can share the actual onboarding screens (or the repo they live in), I'll audit them against this and give you a concrete diff-level plan.
