# Changelog

## 2026.12.14 — Agent batch 2: three new components (128 total)

- Added `agent-tree` (#126): orchestrator-to-subagent hierarchy with
  per-branch cost/duration roll-up and FLIP-animated collapse to a
  one-line summary.
- Added `agent-handoff` (#127): agent-to-agent handoff card (route,
  task, context summary, done/to-do, accept/return); pending state is
  a static highlight, never blinking.
- Added `context-meter` (#128): stacked context-window occupancy
  (system/tools/history/files) with 75%/90% thresholds and a
  compaction suggestion slot.
- All three: single-file zero-dependency, `uiw-params` + `uiw-data`
  contracts, 7 themes + high contrast, reduced-motion and low-power
  degradation, 8-language i18n entries. Validator passes across all
  128 components.

## 2026.12.14 — License/tier metadata cleanup

- Removed retired Free/Pro tier fields from all 125 component headers,
  component READMEs, and the 21 holiday packs (including `holidays.json`
  and the pack generator); the validator no longer requires a tier field.
- Corrected component READMEs that still said MIT to GPL-3.0, matching
  the repository LICENSE. Third-party MIT attributions are unchanged.
- Validator suite passes across all 125 components.

## 2026.12.13 — Full open-source release (GPL-3.0)

- The entire library — all 125 components and 21 holiday theme packs — is
  now open source under GPL-3.0. Paid tiers and license-key gating are
  retired.
- Added machine-readable design specs (`docs/DESIGN.md`,
  `docs/INTERACTIONS.md`) and the token source of truth
  (`design-tokens.yaml`).
- Validator suite passes across all 125 components; theme validator
  passes 168 checks.

Earlier development history (component batches #1–#125, glass batch,
agent-interface category, GLSL backgrounds, enterprise basics) was built
in a private repository and is summarized in the README category table.
The library is actively maintained; new releases will be recorded here.
