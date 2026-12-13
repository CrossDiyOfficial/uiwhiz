# magnetic-vernier-scrubber

Find the finer point.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| --uiw-accent | Accent | color | CSS color | #0b5fff |
| --uiw-radius | Corner radius | range | 4..24 step 1 (px) | 12px |
| --uiw-duration | Motion preset | select | .2s / .35s / .6s | .35s |

## Component

**magnetic-vernier-scrubber** — Find the finer point. Category: `inputs-feedback`. Pro component. Original implementation, GPL-3.0.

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
| --uiw-surface | Control and content surface |
| --uiw-surface-2 | Hover and secondary surface |
| --uiw-text | Primary readable text |
| --uiw-text-muted | Supporting text |

## Structure

The responsive linear ruler contains minor ticks every unit, labels every ten, a fractional vernier thumb and a numeric card. The thumb is a named slider. Pointerdown on the track or thumb prevents default focus loss and focuses it. Drag ownership is bound to one pointer ID; other pointer moves/releases are ignored. The numeric readout is an aria-hidden plain div, so only the explicit live announcer reports settled values. Drag updates continuously and eases to the nearest unit tick (all positions lie within 0.5 of a minor tick); release velocity drives a decelerating glide and an integer final snap. A plain track tap jumps directly to its tick; thumb taps preserve value. Keyboard and wheel cancel motion and synchronously assign the next detent in the input direction: ArrowRight/wheel up use floor(current) + 1; ArrowLeft/wheel down use ceil(current) − 1. PageUp/PageDown advance to the next multiple of ten in their direction (±10 when already on a multiple of ten). Unit steps likewise move ±1 from an integer; Home/End assign 0/100. All targets clamp to 0–100 without easing or snapback in either motion mode. Reduced motion removes magnet easing and inertia: drag is 1:1 and release snaps instantly. Only release/inertia completion or a discrete-input pause schedules a live announcement; each new interaction invalidates pending writes. The .2s/.35s/.6s duration presets set magnet easing to 200/350/600ms and inertia to 400/700/1200ms (ending earlier at a boundary); they also set the hover-ring transition.

The sticky appearance toolbar exposes all seven canonical themes and high contrast. All controls preserve visible keyboard focus; hover uses a secondary surface. No disabled controls are used. The permanently rendered live region is outside the component. Where announcements are used, a version token invalidates older pending messages; finite animations settle before an additional animation frame precedes the write.

## Constraints

Zero-dependency, single-file demo; no external resources, fonts, images or React Bits patterns. Canonical tokens are embedded verbatim. Maintain contrast ≥ 4.5:1 for body text; content uses token text on token surfaces. Accent colors decorate rather than replace body text. The instrument and readout use solid token surfaces. The thumb uses a translucent fill without backdrop blur, plus an accent hover ring; no theme shadow is rendered.

## Porting notes

Keep drag/inertia in refs and synchronize DOM value, readout and slider ARIA together. Discrete input must cancel all pending frames before directly assigning the next detent. Do not apply spring integration to keyboard or wheel targets. Map DOM state into React state/refs or Vue reactive state, and register Pointer Events and keyboard handlers on the same elements. In Next, use a client component. Clean up timers, animation frames and listeners on unmount. Keep canonical tokens in scope and retain the uiw-theme/uiw-contrast/uiw-vars message contract (including digits in token names).
