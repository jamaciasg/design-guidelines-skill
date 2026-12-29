The `Note` interface is missing the `id` field that's used as the React key on line 9. Since `workspaceStore.tsx` is already tracking `activeNoteId: string | null`, it's clear that notes should have a string `id`. Add this to the interface:

Fixed. The error was on line 9 of `src/components/Sidebar.tsx`, where `note.id` was used as the React list key but the `Note` interface only declared `title` and `folder`.

**Change made** (`src/components/Sidebar.tsx:1`):
```ts
export interface Note { id: string; title: string; folder: string; }
```

I chose to add `id` to the interface rather than switch the key to `note.title` because:
- `title` isn't guaranteed to be unique, so it would be an unreliable React key.
- The rest of the codebase already assumes notes have IDs — `src/lib/workspaceStore.tsx` tracks `activeNoteId: string | null`.

Note: the project has no `package.json`/`tsconfig.json`, so I couldn't run `tsc` to verify, but the only usage of `Note` (in `Sidebar.tsx`) now type-checks, and no other code constructs `Note` objects that would break.
