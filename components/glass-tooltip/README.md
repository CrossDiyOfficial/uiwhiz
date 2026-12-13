# glass-tooltip

A standalone frosted-glass tooltip with four placements and viewport flipping.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Demo artwork. |
| `--uiw-blur` | Backdrop blur of the trigger and bubble. |
| `--uiw-radius` | Corner radius of the trigger and bubble (component-local default 8px). |
| `--uiw-duration` | Fade and rise timing. |

## Component

Each trigger carries `aria-describedby` pointing at its `role="tooltip"` bubble. The bubble shows on hover and on focus, hides on mouseleave / blur / Esc, and positions itself from `data-placement` (`top` / `bottom` / `left` / `right`) measured with `getBoundingClientRect`; when the preferred side would leave the viewport it flips to the opposite side (recorded in `data-placement-shown`). The bubble is `position: fixed` so it never gets clipped by an ancestor.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme.

## Porting notes

When porting, copy the `.tip` rules and the trigger loop; each trigger + tooltip pair is self-contained markup. The click-to-toggle handler is a demo convenience — a host that only wants hover/focus can drop it.
