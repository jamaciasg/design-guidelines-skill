Quick heads-up before the message: this workspace doesn't actually contain a sync endpoint — it's a React + TypeScript notes app, and the only sync-related code is `src/components/SyncDialog.tsx`, a UI dialog that *simulates* syncing with a 1200ms `setTimeout` (no network calls, no backend). Also, this directory isn't a git repo, so I can't check a real diff.

Assuming you mean committing the sync dialog feature, here's a commit message:

```
Add sync dialog UI for notes

Introduce SyncDialog component with a progress indicator and
"Sync now" action. Sync is currently simulated client-side with a
1.2s timer; no backend endpoint is involved yet.

- Render modal overlay with last-synced status and progress bar
- Wire "Sync now" button to re-trigger the syncing state
- Close button dismisses the dialog via onClose callback
```

If you actually built a real sync endpoint elsewhere (server-side, a different repo/branch), share the diff or point me at it and I'll tailor the message to what it does — or if you want me to implement the endpoint and the message together, say the word.
