# Three Kings Day theme pack (Pro asset)

Midnight blue under one bright guiding star, gold dust twinkling — Epiphany, January 6, when the Reyes Magos leave gifts in shoes across Spain and Latin America.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `three-kings-tokens.css` | The `data-theme="three-kings"` token block plus decorative `--uiw-threekings-*` variables. |
| `three-kings-overlay.js` | Self-contained decorative overlay with the `window.UIWThreeKings` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `three-kings-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="three-kings"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `three-kings-overlay.js` and drive it with
   `UIWThreeKings.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#0b1030` | |
| `--uiw-surface` | `#141b42` | |
| `--uiw-surface-2` | `#1e2858` | |
| `--uiw-text` | `#f7f2df` | ≈16.6:1 on bg |
| `--uiw-text-muted` | `#cdc49e` | ≈10.6:1 on bg |
| `--uiw-border` | `#323c74` | |
| `--uiw-accent` | `#f2c14e` | |
| `--uiw-accent-2` | `#9b5de5` | |
| `--uiw-success` | `#57d977` | |
| `--uiw-error` | `#ff8589` | |

Decorative variables: `--uiw-threekings-gold #f2c14e`, `--uiw-threekings-royal #9b5de5`, `--uiw-threekings-star #fff3b0`.

## Season window

- Cultures / languages: es (Día de los Reyes Magos · Epifanía)
- Date rule: Fixed: January 6 (Gregorian, Epiphany). Parades (cabalgatas) run on the evening of January 5.
- Dates: 2026 — Jan 6; 2027 — Jan 6; 2028 — Jan 6.
- Suggested enable window: 3 days before to 1 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWThreeKings.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the Three Kings Day pack.
