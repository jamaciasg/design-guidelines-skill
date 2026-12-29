# Attribution and source policy

This repository is an independent synthesis. It is **not affiliated with, sponsored by, or endorsed by** Apple, Google, Microsoft, IBM, Atlassian, or the W3C. All third-party names, marks, documentation, and visual assets remain the property of their respective owners.

## Source systems

| Source | Owner | Official entry point | Terms / license | How this repo uses it |
|---|---|---|---|---|
| Human Interface Guidelines (HIG) | Apple Inc. | https://developer.apple.com/design/human-interface-guidelines/ | Apple website terms; HIG content is © Apple Inc. | Links, paraphrased principles, short attributed quotes. No page text mirrored. |
| Material Design 3 | Google LLC | https://m3.material.io/ | Site/docs remain Google property; Material code/assets carry separate licenses | Links, paraphrased synthesis, short attributed facts. No assets copied. |
| Fluent 2 Design System | Microsoft Corporation | https://fluent2.microsoft.design/ | Site/docs remain Microsoft property; Fluent UI code has separate licenses | Links, paraphrased synthesis, short attributed facts. No assets copied. |
| Carbon Design System | IBM Corporation | https://carbondesignsystem.com/ | Site/docs remain IBM property; Carbon code has separate licenses | Links, paraphrased synthesis, short attributed facts. No assets copied. |
| Atlassian Design System | Atlassian Pty Ltd | https://atlassian.design/ | Limited license; terms restrict modifying/adapting the ADS and its documentation — https://atlassian.design/license | **Reference-only.** Links and high-level factual summaries of publicly documented guidance; no copied passages, visual assets, or adapted ADS content. |
| WCAG 2.2 | W3C | https://www.w3.org/TR/WCAG22/ | W3C document license | Criteria cited by number with links; summary is an aid, not the normative standard. |

## Access and redistribution rules

- **No raw fetched documentation is tracked in git.** `.cache/` is gitignored and used only by maintainers for local review.
- **Coverage metadata** (`sources/coverage/*.json`) contains page titles, URLs, categories, and content hashes only — no page text.
- **Atlassian** is handled most conservatively: link and cite only. Do not copy from `references/systems/atlassian.md` into public product documentation as a substitute for ADS guidance; consult the official page and its license.
- **Quotes:** keep any direct quotation short, attributed, and linked. Prefer paraphrase. Do not reproduce full pages, sections, or visual assets.
- **Claims:** numeric and normative assertions are spot-audited in `evals/claims-audit.md`; house heuristics are labeled separately from official guidance.
- **Trademarks:** product names and design-system names are used descriptively for identification and comparison. No logos are included.

## Repository license

Original writing, synthesis, examples, and scripts in this repository are licensed under the MIT License (`LICENSE`). That license does **not** grant rights to third-party documentation, trademarks, or assets referenced or summarized here.

## Freshness

Coverage and guidance were reviewed on **2026-12-28**. Each system's "what's new" and deprecation notices change over time; verify version-specific or Early Access details on the linked official pages before implementing.

## Removal requests

If a rights holder believes any summary or citation exceeds permitted use, open an issue or contact the maintainer so the passage can be revised or removed promptly.
