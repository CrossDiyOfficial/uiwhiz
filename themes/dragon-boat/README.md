# Dragon Boat Festival theme pack (Pro asset)

Deep river-teal skin: slow ripples spreading, leaves drifting — dragon boats, zongzi and mugwort on the fifth day of the fifth moon.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `dragon-boat-tokens.css` | The `data-theme="dragon-boat"` token block plus decorative `--uiw-dragonboat-*` variables. |
| `dragon-boat-overlay.js` | Self-contained decorative overlay with the `window.UIWDragonBoat` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `dragon-boat-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="dragon-boat"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `dragon-boat-overlay.js` and drive it with
   `UIWDragonBoat.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#0b2622` | |
| `--uiw-surface` | `#123832` | |
| `--uiw-surface-2` | `#1a4a41` | |
| `--uiw-text` | `#eef7ee` | ≈14.6:1 on bg |
| `--uiw-text-muted` | `#b9d6c5` | ≈10.3:1 on bg |
| `--uiw-border` | `#276355` | |
| `--uiw-accent` | `#57b25e` | |
| `--uiw-accent-2` | `#f2c14e` | |
| `--uiw-success` | `#57d977` | |
| `--uiw-error` | `#ff8589` | |

Decorative variables: `--uiw-dragonboat-teal #2a9d8f`, `--uiw-dragonboat-leaf #57b25e`, `--uiw-dragonboat-red #e5484d`.

## Season window

- Cultures / languages: zh (端午节 (Duānwǔ))
- Date rule: Lunar: 5th day of the 5th lunar month (Chinese lunisolar calendar).
- Dates: 2026 — Jun 19; 2027 — Jun 9; 2028 — May 28.
- Suggested enable window: 3 days before to 1 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWDragonBoat.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the Dragon Boat Festival pack.
