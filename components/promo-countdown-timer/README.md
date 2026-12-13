# promo-countdown-timer

A data-driven countdown to a promotion deadline, with throttled screen-reader announcements.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Reserved accent for hosts that extend the units. |
| `--uiw-radius` | Corner radius of the unit boxes. |
| `--uiw-duration` | Digit-change pop animation duration. |

## Component

Four unit boxes (days / hours / minutes / seconds) tick once per second toward the target in the data contract. The units container is a `role="timer"` with a full remaining-time `aria-label`; a visually hidden live region announces at most once per minute and once at completion, never every second. At zero the timer stops and the label swaps to the done text.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Data contract

Keep announcements throttled when porting — a per-second live region is an accessibility failure, not a feature.

## Structure

```json
{ "target": "2026-12-25T00:00:00+08:00", "label": "Christmas sale ends in", "doneText": "This promotion has ended" }
```

`target` is any `Date`-parseable instant (ISO 8601 with offset recommended). Replace the whole object via the `uiw-data` block, a `uiw-data` postMessage, or `window.__uiwPromo.setData(next)`. Invalid or past targets degrade to the done state immediately.

## Constraints

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Porting notes

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme. The interval always stops at zero; nothing polls forever.
