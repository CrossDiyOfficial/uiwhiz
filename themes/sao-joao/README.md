# São João / Festas Juninas theme pack (Pro asset)

Warm June-night skin: strings of paper flags overhead and little balloons rising — bonfires, quadrilha dances and sweet corn.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `sao-joao-tokens.css` | The `data-theme="sao-joao"` token block plus decorative `--uiw-saojoao-*` variables. |
| `sao-joao-overlay.js` | Self-contained decorative overlay with the `window.UIWSaoJoao` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `sao-joao-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="sao-joao"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `sao-joao-overlay.js` and drive it with
   `UIWSaoJoao.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#241233` | |
| `--uiw-surface` | `#331a47` | |
| `--uiw-surface-2` | `#452259` | |
| `--uiw-text` | `#fdf3e0` | ≈15.8:1 on bg |
| `--uiw-text-muted` | `#dec9a8` | ≈10.8:1 on bg |
| `--uiw-border` | `#5c3578` | |
| `--uiw-accent` | `#f2762e` | |
| `--uiw-accent-2` | `#f2c14e` | |
| `--uiw-success` | `#57d977` | |
| `--uiw-error` | `#ff8589` | |

Decorative variables: `--uiw-saojoao-orange #f2762e`, `--uiw-saojoao-pink #ff5c8a`, `--uiw-saojoao-green #3fa34d`, `--uiw-saojoao-blue #6cb2ff`.

## Season window

- Cultures / languages: pt (São João · Festa Junina)
- Date rule: Fixed season: Festas Juninas run through June; São João peaks on the night of June 23–24.
- Dates: 2026 — Jun 23–24; 2027 — Jun 23–24; 2028 — Jun 23–24.
- Suggested enable window: 11 days before to 6 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWSaoJoao.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the São João / Festas Juninas pack.
