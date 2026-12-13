# promo-announcement-bar

A slim, dismissible announcement bar for a single promotion message with one call to action.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Tint source for the bar background and the CTA underline. |
| `--uiw-radius` | Corner radius of the dismiss control. |
| `--uiw-duration` | Dismiss transition duration. |

## Component

The bar is a `role="region"` strip with a centred message, one CTA link and a dismiss button (`aria-label="Dismiss announcement"`). Dismissal animates the bar away and records a session flag (in-memory plus `sessionStorage` where available), so the bar stays hidden for the rest of the session.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme.

## Porting notes

Keep the message to one line and one link; the bar is a strip, not a hero. The CTA is a plain anchor — point it at a fragment or a root-relative path in demos so the file stays free of external requests.
