# dynamic-island

A spring-morphing status pill with three states: compact, listening with a live waveform, and done with a check.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Accent for demo controls and the focus ring. |
| `--uiw-radius` | Corner radius of the demo controls. |
| `--uiw-duration` | Motion duration for the morph. |

## Component

One pill that morphs width and height between three states on the spring curve `cubic-bezier(.34, 1.4, .44, 1)` (the INTERACTIONS G-3 spring value, held as a local `--uiw-spring` custom property). Compact is a small pill with a dot; listening expands to show five animated waveform bars; done shows a check that pops in on the same spring. State buttons plus an auto sequence drive it; the live region announces each state.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`) plus the island state machine.

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion` (state swaps become instant). Interactive elements keep a visible `:focus-visible` indicator in every theme. The pill uses the inverted text/background pair (`--uiw-text` background, `--uiw-bg` foreground) so it reads in every theme including high contrast.

## Porting notes

When porting, only the island rules, the three state selectors and the `islandSet` function are needed. Widths are fixed per state in the demo — measure your own content and set the three widths to fit. Keep the listening waveform bars purely decorative (`aria-hidden`).
