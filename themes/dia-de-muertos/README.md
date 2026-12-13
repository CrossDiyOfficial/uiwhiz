# Día de Muertos theme pack (Pro asset)

Deep purple skin, marigold petals falling and candlelight flickering along the bottom — ofrendas, remembrance and colour, Nov 1–2.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `dia-de-muertos-tokens.css` | The `data-theme="dia-de-muertos"` token block plus decorative `--uiw-diademuertos-*` variables. |
| `dia-de-muertos-overlay.js` | Self-contained decorative overlay with the `window.UIWDiaDeMuertos` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `dia-de-muertos-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="dia-de-muertos"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `dia-de-muertos-overlay.js` and drive it with
   `UIWDiaDeMuertos.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#1e0b26` | |
| `--uiw-surface` | `#2c1238` | |
| `--uiw-surface-2` | `#3d1a4c` | |
| `--uiw-text` | `#fdf3e3` | ≈16.9:1 on bg |
| `--uiw-text-muted` | `#dec39a` | ≈10.9:1 on bg |
| `--uiw-border` | `#572a6e` | |
| `--uiw-accent` | `#f2762e` | |
| `--uiw-accent-2` | `#f2c14e` | |
| `--uiw-success` | `#57d977` | |
| `--uiw-error` | `#ff8589` | |

Decorative variables: `--uiw-diademuertos-marigold #f59e0c`, `--uiw-diademuertos-gold #f2c14e`, `--uiw-diademuertos-pink #ff5c8a`, `--uiw-diademuertos-teal #2ec4b6`.

## Season window

- Cultures / languages: es (Día de los Muertos)
- Date rule: Fixed: November 1–2 (Gregorian; Nov 1 Día de los Angelitos, Nov 2 Día de los Fieles Difuntos).
- Dates: 2026 — Nov 1–2; 2027 — Nov 1–2; 2028 — Nov 1–2.
- Suggested enable window: 4 days before to 1 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWDiaDeMuertos.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the Día de Muertos pack.
