# glass-checkbox

A frosted-glass checkbox with checked, indeterminate and disabled states.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Checked fill and demo artwork. |
| `--uiw-blur` | Backdrop blur of the glass box. |
| `--uiw-radius` | Corner radius of the glass box (component-local default 8px). |
| `--uiw-duration` | Check-draw and fill transition timing. |

## Component

A visually-hidden native `<input type="checkbox">` drives state; the visible `.box` is a glass square (translucent surface + `backdrop-filter: blur(var(--uiw-blur))`) with an inline SVG checkmark drawn via `stroke-dashoffset`. `indeterminate` shows a dash instead of a tick and sets `aria-checked="mixed"` on the select-all control. Sizes by `data-size`: `s` 18px / `m` 22px (default). Focus is shown on the box via `input:focus-visible + .box`. Under `prefers-reduced-transparency` the box falls back to a solid surface with no backdrop blur.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme.

## Porting notes

When porting, keep the native input + sibling `.box` structure; the checkmark SVG paths are part of the component. The select-all group logic in the demo script is demo-only — port the group behaviour from the demo if the host needs it.
