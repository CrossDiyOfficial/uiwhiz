# basic-button

The plain workhorse button family — primary, ghost and danger in two sizes.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Primary variant background (and hover border for the toolbar). |
| `--uiw-radius` | Corner radius of the button. |

## Component

One class (`.btn`) for `<button>` and `<a>` — both forms are visually identical
(`display: inline-flex`, shared padding and type). Variants by `data-variant`: `primary`
(accent fill, `var(--uiw-bg)` text), `ghost` (surface fill + border), `danger`
(`--uiw-error` fill, `var(--uiw-bg)` text). Sizes by `data-size`: `m` (36px, default)
and `l` (44px touch). States: default / hover (primary and danger lift brightness,
ghost fills surface-2) / pressed (`:active` scale .97 per INTERACTIONS G-2) / disabled
(`disabled` attribute, 55% opacity, `not-allowed` cursor) / loading (`data-loading`
+ `aria-busy="true"` + disabled, with a leading inline spinner slot — the same 0.9s ring
as the standalone loading-spinner component). Focus uses the library-wide 3px
`--uiw-accent-2` ring. The async save in this demo is demo behaviour, not part of the
component contract — the host owns its loading lifecycle.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`) plus the demo-only simulated save.

## Constraints

Zero dependencies and zero external requests. The loading spinner is decorative
(`aria-hidden`) — the busy state is announced through `aria-busy`, never through the
spinner alone. Motion collapses under `prefers-reduced-motion` (the spinner stops).
Interactive elements keep a visible `:focus-visible` indicator in every theme.

## Porting notes

When porting, only the `.btn` rules, the variant/size attribute selectors and the
`.spinner` rule are needed. Keep `<a>` and `<button>` on the same class so the two
forms never drift apart. Do not use this component for the async-submit special case —
that belongs to morph-submit-button; use the loading state here only for short waits
inside an already-mounted button.
