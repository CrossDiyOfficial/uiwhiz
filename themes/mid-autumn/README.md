# Mid-Autumn Festival theme pack (Pro asset)

A full moon hangs over an indigo skin while autumn leaves drift down — mooncakes, family reunions and Chuseok harvest thanks.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `mid-autumn-tokens.css` | The `data-theme="mid-autumn"` token block plus decorative `--uiw-midautumn-*` variables. |
| `mid-autumn-overlay.js` | Self-contained decorative overlay with the `window.UIWMidAutumn` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `mid-autumn-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="mid-autumn"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `mid-autumn-overlay.js` and drive it with
   `UIWMidAutumn.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#101a33` | |
| `--uiw-surface` | `#1a2745` | |
| `--uiw-surface-2` | `#25355c` | |
| `--uiw-text` | `#f7f1de` | ≈15.3:1 on bg |
| `--uiw-text-muted` | `#cfc9a8` | ≈10.3:1 on bg |
| `--uiw-border` | `#37497a` | |
| `--uiw-accent` | `#f2c14e` | |
| `--uiw-accent-2` | `#e8833a` | |
| `--uiw-success` | `#57d977` | |
| `--uiw-error` | `#ff8589` | |

Decorative variables: `--uiw-midautumn-moon #f7d774`, `--uiw-midautumn-gold #f2c14e`, `--uiw-midautumn-leaf #e8833a`.

## Season window

- Cultures / languages: zh, ko (中秋节 · 추석 (Chuseok))
- Date rule: Lunar: 15th day of the 8th lunar month (full moon; Chuseok falls on the same day, with holidays either side in Korea).
- Dates: 2026 — Sep 25; 2027 — Sep 15; 2028 — Oct 3.
- Suggested enable window: 3 days before to 1 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWMidAutumn.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the Mid-Autumn Festival pack.
