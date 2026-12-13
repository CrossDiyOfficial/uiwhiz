# animated-tag-combobox

Build your own constellation.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| --uiw-accent | Accent | color | CSS color | #0b5fff |
| --uiw-radius | Corner radius | range | 4..24 step 1 (px) | 12px |
| --uiw-duration | Motion preset | select | .2s / .35s / .6s | .35s |

## Component

**animated-tag-combobox** — Build your own constellation. Category: `inputs-feedback`. Pro component. Original implementation, GPL-3.0.

## Design tokens

| Token | Semantics |
| --- | --- |
| --uiw-accent | Selected states and decoration |
| --uiw-accent-2 | Focus indicator and secondary decoration |
| --uiw-bg | Page background |
| --uiw-border | Surface and control borders |
| --uiw-duration | Animation duration preset |
| --uiw-font | System font stack |
| --uiw-radius | Small surface radius |
| --uiw-shadow | Composite theme shadow; color overrides are adapted to a full shadow |
| --uiw-surface | Control and content surface |
| --uiw-surface-2 | Hover and secondary surface |
| --uiw-text | Primary readable text |
| --uiw-text-muted | Supporting text |

## Structure

A wrapping field holds tag chips with native remove buttons and an ARIA combobox input. Twelve framework suggestions filter into a listbox with active-descendant navigation. Enter/comma adds input or active option, arrows move, Escape closes without clearing text, and empty Backspace removes the last tag. Click/tap selection survives pointerdown blur. Suggestions exclude existing tags case-insensitively; typed duplicates and a six-tag limit are announced. The first ArrowUp selects the last visible suggestion. Deferred focus departure and outside pointerdown close the list; clicking or tapping the already-focused input reopens it after selection. Only decorative chip labels spring on entry or shake on rejection; removal replaces the live chip with a pointer-transparent, aria-hidden ghost that scales down and fades in its original slot. The field has three paint layers: a solid background at the bottom, the visible ghost in the middle, and live chips/remove buttons and input above it; the listbox sits above the field. The ghost reserves the removed chip’s width and height until the exit finishes, then disappears and allows the remaining chips to reflow. Controls are never transformed. Reduced motion adds/removes instantly, using an outline flash for rejection. Versioned announcements wait for label/ghost animations plus a frame; every input edit and tag add/remove increments the version, invalidating pending messages including duplicate rejection announcements.

The sticky appearance toolbar exposes all seven canonical themes and high contrast. All controls preserve visible keyboard focus; hover uses a secondary surface. No disabled controls are used. The permanently rendered live region is outside the component. Where announcements are used, a version token invalidates older pending messages; finite animations settle before an additional animation frame precedes the write.

## Constraints

Zero-dependency, single-file demo; no external resources, fonts, images or React Bits patterns. Canonical tokens are embedded verbatim. Maintain contrast ≥ 4.5:1 for body text; content uses token text on token surfaces. Accent colors decorate rather than replace body text. The field, chips and listbox use solid token surfaces without backdrop blur. The listbox uses the complete theme shadow token; color shadow overrides are converted to composite shadows.

## Porting notes

Map tags, filter text, active option and list visibility to state. Use stable IDs for options and keep pointer selection separate from blur dismissal. Animate only label spans or noninteractive ghost copies to keep removal buttons hittable. Map DOM state into React state/refs or Vue reactive state, and register Pointer Events and keyboard handlers on the same elements. In Next, use a client component. Clean up timers, animation frames and listeners on unmount. Keep canonical tokens in scope and retain the uiw-theme/uiw-contrast/uiw-vars message contract (including digits in token names).
