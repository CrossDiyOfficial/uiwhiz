# promo-modal

A promotional popup on the native dialog element, with timed auto-show, focus return and a glass backdrop.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | CTA background and demo backdrop stripes. |
| `--uiw-radius` | Corner radius of the CTA and inner panels (dialog uses `--uiw-radius-lg`). |
| `--uiw-duration` | Entrance animation duration. |
| `--uiw-blur` | Backdrop blur strength of the glass dialog. |

## Component

A native `<dialog>` opened with `showModal()`, so focus is trapped by the platform and Esc closes it; on close, focus returns to the element that opened it. Backdrop click and both dismiss controls close it. It auto-shows once after the configured delay and can be driven from `window.__uiwPromo` (`show` / `hide` / `setData`). The glass treatment (translucent surface + blur) falls back to a solid surface under `prefers-reduced-transparency`.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Data contract

Native `<dialog>` does the focus work — do not re-implement a trap when porting. Keep one promo modal per page; stacking modals is a host-page bug.

## Structure

```json
{ "delayMs": 1200, "headline": "25% off, until December 26", "body": "...", "ctaText": "See the offer", "ctaHref": "#offer", "dismissText": "No thanks" }
```

`delayMs` of 0 disables auto-show. `ctaHref` ships as a fragment in the demo; hosts inject real destinations through the data contract.

## Constraints

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Porting notes

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme. Auto-show arms only until the visitor first closes the modal; after any close, re-setting data updates the content but never auto-shows again.
