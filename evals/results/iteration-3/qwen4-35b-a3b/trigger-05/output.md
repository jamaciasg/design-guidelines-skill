This is a classic validation-timing and disabled-button problem. Here's the recommended behavior:

## Validate on blur and submit — not on keystroke

Use the **"reward early, punish late"** pattern ([WCAG 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html), [3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html)):

1. **While typing:** show nothing for ordinary fields. Error flashes mid-word feel like scolding. (Only exception: async checks that genuinely help, like username availability or password strength.)
2. **On blur:** validate fields with clear constraints (email, number range). Show the message under the field; don't steal focus.
3. **On submit:** validate everything, keep all entered values, and focus the first invalid field (or a summary if there are several).
4. **As soon as a field becomes valid,** clear its error — don't leave stale errors flashing while someone fixes things.

Each error should say **what's wrong and how to fix it** in the field's own context — "Enter an email like name@example.com," not "Invalid" — with an error icon plus text, not red color alone, linked via `aria-describedby` and `aria-invalid="true"`.

## Don't silently disable Save

The disabled-button-with-no-reason pattern hides the next step and can't even be reached by keyboard. Two acceptable fixes:

- **Recommended:** keep Save **enabled**, validate on submit, and jump focus to the first invalid field. The user learns exactly what's wrong by trying.
- **If you must disable** (e.g., nothing has changed yet, so there's nothing to save): show an always-visible inline explanation next to the button ("Fix 1 field to save" / "No changes to save"). Never a hover-only tooltip, and never disable it because of an error state that's silently suppressing the reason.

Either way, label the button with the consequence ("Save changes"), and guard against double-submission with a loading state.

**Net effect for your users:** no errors appear until they leave a field or hit Save; if Save is ever disabled, the screen always says why. If you'd like, share the form's code or a screenshot and I can review it against these rules and suggest concrete fixes.
