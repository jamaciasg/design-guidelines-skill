# Example 05 — Settings form audit (synthetic)

**Teaching example.** Synthetic JSX; not a claim about current DragoNote code. Shows a compact review with concrete fixes and revised markup.

## Input

> Audit this settings form for usability and accessibility:
>
> ```tsx
> <form className="space-y-2">
>   <input
>     placeholder="Display name"
>     className="h-8 w-full border rounded"
>     onChange={(e) => {
>       if (!e.target.value) setError('Invalid');
>     }}
>   />
>   <input placeholder="Email" type="email" className="h-8 w-full border rounded" />
>   {error && <p className="text-red-500">{error}</p>}
>   <button disabled={!!error} className="h-8 px-3">Submit</button>
> </form>
> ```
>
> Used on an iPad in a settings pane. Errors appear while the user is still typing.

## Output

# Settings form — design review

## Verdict
The form is not usable as written: labels disappear, errors fire before the person has finished, the error message does not say how to recover, and controls are below touch size. A focused rewrite fixes all of these without new dependencies.

**Scope:** synthetic JSX and behavior description; no live render. **Not verified:** actual color contrast values, real screen-reader output, iPad keyboard behavior.

## Findings

### High

- **Placeholders are the only labels** — both `<input>` elements
  - **Evidence:** `placeholder="Display name"` and `placeholder="Email"` with no `<label>` or `aria-label`.
  - **Why it matters:** The prompt disappears once someone types, screen readers have no persistent label, and WCAG requires labels/instructions for input. [WCAG 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html), [Fluent · Input](https://fluent2.microsoft.design/components/web/react/core/input/usage)
  - **Fix:** Add visible `<label htmlFor>` elements ("Display name", "Email") above each field. Use a placeholder only for an example/hint, e.g. `placeholder="e.g. Alex Rivera"`, linked via `aria-describedby` if needed.
  - **Verify:** Labels remain visible after typing; screen reader announces each field's label.

- **Validation fires on every keystroke with an unhelpful message** — `onChange` + `setError('Invalid')`
  - **Evidence:** The first keystroke triggers validation; clearing the field yields only "Invalid" in red.
  - **Why it matters:** People are told they are wrong before they finish, and "Invalid" gives no way to fix it. WCAG requires errors to be identified in text and, when known, suggest a correction. [WCAG 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html), [WCAG 3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html)
  - **Fix:** Validate on **blur** and **submit** (and for async checks like email availability only when useful). Keep input and show a specific error: "Enter a display name." Place it under the field and link with `aria-describedby`; set `aria-invalid="true"` only while invalid.
  - **Verify:** Typing does not show an error; leaving the field empty shows the specific message; correcting clears it.

- **`Submit` is disabled with no explanation** — `<button disabled={!!error}>`
  - **Evidence:** Any error disables the button; nothing tells the person why it is unavailable. The label "Submit" is generic.
  - **Why it matters:** A disabled primary action hides the next step and is not keyboard-focusable; users may not know what to fix. Generic labels obscure the consequence. [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [Carbon · Dialogs pattern](https://www.carbondesignsystem.com/building-blocks/core/patterns/dialogs)
  - **Fix:** Keep the button enabled, label it **"Save changes"**, and validate on submit; move focus to the first invalid field/summary. If you must disable, show an always-visible explanation beside the button (not a hover-only tooltip). Prevent double submission with a loading state.
  - **Verify:** Keyboard focus reaches the button; activating with an empty name shows the field error and focuses it; rapid double activation submits once (disabled/loading + status).

- **32px controls fail the 44px touch baseline** — `h-8` on inputs and button
  - **Evidence:** Visual/interactive height is `h-8` (32px).
  - **Why it matters:** DragoNote requires ≥44×44px targets on iPad; HIG's minimum is 44×44pt. [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
  - **Fix:** Use `min-h-11` (44px) or taller inputs and `min-h-11 min-w-11` buttons with comfortable spacing; let inputs grow with text size.
  - **Verify:** Measure control boxes at ≥44px high in the running app; keyboard focus ring is visible.

### Medium

- **Error is color-only and not programmatically associated** — `<p className="text-red-500">{error}</p>`
  - **Evidence:** Error text is red, not linked to the field via `aria-describedby`/`aria-errormessage`, no icon, and it appears globally rather than with the field.
  - **Why it matters:** Color-blind users may miss the cue; screen readers may not associate the message with the field. [WCAG 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html), [WCAG 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
  - **Fix:** Place the message next to the field with an error icon/text label, `role="alert"` or focused error summary as appropriate, and associate it via `aria-describedby`.
  - **Verify:** Error reads with the field label in VoiceOver; message still understandable in grayscale.

- **No helper text or format guidance; no autofill purpose**
  - **Evidence:** Email field has no `autoComplete="email"`, no hint about what the email is used for or whether it is required.
  - **Fix:** Add `autoComplete="email"` and `inputMode="email"`; state if optional or required; add brief helper text only if it helps ("Used for sync recovery"). [WCAG 1.3.5](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html)
  - **Verify:** Autofill suggests email; helper text is linked and not used as the label.

## Revised markup (illustrative)

```tsx
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

function validate() {
  const next: typeof errors = {};
  if (!name.trim()) next.name = 'Enter a display name.';
  if (!email.trim()) next.email = 'Enter your email address.';
  else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter an email like name@example.com.';
  return next;
}

function onSubmit(e: React.FormEvent) {
  e.preventDefault();
  const next = validate();
  setErrors(next);
  if (Object.keys(next).length > 0) {
    document.getElementById(next.name ? 'display-name' : 'email')?.focus();
    return;
  }
  setStatus('saving');
  // await saveProfile({ name, email }); then setStatus('saved') or 'error'
}

<form onSubmit={onSubmit} noValidate className="space-y-4">
  <div>
    <label htmlFor="display-name" className="block text-sm font-medium">Display name</label>
    <input
      id="display-name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      onBlur={() => name.trim() === '' && setErrors((p) => ({ ...p, name: 'Enter a display name.' }))}
      autoComplete="name"
      aria-invalid={Boolean(errors.name)}
      aria-describedby={errors.name ? 'display-name-error' : undefined}
      className="mt-1 min-h-11 w-full rounded-lg border px-3"
    />
    {errors.name && <p id="display-name-error" className="mt-1 text-sm text-danger">Enter a display name.</p>}
  </div>
  <div>
    <label htmlFor="email" className="block text-sm font-medium">Email</label>
    <input
      id="email"
      type="email"
      inputMode="email"
      autoComplete="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      aria-invalid={Boolean(errors.email)}
      aria-describedby={errors.email ? 'email-error' : 'email-help'}
      className="mt-1 min-h-11 w-full rounded-lg border px-3"
    />
    <p id="email-help" className="mt-1 text-sm text-muted">Used for sync recovery. We never share it.</p>
    {errors.email && <p id="email-error" className="mt-1 text-sm text-danger">Enter an email like name@example.com.</p>}
  </div>
  <button type="submit" disabled={status === 'saving'} className="min-h-11 rounded-lg px-4 font-medium">
    {status === 'saving' ? 'Saving…' : 'Save changes'}
  </button>
  <p role="status" aria-live="polite">{status === 'saved' ? 'Changes saved.' : status === 'error' ? "Couldn't save changes. Your entries are still here — try again." : ''}</p>
</form>
```

> Token names like `text-danger`/`text-muted` are placeholders for the host product's semantic tokens.

## What works
- The form is short and has a clear mental model (two fields + save).
- Using a single-column layout is appropriate.

## Recommended next pass
1. Add persistent labels, specific error copy, and blur/submit validation.
2. Make the submit action explicit, enabled, and double-submit-safe.
3. Fix 44px targets, error association, helper text, and autofill attributes.

## Manual / device checks
- [ ] VoiceOver: labels, helper text, errors, and "Changes saved" are read in a sensible order.
- [ ] iPad software keyboard: focused field and Save button stay visible; controls remain 44px.
- [ ] 200% text zoom / narrow pane: no clipping or overlapping.

## Sources
- [WCAG 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html) · [WCAG 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) · [WCAG 3.3.3](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html) · [WCAG 1.3.5](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html)
- [Fluent · Input](https://fluent2.microsoft.design/components/web/react/core/input/usage) · [Carbon · Forms](https://www.carbondesignsystem.com/building-blocks/core/patterns/forms) · [M3 · Text fields](https://m3.material.io/components/text-fields) · [HIG · Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- DragoNote `UX_GUIDELINES.md` — 44×44 touch baseline
