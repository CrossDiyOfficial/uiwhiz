# China National Day theme pack (Pro asset)

Flag-red skin (brighter than the Lunar New Year lacquer) with gold stars tumbling down — Golden Week, October 1.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `china-national-day-tokens.css` | The `data-theme="china-national-day"` token block plus decorative `--uiw-chinanationalday-*` variables. |
| `china-national-day-overlay.js` | Self-contained decorative overlay with the `window.UIWChinaNationalDay` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `china-national-day-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="china-national-day"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `china-national-day-overlay.js` and drive it with
   `UIWChinaNationalDay.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#330d0d` | |
| `--uiw-surface` | `#471212` | |
| `--uiw-surface-2` | `#5f1a1a` | |
| `--uiw-text` | `#fdf6dd` | ≈16.1:1 on bg |
| `--uiw-text-muted` | `#ecc9a3` | ≈11.2:1 on bg |
| `--uiw-border` | `#7d2a24` | |
| `--uiw-accent` | `#e63329` | |
| `--uiw-accent-2` | `#f2c14e` | |
| `--uiw-success` | `#7dd956` | |
| `--uiw-error` | `#ff9d8a` | |

Decorative variables: `--uiw-chinanationalday-red #e63329`, `--uiw-chinanationalday-gold #f2c14e`, `--uiw-chinanationalday-star #ffd94d`.

## Season window

- Cultures / languages: zh (国庆节 (Guóqìng))
- Date rule: Fixed: October 1 (Gregorian); the Golden Week holiday runs Oct 1–7.
- Dates: 2026 — Oct 1; 2027 — Oct 1; 2028 — Oct 1.
- Suggested enable window: 2 days before to 6 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWChinaNationalDay.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the China National Day pack.
