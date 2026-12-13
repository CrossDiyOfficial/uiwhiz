# point-cloud-morph

A galaxy of round points gathers into NOVA, a star outline and UIW.


## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Primary color | color | CSS color | #0b5fff |
| `--uiw-accent-2` | Secondary color | color | CSS color | #7c3aed |
| `--uiw-blur` | Text glow | range | 0–24px (step 1) | 16px |
| `--uiw-duration` | Speed preset | select | .2s, .35s, .6s | .35s |

## Component

point-cloud-morph — backgrounds-lighting. Original in-house implementation (形态为我方原创实现); competitor reference is name-level only and its form is unverified. original — scatter state name-level reference (HorizonX Particle Galaxy, Premium; whether it morphs is unverified); morph targets and sampling in-house.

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

## Structure

A real visually-hidden heading names the section, while a decorative canvas renders exactly 800 desktop points or 400 at viewport widths ≤600px. Offscreen Canvas 2D renders NOVA/UIW text or a five-point star outline and samples alpha on a four-pixel grid using an opaque geometry color independent of display-token alpha; deterministic target slots distribute the points across each shape. Round points have three size levels and use the two accent colors. A cubic ease gathers from the current positions, holds 1800ms, then disperses into slow galaxy orbits for 1700ms. At default speed the cycle is about 4500ms; duration presets scale gather time only (.2s/.35s/.6s → ~571/1000/1714ms). Next shape interrupts from current positions and updates the visible caption outside the canvas. An animated settle draws once and schedules speech on the next rAF. Synchronous static formation first allows a render opportunity, then writes on the subsequent rAF. One perpetual canvas rAF loop pauses hidden/offscreen with elapsed time frozen. Reduced motion forms NOVA statically on load, preference change, and the first active frame that observes the preference (including during Star hold), stops looping and cycling, and marks Next shape aria-disabled while keeping focus available; clicks do nothing in that mode. Resize resamples targets and regathers the current target in normal motion; static mode requeues NOVA after its render opportunity. There is no DOM animation.


Shared shell: sticky seven-theme toolbar and pressed-state high-contrast button; postMessage accepts uiw-theme, uiw-contrast and uiw-vars (including digit-bearing token names). Controls use native keyboard activation and visible focus rings. Hover changes button backgrounds; pressed states do not move controls. Next stays focusable with aria-disabled in reduced motion. There are no glass surfaces; reduced transparency retains opaque text surfaces. The single permanently rendered visually-hidden live region announces settled state on an additional animation frame, guarded by a revision token. New selections invalidate stale speech. Visibility cancels owned callbacks and freezes elapsed time, using the last record for the observed stage in each delivery. Still-current settled speech is retained through suspension and resize; synchronous updates cross a render opportunity and write on the subsequent rAF. An initial observer true notification leaves pending speech intact.

## Constraints

Zero dependencies, standalone single HTML file, no external resources, no WebGL/GSAP, no React Bits patterns. Text uses opaque token surfaces designed for contrast ≥4.5:1 across seven themes and high contrast. Decorative layers have aria-hidden and pointer-events:none; controls remain stationary. Rendered contrast, hit testing and visual effects require browser audit. The coordinator bench measured 60.0 fps for both desktop and mobile viewport runs (see docs/AUDIT-SHAPES-2.md).

## Porting notes

React/Vue: keep canvas refs and animation state outside render loops; register events in an effect/onMounted and remove listeners, cancel rAF/WAAPI and disconnect observers on unmount. Map native click handlers to framework event bindings; preserve real buttons and DOM content order. Next: use a client component and initialize canvas, media queries and observers after hydration. Keep token CSS, reduced-motion handling, visibility pause and revision-guarded announcements together with the component.
