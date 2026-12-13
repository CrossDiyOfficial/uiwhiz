# gauss-dock

A bottom dock whose icons magnify on a Gaussian bell curve as the pointer approaches — macOS-Dock-style physics, driven by distance.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Icon color and control accent. |
| `--uiw-radius` | Corner radius of the dock and controls. |
| `--uiw-duration` | Motion duration for the demo controls. |

## Component

A row of five icon buttons in a dock shell. On pointer move, each icon's scale and lift follow `1 + 0.6 · exp(−d² / 2σ²)` with σ = 60px, where d is the horizontal distance from the pointer to the icon center — the nearest icon grows to 1.6× and lifts, the farthest stays at 1×. Pointer leave resets all icons. Keyboard focus magnifies the focused icon to 1.5× so the effect is reachable without a pointer. Icons are inline SVG strokes, no emoji, no external assets.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`) plus the Gaussian magnification handler.

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme. The magnification transform is applied inline by script and cleared on pointer leave / blur, so no state leaks between interactions. Magnification is decorative and deliberately not announced: it never settles into a state with meaning, and focused icons are already announced natively via their aria-labels.

## Porting notes

When porting, only the dock rules and the `dockMagnify` handler are needed. Tune σ (`GAUSS_SIGMA`) and the 0.6 peak to taste — larger σ widens the bell, larger peak grows the center icon. Keep icons at least 44px tall on coarse pointers. This item is about the magnification curve, not the glass container — that is #03 glass dock.
