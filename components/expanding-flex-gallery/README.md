# expanding-flex-gallery

Five places to lose yourself.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| --uiw-accent | Accent | color | CSS color | #0b5fff |
| --uiw-radius-lg | Corner radius | range | 8..32 step 1 (px) | 20px |
| --uiw-duration | Motion preset | select | .2s / .35s / .6s | .35s |

## Component

**expanding-flex-gallery** — Five places to lose yourself. Category: `cards-containers`. Pro component. Original implementation, GPL-3.0.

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

Five flex panels use native toggle buttons with aria-pressed. A pointer click anywhere on a panel selects it; Enter or Space on its selector does the same. View clicks remain separate actions; Tab reaches every selector and the active View action. Only the active caption and View button render. Panels stay in pure flex flow with isolated stacking; column flex bases include content height so an expanding panel cannot overflow a neighboring selector. Flex-grow transitions expand selection; titles change from vertical to horizontal on desktop. Narrow layouts use a column and horizontal titles. Scene layers alone are clipped and noninteractive. Only the caption paragraph fades; its sibling View button is fully opaque and hit-testable from its first rendered frame. Reduced motion swaps instantly. Selection announcements occur after flex and fade settle; newer selections replace pending messages. View displays the selected collection below.

The sticky appearance toolbar exposes all seven canonical themes and high contrast. All controls preserve visible keyboard focus; hover uses a secondary surface. No disabled controls are used. The permanently rendered live region is outside the component. Where announcements are used, a version token invalidates older pending messages; finite animations settle before an additional animation frame precedes the write.

## Constraints

Zero-dependency, single-file demo; no external resources, fonts, images or React Bits patterns. Canonical tokens are embedded verbatim. Maintain contrast ≥ 4.5:1 for body text; content uses token text on token surfaces. Accent colors decorate rather than replace body text. The panels render token-colored SVG artwork and solid controls, with no backdrop blur or panel shadow.

## Porting notes

Map active panel and viewed collection into state. Keep selector and View as sibling controls, never nest buttons. Preserve unclipped content during flex transitions. Map DOM state into React state/refs or Vue reactive state, and register Pointer Events and keyboard handlers on the same elements. In Next, use a client component. Clean up timers, animation frames and listeners on unmount. Keep canonical tokens in scope and retain the uiw-theme/uiw-contrast/uiw-vars message contract (including digits in token names).
