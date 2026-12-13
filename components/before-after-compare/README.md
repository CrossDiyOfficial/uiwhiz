# before-after-compare

One landscape. A different light.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| --uiw-accent | Accent | color | CSS color | #0b5fff |
| --uiw-radius-lg | Corner radius | range | 0..28 step 1 (px) | 20px |
| --uiw-duration | Motion preset | select | .2s / .35s / .6s | .35s |

## Component

**before-after-compare** — One landscape. A different light. Category: `cards-containers`. Pro component. Original implementation, GPL-3.0.

## Design tokens

| Token | Semantics |
| --- | --- |
| --uiw-accent | Selected states and decoration |
| --uiw-accent-2 | Focus indicator and secondary decoration |
| --uiw-bg | Page background |
| --uiw-border | Surface and control borders |
| --uiw-duration | Animation duration preset |
| --uiw-easing | Transition easing |
| --uiw-font | System font stack |
| --uiw-radius-lg | Large surface radius |
| --uiw-surface | Control and content surface |
| --uiw-surface-2 | Hover and secondary surface |
| --uiw-text | Primary readable text |
| --uiw-text-muted | Supporting text |

## Structure

Two full-bleed SVGs share the exact landscape structure; the muted Before sits beneath the accent-lit After. Only the decorative After layer is clipped. A topmost keyboard slider tracks the divider. Pointerdown anywhere on the stage prevents default focus loss and focuses the slider. Pointer capture tracks one active pointer ID; other pointers cannot move or end that drag; arrows change 2, Shift arrows 10, Home/End 0/100. Values update synchronously; announcements occur only on pointer release or a key pause with no drag held. A key pause during a held drag is suppressed; release schedules the final value after settling plus a frame. The write itself checks that no drag is active, and newer movement invalidates pending writes. Reduced motion removes handle hover transitions; the split always follows the pointer 1:1 with no easing.

The sticky appearance toolbar exposes all seven canonical themes and high contrast. All controls preserve visible keyboard focus; hover uses a secondary surface. No disabled controls are used. The permanently rendered live region is outside the component. Where announcements are used, a version token invalidates older pending messages; finite animations settle before an additional animation frame precedes the write.

## Constraints

Zero-dependency, single-file demo; no external resources, fonts, images or React Bits patterns. Canonical tokens are embedded verbatim. Maintain contrast ≥ 4.5:1 for body text; content uses token text on token surfaces. Accent colors decorate rather than replace body text. The stage renders SVG landscapes with solid labels and a solid handle. It has no backdrop blur or theme shadow; the handle hover ring uses the accent token.

## Porting notes

Keep position as a clamped percentage and synchronize slider ARIA on every input. Preserve pointer capture and key-pause cancellation; the clipped scene must never contain controls. Map DOM state into React state/refs or Vue reactive state, and register Pointer Events and keyboard handlers on the same elements. In Next, use a client component. Clean up timers, animation frames and listeners on unmount. Keep canonical tokens in scope and retain the uiw-theme/uiw-contrast/uiw-vars message contract (including digits in token names).
