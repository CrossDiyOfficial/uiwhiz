# voxel-wave-field

An isometric voxel landscape with a corner wave and pointer ripple.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Wave color | color | CSS color | #0b5fff |
| `--uiw-accent-2` | Side color | color | CSS color | #7c3aed |
| `--uiw-radius` | Cube rounding | range | 0–10px | 0px |
| `--uiw-duration` | Motion preset | select | .18s/.35s/.6s | .35s |

## Component

voxel-wave-field: An isometric voxel landscape with a corner wave and pointer ripple. Category: `backgrounds-lighting`. Original implementation, Apache-2.0; no competitor code.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Top and left cube faces |
| `--uiw-accent-2` | Focus ring and right cube face |
| `--uiw-bg` | Page and opaque text backing |
| `--uiw-border` | Control and face edges |
| `--uiw-duration` | Motion duration preset |
| `--uiw-font` | System font stack |
| `--uiw-radius` | Theme control rounding; terrain-local cube rounding |
| `--uiw-surface` | Opaque content backing and glass base |
| `--uiw-text` | Readable foreground |

## Structure

A decorative field sits behind an opaque hero scrim. Desktop: 12×12 cubes and 432 faces; ≤600px: 8×8 and 192 faces. A single rAF translates cubes and scales pre-tinted reveals inside their three clipped faces; all per-frame writes are transforms. The corner wave raises cubes and reveals more pigment at its peak, then settles. A stationary pointer drives a time-varying radial ripple with distance falloff. The diamond projection fits the measured stage width and height on build/resize, reserves room for lift and side walls, and uses the same inverse projection for pointer input. Each cube has three faces and three inset pigment elements (432/192 of each); there are no extra cubes. Hidden/offscreen pauses stop scheduling frames, including when an IntersectionObserver delivery contains multiple records: the newest record for this terrain controls the gate. Reduced motion freezes phase 1.25 and stops the loop; every fixed-frame render excludes pointer input, including rebuild and visibility redraws. No glass surfaces or component controls; reduced transparency is not applicable.

Cube rounding defaults to `0px` on the terrain only; no page-wide radius override is applied. `uiw-vars` routes `--uiw-radius` to the terrain, leaving toolbar buttons on the theme radius. The requested 0–10px radius is divided by the current projected slanted-edge scale, `Math.hypot(px, py)`, before clipping each 1×1px face. This avoids immediate saturation at the CSS half-side cap and gives increasing rounding at 0, 4 and 10px. The isometric matrices also skew the corners; this is a scale-normalized radius, not a screen-space circular arc. The mapping is recomputed on parameter messages, resize fitting and responsive rebuilds.

The sticky theme toolbar offers seven palettes and high contrast. The field is display-only: it does not announce wave frames or expose selected/completed steps. Accent tokens color the transformed face reveals, while focus colors belong to the shared toolbar controls. Text uses opaque surface backing. Hover retains geometry; focus has a visible outline. Disabled buttons cannot activate. There are no entrance animations.

## Constraints

Zero dependencies; standalone single HTML file under 30 KB; no external resources, WebGL, GSAP, or React Bits patterns. Canonical tokens are embedded verbatim. Text uses token pairs with contrast ≥4.5:1 across seven themes and high contrast; rendered pixel and hit-testing audits remain browser-stage checks. Motion uses transform/opacity. Decorative layers ignore pointer events. The parameter interface accepts digit-bearing token names.

## Porting notes

React: keep state, the last client pointer position and animation handles in refs, attach listeners in an effect and cancel frames/animations and disconnect observers on cleanup. Vue: map selection to refs and install/remove listeners in mounted/unmounted hooks. Next: use a client component for browser APIs and initialize motion after hydration. Preserve the real DOM controls, ordered-list semantics where present, media-query fallbacks, and separate live region. Map `uiw-theme`, `uiw-contrast`, and `uiw-vars` messages to root data attributes and CSS custom properties, with `--uiw-radius` scoped to the terrain and its face-scale mapping refreshed. Use addEventListener for all native event registration; retain the client pointer position and reproject it after responsive or resize fitting so a stationary pointer remains mapped to the same client location.
