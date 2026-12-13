# Christmas theme pack (Pro asset)

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `christmas-tokens.css` | The `data-theme="christmas"` token block (deep pine / warm cream / holly red / gold) plus decorative `--uiw-xmas-*` variables. |
| `christmas-overlay.js` | Self-contained garland-lights + snow overlay with the `window.UIWXmas` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `christmas-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="christmas"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once. Components #66–#71 carry the block natively;
   earlier components get it from this file (or by appending the block after their
   canonical token block).
3. Optionally load `christmas-overlay.js` and drive it with
   `UIWXmas.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#12211a` | deep pine |
| `--uiw-surface` | `#1b2f23` | |
| `--uiw-surface-2` | `#274434` | |
| `--uiw-text` | `#f6f0dd` | warm cream, ≈14.5:1 on bg |
| `--uiw-text-muted` | `#cfc39f` | ≈9.4:1 on bg |
| `--uiw-border` | `#3d5c46` | |
| `--uiw-accent` | `#e5484d` | holly red |
| `--uiw-accent-2` | `#f2c14e` | gold |
| `--uiw-success` | `#57d977` | |
| `--uiw-error` | `#ff8589` | |

Decorative variables: `--uiw-xmas-red #e5484d`, `--uiw-xmas-gold #f2c14e`,
`--uiw-xmas-pine #3fa34d`, `--uiw-xmas-snow #ffffff`.

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWXmas.enable()` — and `prefers-reduced-motion` overrides even that. Snow is capped
at 80 flakes, the canvas DPR at 1.5, and the animation loop pauses while the tab is
hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` for the season, drop in the overlay script — no component changes.
- The skin is a Pro asset of the Christmas pack, like the five Pro components;
  the pack's one Free component is the discount badge.
