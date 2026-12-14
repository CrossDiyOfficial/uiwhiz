# UIWhiz — AI-Friendly UI Motion Component Library

**[English](README.md) · [中文](README.zh.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Español](README.es.md) · [한국어](README.ko.md) · [日本語](README.ja.md)**

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE)

**128 production-ready UI motion components**, fully open source under
[Apache-2.0](LICENSE). No paid tiers, no license keys — permissive for commercial web, macOS, and iOS App Store projects.

Built for independent developers and AI coding workflows: every component is
a **single self-contained HTML file with zero dependencies** (≤30 KB) that
you — or your AI coding agent — can copy into any project and adapt.

## Why "AI-friendly"

- **Single-file, zero-dependency components** — one `index.html` per
  component, no build step, no framework lock-in.
- **Design tokens as the single source of truth** — every component reads
  `--uiw-*` CSS variables; the full token set lives in
  [`design-tokens.yaml`](design-tokens.yaml) (machine-readable),
  [`tokens.css`](tokens.css) (production stylesheet) and
  [`site/assets/tokens.css`](site/assets/tokens.css) (component embed block).
  Full map: [`docs/STANDARDS.md`](docs/STANDARDS.md).
- **Machine-readable specs** — [`docs/DESIGN.md`](docs/DESIGN.md) and
  [`docs/INTERACTIONS.md`](docs/INTERACTIONS.md) document the design system
  and interaction rules in a form AI agents can consume directly.
- **Unified data contract** — each component declares its parameters in a
  `uiw-params` block and accepts theme/contrast/variant input through a
  consistent `postMessage` + CSS-variable interface.
- **Self-verifying** — `node tests/validate-component.mjs` runs the full
  validator suite (contrast ≥4.5:1, reduced-motion, single-file and
  zero-dependency checks) across all 128 components; theme packs are
  checked by `node tests/validate-themes.mjs` (168 checks).
- **AI Agent interface category** — 27 components purpose-built for agent
  UIs: approval gates, tool-call rows, reasoning trails, trace views,
  run-cost meters, parallel-agent boards, model pickers, and more.

## For AI agents

This library is built to be deployed by AI coding agents, not just read by
humans. Point your agent at these files, in this order:

1. [`llms.txt`](llms.txt) — the agent entry point: full catalog of all 128
   components with summaries and links to each spec page.
2. [`manifest.json`](manifest.json) — machine-readable catalog: component
   metadata, parameter schemas, theme families and design tokens.
3. [`design-tokens.yaml`](design-tokens.yaml) +
   [`site/assets/tokens.css`](site/assets/tokens.css) — the `--uiw-*` token
   single source of truth; override variables instead of editing components.
4. [`docs/DESIGN.md`](docs/DESIGN.md) and
   [`docs/INTERACTIONS.md`](docs/INTERACTIONS.md) — design-system and
   interaction rules written for agents to consume directly.
5. `components/<slug>/README.md` + `components/<slug>/index.html` — each
   component is one self-contained zero-dependency file; its `uiw-params`
   JSON block declares every parameter, and theme/contrast/variant input
   follows the unified `postMessage` + CSS-variable contract. Copy the file
   in, set the parameters, done — no build step.
6. [`i18n/`](i18n/) — component names, summaries and categories in 8
   languages (`en` source; `zh/de/pt/fr/es/ko/ja` pending native review).
7. [`themes/holidays.json`](themes/holidays.json) + `themes/<pack>/` —
   machine-readable holiday calendar and 21 seasonal theme packs.

Then let the agent verify its own work:

```bash
node tools/validate.mjs            # all 128 components
node tests/validate-themes.mjs     # 21 holiday packs, 168 checks
```

On the roadmap (not yet in the repo): `llms-full.txt`, MCP server and
Agent Skill distribution packages.

## What's inside

| Category | Components |
| --- | ---: |
| AI Agent interface | 27 |
| Liquid glass | 16 |
| Cards & containers | 16 |
| Inputs & feedback | 15 |
| Backgrounds & lighting (incl. WebGL2 shaders) | 11 |
| Navigation & menus | 10 |
| Buttons & toggles | 7 |
| Promotions | 6 |
| Mobile interactions | 6 |
| Text animations | 5 |
| Charts & diagrams | 5 |
| Theme showcases | 4 |
| **Total** | **128** |

Plus **21 holiday theme packs** in [`themes/`](themes/) (Christmas, Lunar
New Year, Hanami, Día de Muertos, Oktoberfest, …) with a machine-readable
calendar in `themes/holidays.json`, and 7 theme families (Native Auto,
Glass Tinted, Monochrome Pro, Catppuccin, Nord, Gruvbox, Dracula) plus a
high-contrast mode. Every component respects `prefers-reduced-motion` and
reduced-transparency settings.

Components are battle-tested in real production sites before they land
here, and the library is **actively maintained** — new components and
refinements ship continuously.

## In production

These components aren't demos — they run in production on our own live
sites, where they're tested with real traffic before landing here:

- **[GameWebHub](https://gamewebhub.com)** — a multilingual browser-games
  portal (8 languages) built on this library's tokens, navigation, cards,
  and WebGL backgrounds.
- **[TheToolWhiz](https://thetoolwhiz.com)** — a multilingual online-tools
  site (8 languages, 240+ tools) using the same component set, theme
  families, and holiday packs.

## Languages (i18n)

Component names, summaries and category labels ship in **8 languages**
in [`i18n/`](i18n/): English (`en`, source), 中文 (`zh`), Deutsch (`de`),
Português (`pt`), Français (`fr`), Español (`es`), 한국어 (`ko`) and
日本語 (`ja`). Each file covers all 128 components and 15 categories:

```json
{ "locale": "ja", "status": "...",
  "categories": { "Liquid Glass": "…" },
  "components": { "liquid-glass-card": { "name": "…", "summary": "…" } } }
```

English is the source of truth. The other seven locales are
machine-translated and marked `pending native review` in each file —
corrections via pull request are welcome.

## Quick start

Open any component directly in a browser:

```bash
open components/elastic-sliding-tabs/index.html
```

Or copy the file into your project and override the `--uiw-*` variables to
match your brand. To retheme everything at once, drop in
`site/assets/tokens.css` and switch the `data-theme` attribute.

Run the validators:

```bash
node tests/validate-component.mjs   # all 128 components
node tests/validate-themes.mjs      # 21 holiday packs, 168 checks
```

## Roadmap

- MCP server and Agent Skill distribution packages (in development)
- More agent-interface and enterprise components
- Additional holiday packs and theme families

## License

[Apache-2.0](LICENSE) © CrossDIY. Permissive open-source license suitable for commercial web, macOS, and iOS App Store distribution.
