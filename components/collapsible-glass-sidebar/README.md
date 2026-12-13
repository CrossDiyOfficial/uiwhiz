# collapsible-glass-sidebar

A workspace with room to think.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| --uiw-blur | Glass blur | range | 0..32 step 1 (px) | 16px |
| --uiw-radius-lg | Corner radius | range | 8..32 step 1 (px) | 20px |
| --uiw-accent | Accent | color | CSS color | #0b5fff |
| --uiw-shadow | Shadow color | color | CSS color (shadow adapter) | #000000 |

## Component

**collapsible-glass-sidebar** — A workspace with room to think. Category: `navigation-menus`. Pro component. Original implementation, GPL-3.0.

## Design tokens

| Token | Semantics |
| --- | --- |
| --uiw-accent | Selected states and decoration |
| --uiw-accent-2 | Focus indicator and secondary decoration |
| --uiw-bg | Page background |
| --uiw-blur | Glass backdrop blur |
| --uiw-border | Surface and control borders |
| --uiw-duration | Animation duration preset |
| --uiw-easing | Transition easing |
| --uiw-font | System font stack |
| --uiw-radius-lg | Large surface radius |
| --uiw-shadow | Composite theme shadow; color overrides are adapted to a full shadow |
| --uiw-surface | Control and content surface |
| --uiw-surface-2 | Hover and secondary surface |
| --uiw-text | Primary readable text |
| --uiw-text-muted | Supporting text |

## Structure

A floating glass aside contains branding, five named navigation links and a bottom toggle. The layout and link boxes snap immediately between expanded geometry (220px sidebar, 190px on narrow screens) and a 76px rail. Only an aria-hidden, pointer-transparent glass background behind controls animates width; label opacity also transitions. Link boxes keep their final width, height and position throughout this animation. If a link is already held when a toggle is requested, the toggle waits through release and click dispatch; no held link changes its box. No ancestor clips links. Collapsed labels remain accessible through aria-label, and solid bordered tooltips appear on hover and keyboard focus. Selected navigation updates aria-current and the content heading. Reduced motion changes width instantly; reduced transparency makes the sidebar solid. Collapse/expand and navigation announcements wait for settled state and cancel superseded messages.

The sticky appearance toolbar exposes all seven canonical themes and high contrast. All controls preserve visible keyboard focus; hover uses a secondary surface. No disabled controls are used. The permanently rendered live region is outside the component. Where announcements are used, a version token invalidates older pending messages; finite animations settle before an additional animation frame precedes the write.

## Constraints

Zero-dependency, single-file demo; no external resources, fonts, images or React Bits patterns. Canonical tokens are embedded verbatim. Maintain contrast ≥ 4.5:1 for body text; content uses token text on token surfaces. Accent colors decorate rather than replace body text. Glass uses the CSS backdrop-filter degraded route, without liquidGL. Reduced transparency makes glass solid. The default shadow uses the complete theme token verbatim; color shadow overrides are validated with CSS.supports and converted to a composite shadow.

## Porting notes

Map collapsed and current-page state. Keep link icons fixed relative to the left edge, and snap layout width and animate only the separate decorative background width; defer toggles while a link is held. Use router links in production while preserving accessible names and current-page state. Map DOM state into React state/refs or Vue reactive state, and register Pointer Events and keyboard handlers on the same elements. In Next, use a client component. Clean up timers, animation frames and listeners on unmount. Keep canonical tokens in scope and retain the uiw-theme/uiw-contrast/uiw-vars message contract (including digits in token names).
