# liquid-quota-gauge

A circular remaining-quota meter with liquid level, warning boil and refill glow.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Liquid color | color | CSS color | #0b5fff |
| `--uiw-accent-2` | Refill glow | color | CSS color | #7c3aed |
| `--uiw-radius-lg` | Card corners | range | 12–32px, step 1 | 20px |
| `--uiw-duration` | Wave speed | select | .2s/.35s/.6s | .35s |

## Component

**liquid-quota-gauge** — Pro `agent-interface` usage meter. Original in-house implementation; 形态为我方原创实现; 形态为我方原创实现; BoardUI usage limits are a category-level reference only and their visual form is unverified.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Liquid and wave color |
| `--uiw-accent-2` | Rim and refill glow |
| `--uiw-bg` | Page background |
| `--uiw-border` | Meter track |
| `--uiw-duration` | Level and wave timing |
| `--uiw-easing` | Level easing |
| `--uiw-error` | Low-quota liquid |
| `--uiw-font` | System font |
| `--uiw-radius` | Slider and buttons |
| `--uiw-radius-lg` | Card corners |
| `--uiw-shadow` | Card elevation |
| `--uiw-surface` | Card and readout surface |
| `--uiw-surface-2` | Control surface |
| `--uiw-text` | Main text |
| `--uiw-text-muted` | Supporting copy |

## Structure

The meter exposes remaining percentage through `role=meter` and updates `aria-valuenow` and both plain readouts immediately, including percentage × 100 quota-token arithmetic when Usage changes. An SVG clip contains a rect and a two-period wave path. The path group moves horizontally by transform at a frequency derived from the selected duration and vertically only to follow the level; below 15% remaining it uses a small 15fps jitter and `--uiw-error`. Refill sets usage to zero, animates the level back to 100% and briefly adds an accent glow. Threshold announcements happen only when crossing into or out of the low zone, after level settlement and two additional painted frames, with version guards. Refill glow is applied to the quota card containing the SVG. Reduced motion snaps the level to its destination and uses a flat surface. PageUp/PageDown move to the next ten boundary in the step direction. Controls stack on narrow or enlarged-text layouts.

## Constraints

Zero-dependency single-file HTML, under 30 KB, no external resources or React Bits patterns. The SVG contains no particle system; the meter has one wave path and one liquid body. Text sits on token surfaces at ≥4.5:1.

## Porting notes

React/Vue map usage, remaining, low-zone and refill state to component state; use a native range input and preserve the meter attributes. Next renders the meter shell in a client boundary for SVG animation. Cancel the rAF loop, timers and observers on unmount. Preserve level reversal behavior, threshold-only announcements and the postMessage bridge.