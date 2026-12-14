# helix-steps

A five-step checkout progress indicator arranged along a helix.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Current step | color | CSS color | #0b5fff |
| `--uiw-accent-2` | Completed step | color | CSS color | #7c3aed |
| `--uiw-duration` | Motion preset | select | .18s/.35s/.6s | .35s |
| `--uiw-radius` | Node rounding | range | 8–24px | 12px |

## Component

helix-steps: A five-step checkout progress indicator arranged along a helix. Category: `navigation-menus`. Original implementation, Apache-2.0; no competitor code.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Primary ornament and selection border |
| `--uiw-accent-2` | Secondary ornament, completed steps and focus ring |
| `--uiw-bg` | Page and opaque text backing |
| `--uiw-border` | Control and face edges |
| `--uiw-duration` | Motion duration preset |
| `--uiw-font` | System font stack |
| `--uiw-radius` | Control or cube rounding |
| `--uiw-surface` | Opaque content backing and glass base |
| `--uiw-text` | Readable foreground |

## Structure

Five real buttons live inside one semantic ordered list: Cart, Shipping, Payment, Review, Done. Current uses aria-current="step"; earlier nodes have completed labels. The list-item wrappers are pointer-transparent and the native buttons own the hit areas. Nodes move with sampled parametric WAAPI transforms, using a 60px radius, 72° angular spacing and 92px vertical increment (460px full-turn pitch). Distinct vertical lanes prevent node-center collisions throughout rotation; at widths ≤600px the controls occupy a separate row below the stage with a 12px gap. The decorative SVG is centered at a fixed 240 CSS px width so its units match the node coordinates. Twenty line segments use the same point function and 41 pose samples as the five nodes, including interrupted motion and pointer pauses. Five node and twenty segment WAAPI effects run only during a selection transition; no perpetual loop runs. Previous/Next flank the stage; endpoints disable appropriately. Every active pointer is tracked: motion stays paused until the last owner releases, queued selections start from the displayed phase, and a second pointer cannot resume motion under the first. Reduced motion lands instantly in a static, flattened wrapping horizontal row and cancels all motion, including during a held pointer. There is no crossfade, per the coordinator ruling; subsequent selections update instantly. Text is fully opaque on all nodes; upcoming nodes use translucent surface/border decoration behind opaque surface-backed labels, together with depth scaling. No glass; reduced transparency does not change this component.

The sticky theme toolbar offers seven palettes and high contrast. A single permanently rendered visually hidden live region announces settled state with version-based stale-write rejection. A resize restarts the pending current-step settle check instead of dropping it. The announcement waiter stops scheduling while a pointer owns the motion and resumes after the last owner releases. Text uses opaque surface backing. Hover retains geometry; focus has a visible outline. Disabled buttons cannot activate. There are no entrance animations.

## Constraints

Zero dependencies; standalone single HTML file under 30 KB; no external resources, WebGL, GSAP, or React Bits patterns. Canonical tokens are embedded verbatim. Text uses token pairs with contrast ≥4.5:1 across seven themes and high contrast; rendered pixel and hit-testing audits remain browser-stage checks. Motion uses transform/opacity. Decorative layers ignore pointer events. The parameter interface accepts digit-bearing token names.

## Porting notes

React: keep state and animation handles in refs, including the duration captured when each WAAPI transition starts; attach listeners in an effect and cancel frames/animations and disconnect observers on cleanup. Vue: map selection to refs and install/remove listeners in mounted/unmounted hooks. Next: use a client component for browser APIs and initialize motion after hydration. Preserve the real DOM controls, ordered-list semantics where present, media-query fallbacks, and separate live region. Map `uiw-theme`, `uiw-contrast`, and `uiw-vars` messages to root data attributes and CSS custom properties. Use addEventListener for all native event registration; retain stale-announcement invalidation when updating state and sample an interrupted transition using its captured timing.
