# glass-select

A frosted-glass single-select with a listbox panel and full keyboard support.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Active option tint and demo artwork. |
| `--uiw-blur` | Backdrop blur of the button and panel. |
| `--uiw-radius` | Corner radius of the button and panel (component-local default 12px). |
| `--uiw-duration` | Chevron rotation timing. |

## Component

A button (`aria-haspopup="listbox"`, `aria-expanded`) opens a glass listbox panel; options carry `role="option"` + `aria-selected`, the active option is tracked with `aria-activedescendant`. Keyboard: ArrowDown/Up moves, Enter selects, Esc closes with focus return, Home/End jump. Click-outside closes. `window.__uiwSelect` exposes `getValue()` / `setValue(v)`. Options are static markup — the long "Dragon fruit (Hylocereus)" label tests wrapping.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme.

## Porting notes

When porting, copy the `.select` rules and the IIFE; options are plain `<li role="option">` markup with `data-value`. The demo status line is demo-only.
