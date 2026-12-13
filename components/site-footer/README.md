# site-footer

A multi-column site footer block — brand/about column, link columns, a controls slot and a bottom rights row.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Link hover colour and the controls focus accent. |
| `--uiw-radius` | Corner radius of the footer panel and the controls. |

## Component

One `<footer>` block: a 3-column grid (brand/about, Categories, Legal) plus a controls
row (language `<select>` + theme-cycle button) and a rights row under a hairline top
border (`--uiw-border`). Below 640px the grid collapses to a single stacked column and
the link rows wrap — the layout never squeezes links into unreadable columns. The
language select swaps the rights-line text among EN/DE/JA in the demo; the rights
line carries `aria-live="polite"` so the swap is announced. The theme-cycle button walks the seven
canonical themes via the shared `setTheme` handler.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`) plus the demo-only footer controls behaviour.

## Constraints

Zero dependencies and zero external requests. Demo links are fragments only. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme.

## Porting notes

When porting, take the `.site-footer` rules, the grid and the controls/rights rows. Keep the footer links truthful — the demo fragment links are placeholders for the host's real category and legal URLs. The controls slot is optional: a site without a language switcher drops the select and keeps the theme button, or drops the row entirely.

