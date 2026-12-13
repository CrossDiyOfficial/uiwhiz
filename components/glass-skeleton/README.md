# glass-skeleton

A frosted-glass skeleton screen with a shimmer sweep and a loaded-state swap.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Demo artwork. |
| `--uiw-blur` | Backdrop blur of the glass card. |
| `--uiw-radius` | Corner radius of the skeleton blocks (component-local default 12px). |
| `--uiw-duration` | Shimmer sweep period (component-local default 1.2s). |

## Component

A glass card of placeholder blocks (avatar circle + text lines + action bar) with a translating translucent gradient sweep (`::after`, `uiw-shimmer`). The container carries `aria-busy="true"` and a visually-hidden "Loading content…" label; `window.__uiwSkeleton.setLoaded(true)` swaps the skeleton for real content and flips `aria-busy` to false. Under `prefers-reduced-motion` the sweep stops (static blocks); under `prefers-reduced-transparency` the glass falls back to solid surfaces.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme.

## Porting notes

When porting, copy the `.skeleton-card` / `.skel-*` rules and the `__uiwSkeleton` swap; the 600ms demo delay is demo-only. This covers backlog C10 (skeleton) as the glass variant; a plain non-glass variant is a later call if a host asks for it.
