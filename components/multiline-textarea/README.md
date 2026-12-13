# multiline-textarea

A multiline text input — the floating-label sibling of floating-glow-input (#28).

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Focus ring and floated-label colour. |
| `--uiw-radius` | Corner radius of the textarea. |

## Component

A `<textarea>` with the same floating/resident label, focus ring and error treatment
as floating-glow-input: the label rests inside the field and floats above it on focus
or when the field has a value (`:placeholder-shown` trick, no JavaScript). Optional
`data-autogrow` grows the field with its content (height follows `scrollHeight`,
capped at ~8 rows by `max-height`; once the cap is hit the field becomes
scrollable so overflow content stays reachable). A character-count slot (`n / 280`) sits under the
field as plain text — deliberately not a live region, so typing does not spam
screen-reader announcements. Error state is `data-invalid` on the wrapper plus
`aria-invalid="true"` and an error-message slot wired via `aria-describedby`. Type is
16px so iOS never auto-zooms on focus.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`) plus the demo-only counter / auto-grow / error-toggle behaviour.

## Constraints

Zero dependencies and zero external requests. The 280-character cap is a demo default —
the host sets `maxlength` and the count denominator. Motion collapses under
`prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator
in every theme.

## Porting notes

When porting, take the `.field` / `.field-float` rules and the behaviour block. Keep the
`placeholder=" "` attribute — the float logic depends on `:placeholder-shown`. Keep the
16px font-size; shrinking it below 16px re-introduces the iOS auto-zoom. The error
message element must stay in the DOM (use `hidden`, never remove it) so `aria-describedby`
keeps resolving.

