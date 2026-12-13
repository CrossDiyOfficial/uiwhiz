# ai-thinking-capsule

A reasoning-stage capsule that flips through the stages of an AI reply: thinking, searching, drafting, done.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Pulsing dot and active stage dot. |
| `--uiw-radius` | Corner radius of the demo controls. |
| `--uiw-duration` | Motion duration for stage transitions. |

## Component

One pill capsule with a pulsing dot, a stage label and a shimmer band, plus a four-dot stage indicator and Prev / Next / Auto-play controls. The stage is a small state machine (Thinking → Searching → Drafting → Done); the live region announces each settled stage as "Stage N of 4: <name>". Auto-play advances every 1.6s and stops at Done. In the Done stage the dot turns to the success token and the shimmer settles.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`) plus the stage state machine.

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme. Stage changes are announced once per settled stage, never per frame.

## Porting notes

When porting, only the capsule rules, the stage-dot row and the `capsuleSet` state machine are needed. The stage list is a plain array — swap the labels for your own pipeline stages. Do not present a stage the model has not reached.
