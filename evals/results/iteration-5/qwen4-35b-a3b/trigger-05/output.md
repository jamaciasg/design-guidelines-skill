Both symptoms are classic validation-timing mistakes. Here's the behavior to target:

## 1. Stop validating while typing — validate on blur or submit

Use the **"reward early, punish late"** pattern ([WCAG 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html), 3.3.3):

- **Before typing:** show only helper constraints ("Use 8+ characters"), never errors.
- **While typing:** don't validate at all for ordinary fields. Error flashes on every keystroke read as scolding — people watch the message disappear mid-word and lose trust. (Exception: genuinely helpful live checks like username availability or password strength.)
- **On blur:** validate fields with clear constraints (email, number range). Keep the message next to the field; don't steal focus.
- **On submit:** validate everything, and clear each error the moment it's corrected — don't keep flashing stale ones.

## 2. Don't silently disable Save

Two acceptable designs — pick one:

- **Preferred:** keep Save **enabled**; validate on click, then show targeted inline errors, move focus to the first invalid field, and show a summary at the top if there are several. A person should be able to try, not guess.
- **If you must disable:** give an always-visible reason, e.g. "Fix 2 errors to save" or a tooltip/count — a disabled button with no explanation is a dead end. (House recommendation from the synthesis; WCAG-wise it borders on a hidden essential action.)

## 3. Make errors actionable

- Say **what's wrong and how to fix it** in the field's context: "Enter a date after today (for example, 30 Jun 2027)" — not "Invalid input."
- Use an error **icon + text + border**, not red alone (color-only fails [WCAG 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)); link the message via `aria-describedby` and set `aria-invalid="true"` so screen readers announce it.
- **Never erase** what was typed on failure — preserve values, selection, and scroll position.

The one-sentence version: *errors appear after a field is left (or on submit), they say what to fix and where, and Save is never a mystery-disabled button.*

If you share the form component or a screenshot, I can point at the exact changes (validation trigger, disabled-state logic, focus handling).
