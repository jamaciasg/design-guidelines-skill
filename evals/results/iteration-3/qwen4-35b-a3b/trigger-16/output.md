I looked through the workspace (`README.md` plus `src/components/Sidebar.tsx`, `SyncDialog.tsx`, `src/lib/workspaceStore.tsx`) and there's no SQL in any of these files — it's a React + TypeScript frontend with no queries or schema files.

I can optimize the query, but I need to see it first. Could you share:

1. **The query itself** — paste it here or point me to the file it lives in.
2. **Your database** — PostgreSQL, MySQL, SQLite, etc.? Optimization differs a fair bit.
3. **The `notes` table schema and existing indexes** (or I can infer from `CREATE TABLE` if you have it).
4. **How it's used** — e.g., fetching a user's notes for a list view, pagination, sorting, search box, etc.

A couple of things I'll typically check once I see it:

- **Indexing**: whether `WHERE user_id = ?` (plus any sort/filter columns) has a matching composite index.
- **SELECT \***: pulling unnecessary columns like large `content`/`body` fields for list views.
- **Pagination**: keyset (cursor) pagination instead of `OFFSET` for large datasets.
- **Ordering + filtering**: avoiding filesorts by matching index column order to `WHERE`/`ORDER BY`.
- **N+1 patterns**: if this query runs per user in a loop, a batched approach with `IN (...)`.

Paste the query and I'll take it from there.
