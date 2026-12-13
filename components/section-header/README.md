# section-header

A section title block — title, optional sub-line and optional trailing action link.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Trailing action-link colour. |
| `--uiw-radius` | Corner radius (reserved for the action chip variant; the default link is unboxed). |

## Component

A flex header row: an eyebrow (shown only when the header carries `data-eyebrow`) + `<h2>` title + optional sub-line on the left, an
optional trailing action link on the right. The wrapping `<section>` carries
`aria-labelledby` pointing at the title `id`, so assistive tech announces the section
by its title. Type follows the token scale (`clamp()`); long localized titles wrap
instead of breaking the host layout. No animation beyond the G-5 fade-in — the
char-split animation belongs to the hero headline (`split-spring-headline`), not to
section titles (gap audit C9).

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`). No demo behaviour script — the component is static.

## Constraints

Zero dependencies and zero external requests. Demo links are fragments only. Keep exactly
one `<h2>` per section and never skip heading levels. Motion collapses under
`prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator
in every theme.

## Porting notes

When porting, take the `.section-header` rules and the `aria-labelledby` wiring. The
title `id` must be unique per page — duplicate it and the labelling breaks. Omit the
sub-line and the action link independently; the row still aligns. Do not add per-section
char-split animation — that was judged too heavy for section titles.

