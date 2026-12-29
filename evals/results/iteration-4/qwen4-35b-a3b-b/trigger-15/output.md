There's no git repo or backend code in this workspace yet — just the React notes app with a mock `SyncDialog` — so I've drafted this based on the sync feature visible in the UI. Adjust the details to match your actual endpoint:

```
feat(sync): add POST /api/notes/sync endpoint

Add a batch sync endpoint so clients can push note changes and pull
server updates in a single round trip.

- Accepts a payload of upserted and deleted notes with per-item timestamps
- Resolves conflicts with last-write-wins and returns the updated items
- Responds with a sync cursor so clients can resume from last synced state
- Replaces the mock timer in SyncDialog with a real call to the endpoint
```

If you tell me the actual route, method, request/response shape, or conflict strategy, I can tighten it up — or if the change is smaller (e.g. just a stub endpoint), a one-liner like `feat(api): add /api/sync endpoint for notes sync` would work too.
