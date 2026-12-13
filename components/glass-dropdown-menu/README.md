# glass-dropdown-menu

A frosted-glass dropdown menu with keyboard navigation and a disabled danger action.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Active item tint and demo artwork. |
| `--uiw-blur` | Backdrop blur of the button and panel. |
| `--uiw-radius` | Corner radius of the button and panel (component-local default 12px). |
| `--uiw-duration` | Panel transition timing. |

## Component

A button (`aria-haspopup="menu"`, `aria-expanded`) opens a glass menu panel (`role="menu"`, items `role="menuitem"`). Keyboard: ArrowDown/Up moves focus between items, Home/End jump, Enter activates, Esc closes with focus return, Tab closes. The Delete item is `aria-disabled="true"` (still focusable); activating it announces "unavailable in this demo" instead of closing. Click-outside closes. `window.__uiwMenu` exposes `open()` / `close()`.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme.

## Porting notes

When porting, copy the `.menu-wrap` / `.menu-panel` rules and the IIFE; menu items are plain `<button role="menuitem">` markup with `data-action`. The demo status line is demo-only.
