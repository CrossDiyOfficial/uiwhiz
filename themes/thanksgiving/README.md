# Thanksgiving (US) theme pack (Pro asset)

Harvest-brown skin with autumn leaves tumbling down — the fourth Thursday of November, and the shopping weekend that follows it.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `thanksgiving-tokens.css` | The `data-theme="thanksgiving"` token block plus decorative `--uiw-thanksgiving-*` variables. |
| `thanksgiving-overlay.js` | Self-contained decorative overlay with the `window.UIWThanksgiving` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `thanksgiving-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="thanksgiving"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `thanksgiving-overlay.js` and drive it with
   `UIWThanksgiving.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#241407` | |
| `--uiw-surface` | `#331d0b` | |
| `--uiw-surface-2` | `#452810` | |
| `--uiw-text` | `#faf0dd` | ≈15.8:1 on bg |
| `--uiw-text-muted` | `#dec39a` | ≈10.5:1 on bg |
| `--uiw-border` | `#5f3d1c` | |
| `--uiw-accent` | `#e8833a` | |
| `--uiw-accent-2` | `#c8432b` | |
| `--uiw-success` | `#7dd956` | |
| `--uiw-error` | `#ff9d8a` | |

Decorative variables: `--uiw-thanksgiving-orange #e8833a`, `--uiw-thanksgiving-red #c8432b`, `--uiw-thanksgiving-gold #f2c14e`, `--uiw-thanksgiving-brown #8a5a33`.

## Season window

- Cultures / languages: en (Thanksgiving)
- Date rule: Computed: the fourth Thursday of November (US federal rule).
- Dates: 2026 — Nov 26; 2027 — Nov 25; 2028 — Nov 23.
- Suggested enable window: 4 days before to 1 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWThanksgiving.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the Thanksgiving (US) pack.
