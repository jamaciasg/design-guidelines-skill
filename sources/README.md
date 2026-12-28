# Sources, coverage, and refresh workflow

This directory records **what was reviewed** without republishing third-party documentation.

## Files

- `manifest.json` — one entry per source: owner, role, official entry URL, terms URL, access method, coverage file, license status, and redistribution posture.
- `coverage/<id>.json` — page-level index for each system: URL, path, title, section, kind, optional content hash, lastmod, plus counts by section/kind and sync metadata.
- Raw page text is written to `.cache/<id>/` during maintenance runs and is **gitignored**.

## Coverage snapshot

| System | Indexed pages | Sections | Notes |
|---|---:|---|---|
| `apple-hig` | 173 | getting-started 10, foundations 19, patterns 26, components 73, inputs 14, technologies 30, overview 1 | Official Markdown endpoints; 4 Apple-linked URLs that returned 404 were excluded |
| `material-3` | 386 | components 150, foundations 72, styles 38, develop 5, blog 113, articles 7, overview 1 | Sitemap URLs; 83 grouped doc pages fetched from embedded page-data JSON (`2026-12-17_12-20-16`) |
| `fluent-2` | 131 | components 83, foundations 24, content-engineering 15, getting-started 4, helpdesk 4, overview 1 | Official sitemap; helpdesk pages indexed but not text-fetched |
| `carbon` | 306 | components 189, foundations 30, experiences 22, getting-started 36, articles 11, data-visualization 10, tutorials 3, support 3, overview 1, search 1 | Official sitemap set; text fetched for foundations/components/data-viz/experiences |
| `atlassian` | 372 | components 313, foundations 32, rovo-ui 12, getting-started 10, plus amp/design-system/overview/release-phases/tools | Discovered via navigation crawl; license restricts reuse — link/cite only |

`wcag-22-aa` is manual/reference-only and has no coverage file.

## Access methods

- **Apple HIG:** official Markdown (`/design/human-interface-guidelines/<slug>.md`), discovered by crawling HIG collection links. Sections are assigned by walking collection pages only, so article cross-links do not reassign sections.
- **Material 3:** sitemap + embedded route map in the public Angular bundle → grouped page JSON. One content file can back several sitemap tab URLs (e.g., overview/specs/guidelines/accessibility). Coverage hashes apply where a route URL matches a sitemap URL.
- **Fluent 2:** sitemap index → page HTML → `<main>` text.
- **Carbon:** sitemap index → page HTML → `<article>`/`<main>` text.
- **Atlassian:** BFS crawl from the home page under official doc prefixes; filters out deep changelog/code-example URLs and 404 traps. `window.location.href` redirects are followed manually.

## Policy

1. **No tracked raw text.** Only metadata, titles, URLs, hashes, and curated original synthesis are committed.
2. **No automatic edits to guidance.** `sync-sources.mjs` proposes change reports; a maintainer decides how references change.
3. **Respect licenses.** See `ATTRIBUTION.md`; Atlassian is reference-only and no passages are copied.
4. **Be polite.** Sequential per-system runs, bounded concurrency (default 5), timeouts, retries with backoff, 30s request timeouts, no search-parameter crawling.
5. **Review dates are explicit.** Each digest states the snapshot date; update it when re-reviewed.

## Commands

```bash
# Full sync of all systems: refresh coverage + write raw text to .cache/, write change report
node scripts/sync-sources.mjs

# Single system
node scripts/sync-sources.mjs --system material-3
node scripts/sync-sources.mjs --system apple-hig --concurrency 6

# Index-only: refresh coverage metadata without fetching page text
node scripts/sync-sources.mjs --index-only

# Check mode: do not modify coverage or cache; writes .cache/change-report.md only
node scripts/sync-sources.mjs --check --index-only

# Debug cap (per-system meaning varies: max pages for Apple/Atlassian, max content pages for others)
node scripts/sync-sources.mjs --system fluent-2 --limit 5
```

`--check` reports added, removed, and changed pages. In **index-only** mode it preserves known metadata/hashes for existing URLs and reliably detects URL additions/removals from the sitemaps/crawls (Apple and Atlassian still enumerate their pages; Fluent/Carbon/Material rely on their index endpoints). In **full** mode it also fetches page text and reports content-hash, title, section, or kind changes. Run a full check periodically to catch text drift.

## Refresh checklist

- [ ] Run full sync or targeted `--system` sync.
- [ ] Read `.cache/change-report.md`; triage new/removed/changed pages.
- [ ] Read relevant `.cache/<system>/…md` files and linked live pages.
- [ ] Update affected references/examples/system digests and snapshot dates.
- [ ] Update coverage counts in `system` digests or README if page counts changed materially.
- [ ] Run `npm run validate`.
- [ ] Update `CHANGELOG.md` and version if behavior/guidance changed.

The scheduled `source-watch` Action runs `--check --index-only` and uploads `.cache/change-report.md` as an artifact plus a job summary. It never commits or opens PRs.
