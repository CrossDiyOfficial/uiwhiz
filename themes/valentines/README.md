# Valentine’s Day theme pack (Pro asset)

Deep wine skin with hearts floating up — February 14, and the white-day / rose-day echoes that follow it in East Asia.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `valentines-tokens.css` | The `data-theme="valentines"` token block plus decorative `--uiw-valentines-*` variables. |
| `valentines-overlay.js` | Self-contained decorative overlay with the `window.UIWValentines` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `valentines-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="valentines"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `valentines-overlay.js` and drive it with
   `UIWValentines.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#2a0f1e` | |
| `--uiw-surface` | `#3d1629` | |
| `--uiw-surface-2` | `#521e36` | |
| `--uiw-text` | `#fdeef4` | ≈15.8:1 on bg |
| `--uiw-text-muted` | `#e3b7c8` | ≈10.0:1 on bg |
| `--uiw-border` | `#6e2f4a` | |
| `--uiw-accent` | `#ff5c8a` | |
| `--uiw-accent-2` | `#ffb3c8` | |
| `--uiw-success` | `#6fe3a5` | |
| `--uiw-error` | `#ff8589` | |

Decorative variables: `--uiw-valentines-rose #ff5c8a`, `--uiw-valentines-blush #ffb3c8`, `--uiw-valentines-wine #a4133c`.

## Season window

- Cultures / languages: en, zh, de, pt, fr, es, ko, ja (Valentine’s Day · 情人节)
- Date rule: Fixed: February 14 (Gregorian).
- Dates: 2026 — Feb 14; 2027 — Feb 14; 2028 — Feb 14.
- Suggested enable window: 7 days before to 1 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWValentines.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the Valentine’s Day pack.
