# UIWhiz Standards Index

Everything that defines the UIWhiz design system lives in this repository.
This page is the single index; each item below is the canonical copy.

## Design tokens (single source of truth)

- [`design-tokens.yaml`](../design-tokens.yaml) — machine-readable token
  values (`--uiw-*`, Apache-2.0): Native Auto + Quiet-Luxury Editorial themes,
  WCAG AA verified `on-accent` pairs, typography, spacing, radii, shadows, and
  motion physics. Edit values here only, then run `node tools/gen-tokens.mjs`.
- [`tokens.css`](../tokens.css) — generated production stylesheet (Web +
  OmniStudio Tauri): Native Auto light/dark, Editorial style, high contrast
  (`more`/`high`), component bridge aliases (eliminating split-brain tokens),
  safe-area and 8-language font stacks.
- [`site/assets/tokens.css`](../site/assets/tokens.css) — generated compact
  8-theme embed block (Native Auto OS dark-aware / Editorial / Glass Tinted /
  Monochrome Pro / Catppuccin / Nord / Gruvbox / Dracula + High Contrast).
- [`dist/apple/UIWhizTokens.swift`](../dist/apple/UIWhizTokens.swift) —
  generated SwiftUI design tokens for native macOS and iOS apps.
- [`dist/tokens.json`](../dist/tokens.json) — machine-readable JSON token
  catalog for Android Compose, Tailwind v4, and AI agents.

## Verification gates

- `node tools/gen-tokens.mjs --check` — token parity + WCAG AA ≥ 4.5:1 gate
- `node tests/validate-site-css.mjs tokens.css <site.css>` — zero undefined `--uiw-*` & zero `transition: all`
- `node tests/validate-component.mjs <slugs...>` — 128 single-file components
- `node tests/validate-themes.mjs` — 21 seasonal theme packs (168 checks)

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
