# discount-badge

A pure-CSS discount badge in three shapes — pill, corner ribbon and starburst — for product and content cards.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Badge background (and demo artwork). |
| `--uiw-radius` | Corner radius of the host card in the demo. |

## Component

One badge element, three variants selected by `data-variant` (`pill` / `ribbon` / `burst`) with matching modifier classes. The badge is absolutely positioned inside a `position: relative` card; the ribbon variant needs `overflow: hidden` on the card. Badge text is large and bold by design. Foreground is a local `--uiw-badge-fg` defined in the component, not in the canonical token block; it defaults to `var(--uiw-bg)` — the same foreground-on-accent convention as the library's pressed buttons — because a fixed white fails contrast on light accents (e.g. gruvbox yellow, christmas red measures ≈3.9:1 and is only acceptable for the badge's large bold text).

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme.

## Porting notes

The badge carries no behaviour; when porting, only the badge rules and the variant classes are needed. Keep the discount text truthful — the badge is advertising copy.
