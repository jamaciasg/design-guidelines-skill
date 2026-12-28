# AI interaction and agent UX

AI features succeed when people can tell what the system is doing, why it produced an output, how far to trust it, and how to correct it. The design problem is trust calibration and control, not "add a chat box."

## What the systems converge on

| Principle | What it means in the UI | Source anchors |
|---|---|---|
| **Transparency** | Show where and when AI is involved, what it can/can't do, and what data it uses | [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai), [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/), [Carbon · Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai), [Atlassian · Rovo UI](https://atlassian.design/rovo-ui/about-rovo-ui) |
| **User control and agency** | Suggestions are editable, dismissible, undoable; consequential actions require confirmation or explicit delegation; easy off switch | Apple: keep people in control, ask before irreversible/on-behalf actions. [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai). Fluent: keep users in control. [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/) |
| **Honest capability and limits** | Set expectations up front; show uncertainty, partial results, and known limitations | [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/), [Fluent · AI harm](https://fluent2.microsoft.design/ai-harm/) |
| **Prevent overreliance** | Do not present generated content as verified fact; encourage review; surface sources; add friction before high-stakes use | [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/), [Fluent · AI harm](https://fluent2.microsoft.design/ai-harm/), [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai) |
| **Provenance and inspectability** | Show sources/citations, what changed, what the agent did, and how to inspect it | [Fluent · Citations and references](https://fluent2.microsoft.design/components/web/react/ai/chatoutput/citationsandreferences/usage), [Atlassian · AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines) |
| **Clear actor identity** | Distinguish human, assistant, and agent actions; show who an agent acts for | [Atlassian · AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines), [Atlassian · Rovo UI](https://atlassian.design/rovo-ui/about-rovo-ui) |
| **Feedback loop** | Let people rate, correct, report, retry, or regenerate; feed corrections back into quality | [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/) |
| **Privacy and data minimization** | Ask permission before using personal data; disclose storage, sharing, training use; prefer on-device/local processing when sufficient | [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai), [HIG · Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy) |
| **Non-AI fallback** | Where feasible, let people complete the task without AI and without punishment | [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai) |

## AI harm categories to design against

Fluent's AI harm taxonomy is a practical review list: **inaccurate**, **incomplete**, **biased**, **inappropriate/unsafe**, **non-transparent**, and **overreliance**. [Fluent · AI harm](https://fluent2.microsoft.design/ai-harm/)

| Harm | UI mitigation examples |
|---|---|
| Inaccurate / hallucinated | Cite sources; avoid unsourced factual claims in high-stakes domains; show verification steps; let people inspect the original material |
| Incomplete | Show whether output is partial or still generating; disclose scope/limits; offer retry/continue |
| Biased | Test diverse prompts/users; allow correction/reporting; avoid inferring sensitive attributes; present alternatives |
| Inappropriate/unsafe | Refuse or redirect with clear explanation; scope the feature; add human review for risky actions |
| Non-transparent | Label AI at point of use; show data sources and whether content was sent off-device; explain confidence limits |
| Overreliance | Present drafts as drafts; require review before apply/send/publish; include citations and "verify" cues; avoid automating high-stakes decisions |

## Autonomy ladder

Choose the lowest autonomy level that delivers the value:

| Level | Behavior | When to use | Required UI |
|---|---|---|---|
| **0 — No AI** | Manual workflow | AI adds no value or risk is too high | Core task must still work |
| **1 — Suggest** | Inline suggestion, ghost text, prompt starter; user must accept | Default for writing/editing assistance | Accept/edit/dismiss; AI label; easy off |
| **2 — Draft** | Generates a complete draft in a review surface; user edits/applies manually | Content creation, summaries, plans | Editable preview, provenance, regenerate |
| **3 — Act with confirmation** | Prepares an action and asks before executing | Changes to user data, sending, publishing, purchases | Specific preview of effects; confirm/cancel; scope shown |
| **4 — Scoped delegation** | Agent executes a bounded set of actions under explicit policy, with visible log and stop control | Repetitive low-risk operations | Delegation scope, activity log, pause/stop, undo where possible |
| **5 — Autonomous monitoring** | Agent acts proactively without per-action approval | Only low-risk, reversible, well-monitored tasks | Clear opt-in, limits, notifications, audit, rollback plan |

Apple's guidance supports this ladder: avoid automating destructive or hard-to-undo actions, ask for confirmation before significant actions on someone's behalf, and keep people in charge. [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai)

## Key UI patterns

### Entry point and AI identity

- **Earned expression:** AI visual language (sparkle, gradient, accent) should signal AI presence, not decorate unrelated surfaces. Carbon explicitly says AI styling is strictly for identifying AI use. [Carbon · Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai)
- **Integrated, not segregated:** place assistance where the work happens (editor, selection, row, document) instead of isolating everything in a separate chat page unless conversation is the task. [Atlassian · Rovo UI](https://atlassian.design/rovo-ui/about-rovo-ui)
- **Label at the point of use.** A footer disclaimer is not enough; the generated item/panel/action should indicate AI involvement.
- **Prompt starters and suggestions:** give 2–4 concrete examples for open-ended features rather than an empty prompt box. [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai), [Fluent · Chat input suggestions](https://fluent2.microsoft.design/components/web/react/ai/chatinput/suggestions/usage)

### Output and provenance

- Present output as an editable draft; place **Insert / Replace / Apply / Discard** actions where the effect is clear. Ghost text and inline suggestions should support accept, edit, dismiss, and keyboard control. [Fluent · Ghost text](https://fluent2.microsoft.design/components/web/react/ai/ghosttext/usage)
- Show citations/references adjacent to claims when using retrieved/user data. [Fluent · Citations and references](https://fluent2.microsoft.design/components/web/react/ai/chatoutput/citationsandreferences/usage)
- Use a status line for scope/limits ("Draft based on 12 notes in this notebook. Check before sharing."), not a paragraph of legal boilerplate.
- Let people inspect "how did we get this?" (sources, tool steps, changed content). Atlassian calls this letting people "pop the hood." [Atlassian · AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines)
- Make failure states specific: "Couldn't find sources in this notebook" is more useful than "Something went wrong."

### Waiting, streaming, and interruption

Fluent's Wait UX gives concrete rules that apply to AI well: [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/)

- No loading animation for waits under about one second; show labeled progress immediately after that.
- Use an `-ing` label ("Generating summary…"), prefer determinate progress when known, and keep the person in the same view.
- For long generations, keep the rest of the app usable and show progress/completion where the person can see it.
- Streaming text should not force-scroll someone who has scrolled up; provide a "Jump to latest" affordance if needed. Announce completion politely without stealing focus.
- Provide **Stop/Cancel** for generation and agent runs; stopping should preserve partial usable output when safe.

### Consequential actions and agents

- Before an action that changes data, sends a message, publishes, deletes, or pays: show a **specific preview** (what will change), the **scope** (which items/accounts), and **Cancel/Confirm**.
- For delegated work, show **who the agent is acting for**, what it may do, what it must ask about, and an activity log. Atlassian's guidelines emphasize clear actor identity and adjustable autonomy. [Atlassian · AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines)
- Provide **pause/stop** and, where possible, **undo**. If undo is impossible, say so before confirmation.
- Do not let an agent silently modify a document the person is editing; show a change summary/diff and integrate with undo/version history.
- Be explicit about delegation across people: who instructed the agent, who is accountable, and what collaborators will see.

### Data, memory, and privacy

- Explain what is sent to a server vs processed on-device; minimize data sent; ask before using personal information or usage data for improvement. [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai)
- If the agent remembers preferences or context, show what is remembered and let people view/edit/clear it. Fluent's RAI guidance calls for clarity about what information is saved to memory and how it is used. [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/)
- Distinguish "AI ran on this device" from "content sent to [provider]" in user-facing language; show provider/data details in a discoverable place.
- For offline-first apps, define behavior when AI is unavailable: no dead end; existing non-AI workflow remains.

## AI UX review checklist

- [ ] AI involvement is labeled at the point of use and distinguishable from human content.
- [ ] Capabilities and limitations are stated where relevant; sources/uncertainty are visible.
- [ ] Output is editable, dismissible, regenerable, and undoable where applicable.
- [ ] No consequential action runs without explicit scope/preview/confirmation unless part of a deliberate scoped delegation.
- [ ] Autonomy level matches risk; scope, pause/stop, and activity log exist for delegated work.
- [ ] Loading/progress/stop behavior follows Wait UX; partial output is handled.
- [ ] Data sent, stored, or remembered is disclosed; permission/minimization/privacy rules hold.
- [ ] There is a non-AI path or graceful fallback when feasible and an off switch.
- [ ] Harm categories (inaccurate, incomplete, biased, unsafe, non-transparent, overreliance) were reviewed.
- [ ] Feedback/correction mechanism exists and is accessible.
- [ ] Dynamic AI status and streaming states are announced politely and do not steal focus. [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)

## Related references

- `content-trust.md` — voice, errors, disclosure copy, privacy consent
- `overlays-feedback.md` — confirmation surfaces, progress, errors
- `emerging-patterns.md` — maturity of agent and AI patterns
- `../systems/fluent-2.md` — Responsible AI, wait UX, content engineering
- `../systems/atlassian.md` — Rovo UI and AI interaction guidelines
