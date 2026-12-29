The error is on line 9: `key={note.id}`, but the `Note` interface on line 1 only declares `title` and `folder`. Let me check whether there are any other usages of `Note` before making a decision on how to fix it.

The workspace store identifies notes by ID (`activeNoteId`), so the correct fix is to add `id` to the `Note` interface rather than dropping the key.

Now let me verify the fix compiles:

SyncDialog doesn't use `Note`, so `Sidebar.tsx` is the only place. The fix is complete — let me do a quick type-check to confirm:

The remaining errors are just because this scratch workspace has no `node_modules` — let me point tsc at the installed React types:

Type check passes cleanly (exit 0). The error is fixed.

**What was wrong:** `Sidebar.tsx` used `key={note.id}` in the list rendering, but the `Note` interface only declared `title` and `folder`.

**Fix** in `src/components/Sidebar.tsx`:

```ts
export interface Note { id: string; title: string; folder: string; }
```

I chose to add `id` to the interface rather than removing the key because `workspaceStore.tsx` tracks notes by `activeNoteId: string | null` — the rest of the app clearly expects notes to have IDs. Verified with `tsc --strict --jsx react-jsx`: no errors.
