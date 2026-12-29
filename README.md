# design-guidelines

> **DEPRECATED — 2026-12-29.** This repository is archived and no longer maintained. The skill's examples, evals, and house-profile corpus were built around one product (DragoNote), so it is not a product-neutral design-guidelines skill. **Do not use it for new work.** See [DEPRECATED.md](DEPRECATED.md) for why and what remains available for reference.

A portable Agent Skill for UI/UX design, review, and implementation. It synthesizes **Apple Human Interface Guidelines**, **Material Design 3**, **Microsoft Fluent 2**, **IBM Carbon**, **Atlassian Design System**, and the **WCAG 2.2 AA** accessibility floor into one opinionated workflow with topic guides, system digests, house profiles, worked examples, and evals.

- **Skill ID:** `design-guidelines`
- **Version:** `1.0.1` (deprecated) · **Sources reviewed:** 2026-12-28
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

## Why this is different

Most design-guideline skills list tips from one system or blend all of them into generic advice. This one is built around conflicts, evidence, and your product's actual constraints.

| Common failure | What this skill does instead |
|---|---|
| Five systems disagree, so the answer averages them or dumps all five | An explicit **precedence ladder**: safety/accessibility floor → target platform → project invariants → cross-system consensus → borrowed patterns. It gives one recommendation and names the tradeoff. |
| Confident numbers from model memory | Specific claims link to the official page in the snapshot. `npm run validate` checks every source link against committed coverage indexes, and the [claims audit](evals/claims-audit.md) records numeric/normative spot checks. |
| Generic guidance that does not know your product | A **house profile** pattern: capture invariants, tokens, pane model, input modes, safety/motion/AI policy, and manual checks. Includes a [template](references/templates/house-profile-template.md), a worked DragoNote profile, and two illustrative profiles. |
| "It works better" with no evidence | Fresh-session **with-skill vs baseline** task evals, 20 **trigger evals**, published outputs and scores, and honest negative results instead of invented benchmarks. See [Evals](#evals). |
| Huge five-system essays on every question | Routing to the smallest needed reference set plus explicit **depth control**; a quick question stays a quick answer. |
| A static file that rots | Source sync/change detection, coverage indexes, CI validation, an installer, and a reproducible eval runner. |

**What it is not:** it is not a replacement for Apple HIG or any other source system, not legal accessibility certification, and not a visual snapshot of your product. It is a snapshot dated 2026-12-28; verify time-sensitive details against the linked official page. It is not affiliated with or endorsed by any of the source owners.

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

Worked answers are in [examples/README.md](examples/README.md). A quick install/demo path is in [DEMO.md](DEMO.md); launch/community notes are in [docs/LAUNCH.md](docs/LAUNCH.md).

**See it rendered — live at [jamaciasg.github.io/design-guidelines-skill](https://jamaciasg.github.io/design-guidelines-skill/).** [`showcase/index.html`](showcase/index.html) is an interactive, self-contained specimen wall with eight interfaces. Six follow a single platform authority: iPadOS Notes (Apple HIG, Spanish UI), Ridgeline for Android (Material 3), Post for Windows (Fluent 2, German UI), a Carbon cloud inventory console, a keyboard-first command palette, and a Spanish collaboration workspace applying Atlassian messaging principles. Two more are cross-device products that mix concepts from all sources in one house profile: **Folio** (a PDF editor) and **Scrawl** (a live sketchpad), each with Desktop, Tablet, and Phone layouts that share one state. Every specimen carries a placard citing the guidance that shaped it with Platform/Consensus/House labels. It adapts to desktop and mobile, supports light and dark mode, and needs no build step.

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
  profiles/                      DragoNote overlay + touch-first tablet and dense web admin examples
  templates/                     Design spec, review, comparison, implementation handoff, house profile
examples/                        12 worked examples + 2 React/Tailwind code recipes
showcase/index.html              Interactive specimen wall: 8 specimens (6 design systems + 2 multi-device products)
evals/                           8 task evals, 20 trigger queries, rubric, claims audit, fixtures, results
sources/
  manifest.json                  Owners, access methods, licensing/redistribution notes
  coverage/                      Page-level indexes for the five systems
  README.md                      Source policy and refresh workflow
scripts/
  sync-sources.mjs               Coverage/hash sync + change report (never auto-edits references)
  validate-skill.mjs             Offline checks for links, coverage, evals, budgets
  install.mjs                    Install to harness skill folders
  run-evals.mjs                  Reproducible task and trigger evaluation runner
  prepare-blind-grading.mjs      Neutral A/B copies for unbiased task grading
.github/workflows/               Validation CI + scheduled source watch
docs/LAUNCH.md                   Honest launch/community kit
DEMO.md                          60-second install/demo path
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
- **Evidence readability.** References distinguish Consensus, System-specific, and House recommendation. Official links are inline and validated against the committed coverage index; high-risk numeric/normative claims are spot-audited in `evals/claims-audit.md`.
- **DragoNote profile is an overlay.** Generic core stays reusable; DragoNote's live `UX_GUIDELINES.md` and `AGENTS.md` remain canonical. The house-profile template and two illustrative profiles show how other products can do the same.
- **Emerging ≠ best practice.** The radar labels Established / Emerging / Experimental (e.g., Material physics motion, Liquid Glass/materials, agent UX).
- **Honest evaluation.** Executed outputs and limitations are published, including cases where the no-skill baseline invented numbers and where the skill over-produced before depth control.

## Maintain

```bash
npm run validate           # offline: frontmatter, links, source-coverage membership, evals, JSON
npm run test               # same as validate

# Reproducible evals (fresh OpenCode sessions; saves prompts, outputs, transcripts, telemetry)
node scripts/run-evals.mjs --iteration iteration-N --label my-model --model provider/model-id
node scripts/run-evals.mjs --iteration iteration-N --label my-model --trigger
node scripts/prepare-blind-grading.mjs --iteration iteration-N --label my-model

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

**Iteration 3 — full task suite.** All 8 task evals ran on `nvidia/qwen/qwen4-35b-a3b` in fresh OpenCode sessions. Baselines ran in an isolated fixture-only workspace; with-skill sessions read `SKILL.md` and followed its routing. Outputs were graded blind from neutral A/B copies by a separate Qwen4 session.

| Metric | Baseline | With-skill |
|---|---:|---:|
| Average rubric score | 4.05 | **4.80** |
| Tasks passing the rubric bar | 5/8 | **8/8** |
| Total duration | 562s | 587s |
| Input tokens | 22,371 | 187,003 |
| Output characters | 44,655 | 70,537 |

The baseline's clearest failures were confident but wrong source claims: Fluent's 44/48 touch rule became 32px, Carbon's 44px icon rule became an unsourced ~48px claim, and the AI/table specs dropped citations entirely. With-skill used official sources, respected product invariants, and gave one implementable recommendation per task. It cost ~8.4x more input tokens and ~1.6x longer output, but total wall time was similar because baselines sometimes spent much longer reasoning.

**Iteration 5 — trigger suite.** The final 20-query trigger run selected the skill on **8/10** should-trigger queries and produced **0/10** false triggers on near-miss queries. One negative query timed out twice but still did not select the skill; it is recorded as an error, not a clean completion. The 9/10 positive target was not met, and the misses are documented rather than tuned away.

Earlier iterations are preserved: iteration 1 ran 3 representative evals on DeepSeek V4.1 Flash with a non-blind grader; iteration 2 reran eval 7 after depth control; iterations 3–4 diagnosed trigger-description misses. Full transcripts, scores, run metadata, and caveats: [`evals/results/`](evals/results/).

**Limitations:** one model per suite; the blind grader was also Qwen4; task prompts/assertions were maintainer-authored; two worked examples closely match eval tasks and were read by with-skill sessions; task evals predate the final description tightening; no result replaces device, browser, or screen-reader testing.

## Attribution and license

Original skill content and scripts are MIT-licensed. Apple HIG, Material Design, Fluent 2, Carbon, Atlassian Design System, and WCAG are owned by their respective organizations; this project is not affiliated with or endorsed by them. [ATTRIBUTION.md](ATTRIBUTION.md) lists sources and usage constraints. In particular, **Atlassian Design System content is reference-only** under its license; do not copy from this repo into a product as if it were ADS guidance.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Keep edits focused, cite sources, run `npm run validate`, and do not add raw fetched documentation to git.
