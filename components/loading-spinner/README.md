# loading-spinner

One spinner style for the whole fleet: a 0.9s linear ring in three sizes.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Accent color of the rotating arc. |
| `--uiw-spinner-period` | Rotation period (component-local token, default 0.9s). |

## Component

A border-ring spinner: a track in `--uiw-surface-2` with an accent arc
(`border-top-color: var(--uiw-accent)`), rotating linearly with period
`--uiw-spinner-period` (default 0.9s per INTERACTIONS §6.2). Sizes by `data-size`:
`s` 16px / `m` 24px (default) / `l` 40px, with matching border widths. Every instance
carries `role="status"` and a visually-hidden "Loading…" label — the rotation is never
the only signal. Under `prefers-reduced-motion` the rotation stops and the ring renders
static. `--uiw-spinner-period` is a component-local token (defined in this file's own
`:root` rule, not in the canonical token block) because the canonical `--uiw-duration`
is the .35s transition timing and must not be repurposed as the spin period.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Constraints

Zero dependencies and zero external requests. Use this spinner for indeterminate waits and for jobs under ~3s; longer measurable jobs get the determinate progress bar (glass batch). Never use the spinner as the only loading signal — always pair it with `role="status"` text or an `aria-busy` host control. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme.

## Porting notes

When porting, only the `.spinner` rules, the size attribute selectors and the `uiw-spin` keyframes are needed. The same ring is reused inside basic-button's loading state — keep the period and the track/arc colours identical so the two never drift apart.
