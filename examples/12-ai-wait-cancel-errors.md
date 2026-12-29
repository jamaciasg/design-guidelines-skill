# Example 12 — AI assistant: wait, cancel, partial, error, and offline states (hypothetical)

**Teaching example.** Hypothetical AI assistant panel for an iPad-first notes app; not a description of a shipping feature. Shows wait/progress/cancel/partial/error/offline state design with copy, accessibility, and reduced-motion rules.

## Input

> Design the waiting, progress, cancel, partial-result, error, offline, and retry states for the AI assistant panel in our iPad-first notes app. It summarizes a note, rewrites a selection, or answers a question about the current notebook. Generation runs on a server when online (short tasks may run on-device). Users often have a half-written note open and need to keep typing; Wi-Fi and sync drop mid-task. Bug reports: "spinner spins forever", "tapping Stop threw away the summary", "the rate-limit error looked like I broke it", "screen reader said nothing while it was generating".

## Output

# AI assistant — state, wait, cancel, and error spec

## Short answer
Treat every assistant run as a **non-blocking, cancellable draft job** with explicit states. The editor stays editable at all times; the assistant sits in a pane-scoped nonmodal panel. **Stop** freezes output immediately and keeps whatever was generated as a labelled partial draft — it never discards it. Errors state what happened, confirm the note is unchanged, and offer one next step. Offline and rate-limit are normal states with a clear wait or retry, not dead ends. Status milestones are announced politely without moving focus, and animation is optional under reduced motion.

**Evidence:** WCAG 4.1.3 + HIG Loading/Generative AI + Fluent Wait UX/AI harm/Responsible AI + Carbon for AI + Atlassian AI interaction guidelines + project invariants. **Confidence:** high on state behavior; the timeout numbers below are labeled house defaults to tune.

## Precedence reasoning
- **Accessibility first:** WCAG 4.1.3 status messages are announced without focus theft; Stop/Retry are keyboard-operable real buttons; status never relies on color or motion alone; reduced motion is honored. [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html), [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- **Platform — iPadOS HIG:** keep people in control, label AI use, explain limits, and keep a non-AI path; let people keep working while content loads; use determinate progress when duration is known. [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai), [HIG · Loading](https://developer.apple.com/design/human-interface-guidelines/loading), [HIG · Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators)
- **Wait UX and AI harm:** no animation under one second; labeled spinners for short waits; progress bars or status strings for longer waits; progress toasts for long background work; AI response indicators appear immediately; incomplete/non-transparent output is a named harm to design against. [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux), [Fluent · AI harm](https://fluent2.microsoft.design/ai-harm), [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/)
- **Project invariants:** offline-first, never modify notes without explicit action, truthful save/sync/AI status, pane-scoped overlays, 44×44px targets, and copy uses touch verbs.

## State model

| State | UI and motion | Editor and work safety | Announcement | Copy and exit |
|---|---|---|---|---|
| **Idle / scoped** | Prompt input, scope chip ("Current note" or "Notebook"), processing location ("On this iPad" or "Sent to [Provider]"), **Generate** button. | Editor editable; nothing sent or changed. | None. | "Ask about this notebook…" |
| **Sent / connecting (0–1s)** | Prompt appears in the assistant panel immediately with a static status label "Generating…". No spinner animation yet. Input and **Stop** (separate 44×44 button) are visible; focus stays where it was. | Editor editable; panel is nonmodal. | Polite "Generating…" once. | "Generating…" · **Stop** |
| **Working — indeterminate (1–3s)** | Spinner or subtle pulse plus an `-ing` label: "Reading note…", "Drafting summary…". No fake percentages. | Editor editable; **Stop** available. | Announce the label once; do not repeat on every loop. | "Reading note…" · **Stop** |
| **Working — staged / long (>3s)** | If stages are known, show determinate steps ("Reading notes 4 of 12") or a labeled progress bar; otherwise stage text "Still working…" No competing spinners elsewhere. | Editor editable; **Stop** stays pinned; user may navigate elsewhere. | Announce meaningful stage changes only. | "Reading notes… 4 of 12" · "Still working — you can keep editing." |
| **Streaming** | Draft text streams into the assistant response area, never into the editor. Streaming text is the progress; no extra spinner or progress bar. Do not force-scroll if the user scrolled up; show **Jump to latest**. | Editor editable; draft is not applied. | Do not announce tokens. Set `aria-busy="true"` on the draft region; announce completion once. | "AI draft · Check before using" · **Stop** |
| **Cancelling** | **Stop** pressed: appended text freezes at once; the button shows busy "Stopping…" until upstream acknowledges or a short client timeout passes; late tokens are ignored. | Partial draft kept; prompt kept. | Polite "Stopped. Partial draft kept." | "Stopping…" → stopped |
| **Stopped / partial** | Draft labelled "Partial draft — stopped by you" (or "Length limit reached — draft is incomplete" for truncation). Actions: **Continue** (only if supported), **Retry**, **Copy**, **Insert as new note**, **Discard**. | Editable draft; never auto-inserted; Discard is explicit and offers an Undo toast. | "Stopped. Partial draft kept." or "Stopped before anything was generated." | "Partial draft — stopped by you" |
| **Complete** | Draft ready with sources and **Copy**, **Insert as new note**, **Regenerate**, **Discard**. | Insert is explicit: creates a new note (undoable) or replaces a selection only via preview. | Polite "Draft ready." Focus stays put; include a visible route to the draft. | "AI draft · Check before using" |
| **Error** | Persistent inline message inside the assistant panel (not a toast), with **Retry** and any specific alternative action. Partial kept if present. | Editor editable; note unchanged; prompt kept. | `role="alert"` once; focus is not moved. | See error taxonomy below. |
| **Offline** | Persistent inline section message: "You're offline. Your note is safe on this device." Offer **Try on this iPad** for short tasks when an on-device model exists; otherwise **Retry** becomes available on reconnect. | Editor editable; partial checkpointed locally; no auto-send on reconnect. | Polite announcement once when connectivity drops. | "Offline — retry when you reconnect." |
| **Rate limited** | Persistent inline message with a countdown when the reset time is known; **Retry** disabled until the countdown ends. | Editor editable; prompt and partial kept. | Polite announcement including the wait time. | "You've reached the AI limit for now. Try again in 30 seconds." |

## Timing rules (house defaults; tune in implementation)
- **0–1s:** show the request and static status text immediately; no spinner animation. Fluent says waits under one second should not animate, while AI response indicators should appear immediately to keep conversational flow — static text satisfies both. [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux)
- **1–3s:** spinner plus a concise `-ing` label.
- **Over 3s:** stage text, step count, or a determinate progress bar; use an honest fallback string ("Still working…") when progress details are unavailable. [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux)
- **Bounded waits:** first-token timeout ~45s, mid-stream stall timeout ~20s, total cap ~3 min → transition to the timeout error with partial work kept. No indeterminate spinner runs forever (fixes "spins forever").
- **Auto-retry:** at most one visible reconnect attempt before any token arrives ("Reconnecting… attempt 2 of 2"); never auto-retry rate limits, auth failures, or refusals. Manual **Retry** always uses the same request id so it cannot create duplicate notes.

## Error taxonomy and copy

Every message answers: what happened, is my work safe, what do I do next. No raw error codes, no "we", no blame. [HIG · Writing](https://developer.apple.com/design/human-interface-guidelines/writing)

| Condition | Copy (what happened · safety · next step) | Retry behavior |
|---|---|---|
| **Timeout** (no first token, or stream stalled) | "The assistant took too long to respond. Your note wasn't changed. [Retry]" If text arrived: "Partial draft kept." | Manual **Retry**; the previous partial stays available while the new attempt runs. |
| **Offline / connection lost mid-stream** | "Connection lost. Your partial draft was kept on this device. Reconnect to try again." | No auto-send on reconnect; **Retry** enabled when online; on-device option if available. |
| **Rate limit (429)** | "You've reached the AI limit for now. Your note wasn't changed. Try again in 30 seconds." (Use "in a few minutes" only when reset time is unknown.) | Countdown from the server reset time; **Retry** disabled until it ends; never auto-retries. |
| **Service unavailable (5xx / maintenance)** | "The assistant is temporarily unavailable. Your note wasn't changed. Try again in a few minutes." | Manual **Retry**. |
| **Sign-in expired** | "Sign in again to use the assistant. Your note is unchanged. [Sign in]" | No retry loop until signed in. |
| **Scope too long / context limit** | "This note is too long for one request. Try a smaller section or selection. [Choose section]" | Retry with a narrower scope; any truncated output is labelled incomplete. |
| **Refusal / unsafe request** | "I can't help with that request." Add a brief neutral reason when available; keep the prompt editable. Use neutral message styling, not danger-red error chrome. | No automatic retry; **Edit request** or **Dismiss**. |
| **Unknown / unexpected** | "Something went wrong while generating. Your note wasn't changed. [Retry] [Report a problem]" | Manual **Retry**; log diagnostics with a request id, never show stack traces. |

## Partial work and panel lifecycle
- **Stop preserves work.** Partial text stays in the panel as an editable, clearly labelled draft; the user chooses Copy, Insert as new note, Retry, or Discard. Nothing is auto-inserted or silently overwritten.
- **Zero-output stop** says "Stopped before anything was generated." and keeps the prompt so the user can retry without retyping.
- **Closing the panel does not cancel or discard.** The job keeps running with a visible status chip in the pane header; completion announces politely; the draft stays with the originating note. Navigating to another note never inserts into the wrong note — the request is scoped to its note id.
- **Background suspension:** checkpoint partial text locally; on return show "Generation stopped while the app was in the background. Partial draft kept. [Retry]".
- **Retry never overwrites silently:** if a partial exists, keep it available as "Previous attempt" until the new attempt finishes or is discarded.
- **Insert is idempotent and undoable:** repeated taps or retries cannot create duplicate notes; Insert adds a new note and shows "Summary added as a new note · Undo". Replacing a selection shows a preview diff with **Replace selection** and **Cancel**.

## Accessibility and motion
- **One polite status region** for milestones only: "Generating…", "Reading notes 4 of 12", "Stopped. Partial draft kept.", "Draft ready." Never bind it to streaming tokens. Set `aria-busy="true"` on the draft region while generating and clear it at the end; focus never moves. [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- **Errors** use `role="alert"` once (they need attention), keep focus where it is, and place **Retry** next in the tab order. Don't rely on red alone; pair an icon and text.
- **Keyboard:** **Stop**, **Retry**, **Copy**, **Insert**, and **Discard** are real buttons with visible text, ≥44×44px, reachable by Tab. An optional shortcut (for example `Cmd+.`) mirrors Stop but is never the only route. The panel is nonmodal, so focus is never trapped.
- **Reduced motion:** under `prefers-reduced-motion` / iPad Reduce Motion, remove shimmer, pulsing dots, animated ellipses, blinking carets, and striped progress bars; use static "Generating…" text and a static determinate bar when progress is known. "Jump to latest" moves instantly. Streaming text still appears; progress is conveyed by text, not motion or color.
- **AI identity at the point of use:** a persistent text label "AI draft · Check before using" plus one consistent AI signifier — not decorative gradients. [Carbon · Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai), [Carbon · AI label](https://www.carbondesignsystem.com/building-blocks/core/components/ai-label/guidelines), [Atlassian · Rovo UI](https://atlassian.design/rovo-ui/about-rovo-ui)
- **No blocked editor:** in split view the panel stays inside its own pane; in compact width it stacks below the editor or uses a nonmodal sheet. Never a modal spinner over the note. [HIG · Loading](https://developer.apple.com/design/human-interface-guidelines/loading)

### Accessible status markup (illustrative)

```html
<section class="assistant-panel" aria-labelledby="assistant-title">
  <h2 id="assistant-title">AI assistant</h2>
  <p id="assistant-scope">Draft for “Biology 201” · Generated on this iPad</p>

  <!-- Milestones only: "Generating…", "Reading notes 4 of 12", "Stopped. Partial draft kept.", "Draft ready." -->
  <p id="assistant-status" role="status" aria-live="polite" aria-atomic="true"></p>

  <div id="assistant-draft" aria-busy="true" aria-labelledby="draft-label">
    <p id="draft-label">AI draft · Check before using</p>
    <div class="draft-body" role="region" aria-label="Draft text" tabindex="0">…</div>
  </div>

  <div class="assistant-actions">
    <button type="button" id="stop-generation">Stop</button>
    <button type="button" id="retry-generation" hidden>Retry</button>
    <button type="button" id="insert-as-note" disabled>Insert as new note</button>
    <button type="button" id="discard-draft">Discard</button>
  </div>

  <!-- Shown/unhidden only on failure; role="alert" announces once without moving focus. -->
  <p id="assistant-error" role="alert" hidden>
    The assistant took too long to respond. Your note wasn't changed.
  </p>
</section>
```

- Keep the live region in the DOM from the start and update only its text at state transitions; do not re-announce the same string.
- Stream into `.draft-body` only — do not re-render the panel or replace focused controls on each chunk.
- Enable **Insert as new note** only when the run completes or stops with usable text, and guard it against double activation.

## Do not
- Do not use a modal spinner, full-screen loading overlay, or anything that blocks editing the note.
- Do not put `aria-live` on the streaming draft text or move focus to a finished/error message.
- Do not auto-scroll a user who scrolled up, animate a caret under reduced motion, or show a fake determinate percentage.
- Do not discard partial text on Stop, error, closing the panel, switching notes, or app backgrounding.
- Do not auto-retry rate limits, auth failures, or refusals; do not auto-send a saved prompt on reconnect.
- Do not blame the person ("You sent too many requests") or expose raw codes/stack traces.
- Do not use red alone for errors, sparkle/gradient decoration as the only AI label, or a toast for an error that needs **Retry**.
- Do not auto-insert AI output into the open note or overwrite a selection without a preview and explicit action.

## Acceptance checks
- [ ] The editor accepts typing and toolbar actions during every assistant state; no modal spinner, no focus trap, no frozen UI.
- [ ] Under 1s shows static status only (no spinner flash); 1–3s shows spinner plus `-ing` label; over 3s shows stage text, step count, or determinate progress; no fake percentages.
- [ ] Streaming does not force-scroll a user who scrolled up; "Jump to latest" appears; **Stop** stays visible and ≥44×44px.
- [ ] **Stop** freezes text and keeps partial work as a labelled draft; zero-output stop explains what happened; prompt is retained.
- [ ] Partial/previous attempt is never silently discarded or overwritten; Retry and Insert are idempotent; Insert creates at most one note and is undoable.
- [ ] Each error type states what happened, that the note is unchanged, and a next step; rate limit shows a wait time when known and never auto-retries; no raw error text.
- [ ] Offline is a persistent inline message, not a toast; partial is checkpointed; reconnect never auto-sends; on-device or non-AI fallback is offered when available.
- [ ] Closing the panel, switching notes, or backgrounding the app keeps the job/draft with the originating note; no cross-note insertion.
- [ ] VoiceOver announces start, milestones, stop, completion, and errors once; streaming tokens are not announced; focus never moves.
- [ ] Reduced motion removes shimmer/pulse/blink/animated bars; static progress text and determinate bar remain; status never relies on color alone.
- [ ] "AI draft · Check before using" is visible text at point of use; draft is editable; nothing is applied without explicit action.

## Manual / device checks
- [ ] Airplane mode on/off before sending, mid-stream, and during retry; Wi-Fi drop and reconnect on a physical iPad.
- [ ] Throttled network; server 429 with and without a reset time; simulated 45s first-token timeout and 20s stream stall.
- [ ] VoiceOver while streaming, on Stop, on error, and on completion; Reduce Motion + large text + split view.
- [ ] Close the panel, switch notes, background the app, and return; verify partial stays with the originating note.

## Why this follows the skill
- **Grounded in named sources:** Fluent Wait UX/AI harm, HIG Loading/Generative AI, Carbon for AI, Atlassian AI interaction guidelines, and WCAG 4.1.3 are each tied to concrete behavior, not pasted as slogans.
- **Precedence ladder applied:** accessibility (announced status, keyboard Stop, reduced motion) → iPadOS HIG (control, honesty, keep working) → project invariants (offline-first, non-destructive drafts, pane-scoped, 44px) → consensus (cancellable jobs with partial preservation, explicit AI labeling).
- **Behavior specified, not appearance:** timing thresholds, bounded waits, cancel semantics, partial retention, error copy, retry idempotency, announcements, and reduced-motion alternatives are all defined and testable.
- **Honest about defaults:** timeout values are marked as house defaults, not as rules quoted from a system.

## Sources
- [WCAG 4.1.3 Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [WCAG 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)
- [HIG · Loading](https://developer.apple.com/design/human-interface-guidelines/loading) · [HIG · Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators) · [HIG · Generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai) · [HIG · Writing](https://developer.apple.com/design/human-interface-guidelines/writing) · [HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux) · [Fluent · AI harm](https://fluent2.microsoft.design/ai-harm) · [Fluent · Responsible AI](https://fluent2.microsoft.design/responsible-AI/) · [Fluent · Message bar](https://fluent2.microsoft.design/components/web/react/core/messagebar/usage)
- [Carbon · Carbon for AI](https://www.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai) · [Carbon · AI label](https://www.carbondesignsystem.com/building-blocks/core/components/ai-label/guidelines)
- [Atlassian · AI interaction guidelines](https://atlassian.design/rovo-ui/ai-interaction-guidelines) · [Atlassian · Rovo UI](https://atlassian.design/rovo-ui/about-rovo-ui) · [Atlassian · Section message](https://atlassian.design/components/section-message/usage)
- DragoNote `UX_GUIDELINES.md` / `AGENTS.md` — offline-first, non-destructive drafts, pane awareness, 44px targets
