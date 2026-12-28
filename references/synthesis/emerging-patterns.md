# Emerging-pattern radar

"State of the art" is not the same as "new." Some of the most important current shifts are already mature in one platform and still experimental elsewhere. This radar separates evidence from novelty so the skill can recommend experiments without treating them as universal rules.

## Maturity labels

| Label | Meaning | Default posture |
|---|---|---|
| **Established** | Documented as standard guidance by at least one major system and broadly supported across products | Use when it fits the task and platform |
| **Emerging** | Newly documented, rolling out, or limited to specific platforms/tools | Trial deliberately; prototype, measure, and keep a fallback |
| **Experimental / caution** | Directionally interesting but immature, restricted, or lacking broad validation | Do not present as best practice; use only in explicit explorations |

Source review date for this radar: **2026-12-28**.

## Radar

| Pattern | Maturity | What changed | Evidence | What to do |
|---|---|---|---|---|
| Adaptive multi-pane layouts by window size, not device type | **Established** | Breakpoint/window-size classes replace hard-coded device layouts; panes expand, collapse, and swap as space changes | Material defines five breakpoints and canonical layouts; Apple HIG designs for size, orientation, and multitasking; Fluent uses adaptive grids; Carbon has a 2x grid; Atlassian has responsive grid guidance | Design for the available pane, not a device name. Test split view, resized windows, and orientation |
| Productive vs expressive modes | **Established** | Systems explicitly separate efficient everyday density from moments that benefit from larger type, shape, color, or motion | Carbon has productive/expressive type and motion sets; Material 3 Expressive adds vibrant color, shape, type, and motion; Fluent frames personality as a controlled accent to calm utility | Choose a default mode per surface. Reserve expressive treatment for meaningful moments; keep frequent flows calm |
| Motion physics and spring schemes | **Emerging → Established** | Material replaced its easing/duration system with a physics-based motion system (Expressive and Standard schemes); Carbon and Fluent emphasize natural, physical motion; Atlassian motion tokens are in Early Access | Material motion physics overview; Carbon choreography; Fluent motion; Atlassian motion page | Use native/physics motion if the platform provides it; otherwise keep the curve system consistent and short. Always test reduced motion |
| Variable type, shape, and color systems | **Emerging** | Typography, shape, and color are becoming parameterized as expressive systems rather than fixed tables | Material's emphasized type styles, shape morph, dynamic color, and 26 color roles; Atlassian tokens; Fluent global spacing ramp | Use semantic tokens first. Do not chase expressive knobs unless hierarchy and legibility stay intact |
| Layered translucent materials | **Established per platform** | Apple's Liquid Glass creates a floating functional layer for navigation and controls; Fluent has solid, Mica, Acrylic, and smoke materials; Material uses tonal elevation | Apple materials guidance; Fluent materials; Material elevation | Use platform materials deliberately. Do not use decorative glass in the content layer; preserve contrast and support reduced-transparency/increased-contrast settings |
| Multimodal input: touch + pen + keyboard + pointer | **Established** | The same surface is expected to work with several inputs, sometimes simultaneously | Apple HIG documents Apple Pencil hover/pressure/tilt, gestures, keyboards, and pointing devices; Material covers mouse, trackpad, keyboard, and stylus; Fluent and WCAG require keyboard/focus support | Design for the primary input, then add keyboard, pointer, and assistive alternatives. Never make a gesture the only way to do something important |
| Pen-first creation and direct manipulation | **Established on iPad; emerging on web** | Tool state and direct ink response are treated as first-class UI, with hover previews and hardware shortcuts | Apple Pencil and Scribble guidance; Material gestures and inputs | Keep ink immediate; isolate stylus and touch; use hover for preview only; mirror controls for handedness; protect against palm rejection failures |
| AI as an assistant surface with provenance and control | **Established principles; emerging patterns** | Guidance now focuses on transparency, bounded agency, inspectable work, citations, recovery, and wait states rather than chat UI alone | Fluent Responsible AI, AI harm, wait UX, AI chat components; Carbon for AI; Atlassian Rovo UI guidelines; Apple HIG Generative AI | Start with draft/suggest, show sources and limits, keep output editable, require confirmation before consequential actions, and log who did what |
| Agent identity and handoff | **Emerging** | As agents act across tools, interfaces must show who is acting, for whom, what changed, and how to take over | Atlassian AI interaction guidelines explicitly address who is working, agency, delegation, and shared AMP patterns | Show actor and scope near the action. Make agent edits inspectable and reversible. Do not hide delegation in a status icon alone |
| Wait UX and progress honesty | **Established** | Loading is treated as a designed state with labels, determinate/indeterminate choice, skeletons, and progress toasts | Fluent Wait UX; Apple Loading; Material loading and progress indicators; Carbon loading and empty-state patterns | For waits under a second, do nothing special; for longer waits, name the task, prefer determinate progress when known, keep context, and avoid competing spinners |
| In-context onboarding | **Established** | Onboarding is distributed to moments of need rather than delivered as a single upfront tour | Fluent onboarding principles: relevant, non-distracting, optional, benefit-focused, coherent; Carbon empty states and onboarding patterns | Teach at the point of action, keep it dismissible, and make the first-run path useful even if skipped |
| Spatial and XR interaction | **Emerging** | Separate guidance for visionOS/XR covers depth, gaze, immersion, and comfort | Apple HIG visionOS/spatial layout and immersion; Material XR foundations | Only apply when the product targets spatial devices. Do not extrapolate XR ergonomics to flat-screen apps |
| Build-from-the-system/AI-generated UI constrained by tokens | **Emerging** | AI tooling is expected to generate UI from real components, tokens, and product data, not arbitrary mockups | Atlassian Rovo UI "build on the real system"; Fluent content engineering and AI component guidance | Require generated UI to use existing components/tokens and pass the same accessibility and state-coverage review as hand-built UI |

## Patterns to adopt now

1. **Adaptive layouts** with explicit behavior at compact, medium, and expanded sizes.
2. **Stateful components** that define enabled, hover/focus, pressed, selected, disabled, loading, error, empty, and success states.
3. **Accessible motion** with `prefers-reduced-motion`, no motion-only meaning, and short durations for frequent actions.
4. **Honest AI affordances**: label AI involvement, give provenance where possible, make output editable, and confirm consequential actions.
5. **System-constrained implementation**: build from the host product's tokens and components rather than importing another system's look.

## Patterns to treat as experiments

- Expressive theming, shape morph, or physics motion on surfaces where it could slow frequent work — prototype with task-time and error-rate measures.
- Translucent materials or custom glass effects outside the platform's native components — test contrast over real content and reduced-transparency modes.
- Agents that act without per-action confirmation — require explicit delegation scope, visible audit trail, easy rollback, and a narrow initial domain.
- Generative or adaptive UI that rearranges the workspace — test spatial memory, layout stability, accessibility, and user control.
- Spatial/XR conventions on flat screens — do not apply without a spatial target.

## Questions for evaluating any "new" pattern

1. What documented user problem does it solve better than the established pattern?
2. Which platform or system actually supports it today, and what is the fallback?
3. Does it survive keyboard, screen reader, reduced motion, increased contrast, and text scaling?
4. Does it add a new interaction to learn, or make an existing task faster?
5. Can it be removed without trapping people or losing data?
6. What evidence would tell us it failed?

If those answers are missing, label the idea as an experiment rather than upgrading it to guidance.
