I looked through the workspace before writing the message, and there's a mismatch worth flagging: **there is no actual sync endpoint in this codebase.** The workspace isn't even a git repo, and the only sync-related code is `src/components/SyncDialog.tsx` — a pure-frontend dialog that fakes a sync with a `setTimeout` (no fetch, no API, no backend).

Based on what actually exists, here's a commit message that's honest about the change:

```
feat: add sync dialog with simulated sync flow

Introduce SyncDialog component for the notes workspace:

- Modal with idle / syncing / done progress states
- "Sync now" button triggers a fake 1.2s sync cycle
- Displays last-synced timestamp (hardcoded)

Note: this is UI scaffolding only — no backend sync
endpoint or network calls are wired up yet.
```

If you actually built a backend endpoint somewhere else (or plan to), tell me what it does and I'll write the message for that instead. For example, if it's a real POST endpoint, something like:

```
feat: add POST /api/sync endpoint for note synchronization

- Accepts full note set, merges with server state by updatedAt
- Returns merged notes and server timestamp
- Idempotent per client to tolerate retries
```

Want me to initialize a git repo here and make the commit, or are you working with a different codebase?
