# metaball-ink-reveal

Two gradient landscapes exchanged beneath rising, merging ink droplets.


## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Primary color | color | CSS color | #0b5fff |
| `--uiw-accent-2` | Secondary color | color | CSS color | #7c3aed |
| `--uiw-radius-lg` | Stage corners | range | 12–36px (step 1) | 20px |
| `--uiw-duration` | Speed preset | select | .2s, .35s, .6s | .35s |

## Component

metaball-ink-reveal — cards-containers. Original in-house implementation (形态为我方原创实现); competitor reference is name-level only and its form is unverified. original — gooey/metaball is a public technique; form defined in-house per SPECIAL-SHAPES-PROPOSAL (HorizonX Chromatic Black Hole form unverified; name-level reference only).

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Primary decorative color and selected indicator |
| `--uiw-accent-2` | Secondary decorative color and focus ring |
| `--uiw-bg` | Page and opaque text scrims |
| `--uiw-border` | Stage and control boundaries |
| `--uiw-duration` | Animation speed preset |
| `--uiw-font` | System typography |
| `--uiw-radius` | Button corners |
| `--uiw-radius-lg` | Stage and scrim corners |
| `--uiw-surface` | Button surface |
| `--uiw-surface-2` | Button hover surface |
| `--uiw-text` | All visible text |

## Structure

The stage contains a single rounded, overflow-clipped stack holding two real gradient scene sections, the opaque seal, and the stage-clipped Canvas 2D ink layer. Exactly 12 trajectories rise from the bottom and right edge, stretch toward each other, merge and recede. A reusable radial-gradient stamp is composited into a working mask capped at 320×230 (73,600 pixels), never enlarged by DPR. The combined alpha is thresholded so overlapping shoulders produce bridges; the result receives a two-tone ink gradient. No SVG goo filter or second renderer ships.

An independently opaque canvas seal sits below the visible ink and above isolated stacking contexts containing the entire scenes, including their copy. The shared `.stage-stack` clip applies the stage rounded rect to all of those layers. Its square-cornered seal extends through the stack bounds and covers the complete clipped stage interior during the sealed swap; outside the rounded arc, the constant opaque stage backing remains visible. At the cover checkpoint, the ink canvas is replaced with a deterministic, fully opaque two-tone gradient over its entire stage box, including corners, and that exact raster is held through the scene swap; droplet geometry is initialized again when recession begins. During the sealed swap, the opaque seal and the held full-cover ink conceal all scene content: no glyph, scene color or artwork from either scene is visible. Frames are not pixel-identical across the swap; antialiased pixels along the rounded outline can shift by a few color levels. Rise ends with the seal engaged; a painted cover opportunity precedes the swap, and another boundary precedes recession. Offscreen resize defers all canvas resizing, readback and painting until visibility returns. Resize preserves phase and progress; resizing or suspending a cover checkpoint requires a fresh sealed render opportunity. Rapid clicks cancel old work and select the newest target. One canvas rAF runs only during active normal-motion phases, with no idle loop. Hidden/offscreen cancels it, freezes elapsed time and checkpoints, and prevents fade creation until resume. Reduced motion uses two complementary 120ms opacity effects on decorative artwork only, capturing displayed opacity before cancellation on reversal. Copy switches discretely to the target at selection time on a fully opaque text surface; neither text nor its surface fades. The target scene is immediately accessible even if effect creation is deferred offscreen; the inactive section is hidden on completion. A preference change during a transition switches to that artwork fade. Default .35s maps to two 450ms halves plus cover boundaries; .2s maps to ~514ms total movement and .6s to ~1543ms. The replacement mask measured 60.0 fps with a 16.7 ms P95 in the continuous-cycle run (see docs/AUDIT-SHAPES-2-RECHECK2.md); bridge/full-cover pixels were also rechecked.


Shared shell: sticky seven-theme toolbar and pressed-state high-contrast button; postMessage accepts uiw-theme, uiw-contrast and uiw-vars (including digit-bearing token names). Controls use native keyboard activation and visible focus rings. Hover changes button backgrounds; pressed states do not move controls. No disabled state is needed. There are no glass surfaces; reduced transparency retains opaque text surfaces. The single permanently rendered visually-hidden live region announces settled state on an additional animation frame, guarded by a revision token. New selections invalidate stale speech. Visibility cancels owned callbacks and freezes elapsed time, using the last record for the observed stage in each delivery. Still-current settled speech is retained through suspension and resize; synchronous updates cross a render opportunity and write on the subsequent rAF. An initial observer true notification leaves pending speech intact.

## Constraints

Zero dependencies, standalone single HTML file, no external resources, no WebGL/GSAP, no React Bits patterns. Text uses opaque token surfaces designed for contrast ≥4.5:1 across seven themes and high contrast. Decorative layers have aria-hidden and pointer-events:none; controls remain stationary. Rendered contrast, hit testing and visual effects require browser audit. The continuous-cycle run measured 60.0 fps with a 16.7 ms P95 (see docs/AUDIT-SHAPES-2-RECHECK2.md).

## Porting notes

React/Vue: keep canvas refs and animation state outside render loops; register events in an effect/onMounted and remove listeners, cancel rAF/WAAPI and disconnect observers on unmount. Map native click handlers to framework event bindings; preserve real buttons and DOM content order. Next: use a client component and initialize canvas, media queries and observers after hydration. Keep token CSS, reduced-motion handling, visibility pause and revision-guarded announcements together with the component.
