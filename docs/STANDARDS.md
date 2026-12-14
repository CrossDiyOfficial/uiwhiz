# UIWhiz Standards Index

Everything that defines the UIWhiz design system lives in this repository.
This page is the single index; each item below is the canonical copy.

## Design tokens (single source of truth)

- [`design-tokens.yaml`](../design-tokens.yaml) — machine-readable token
  values (`--uiw-*`): colors, typography, spacing, radii, shadows, motion
  (easing, stagger, spring physics, exit ratio). Edit values here.
- [`tokens.css`](../tokens.css) — production stylesheet generated from the
  YAML: Native Auto light/dark + high contrast, safe-area and font-stack
  rules, glass/refraction layer. Link it before your site stylesheet and
  style with `var(--uiw-*)`; do not hard-code colors or sizes.
- [`site/assets/tokens.css`](../site/assets/tokens.css) — compact embed
  block with all 7 theme families (Native Auto / Glass Tinted /
  Monochrome Pro / Catppuccin / Nord / Gruvbox / Dracula) + high contrast,
  meant to be copied verbatim into a component or page.

## Design & interaction specs

- [`DESIGN.md`](DESIGN.md) — design-system spec: theme families, contrast
  floor (≥4.5:1), concentric radii, glass rules, control sizes, motion
  budget, cross-platform unification (§18–§19).
- [`INTERACTIONS.md`](INTERACTIONS.md) — interaction spec: behavior
  patterns, FLIP layout animation (§12), timeline choreography budget
  (§13), agent-state motion semantics (§14), degradation table.
- [`HOLIDAY-CALENDAR.md`](HOLIDAY-CALENDAR.md) — the 21 seasonal theme
  packs and their calendar data (`themes/holidays.json`).

## Component contract

- 128 single-file, zero-dependency components under `components/<slug>/`
  (`index.html` + `README.md`), each declaring a `uiw-params` JSON block
  and accepting theme/contrast/variant input via `postMessage` + CSS
  variables. Catalog: [`manifest.json`](../manifest.json),
  [`llms.txt`](../llms.txt).
- Verify with `node tools/validate.mjs` (all components) and
  `node tests/validate-themes.mjs` (holiday packs).
- Component names, summaries and categories in 8 languages under
  [`i18n/`](../i18n/).

## Reading order for AI agents

`llms.txt` → `manifest.json` → `design-tokens.yaml` + `tokens.css` →
`docs/DESIGN.md` + `docs/INTERACTIONS.md` → component file + its
`uiw-params` contract → `i18n/` → holiday packs → run the validator.
