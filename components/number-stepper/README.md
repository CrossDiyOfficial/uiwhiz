# number-stepper

A frosted-glass numeric stepper with clamping, hold-to-repeat and keyboard control.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Button hover border and demo artwork. |
| `--uiw-blur` | Backdrop blur of the glass pill. |
| `--uiw-radius` | Corner radius of the glass pill (component-local default 12px). |
| `--uiw-duration` | Button transition timing. |

## Component

One glass pill holds a minus button, a `role="spinbutton"` value and a plus button. Bounds come from `data-min` / `data-max` / `data-step` / `data-value`; the value clamps, the buttons disable at the bounds, and the value announces through a `role="status"` line. Pointer-hold repeats after 400ms and then every 120ms; ArrowUp/Down (and Left/Right) on the focused value nudge by step. `window.__uiwStepper` exposes `getValue()` / `setValue(v)` for the main stepper.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme.

## Porting notes

When porting, copy the `.stepper` rules and the `initStepper` factory; one factory call per stepper element. The status line id `stepper-status` is demo-only — point the factory at the host status element or drop the line.
