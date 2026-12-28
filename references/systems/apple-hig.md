# Apple Human Interface Guidelines (HIG)

**Snapshot:** reviewed 2026-12-28 · 173 HIG pages indexed (19 foundations, 26 patterns, 73 components, 14 inputs, 30 technologies, 10 getting-started, 1 overview)  
**Owner:** Apple Inc. · **Access:** official Markdown renderings from developer.apple.com  
**Use for:** iPadOS/iOS/macOS/visionOS/watchOS/tvOS platform conventions, touch and Apple Pencil interaction, sheets/popovers/alerts, accessibility, Liquid Glass, generative AI, privacy

## Why it matters

The HIG is the platform authority for Apple devices. It explains not just what components look like, but how people expect apps to behave on Apple platforms: immediate feedback, clear dismissal, restrained modality, familiar gestures, and respect for system accessibility settings. For DragoNote — an iPad-first app — it is the strongest single source in the precedence ladder.

Current HIG guidance reflects modern Apple design: Liquid Glass as a functional layer for controls and navigation, Apple Pencil hover/pressure/tilt, adaptive layouts, and responsible generative AI.

## Design principles in the current HIG

Apple organizes its principles around eight values: **Purpose** (make something meaningful), **Agency** (let people act, recover, and explore), **Responsibility** (safety, privacy, transparency), **Familiarity** (build on what people know), **Flexibility** (adapt to diverse contexts and needs), **Simplicity** (clear and direct), **Craft** (care about details), and **Delight** (make it human). [HIG · Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles)

## Signature guidance

### Touch, Pencil, and input

- Button hit regions are at least **44×44 pt** (60×60 pt in visionOS); custom buttons always need a press state. [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- Apple Pencil should make a mark the moment it touches the screen; respond to tilt, pressure, azimuth, and barrel roll; use hover for previews, never to initiate actions; make controls work with the pen too; design for left- and right-handed use. [HIG · Apple Pencil and Scribble](https://developer.apple.com/design/human-interface-guidelines/apple-pencil-and-scribble)
- iPadOS users combine Multi-Touch, virtual/attached keyboards, pointing devices, Pencil, and voice; layouts and controls should support multiple input modes. [HIG · Designing for iPadOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados)
- Give people more than one way to act; custom gestures must be discoverable, distinct, easy to learn, and never the only route to an important action. [HIG · Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures)

### Modality and presentation

- Use modality only when there is a clear benefit; keep modal tasks short and streamlined; give an obvious dismissal path; never stack modal views. [HIG · Modality](https://developer.apple.com/design/human-interface-guidelines/modality)
- Sheets handle scoped tasks; on iPadOS they can be modal or nonmodal; complex/prolonged flows may need full-screen presentation; never show two sheets from the main interface. [HIG · Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)
- Popovers are for small, transient content in wide views; one at a time; no nested popovers; avoid them in compact views (use a sheet). [HIG · Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)
- Use alerts sparingly and avoid them for common undoable actions, including many destructive ones; use action sheets for choices related to an intentional action. [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [HIG · Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets)

### Navigation and layout

- Sidebars are for navigation/areas; keep hierarchy to about two levels, use disclosure controls for long lists, let people hide/show the sidebar, and avoid hiding it by default. [HIG · Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars)
- Tab bars navigate between sections, not actions; keep them visible and avoid overflow "More" buckets; label tabs with single words where possible. [HIG · Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
- Split views show multiple hierarchy levels; keep selection highlighted in every pane and account for compact/intermediate widths on iPadOS. [HIG · Split views](https://developer.apple.com/design/human-interface-guidelines/split-views)
- Apps must save and restore context around multitasking and finish user-initiated tasks in the background. [HIG · Multitasking](https://developer.apple.com/design/human-interface-guidelines/multitasking)

### Visual system

- **Liquid Glass** is a functional layer for controls and navigation over content, not for the content layer; use sparingly; regular variant protects legibility, clear variant only over visually rich backgrounds. [HIG · Materials](https://developer.apple.com/design/human-interface-guidelines/materials)
- Support Dynamic Type and larger text (ideally up to 200%); respect Reduce Motion, Reduce Transparency, Increase Contrast, and other system settings. [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- Motion should be purposeful, optional, brief, precise, and interruptible; do not make motion the only carrier of important information. [HIG · Motion](https://developer.apple.com/design/human-interface-guidelines/motion)

### Content, privacy, and AI

- Establish a voice and adjust tone to context; use plain language, active voice, clear verb labels, consistent capitalization, and device-appropriate verbs ("tap" on touch). [HIG · Writing](https://developer.apple.com/design/human-interface-guidelines/writing)
- Privacy: be transparent about data and permissions, ask in context, minimize collection, and explain use. [HIG · Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy)
- Generative AI: design responsibly, keep people in control, identify AI use, explain capabilities/limits, protect privacy, guide inputs, address hallucinations, ask permission before irreversible/on-behalf actions, and offer a non-AI fallback when possible. [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai)

## Best use in this skill

- Primary authority for DragoNote and any iPadOS/iOS design decision.
- Use for Apple Pencil behavior, modality, sheets/popovers/alerts, sidebars/split views, Dynamic Type, Liquid Glass, and AI control patterns.
- Pull in `references/profiles/dragonote.md` for the product-specific invariants that sit on top of HIG.

## Cautions

- HIG guidance is platform-specific. Do not present Apple component conventions as universal web/Android rules.
- The HIG is not a license to copy Apple's visual assets or Liquid Glass implementation; use platform APIs and your product's visual identity.
- Apple pages change with OS releases. Re-check the linked page before asserting a version-specific detail.
- The indexed coverage includes some broken cross-links in Apple's own Markdown (4 URLs returned 404 during sync); they are excluded from the coverage list.

## Key sources

- [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles) · [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) · [Layout](https://developer.apple.com/design/human-interface-guidelines/layout) · [Materials](https://developer.apple.com/design/human-interface-guidelines/materials) · [Motion](https://developer.apple.com/design/human-interface-guidelines/motion) · [Writing](https://developer.apple.com/design/human-interface-guidelines/writing)
- [Designing for iPadOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados) · [Apple Pencil and Scribble](https://developer.apple.com/design/human-interface-guidelines/apple-pencil-and-scribble) · [Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures) · [Modality](https://developer.apple.com/design/human-interface-guidelines/modality) · [Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets) · [Popovers](https://developer.apple.com/design/human-interface-guidelines/popovers)
- [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) · [Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars) · [Split views](https://developer.apple.com/design/human-interface-guidelines/split-views) · [Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts) · [Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets) · [Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)
- [Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai) · [Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy)

Coverage index: `sources/coverage/apple-hig.json`.
