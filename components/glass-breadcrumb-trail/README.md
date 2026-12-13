# glass-breadcrumb-trail

Every path has a place.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| --uiw-blur | Glass blur | range | 0..32 step 1 (px) | 16px |
| --uiw-radius | Corner radius | range | 4..24 step 1 (px) | 12px |
| --uiw-accent | Accent | color | CSS color | #0b5fff |
| --uiw-duration | Motion preset | select | .2s / .35s / .6s | .35s |

## Component

**glass-breadcrumb-trail** — Every path has a place. Category: `navigation-menus`. Pro component. Original implementation, GPL-3.0.

## Design tokens

| Token | Semantics |
| --- | --- |
| --uiw-accent | Selected states and decoration |
| --uiw-accent-2 | Focus indicator and secondary decoration |
| --uiw-bg | Page background |
| --uiw-blur | Glass backdrop blur |
| --uiw-border | Surface and control borders |
| --uiw-duration | Animation duration preset |
| --uiw-font | System font stack |
| --uiw-radius | Small surface radius |
| --uiw-shadow | Composite theme shadow; color overrides are adapted to a full shadow |
| --uiw-surface | Control and content surface |
| --uiw-surface-2 | Hover and secondary surface |
| --uiw-text | Primary readable text |
| --uiw-text-muted | Supporting text |

## Structure

Breadcrumb nav contains an ordered list of glass chips and inline SVG chevrons. Last item is non-link current page. The Collapse path toggle condenses three middle links into an ellipsis; narrow screens start condensed. Mouse hover and keyboard focus preview the popover; activation pins it. Pointerdown never collapses or moves links. A document Escape listener closes even hover-only previews and returns focus to the ellipsis. Deferred focus departure and outside pointerdown dismiss pinned popovers; internal held presses survive until click dispatch. Popover links update the demo destination. Opening fades only an aria-hidden, pointer-transparent glass skin behind the fully opaque links. Reduced motion and reduced transparency disable that fade when opening. While the entrance fade runs, a requestAnimationFrame guard reads the reduced-transparency media query before each paint. The first frame that reads it as enabled cancels all skin animations and sets skin opacity to 1 in that same callback, exposing the solid surface supplied by the media-query CSS. The change-event listener remains as a fallback for non-animating states. Turning reduced transparency off leaves the skin at full opacity without restarting the fade. Under reduced transparency every chip, including current and hovered chips, and the popover skin uses a solid surface with backdrop-filter: none. Current-page distinction comes from accent border and text; normal transparency preserves translucent glass. This component makes no live announcements.

The sticky appearance toolbar exposes all seven canonical themes and high contrast. All controls preserve visible keyboard focus; toolbar buttons, the Collapse path toggle and popover links use a secondary surface on hover. Breadcrumb chips, including the ellipsis, instead hover with a 65% primary-surface tint in normal transparency and a solid primary surface under reduced transparency. No disabled controls are used. The permanently rendered live region is outside the component. Where announcements are used, a version token invalidates older pending messages; finite animations settle before an additional animation frame precedes the write.

## Constraints

Zero-dependency, single-file demo; no external resources, fonts, images or React Bits patterns. Canonical tokens are embedded verbatim. Maintain contrast ≥ 4.5:1 for body text; content uses token text on token surfaces. Accent colors decorate rather than replace body text. Glass uses the CSS backdrop-filter degraded route, without liquidGL. Reduced transparency makes glass solid. The default shadow uses the complete theme token verbatim; color shadow overrides are validated with CSS.supports and converted to a composite shadow.

## Porting notes

Represent compact, open and pinned states separately; distinguish mouse preview from activation. Keep popover links in normal hit testing and suppress dismissal during pointer presses. Map DOM state into React state/refs or Vue reactive state, and register Pointer Events and keyboard handlers on the same elements. In Next, use a client component. Clean up timers, animation frames and listeners on unmount. Keep canonical tokens in scope and retain the uiw-theme/uiw-contrast/uiw-vars message contract (including digits in token names).
