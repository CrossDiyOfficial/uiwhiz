# Star Festival (Qixi / Tanabata) theme pack (Pro asset)

Milky-Way indigo: twinkling stars and the odd meteor — the one night a year the Weaver and the Cowherd cross the star bridge.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `star-festival-tokens.css` | The `data-theme="star-festival"` token block plus decorative `--uiw-starfestival-*` variables. |
| `star-festival-overlay.js` | Self-contained decorative overlay with the `window.UIWStarFestival` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `star-festival-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="star-festival"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `star-festival-overlay.js` and drive it with
   `UIWStarFestival.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#0d1233` | |
| `--uiw-surface` | `#161d47` | |
| `--uiw-surface-2` | `#20295e` | |
| `--uiw-text` | `#f2f0ff` | ≈16.2:1 on bg |
| `--uiw-text-muted` | `#c2bfe0` | ≈10.3:1 on bg |
| `--uiw-border` | `#333d78` | |
| `--uiw-accent` | `#8ab6ff` | |
| `--uiw-accent-2` | `#ffb3d9` | |
| `--uiw-success` | `#57d977` | |
| `--uiw-error` | `#ff8589` | |

Decorative variables: `--uiw-starfestival-altair #8ab6ff`, `--uiw-starfestival-vega #ffb3d9`, `--uiw-starfestival-gold #f2c14e`.

## Season window

- Cultures / languages: zh, ja (七夕 · 七夕 (Tanabata))
- Date rule: Two dates share one pack: Japan’s Tanabata is fixed on July 7 (Gregorian); China’s Qixi is lunar 7/7. Enable for either window.
- Dates: 2026 — Jul 7 (Tanabata) · Aug 19 (Qixi); 2027 — Jul 7 (Tanabata) · Aug 8 (Qixi); 2028 — Jul 7 (Tanabata) · Jul 27 (Qixi).
- Suggested enable window: 3 days before to 1 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWStarFestival.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the Star Festival (Qixi / Tanabata) pack.
