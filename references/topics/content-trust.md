# Content, trust, and safety

Words are part of the interface. Clear labels, honest status, and recoverable mistakes do more for trust than decoration.

## Voice and tone

- **Define a voice, adapt the tone.** Apple recommends establishing who you are talking to and how you want people to feel, then varying tone with the situation. [HIG · Writing](https://developer.apple.com/design/human-interface-guidelines/writing) Atlassian similarly separates voice (personality) from tone (situation-specific expression). [Atlassian · Voice and tone](https://atlassian.design/foundations/content/voice-tone)
- **Plain, concise, specific.** Use short sentences, active voice, present tense, and familiar words. Fluent's content design asks: who is the audience, what do they want to accomplish, and how might they feel? [Fluent · Content design](https://fluent2.microsoft.design/content-design/) Carbon's guidance emphasizes sentence-style capitalization for UI elements and concise labels. [Carbon · Content](https://www.carbondesignsystem.com/building-blocks/foundations/content)
- **Inclusive by default.** Avoid jargon, idioms that do not localize, gendered/generic assumptions, and culturally specific metaphors. Apple treats inclusion as an ongoing review of words, images, and assumptions. [HIG · Inclusion](https://developer.apple.com/design/human-interface-guidelines/inclusion) Atlassian's accessibility guidance suggests aiming for a reading level around ages 12–14. [Atlassian · Accessibility](https://atlassian.design/foundations/accessibility)
- **Be consistent.** Maintain a short glossary of product terms and use the same noun/verb for the same concept across navigation, buttons, empty states, errors, and settings. [HIG · Writing](https://developer.apple.com/design/human-interface-guidelines/writing)
- **Write for the device and input.** On touch devices say "tap", not "click"; on keyboard/pointer contexts say "select" or "press". [HIG · Writing](https://developer.apple.com/design/human-interface-guidelines/writing)

### Label patterns

| Instead of | Prefer | Why |
|---|---|---|
| Submit / OK / Done (for consequential actions) | Save changes / Create notebook / Delete 3 notes | Names outcome and scope |
| Click here | View sync settings | Descriptive link text helps scanning and screen readers [HIG · Writing](https://developer.apple.com/design/human-interface-guidelines/writing) |
| You don't have any notes | No notes yet — create your first note | Positive, action-oriented framing [Carbon · Empty states](https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states) |
| Invalid input | Enter a date after today, for example 30 Jun 2027 | Says what is wrong and how to fix it |
| Error 502 | Couldn't reach the server. Check your connection and try again. | Explains impact and recovery |
| We couldn't save your work | Couldn't save changes. Your draft is kept on this device. | Avoids unclear "we"; states data safety |

## Messages and errors

Every error message should answer up to three questions:

1. **What happened?** — a plain description of the problem, not a code unless it helps support.
2. **Why / what does it mean for my work?** — saved or lost? synced or local only? blocked or partial?
3. **What can I do now?** — a specific action (Retry, Keep local copy, Restore cloud copy, Fix connection).

Guidelines:

- Put the message next to the cause when possible; use a persistent surface when action is required. See `overlays-feedback.md`.
- Do not blame the person ("You entered invalid data") or use humor in a failure state unless the product's voice is well established and the stakes are low.
- Do not expose internal exception text, stack traces, or code to end users; log them for support instead.
- Pair error color with icon/text and make sure the message is announced. [WCAG 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html), [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- For destructive confirmations, repeat the object and consequence: "Delete notebook 'Thesis'? Its 14 notes will be moved to Trash for 30 days." Do not say "Are you sure?"
- For irreversible actions, say so explicitly and use a verb that matches the consequence ("Delete permanently", not "Continue").

### Status and sync copy

Offline-first products need an explicit vocabulary for data state. Consistent examples:

| State | Copy | Visual/behavior |
|---|---|---|
| Saved locally, not synced | Saved on this device · Waiting to sync | Calm indicator; do not alarm |
| Syncing | Syncing 3 changes… | Progress/status; allow continued work |
| Synced | All changes synced | Quiet confirmation without taking focus |
| Sync conflict | Sync conflict: choose which copy to keep | Persistent row/panel; explain both copies; never silently overwrite |
| Sync failed | Couldn't sync changes. Your local edits are safe. | Retry plus details; preserve local copy |
| Offline editing | Offline — changes will sync when you reconnect | Banner/status; clear what is affected |

## Destructive actions and consent

Copy and behavior must agree. If the copy says "Delete", the action deletes; if it can be undone, say how long. Avoid dark patterns:

- Do not make the destructive choice the only visually prominent button.
- Do not use confusing button pairs ("Yes/No" to a negative question).
- Do not hide cancel, make it tiny, or require scrolling to find it.
- Do not shame the user for declining ("No, I don't want to improve my notes").
- Do not imply an action is reversible when it is not.
- For permissions, explain what is requested, why, and what happens if declined; request at the moment of need. Apple advises concise, specific explanations of data use. [HIG · Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy)
- For AI actions, follow `ai-interaction.md`: label AI involvement, show what data is used, and ask before consequential actions.

## Localization and globalization

- Write source strings that can expand by 30–100% in translation; avoid fixed-width buttons and single-line labels with no room.
- Use full sentences with named placeholders; never concatenate translated fragments. Use ICU MessageFormat/Intl for plurals, gender, and dates.
- Use locale-aware formatting for numbers, dates, times, currency, and units; do not hard-code `MM/DD/YYYY`.
- Avoid text embedded in images; if unavoidable, provide localized alternatives.
- Keep bidirectional layout in mind: icons that imply direction (back, forward, progress) mirror; universal symbols (clock, media controls) do not. [HIG · Right to left](https://developer.apple.com/design/human-interface-guidelines/right-to-left)
- Atlassian and Carbon both publish date/time and number conventions; follow the host product's locale layer rather than hand-formatting. [Atlassian · Date and time](https://atlassian.design/foundations/content/date-time)

## Trust cues for data and sync

- **Tell people where their data is.** "Saved on this device" vs "Synced to cloud" is more useful than a generic cloud icon.
- **Never silently resolve destructive conflicts.** Show a comparison or clear summary and let people choose or restore.
- **Honor system and accessibility preferences.** Systemwide settings (text size, reduced motion, dark mode, contrast) are user intent, not suggestions. [HIG · Settings](https://developer.apple.com/design/human-interface-guidelines/settings)
- **Be transparent about background work.** If sync, export, or AI processing is running, show status and what happens if the person leaves or goes offline.
- **Don't over-alert.** Reserve interruptions for things that need action; use quiet inline confirmation for routine success. [HIG · Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [Fluent · Wait UX](https://fluent2.microsoft.design/wait-ux/)

## Content review checklist

- [ ] Action labels name the outcome, not the mechanism.
- [ ] Error copy states what happened, impact on the user's work, and the next step.
- [ ] Destructive actions name object/count/consequence; confirmations match reversibility.
- [ ] Sync/offline/AI status copy is consistent across the product.
- [ ] No dark patterns, shaming, or ambiguous button pairs.
- [ ] Inclusive, plain language at a reasonable reading level; no idioms that fail localization.
- [ ] Strings can expand; plural/date/number formatting is locale-aware.
- [ ] Permission requests explain what, why, and the consequence of declining.
- [ ] Status changes are conveyed by text/icon, not color alone.
