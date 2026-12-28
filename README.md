# design-guidelines

A portable Agent Skill for UI/UX design, review, and implementation. It synthesizes **Apple Human Interface Guidelines**, **Material Design 3**, **Microsoft Fluent 2**, **IBM Carbon**, **Atlassian Design System**, and the **WCAG 2.2 AA** accessibility floor into one opinionated workflow with topic guides, system digests, DragoNote recipes, worked examples, and evals.

- **Skill ID:** `design-guidelines`
- **Version:** `1.0.0` · **Sources reviewed:** 2026-12-28
- **Runtime:** plain Markdown; no dependencies. Optional maintenance scripts need Node.js 22.18+.
- **License:** MIT for original content and scripts. Source-system documentation remains the property of its owner — see [ATTRIBUTION.md](ATTRIBUTION.md).

## What it does

| Mode | Use it for |
|---|---|
| **Design** | Turn constraints into a structured UI spec: hierarchy, states, accessibility, motion, copy, responsive behavior |
| **Review** | Audit a screen, screenshot, component, or front-end diff: severity-ranked findings with evidence, fixes, acceptance checks |
| **Implement** | Build or adjust a component using the host product's tokens/components, not a foreign skin |
| **Decide** | Choose between patterns (sheet vs dialog vs popover; confirm vs undo; dense vs comfortable) |
| **Compare / Explain** | Compare the five systems on a topic, resolve conflicts with a precedence ladder, and recommend one path |
| **AI UX** | Design/review AI and agent surfaces with transparency, provenance, consent, autonomy levels, wait UX, and fallbacks |

The core idea: **the five systems disagree on purpose**. The skill applies a precedence ladder instead of averaging them:

1. User safety and accessibility (WCAG 2.2 AA floor)
2. Target platform conventions (Apple HIG for DragoNote / iPad-first)
3. Project invariants and existing design system
4. Cross-system consensus
5. Borrowed patterns (ideas, not visual skins)

Read [SKILL.md](SKILL.md) for the full operating contract.

## Install

The repository root **is** the skill directory. Clone or copy it into a harness skills folder, or use the installer.

```bash
git clone https://github.com/jamaciasg/design-guidelines-skill.git
cd design-guidelines-skill

# OpenCode (user-level, available in every project)
node scripts/install.mjs --harness opencode --scope user

# OpenCode (project-level; run this command from the target project root)
node scripts/install.mjs --harness opencode --scope project

# Claude Code
node scripts/install.mjs --harness claude --scope user

# Generic Agent Skills path (Codex-style ~/.agents/skills or <project>/.agents/skills)
node scripts/install.mjs --harness agents --scope user

# Explicit location or development symlink
node scripts/install.mjs --target /path/to/skills/design-guidelines
node scripts/install.mjs --harness opencode --scope user --symlink --force
```

Preset destinations:

| Harness | User scope | Project scope (run from project root) |
|---|---|---|
| `opencode` | `~/.config/opencode/skills/design-guidelines` | `<project>/.opencode/skills/design-guidelines` |
| `claude` | `~/.claude/skills/design-guidelines` | `<project>/.claude/skills/design-guidelines` |
| `agents` | `~/.agents/skills/design-guidelines` | `<project>/.agents/skills/design-guidelines` |

Restart or reload your harness if it caches the skill list. Other Agent Skills-compatible harnesses can clone/copy the repo root into their skills directory or pass `--target`.

## Example requests

- "Review our proposed iPad writing-toolbar change (`evals/fixtures/toolbar-snippet.tsx`)."
- "Should the sync-conflict screen be a sheet, dialog, popover, or inline panel in split view?"
- "Our settings form validates while I type and disables Save without explanation — audit it."
- "Compare what Apple HIG, Material, Fluent, Carbon, and Atlassian say about target sizes, then give one rule for our touch app and dense web admin."
- "Spec the pen-shelf minimize animation, including reduced motion."
- "Design a private, non-invasive AI summarization feature for notes."

Worked answers are in [examples/README.md](examples/README.md).

## Repository map

```text
SKILL.md                         Agent entry point: modes, precedence, routing, quality gates
references/
  index.md                       Topic × system routing table
  synthesis/                     Precedence/conflicts, cross-system principles, emerging radar, anti-patterns
  topics/                        11 decision guides: foundations, layout, navigation, controls/input,
                                 overlays/feedback, forms, data-dense UI, accessibility, motion,
                                 content/trust, AI interaction
  systems/                       Apple HIG, Material 3, Fluent 2, Carbon, Atlassian, WCAG 2.2 AA
  profiles/dragonote.md          DragoNote-specific iPad/Pencil/split-pane overlay
  templates/                     Design spec, review, comparison, implementation handoff
examples/                        6 worked examples + 2 React/Tailwind code recipes
evals/                           8 task evals, 20 trigger queries, rubric, fixtures
sources/
  manifest.json                  Owners, access methods, licensing/redistribution notes
  coverage/                      Page-level indexes for the five systems
  README.md                      Source policy and refresh workflow
scripts/
  sync-sources.mjs               Coverage/hash sync + change report (never auto-edits references)
  validate-skill.mjs             Offline checks for links, coverage, evals, budgets
  install.mjs                    Install to harness skill folders
.github/workflows/               Validation CI + scheduled source watch
```

## Source coverage (snapshot 2026-12-28)

| System | Indexed pages | How it is accessed | Public reuse posture |
|---|---:|---|---|
| Apple HIG | 173 | Official Markdown representations discovered via navigation crawl | Link + paraphrase + short attributed quotes; no mirroring |
| Material 3 | 386 sitemap URLs (113 blog); 83 grouped doc pages distilled | Sitemap + embedded page-data JSON (`2026-12-17_12-20-16`) | Link + paraphrase + short quotes |
| Fluent 2 | 131 | Official sitemaps + server-rendered pages | Link + paraphrase + short quotes |
| Carbon | 306 | Official sitemap set + static pages | Link + paraphrase + short quotes |
| Atlassian Design System | 372 | Official navigation crawl | **Reference-only; license restricts adaptation/redistribution** — no copied passages |
| WCAG 2.2 AA | Standard | Cited by criterion number | Link/cite |

The public repo contains **curated synthesis and page metadata, not fetched page text**. Raw page text is written only to `.cache/` (gitignored) during maintenance syncs. See [sources/README.md](sources/README.md).

## Design decisions

- **Curated, cited synthesis over a raw mirror.** A skill works by loading the right small reference at the right time; a full mirror would be stale, huge, and legally uneven.
- **Complete coverage index, not one file per page.** Every discovered page is catalogued in `sources/coverage/`; guidance is distilled into topic/system guides so the agent can load 2–4 files per task.
- **No auto-generated guidance.** `sync-sources.mjs` detects added/removed/changed pages and reports them; humans/agents decide how references change.
- **Evidence readability.** References distinguish Consensus, System-specific, and House recommendation. Official links are inline and validated against the committed coverage index.
- **DragoNote profile is an overlay.** Generic core stays reusable; DragoNote's live `UX_GUIDELINES.md` and `AGENTS.md` remain canonical.
- **Emerging ≠ best practice.** The radar labels Established / Emerging / Experimental (e.g., Material physics motion, Liquid Glass/materials, agent UX).

## Maintain

```bash
npm run validate           # offline: frontmatter, links, source-coverage membership, evals, JSON
npm run test               # same as validate

# Full refresh (fetches page text into .cache/ and rewrites coverage metadata)
node scripts/sync-sources.mjs

# Change detection only (no coverage/cache writes)
node scripts/sync-sources.mjs --check --index-only
node scripts/sync-sources.mjs --system material-3 --check
```

After a sync:

1. Read `.cache/change-report.md` and inspect changed pages in `.cache/<system>/`.
2. Update affected references/examples manually; keep citations traceable.
3. Run `npm run validate` (and type-check code examples if you changed them).
4. Bump `metadata.version`/CHANGELOG when guidance meaningfully changes.

The scheduled workflow `.github/workflows/source-watch.yml` runs the change check and uploads the report; it never pushes content.

## Evals

- **Task evals:** 8 realistic prompts in [evals/evals.json](evals/evals.json), with fixtures and assertion lists.
- **Trigger evals:** 20 queries (10 positive, 10 near-miss negative) in [evals/trigger-evals.json](evals/trigger-evals.json).
- **Rubric:** [evals/rubric.md](evals/rubric.md).
- **Results log:** [evals/results/](evals/results/) — only executed evaluations are recorded.

To evaluate without a harness runner, open two fresh sessions (one instructed to read this `SKILL.md`, one without it) and grade both outputs with the rubric. Do not treat a single-context self-check as an independent benchmark.

### Evaluation snapshot

Iteration 1 ran 3 representative evals (1 toolbar review, 5 cross-system target sizes, 7 AI agent proposal) in fresh independent subagent sessions, with vs without the skill, on `deepseek/deepseek-v4.1-flash-1214`. Iteration 2 reran eval 7 after a depth-control edit.

| Eval | Baseline avg | With-skill avg | Key difference |
|---|---:|---:|---|
| 1 — DragoNote toolbar review | 4.00 (fail) | **4.83** | With-skill cited HIG/WCAG/DragoNote and caught the fixed toolbar order; baseline left Laser Pointer in overflow and cited nothing |
| 5 — Cross-system target sizes | 3.17 (fail) | **4.83** | Baseline fabricated Fluent/Carbon/Atlassian numbers; with-skill matched the official pages, including Carbon's 44px icon rule and Atlassian's 24px pointer statement |
| 7 — AI agent proposal | 4.17 | **4.83** (iter 2; 4.67 iter 1) | Both were safe; with-skill added official grounding, wait/stop states, provenance, and DragoNote integration. Depth control cut output from 26k to 13.2k chars |

**Limitations:** 3 of 8 task evals, one model, grader not blind, trigger evals not executed (no reliable skill-selection telemetry in subagent sessions). With-skill runs cost more time/tokens. Full transcripts, scores, and caveats: [`evals/results/`](evals/results/).

## Attribution and license

Original skill content and scripts are MIT-licensed. Apple HIG, Material Design, Fluent 2, Carbon, Atlassian Design System, and WCAG are owned by their respective organizations; this project is not affiliated with or endorsed by them. [ATTRIBUTION.md](ATTRIBUTION.md) lists sources and usage constraints. In particular, **Atlassian Design System content is reference-only** under its license; do not copy from this repo into a product as if it were ADS guidance.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Keep edits focused, cite sources, run `npm run validate`, and do not add raw fetched documentation to git.
