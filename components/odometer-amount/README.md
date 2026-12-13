# odometer-amount

A mechanical odometer amount display: each digit rides its own wheel, settling in a staggered spring cascade.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Accent for demo controls. |
| `--uiw-radius` | Corner radius of the odometer and controls. |
| `--uiw-duration` | Motion duration for the wheel scroll. |

## Component

Six digit wheels (four integer digits + two cents digits, fixed decimal point) render an amount as a mechanical odometer. Preset buttons set $0.00 / $12.40 / $1,234.56; step buttons nudge by $0.10. Each wheel is a vertical 0–9 strip that scrolls to the target digit with a transition-delay of digit index × 60ms, so the wheels settle in cascade (rightmost first). The live region announces the settled amount with a comma-grouped label. Leading zeros are intentional — real odometers show them.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`) plus the odometer renderer. Digit strips are built by script at load.

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme. Amounts clamp to $0.00–$9,999.99; the strip height (40px) and the translate step must stay in sync when restyling.

## Porting notes

When porting, only the odometer/wheel/strip rules and the `odoRender` function are needed. The wheel count is fixed at six (4 + 2) — for larger amounts add wheels and extend the digit padding. This item is per-digit mechanical wheels; for a plain counting number use #44 animated-number-counter instead.
