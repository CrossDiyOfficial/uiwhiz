# coupon-card

A coupon card with a perforated edge, a copyable code and an announced copy result.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Code-chip border and copy button background. |
| `--uiw-radius` | Card and chip corner radius. |
| `--uiw-duration` | Reserved motion token (the card itself is static). |

## Component

A two-part card split by a dashed perforation: offer title and note on the left, the code chip, copy button, expiry and a `role="status"` line on the right. Copying tries `navigator.clipboard.writeText` first and falls back to a temporary textarea + `execCommand('copy')`; success and failure are both announced in the status line (failure repeats the code, so it is never lost).

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Data contract

The component only displays and copies the code — validating or redeeming it is the host checkout's job.

## Structure

```json
{ "code": "XMAS25", "title": "25% off everything", "expires": "2026-12-26", "note": "One per customer." }
```

`expires` is an ISO date (`YYYY-MM-DD`) rendered as a localised short date. Replace data via the `uiw-data` block, a `uiw-data` postMessage, or `window.__uiwPromo.setData(next)`.

## Constraints

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Porting notes

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme.
