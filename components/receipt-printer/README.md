# receipt-printer

A thermal receipt that prints line by line, then tears off along a serrated edge and falls away with gravity.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Accent for demo controls. |
| `--uiw-radius` | Corner radius of the printer slot and controls. |
| `--uiw-duration` | Motion duration for the demo controls. |

## Component

A printer slot with a receipt that prints six lines one by one (120ms apart) on Print, tears off on Tear, and resets on Reset. The tear edge is a CSS zigzag (two repeating linear gradients in token colors, no images). The torn piece falls with a gravity-feel keyframe (translateY + slight rotate + fade). The live region announces "Printing…", "Receipt printed — 6 lines", "Receipt torn" and the empty-tear guard message.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`) plus the print / tear / reset handlers.

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme. Receipt lines use `text-overflow: ellipsis` so long item names never overflow the 340px paper at 360px viewports.

## Porting notes

When porting, only the printer/receipt rules, the teeth gradient and the three handlers are needed. The line list is a plain array — replace it with your own order data. Tear requires at least one printed line; guard that in your own wiring too.
