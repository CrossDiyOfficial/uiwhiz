# gravity-well-field

A drifting field with orbit capture, elliptical trails and an idle Lissajous patrol.


## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Primary color | color | CSS color | #0b5fff |
| `--uiw-accent-2` | Secondary color | color | CSS color | #7c3aed |
| `--uiw-blur` | Text glow | range | 0–24px (step 1) | 16px |
| `--uiw-duration` | Speed preset | select | .2s, .35s, .6s | .35s |

## Component

gravity-well-field — backgrounds-lighting. Original in-house implementation (形态为我方原创实现); competitor reference is name-level only and its form is unverified. original — form defined in-house per SPECIAL-SHAPES-PROPOSAL (HorizonX Gravity Well form unverified; name-level reference only).

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Primary decorative color and selected indicator |
| `--uiw-accent-2` | Secondary decorative color and focus ring |
| `--uiw-bg` | Page and opaque text scrims |
| `--uiw-blur` | Text glow radius |
| `--uiw-border` | Stage and control boundaries |
| `--uiw-duration` | Animation speed preset |
| `--uiw-font` | System typography |
| `--uiw-radius` | Button corners |
| `--uiw-radius-lg` | Stage and scrim corners |
| `--uiw-surface` | Button surface |
| `--uiw-surface-2` | Button hover surface |
| `--uiw-text` | All visible text |
| `--uiw-toolbar-height` | Sticky toolbar height for scroll offset (0px when no toolbar) |

## Structure

The hero has a minimum height and grows with its copy, including enlarged text. The toolbar height is measured on load, resize, and toolbar ResizeObserver deliveries. Scroll padding and keyboard-only Explore focus scrolling reserve the measured sticky toolbar height plus clearance, including at 200% root text. Only an absolute artwork wrapper clips the decorative canvas; the live copy and focus rings remain outside that clipping boundary. The section contains a decorative canvas behind an opaque headline/CTA scrim and an explanatory caption. Pointer motion retains client coordinates and reprojects them on resize; a leave without a prior move never creates a well position. Pointer motion places the well; after 3 seconds idle it patrols a slow Lissajous path (pointer leave waits the same idle interval). Capture within 145px binds particles to elliptical paths; angular speed scales inversely with radius^0.9. A fast-moving well (>450 CSS px/s) or a 4–8.2s lifetime releases them, with a cooldown before recapture. Trails store at most 10 positions per particle and draw up to nine fading line segments. There are exactly 300 desktop particles or 160 at viewport widths ≤600px. One intentionally perpetual canvas rAF loop pauses hidden/offscreen, including the pointer absence clock; pointer idle keeps the visible patrol running; reduced motion stops it and draws eight fixed elliptical orbit lines. Explore updates the real explanatory caption and stages its live write after a render opportunity, retaining the current description through resize and visibility interruptions. Duration presets .2s/.35s/.6s scale particle motion by 350 / preset milliseconds (1.75×/1×/0.583×); theme changes recolor the next frame and the static fallback immediately.


Shared shell: sticky seven-theme toolbar and pressed-state high-contrast button; postMessage accepts uiw-theme, uiw-contrast and uiw-vars (including digit-bearing token names). Controls use native keyboard activation and visible focus rings. Hover changes button backgrounds; pressed states do not move controls during pointer or touch activation; keyboard focus may scroll Explore into view. No disabled state is needed. There are no glass surfaces; reduced transparency retains opaque text surfaces. The single permanently rendered visually-hidden live region announces settled state on an additional animation frame, guarded by a revision token. New selections invalidate stale speech. Visibility cancels owned callbacks and freezes elapsed time, using the last record for the observed stage in each delivery. Still-current settled speech is retained through suspension and resize; synchronous updates cross a render opportunity and write on the subsequent rAF. An initial observer true notification leaves pending speech intact.

## Constraints

Zero dependencies, standalone single HTML file, no external resources, no WebGL/GSAP, no React Bits patterns. Text uses opaque token surfaces designed for contrast ≥4.5:1 across seven themes and high contrast. Decorative layers have aria-hidden and pointer-events:none; controls remain stationary. Rendered contrast, hit testing and visual effects require browser audit. The coordinator gravity bench recorded 60.0 fps with a 16.7 ms desktop P95 and 60.0 fps with a mobile patrol P95 of 16.8 ms (see docs/AUDIT-SHAPES-2.md).

## Porting notes

React/Vue: keep canvas refs and animation state outside render loops; register events in an effect/onMounted and remove listeners, cancel rAF/WAAPI and disconnect observers on unmount. Map native click handlers to framework event bindings; preserve real buttons and DOM content order. Next: use a client component and initialize canvas, media queries and observers after hydration. Keep token CSS, reduced-motion handling, visibility pause and revision-guarded announcements together with the component.
