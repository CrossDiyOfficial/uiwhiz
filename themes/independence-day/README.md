# Independence Day (US) theme pack (Pro asset)

Navy-night skin with red-white-and-blue fireworks — the Fourth of July, backyard grills and summer sales.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `independence-day-tokens.css` | The `data-theme="independence-day"` token block plus decorative `--uiw-independenceday-*` variables. |
| `independence-day-overlay.js` | Self-contained decorative overlay with the `window.UIWIndependenceDay` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `independence-day-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="independence-day"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `independence-day-overlay.js` and drive it with
   `UIWIndependenceDay.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#0a1430` | |
| `--uiw-surface` | `#121f42` | |
| `--uiw-surface-2` | `#1b2c58` | |
| `--uiw-text` | `#f7f4ec` | ≈16.5:1 on bg |
| `--uiw-text-muted` | `#c6c9d9` | ≈11.0:1 on bg |
| `--uiw-border` | `#2f3f6e` | |
| `--uiw-accent` | `#e5484d` | |
| `--uiw-accent-2` | `#6cb2ff` | |
| `--uiw-success` | `#57d977` | |
| `--uiw-error` | `#ff8589` | |

Decorative variables: `--uiw-independenceday-red #e5484d`, `--uiw-independenceday-white #ffffff`, `--uiw-independenceday-blue #6cb2ff`.

## Season window

- Cultures / languages: en (Fourth of July)
- Date rule: Fixed: July 4 (Gregorian).
- Dates: 2026 — Jul 4; 2027 — Jul 4; 2028 — Jul 4.
- Suggested enable window: 3 days before to 1 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWIndependenceDay.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the Independence Day (US) pack.
