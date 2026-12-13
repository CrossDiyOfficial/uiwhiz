# badge

A small pill label for cards, lists and tool heads — text-only, no interaction.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Accent variant background (and demo artwork). |
| `--uiw-radius` | Corner radius of the host card in the demo. |

## Component

One inline element, five variants selected by `data-variant` (`neutral` / `accent` /
`success` / `warning` / `license`) and two sizes by `data-size` (`s` / `m`). An optional
leading dot (`<span class="dot">`) marks live / in-progress states. The badge is
`display: inline-flex` with `max-width: 100%` — long localized strings wrap inside the
badge instead of breaking the host card layout (never `white-space: nowrap` on the label).

Variant colours: neutral uses surface-2 + border; accent and success use their token
backgrounds with `var(--uiw-bg)` text (the same foreground-on-accent convention as the
library's pressed buttons); warning is a fixed local amber `#92400e` with white text —
there is no warning token in the canonical block, so the value is documented here and
kept out of the token contract; license is transparent with a border and a monospace face.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Constraints

Zero dependencies and zero external requests. Text-only — no JavaScript behaviour beyond the theme shell. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme.

## Porting notes

The badge carries no behaviour; when porting, only the `.badge` rules, the variant/size attribute selectors and the `.dot` rule are needed. Keep the badge text truthful — it is a label, not a button; do not attach click handlers to it.
