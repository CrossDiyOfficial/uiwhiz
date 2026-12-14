# orbit-ring-deck

Eight glass cards on a draggable cylindrical carousel.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | CSS color | #0b5fff |
| `--uiw-radius-lg` | Card rounding | range | 12–36px | 20px |
| `--uiw-blur` | Glass sheen | range | 0–24px | 16px |
| `--uiw-duration` | Motion preset | select | .18s/.35s/.6s | .35s |

## Component

orbit-ring-deck: Eight glass cards on a draggable cylindrical carousel. Category: `cards-containers`. Original implementation, Apache-2.0; no competitor code.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Primary ornament and selection border |
| `--uiw-accent-2` | Focus ring |
| `--uiw-bg` | Page and opaque text backing |
| `--uiw-blur` | Glass backdrop blur |
| `--uiw-border` | Control and face edges |
| `--uiw-duration` | Motion duration preset |
| `--uiw-font` | System font stack |
| `--uiw-radius` | Control or cube rounding |
| `--uiw-radius-lg` | Orbit card rounding |
| `--uiw-shadow` | Theme shadow, unchanged |
| `--uiw-surface` | Opaque content backing and glass base |
| `--uiw-surface-2` | Secondary decorative surface |
| `--uiw-text` | Readable foreground |

## Structure

The group contains a perspective viewport, eight native card buttons and external Previous/Next controls. Radius 240px, spacing 45°. Only the settled front card is enabled; all cards are disabled and hidden from accessibility during drag/inertia/snap. A pointer owns a drag until its up, cancel or lost-capture release; deferred wheel and navigation work is checked again against the current pointer owner before it drains. A stationary front-card tap keeps competing wheel input from disabling the live card, and a canceled or stationary gesture does not fling. A click opens a demo readout. Direction keys work on the group. Reduced motion exposes all eight buttons in a horizontal scroll-snap list; the list adds endpoint insets so either end card can center, navigation scrolls the selected card into view without animation and manual scrolling reissues the nearest visible selection after scroll settlement. Reduced transparency makes cards solid. Inertia uses a finite rAF loop, paused hidden/offscreen and stopped when settled. Discrete commands retain a pending destination while they are settling; wheel and drag takeover clear that destination and round from the displayed angle in the motion direction.

The sticky theme toolbar offers seven palettes and high contrast. A single permanently rendered visually hidden live region announces the settled visible selection with version-based stale-write rejection. Card text sits on an opaque local surface scrim; side-card dimming is applied to a decorative surface layer, while back-card shadows are removed past 90°. Hover retains geometry; focus has a visible outline. Disabled buttons cannot activate. There are no entrance animations.

## Constraints

Zero dependencies; standalone single HTML file under 30 KB; no external resources, WebGL, GSAP, or React Bits patterns. Canonical tokens are embedded verbatim. Text uses token pairs with contrast ≥4.5:1 across seven themes and high contrast; rendered pixel and hit-testing audits remain browser-stage checks. Motion uses transforms and decorative opacity; rear shadows toggle discretely past 90°, rather than tweening. Decorative layers ignore pointer events. The parameter interface accepts digit-bearing token names.

## Porting notes

React: keep state and animation handles in refs, attach listeners in an effect and cancel frames/animations and disconnect observers on cleanup. Vue: map selection to refs and install/remove listeners in mounted/unmounted hooks. Next: use a client component for browser APIs and initialize motion after hydration. Preserve the real DOM controls, ordered-list semantics where present, media-query fallbacks, and separate live region. Map `uiw-theme`, `uiw-contrast`, and `uiw-vars` messages to root data attributes and CSS custom properties. Use addEventListener for all native event registration; retain stale-announcement invalidation when updating state.
