# glass-sheet

A frosted-glass bottom sheet with drag-to-dismiss and a centred-card wide layout.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Primary action fill and demo artwork. |
| `--uiw-blur` | Backdrop blur of the sheet. |
| `--uiw-radius` | Corner radius of inner controls (component-local default 12px). |
| `--uiw-radius-lg` | Corner radius of the sheet itself. |
| `--uiw-duration` | Slide timing. |

## Component

An overlay + glass sheet panel (`role="dialog"`, `aria-modal="true"`). On narrow viewports it slides up from the bottom and the drag handle translates it down — releasing past 120px closes it; on wide viewports (`min-width: 640px`) the same panel is a centred card and the handle hides. Esc and overlay click close in both modes; focus moves into the sheet on open and returns to the opener on close. `window.__uiwSheet` exposes `open()` / `close()`.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`).

## Constraints

Zero dependencies and zero external requests; the file must stay under 30 KB. Motion collapses under `prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator in every theme.

## Porting notes

When porting, copy the `.sheet` / `.sheet-overlay` rules and the IIFE; the sheet is fixed-positioned, so it must live at body level in the host. The copy-link status line is demo-only.
