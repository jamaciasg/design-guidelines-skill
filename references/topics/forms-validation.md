# Forms and validation

Forms are a conversation. Ask only for what you need, explain why when it is not obvious, validate without ambush, and never throw away work.

## Structure

- **Ask only what is necessary.** Carbon's forms guidance starts with respecting the user: collect only required information, explain why, and avoid requesting data you can derive or detect. [Carbon · Forms](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms)
- **Group by user intent.** Use short section titles and a logical sequence (for example, profile → preferences → review) rather than database order. [Carbon · Forms](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms)
- **Single-column by default** for reading and completion; two-column layouts increase scanning errors and break with zoom/localization. Place related short fields side-by-side only when the relationship is obvious (city/postal code, start/end date).
- **Top-aligned labels** are the safe default: they scan quickly, leave room for translation, and stay close to their fields. Carbon uses top-aligned labels as its default. [Carbon · Forms](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms)
- **Keep the path flexible, not fragmented.** Do not split a short form across many wizard steps unless the task is genuinely long or requires staged decisions. Allow back navigation and preserve answers.
- **Respect autofill and password managers.** Use meaningful `name`/`autocomplete` attributes, standard input types, and do not block paste. [WCAG 1.3.5](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html), [WCAG 3.3.8](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)

## Labels, help, and required fields

- **Every input needs a persistent visible label.** Placeholder text is supplementary and disappears when typing; it cannot be the label. [Fluent · Input](https://fluent2.microsoft.design/components/web/react/core/input/usage), [WCAG 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html)
- **Use helper text for format, constraints, or consequences** — for example, "Use 8+ characters" or "You can change this later". Helper text sits near the label/field and is linked via `aria-describedby`.
- **Required vs optional:** choose one convention per product. Carbon recommends marking only the minority: mark `(optional)` when most fields are required; mark `(required)` when most are optional. [Carbon · Forms](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms)
- **Input width should signal expected content length.** Short values get short fields; long text gets textareas. [Fluent · Input](https://fluent2.microsoft.design/components/web/react/core/input/usage)
- **Controls are not interchangeable.** Use a select for a known set of options when seeing all options matters; use radio buttons for a small mutually exclusive set; use checkboxes for independent booleans; use toggles for immediate, low-risk settings that do not require a save step. Carbon labels toggles for instant-updating settings. [Carbon · Forms](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms)

## Validation timing

Use the "reward early, punish late" pattern:

1. **Before interaction:** show only constraints that help (format, required/optional, cost, side effects). Do not show errors before the person has had a chance to type.
2. **While typing:** only validate when it is genuinely helpful and cannot feel like scolding (username availability, password-strength guidance). Do not flash errors on every keystroke for ordinary fields.
3. **On blur** (leaving a field): validate fields with clear constraints (email, date, number range). Keep the message next to the field and do not steal focus.
4. **On submit:** validate everything, show a summary at the top if there are multiple errors, move focus to the summary or first invalid field, and keep all entered values. [WCAG 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html), [WCAG 3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html)
5. **After correction:** clear the error as soon as it is resolved; re-validate on submit/blur rather than continuing to flash stale errors.

### Rules for error messages

- Say **what is wrong** and **how to fix it** in the field's own context: "Enter a date after today (for example, 30 Jun 2027)." Not "Invalid input."
- Use a persistent error icon plus text and an error border — not red alone. Material recommends an error icon and replacing supporting text with error text so layout height stays stable. [M3 · Text fields](https://m3.material.io/components/text-fields)
- Reserve the error's accessible description for the fix; associate it with the field via `aria-describedby` and set `aria-invalid="true"`.
- Do not erase the user's input on failure. Keep values, selection, and scroll position.
- Disable the submit button only if you also explain what is missing inline. Prefer enabling submit and showing targeted errors over a silent disabled button; if you disable, provide an always-visible reason. (House recommendation.)

## Save, confirm, and recover

- **Unsaved changes:** before closing a dirty form/editor, offer Save, Discard, and Cancel; never discard silently on backdrop click, Escape, or app backgrounding. [HIG · Modality](https://developer.apple.com/design/human-interface-guidelines/modality)
- **Autosave:** show status ("Saving…", "Saved", "Couldn't save — retry") and define conflict behavior. Do not show a success state until persistence is confirmed.
- **Consequential submissions** (payments, deletions, legal/health/financial data): provide a review/confirmation step, allow corrections, and make the final action reversible or explicitly confirmed. [WCAG 3.3.4](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html)
- **Redundant entry:** do not ask for the same information twice in one process unless re-entry is essential or the earlier value can be auto-filled/selected. [WCAG 3.3.7](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html)
- **Offline-first behavior:** queue or preserve drafts locally; tell people what is pending and when it will sync. A form that loses data when the network drops is broken regardless of visual polish.

## Validation and error review checklist

- [ ] Every field has a persistent, visible, programmatically associated label.
- [ ] Required/optional convention is consistent and explained once.
- [ ] Helper text is linked to its field; placeholders are never the only instruction.
- [ ] Validation timing is on blur/submit for normal fields; no error flash while first typing.
- [ ] Errors name the problem and a specific fix; input is preserved.
- [ ] Error summary/focus behavior works for keyboard and screen reader users on submit.
- [ ] Submit state has loading, success, and failure paths; duplicate submission is prevented.
- [ ] Unsaved changes are protected; autosave and sync conflicts have visible states.
- [ ] Form works at 200% text zoom, 400% page zoom/320px width, and with keyboard only.
- [ ] Consequential submissions offer review/correction/confirmation; no redundant re-entry.
- [ ] Password managers/autofill/paste are supported (no paste blocking or puzzle-only authentication).
