# back-to-top

A glass back-to-top button for long pages (INTERACTIONS §1.2, gap audit C11).

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Button border hover colour (the button itself is neutral glass). |
| `--uiw-duration` | Fade-in duration (select .2s / .35s / .6s, default .35s). |

## Component

A fixed 48px glass round button, bottom-right above the safe area
(`bottom: max(1rem, env(safe-area-inset-bottom))`). It appears after the page is
scrolled past two viewport heights and fades in over `--uiw-duration`; clicking it
smooth-scrolls to the top (instant scroll under `prefers-reduced-motion`). The glass
is real `backdrop-filter: blur(12px)` over a translucent fill, with a
`prefers-reduced-transparency` fallback to a solid surface. The button carries
`aria-label="Back to top"` and is hidden from the tab order while invisible
(`visibility: hidden`).

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`) plus the demo-only visibility / scroll behaviour.

## Constraints

Zero dependencies and zero external requests. The button must stay out of the way:
48px, one corner, no badge, no label text. Never show it on short pages — the
two-viewport threshold is the rule, not a suggestion. Motion collapses under
`prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator
in every theme.

## Porting notes

When porting, take the `.back-to-top` rules and the behaviour block. Keep the
`visibility: hidden` pairing with `opacity: 0` — opacity alone leaves an invisible
focusable button. If the host page already smooth-scrolls (CSS `scroll-behavior`), the
click handler's explicit behaviour still wins per call; keep the reduced-motion branch
either way.

