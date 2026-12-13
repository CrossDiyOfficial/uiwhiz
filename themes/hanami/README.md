# Hanami (Cherry Blossom) theme pack (Pro asset)

Pale-blossom light skin, sakura petals swaying down — the few short weeks when Japan picnics under the cherry trees.

A seasonal skin for the whole UIWhiz library plus a decorative overlay. The skin is a
theme asset, not a component, and is not counted in the component total.

## Contents

| File | What it is |
| --- | --- |
| `hanami-tokens.css` | The `data-theme="hanami"` token block plus decorative `--uiw-hanami-*` variables. |
| `hanami-overlay.js` | Self-contained decorative overlay with the `window.UIWHanami` API. No network requests. |
| `demo.html` | Standalone demo page wearing the skin, with overlay and theme toggles. |

## Integration (3 steps)

1. Include `hanami-tokens.css` AFTER the canonical UIWhiz tokens (it only adds a
   theme block and decorative variables; it overrides nothing else).
2. Set `data-theme="hanami"` on `<html>` — every component reading the shared
   `--uiw-*` tokens re-skins at once.
3. Optionally load `hanami-overlay.js` and drive it with
   `UIWHanami.enable() / disable() / toggle() / isEnabled()`.

## Palette and contrast

| Token | Value | Notes |
| --- | --- | --- |
| `--uiw-bg` | `#fdf3f5` | |
| `--uiw-surface` | `#ffffff` | |
| `--uiw-surface-2` | `#f9e2e8` | |
| `--uiw-text` | `#40262e` | ≈12.6:1 on bg |
| `--uiw-text-muted` | `#75525f` | ≈6.2:1 on bg |
| `--uiw-border` | `#eccdd6` | |
| `--uiw-accent` | `#e56b9f` | |
| `--uiw-accent-2` | `#f2a7c3` | |
| `--uiw-success` | `#2e7d32` | |
| `--uiw-error` | `#c81e1e` | |

Decorative variables: `--uiw-hanami-sakura #f7a8b8`, `--uiw-hanami-pink #e56b9f`, `--uiw-hanami-bark #8a5a44`.

## Season window

- Cultures / languages: ja (花見 (Hanami))
- Date rule: Floating: peak bloom moves with the weather and latitude — roughly late March to early April in Tokyo (earlier in the south, later in the north). Nominal window below; check the year’s bloom forecast before scheduling.
- Dates: 2026 — ≈ Mar 27 – Apr 4 (Tokyo); 2027 — ≈ late Mar (forecast); 2028 — ≈ late Mar (forecast).
- Suggested enable window: 7 days before to 7 days after. Machine-readable
  calendar: `themes/holidays.json` (also rendered in `docs/HOLIDAY-CALENDAR.md`).

## Overlay rules

The overlay is decorative only (`aria-hidden="true"`, `pointer-events: none`). It
auto-starts only when ALL of these hold: no `prefers-reduced-motion`, no data-saver,
`hardwareConcurrency > 2`, `deviceMemory` (when reported) `> 2`, viewport at least
1024px wide. On low-end devices it stays off by default until a host explicitly calls
`UIWHanami.enable()` — and `prefers-reduced-motion` overrides even that. The
animation loop pauses while the tab is hidden.

## Downstream notes

- gamewebhub / ToolWhiz (and any UIWhiz-based site): add the tokens file, flip
  `data-theme` inside the season window above, drop in the overlay script — no
  component changes. The promotion components (#66–#71) pair with every pack.
- The skin is a Pro asset of the Hanami (Cherry Blossom) pack.
