# share-bar

A share row for content pages — label, native-share button, copy-link button and share-intent links.

## Parameters

| Variable | Meaning |
| --- | --- |
| `--uiw-accent` | Chip hover border colour. |
| `--uiw-radius` | Corner radius of the chips (the demo uses a 999px pill; the token applies to the controls row). |

## Component

One flex row: a label, an optional native-share button (rendered only when
`navigator.share` exists — `hidden` otherwise), a copy-link button with a "Copied"
feedback state announced via `aria-live="polite"` ("Copy failed" if the clipboard
write fails), and intent links for X / Facebook /
WhatsApp / Telegram (extensible: add an anchor with `data-intent` + `data-intent-path`).
Chips are at least 44px tall on coarse pointers. There are deliberately no
incentive or unlock hooks — the row only shares (LAUNCH-PLAYBOOK §5 red line). Demo
strings are English; the host i18n dictionary owns real strings.

## Design tokens

All colors, radius, blur and motion come from the shared UIWhiz token contract (`--uiw-*` custom properties, seven theme families plus high-contrast mode). This component also carries the Christmas skin block (`data-theme="christmas"`) from the Christmas pack, so it re-skins with the rest of the library.

## Structure

Single self-contained `index.html`: header comment (slug / category / tier / series / source / license + parameter table), the canonical token block, component CSS, demo markup with the standard theme toolbar, the `uiw-params` JSON block and one script implementing the postMessage contract (`uiw-theme` / `uiw-contrast` / `uiw-vars`) plus the demo-only share behaviour.

## Constraints

Zero dependencies and zero external requests: the file itself loads nothing external. The
intent links are built at runtime from `data-intent` parts (protocol + host + path are
joined in script, so no external-URL literal sits in the file); navigation happens only
when the user clicks a link. The copy button uses `navigator.clipboard` with a
`textarea` + `execCommand` fallback for non-secure contexts. Motion collapses under
`prefers-reduced-motion`. Interactive elements keep a visible `:focus-visible` indicator
in every theme.

## Porting notes

When porting, take the `.share-bar` / `.share-chip` rules and the behaviour block. Replace
the demo page URL (`window.location.href`) with the canonical page URL when the share
row is rendered server-side, and swap the demo English label for the host dictionary
string. Keep the `hidden` handling for the native-share button — showing a dead Share
button on desktop is worse than hiding it. Never attach rewards, unlocks or gates to
the share action.

