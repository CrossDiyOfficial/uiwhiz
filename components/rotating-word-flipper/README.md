# rotating-word-flipper

Language that moves with you.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| --uiw-accent | Accent | color | CSS color | #0b5fff |
| --uiw-accent-2 | Secondary accent | color | CSS color | #7c3aed |
| --uiw-duration | Motion preset | select | .2s / .35s / .6s | .35s |

## Component

**rotating-word-flipper** — Language that moves with you. Category: `text-animations`. Pro component. Original implementation, GPL-3.0.

## Design tokens

| Token | Semantics |
| --- | --- |
| --uiw-accent | Selected states and decoration |
| --uiw-accent-2 | Focus indicator and secondary decoration |
| --uiw-bg | Page background |
| --uiw-border | Surface and control borders |
| --uiw-duration | Animation duration preset |
| --uiw-font | System font stack |
| --uiw-surface | Control and content surface |
| --uiw-surface-2 | Hover and secondary surface |
| --uiw-text | Primary readable text |
| --uiw-text-muted | Supporting text |

## Structure

The visible sentence is aria-hidden and paired with a static screen-reader sentence using the first word; animated words are never live. Five different-length words rotate around the X axis while the measured slot width animates on the same WAAPI timeline. At narrow widths the ending occupies a stable second line. At the default duration, a completed flip is followed by a 2.4-second dwell before the next flip; the dwell scales with the duration preset. Hover, focus-within, document visibility and a pressed-state Pause/Play button control playback; focusin/focusout listeners pause as soon as any control inside receives focus. Word transforms and slot width share pauseable WAAPI animations, so hover or focus freezes both at their current rendered state and resumes them together. Reduced motion reserves the longest word width and uses a slow 1.6-second opacity crossfade followed by a 6.5-second dwell after completion, with no 3D motion; the pause button still works.

The sticky appearance toolbar exposes all seven canonical themes and high contrast. All controls preserve visible keyboard focus; hover uses a secondary surface. No disabled controls are used. The permanently rendered live region is outside the component. Where announcements are used, a version token invalidates older pending messages; finite animations settle before an additional animation frame precedes the write.

## Constraints

Zero-dependency, single-file demo; no external resources, fonts, images or React Bits patterns. Canonical tokens are embedded verbatim. Maintain contrast ≥ 4.5:1 for body text; content uses token text on token surfaces. Accent colors decorate rather than replace body text. The demo uses a solid token surface without backdrop blur or a box shadow. The animated words have a subtle accent-colored text shadow.

## Porting notes

Map current index and user pause separately from hover/focus/visibility suspension. Measure using the rendered font, animate width alongside rotation, and clean up WAAPI animations and cycle timers. Keep the static accessible sentence outside the aria-hidden animated sentence. Map DOM state into React state/refs or Vue reactive state, and register Pointer Events and keyboard handlers on the same elements. In Next, use a client component. Clean up timers, animation frames and listeners on unmount. Keep canonical tokens in scope and retain the uiw-theme/uiw-contrast/uiw-vars message contract (including digits in token names).
