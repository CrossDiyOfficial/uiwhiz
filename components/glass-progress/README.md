# glass-progress

A frosted-glass progress bar with determinate and indeterminate modes.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Fill color. |
| `--uiw-blur` | Backdrop blur of the glass track. |
| `--uiw-radius` | Corner radius of the track (component-local default 12px). |
| `--uiw-duration` | Fill width transition timing. |

## Component

A glass track with an accent fill, `role="progressbar"` and `aria-valuemin/max/now`. Determinate mode shows the percentage; indeterminate mode (`data-mode="indeterminate"`) runs a sliding stripe and removes `aria-valuenow`. `window.__uiwGlassProgress` exposes `setProgress(v)` (clamps 0..100) and `setIndeterminate(true/false)`. Pairs with loading-spinner #75: spinner for indeterminate waits and jobs under ~3s, this bar for measurable jobs.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme.

## Porting notes

When porting, copy the `.progress` rules and the IIFE; the simulate-upload timer is demo-only. The static 73% bar is plain markup — no JS needed for a fixed value.
