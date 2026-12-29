This is a classic validation-timing problem. The fix has two parts:

## 1. Stop validating while typing — use "reward early, punish late"

Errors that appear mid-keystroke feel like scolding and fire before the person has had a chance to finish (e.g., "email invalid" flashes while they're still typing the domain). The consensus pattern:

- **Before typing:** show only helpful constraints as helper text ("Use 8+ characters"), not errors.
- **While typing:** only validate when live feedback is genuinely useful and non-punitive — password strength, username availability. Never on ordinary fields.
- **On blur:** validate fields with clear constraints (email, date, number), show the message next to the field, don't steal focus.
- **On submit:** validate everything; if multiple errors, show a summary, move focus to the first invalid field, and **keep every entered value**.
- **After correction:** clear the error as soon as the field becomes valid — don't let stale errors linger while they keep typing.

Error copy should name the problem *and* the fix ("Enter a date after today, e.g. 30 Jun 2027"), tied to the field via `aria-describedby` + `aria-invalid`, with an error icon — not just red color.

## 2. Make Save never a silent dead end

A disabled Save with no explanation is a trap — especially for screen-reader users, who can't hover to discover why. Two healthy options, in order of preference:

- **Recommended: keep Save enabled.** Let the person click it, then validate on submit and show targeted errors with the focus moved to the first problem. The button only fails loudly, in context, with instructions (this is WCAG 3.3.3, Error Suggestion).
- **If you must disable it:** the reason must be always visible inline, not a tooltip — e.g., a persistent note above the button: *"Enter a valid email address to save."* Re-enable and hide it the moment the blocker is resolved, and don't disable based on stale state mid-typing.

Also worth checking while you're in there: if someone closes the settings form with unsaved changes, offer Save/Discard/Cancel rather than discarding silently.

I don't see a settings form in this workspace (just `Sidebar`, `SyncDialog`, and `workspaceStore`), so if this is in another repo, point me at it and I can make the change — the typical fix is moving validation from `onChange` to `onBlur`/submit and swapping the silent `disabled` for a submit-time error summary or a visible inline reason.
