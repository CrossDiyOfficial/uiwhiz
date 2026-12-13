# St Patrick’s Day theme pack (Pro asset)

Deep emerald skin with shamrocks drifting down — March 17, parades from Dublin to Chicago.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `st-patricks-tokens.css` | The `data-theme="st-patricks"` token block plus decorative `--uiw-stpatricks-*` variables. |
| `st-patricks-overlay.js` | Self-contained decorative overlay with the `window.UIWStPatricks` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `st-patricks-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="st-patricks"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `st-patricks-overlay.js` and drive it with
   `UIWStPatricks.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#0d2417` | |
| `--uiw-surface` | `#14331f` | |
| `--uiw-surface-2` | `#1d4529` | |
| `--uiw-text` | `#f2f7e8` | ≈15.0:1 on bg |
| `--uiw-text-muted` | `#bfd6ae` | ≈10.5:1 on bg |
| `--uiw-border` | `#2f5c3a` | |
| `--uiw-accent` | `#3fa34d` | |
| `--uiw-accent-2` | `#f2c14e` | |
| `--uiw-success` | `#57d977` | |
| `--uiw-error` | `#ff8589` | |

Decorative variables: `--uiw-stpatricks-green #3fa34d`, `--uiw-stpatricks-emerald #2fbf71`, `--uiw-stpatricks-gold #f2c14e`.

## Season window

- Cultures / languages: en (St Patrick’s Day)
- Date rule: Fixed: March 17 (Gregorian).
- Dates: 2026 — Mar 17; 2027 — Mar 17; 2028 — Mar 17.
- Suggested enable window: 4 days before to 1 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWStPatricks.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the St Patrick’s Day pack.
