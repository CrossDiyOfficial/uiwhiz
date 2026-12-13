# empty-state

One component family for empty, error and notice states: an icon, one line of explanation and a single primary action.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Accent color (notice icon + primary action). |
| `--uiw-radius-lg` | Corner radius of the state panel. |

## Component

A neutral surface panel (`section.state`) with three slots: a linear icon slot (inline
stroke SVG, `currentColor`, 24px), a title (`h2`) + body (`p`, muted, max 44ch), and an
optional single primary action (`.action`, token-styled). Variants by `data-variant`:
`empty` (tray icon, muted), `error` (alert-triangle icon in `--uiw-error`, retry action),
`notice` (info-circle icon in `--uiw-accent`, link action). All strings are plain demo
text content — the host i18n dictionary owns real copy; the component never hard-codes a
locale. The error retry and filter demos in this file are demo behaviour, not part of
the component contract: the component itself is the panel, the host wires the action.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`) plus the demo-only filter/retry behaviour.

## Constraints

Zero dependencies and zero external requests. Exactly one primary action per state — never two competing buttons. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme. The action button is self-contained (token-styled) and does not import the basic-button component.

## Porting notes

When porting, only the `.state` rules, the icon slot, and the `.action` rule are needed. Swap the icon SVG per variant, keep the icon decorative (`aria-hidden="true"`) and put the meaning in the title text. The filter/retry scripts are demo glue — the host owns real data loading and its retry logic.
