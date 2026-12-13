# Oktoberfest theme pack (Pro asset)

Bavarian blue-and-white bunting over a warm beer-hall brown, foam bubbles rising — O’zapft is!

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `oktoberfest-tokens.css` | The `data-theme="oktoberfest"` token block plus decorative `--uiw-oktoberfest-*` variables. |
| `oktoberfest-overlay.js` | Self-contained decorative overlay with the `window.UIWOktoberfest` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `oktoberfest-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="oktoberfest"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `oktoberfest-overlay.js` and drive it with
   `UIWOktoberfest.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#1c1410` | |
| `--uiw-surface` | `#2a1f16` | |
| `--uiw-surface-2` | `#3a2c1e` | |
| `--uiw-text` | `#faf3e3` | ≈16.4:1 on bg |
| `--uiw-text-muted` | `#dcc9a3` | ≈11.2:1 on bg |
| `--uiw-border` | `#57432c` | |
| `--uiw-accent` | `#4f83cc` | |
| `--uiw-accent-2` | `#f2c14e` | |
| `--uiw-success` | `#57d977` | |
| `--uiw-error` | `#ff8589` | |

Decorative variables: `--uiw-oktoberfest-blue #4f83cc`, `--uiw-oktoberfest-white #ffffff`, `--uiw-oktoberfest-gold #f2c14e`, `--uiw-oktoberfest-brown #8a5a33`.

## Season window

- Cultures / languages: de (Oktoberfest (Wiesn))
- Date rule: Computed: opens on a Saturday in mid-to-late September and closes on the first Sunday of October (extended to Oct 3, German Unity Day, when that falls later).
- Dates: 2026 — Sep 19 – Oct 4; 2027 — Sep 18 – Oct 3; 2028 — Sep 16 – Oct 1.
- Suggested enable window: 2 days before to 0 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWOktoberfest.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the Oktoberfest pack.
