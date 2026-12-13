# face-scan-unlock

A viewfinder that springs inward, sweeps a scan line across the face, then bounces in a check to unlock.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Corner-bracket and scan-line accent. |
| `--uiw-radius` | Corner radius of the frame and controls. |
| `--uiw-duration` | Motion duration for the frame spring. |

## Component

A 240px viewfinder frame with four L-shaped corner brackets around an abstract face glyph (circle, eyes, smile — drawn in SVG, no photo, no biometric data). Start scan springs the frame inward slightly and sweeps a glowing scan line top to bottom over 1.2s; on completion a check badge pops in on the spring curve and the label flips to "Unlocked". Reset returns to idle. The live region announces "Scanning…" and "Unlocked". Under `prefers-reduced-motion` the result appears instantly with no sweep.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`) plus the scan sequence.

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme. This is a UI animation only — it performs no face detection and collects no biometric data; say so in any product copy that uses it.

## Porting notes

When porting, only the frame/corner/scanline/check rules and the start/reset handlers are needed. The 1300ms scan duration is a demo constant — wire it to your real verification callback and call the same finish step on success.
