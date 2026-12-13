# Bastille Day theme pack (Pro asset)

Tricolore bunting over a deep-blue skin, blue-white-red fireworks — le 14 juillet, bals des pompiers and the Champs-Élysées parade.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `bastille-day-tokens.css` | The `data-theme="bastille-day"` token block plus decorative `--uiw-bastilleday-*` variables. |
| `bastille-day-overlay.js` | Self-contained decorative overlay with the `window.UIWBastilleDay` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `bastille-day-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="bastille-day"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `bastille-day-overlay.js` and drive it with
   `UIWBastilleDay.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#0e1e3d` | |
| `--uiw-surface` | `#17294d` | |
| `--uiw-surface-2` | `#21365f` | |
| `--uiw-text` | `#f5f2ea` | ≈14.8:1 on bg |
| `--uiw-text-muted` | `#c3cbdd` | ≈10.1:1 on bg |
| `--uiw-border` | `#33497a` | |
| `--uiw-accent` | `#4f83cc` | |
| `--uiw-accent-2` | `#e5484d` | |
| `--uiw-success` | `#57d977` | |
| `--uiw-error` | `#ff8589` | |

Decorative variables: `--uiw-bastilleday-blue #4f83cc`, `--uiw-bastilleday-white #ffffff`, `--uiw-bastilleday-red #e5484d`.

## Season window

- Cultures / languages: fr (Fête nationale du 14 juillet)
- Date rule: Fixed: July 14 (Gregorian).
- Dates: 2026 — Jul 14; 2027 — Jul 14; 2028 — Jul 14.
- Suggested enable window: 3 days before to 1 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWBastilleDay.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the Bastille Day pack.
