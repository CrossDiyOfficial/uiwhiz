# Lunar New Year theme pack (Pro asset)

Deep lacquer-red skin, a row of glowing lanterns and drifting gold dust — Spring Festival in China, Seollal in Korea.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `lunar-new-year-tokens.css` | The `data-theme="lunar-new-year"` token block plus decorative `--uiw-lunarnewyear-*` variables. |
| `lunar-new-year-overlay.js` | Self-contained decorative overlay with the `window.UIWLunarNewYear` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `lunar-new-year-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="lunar-new-year"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `lunar-new-year-overlay.js` and drive it with
   `UIWLunarNewYear.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#33100e` | |
| `--uiw-surface` | `#471714` | |
| `--uiw-surface-2` | `#5f2019` | |
| `--uiw-text` | `#fdf3d8` | ≈15.5:1 on bg |
| `--uiw-text-muted` | `#e3c9a0` | ≈10.8:1 on bg |
| `--uiw-border` | `#7a3226` | |
| `--uiw-accent` | `#e63329` | |
| `--uiw-accent-2` | `#f2c14e` | |
| `--uiw-success` | `#7dd956` | |
| `--uiw-error` | `#ff9d8a` | |

Decorative variables: `--uiw-lunarnewyear-red #e63329`, `--uiw-lunarnewyear-gold #f2c14e`, `--uiw-lunarnewyear-jade #3fa34d`.

## Season window

- Cultures / languages: zh, ko (春节 · 설날 (Seollal))
- Date rule: Lunar: 1st day of the 1st lunar month (Chinese lunisolar calendar; Seollal falls on the same day). Season runs to the Lantern Festival (lunar 1/15).
- Dates: 2026 — Feb 17; 2027 — Feb 6; 2028 — Jan 26.
- Suggested enable window: 7 days before to 15 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWLunarNewYear.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the Lunar New Year pack.
