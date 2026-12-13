# Carnival theme pack (Pro asset)

Royal-purple skin under a rain of purple-green-gold confetti — Rio and Salvador, Cologne and Mainz, Nice and New Orleans.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `carnival-tokens.css` | The `data-theme="carnival"` token block plus decorative `--uiw-carnival-*` variables. |
| `carnival-overlay.js` | Self-contained decorative overlay with the `window.UIWCarnival` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `carnival-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="carnival"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `carnival-overlay.js` and drive it with
   `UIWCarnival.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#1d0b2e` | |
| `--uiw-surface` | `#2a1242` | |
| `--uiw-surface-2` | `#381a58` | |
| `--uiw-text` | `#fdf6e3` | ≈17.1:1 on bg |
| `--uiw-text-muted` | `#d5c2e8` | ≈11.2:1 on bg |
| `--uiw-border` | `#55307e` | |
| `--uiw-accent` | `#f2c14e` | |
| `--uiw-accent-2` | `#2fbf71` | |
| `--uiw-success` | `#57d977` | |
| `--uiw-error` | `#ff8589` | |

Decorative variables: `--uiw-carnival-purple #9b5de5`, `--uiw-carnival-green #2fbf71`, `--uiw-carnival-gold #f2c14e`.

## Season window

- Cultures / languages: pt, de, fr, es, en (Carnaval · Karneval · Carnaval)
- Date rule: Computed: the season peaks on Shrove Tuesday (Mardi Gras), the day before Ash Wednesday = Easter Sunday − 47 days. Main parade days run the preceding Friday to Tuesday.
- Dates: 2026 — Feb 17 (Tue); 2027 — Feb 9 (Tue); 2028 — Feb 29 (Tue).
- Suggested enable window: 5 days before to 1 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWCarnival.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the Carnival pack.
