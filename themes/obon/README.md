# Obon theme pack (Pro asset)

Quiet water at night: paper lanterns drift and glow on the surface — tōrō nagashi, the floating-lantern farewell of Obon.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `obon-tokens.css` | The `data-theme="obon"` token block plus decorative `--uiw-obon-*` variables. |
| `obon-overlay.js` | Self-contained decorative overlay with the `window.UIWObon` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `obon-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="obon"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `obon-overlay.js` and drive it with
   `UIWObon.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#0b1e2a` | |
| `--uiw-surface` | `#122a38` | |
| `--uiw-surface-2` | `#1a3a4c` | |
| `--uiw-text` | `#eef6f2` | ≈15.5:1 on bg |
| `--uiw-text-muted` | `#bcd2cc` | ≈10.7:1 on bg |
| `--uiw-border` | `#26506b` | |
| `--uiw-accent` | `#f2a541` | |
| `--uiw-accent-2` | `#7fd1c0` | |
| `--uiw-success` | `#57d977` | |
| `--uiw-error` | `#ff8589` | |

Decorative variables: `--uiw-obon-amber #f2a541`, `--uiw-obon-glow #ffd9a0`, `--uiw-obon-water #7fd1c0`.

## Season window

- Cultures / languages: ja (お盆 (Obon))
- Date rule: Floating by region: most of Japan observes Obon in mid-August (Aug 13–16); some regions (parts of Tokyo, Shizuoka, Kanazawa) use mid-July (Jul 13–15).
- Dates: 2026 — Aug 13–16; 2027 — Aug 13–16; 2028 — Aug 13–16.
- Suggested enable window: 3 days before to 1 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWObon.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the Obon pack.
