# Halloween theme pack (Pro asset)

Near-black purple skin: bats flap through drifting fog while pumpkin light glows in the corners — October 31.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `halloween-tokens.css` | The `data-theme="halloween"` token block plus decorative `--uiw-halloween-*` variables. |
| `halloween-overlay.js` | Self-contained decorative overlay with the `window.UIWHalloween` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `halloween-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="halloween"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `halloween-overlay.js` and drive it with
   `UIWHalloween.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#120a1e` | |
| `--uiw-surface` | `#1d1130` | |
| `--uiw-surface-2` | `#2a1a45` | |
| `--uiw-text` | `#f5efe0` | ≈16.8:1 on bg |
| `--uiw-text-muted` | `#cfc0a8` | ≈10.8:1 on bg |
| `--uiw-border` | `#453064` | |
| `--uiw-accent` | `#f2762e` | |
| `--uiw-accent-2` | `#9b5de5` | |
| `--uiw-success` | `#57d977` | |
| `--uiw-error` | `#ff8589` | |

Decorative variables: `--uiw-halloween-orange #f2762e`, `--uiw-halloween-purple #9b5de5`, `--uiw-halloween-slime #7dd956`.

## Season window

- Cultures / languages: en, zh, de, pt, fr, es, ko, ja (Halloween)
- Date rule: Fixed: October 31 (Gregorian).
- Dates: 2026 — Oct 31; 2027 — Oct 31; 2028 — Oct 31.
- Suggested enable window: 7 days before to 1 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWHalloween.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the Halloween pack.
