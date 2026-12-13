# liquid-floating-toolbar

A little clarity. A little emphasis.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| --uiw-blur | Glass blur | range | 0..32 step 1 (px) | 16px |
| --uiw-radius-lg | Corner radius | range | 8..36 step 1 (px) | 20px |
| --uiw-accent | Accent | color | CSS color | #0b5fff |
| --uiw-shadow | Shadow color | color | CSS color (shadow adapter) | #000000 |

## Component

**liquid-floating-toolbar** — A little clarity. A little emphasis. Category: `liquid-glass`. Pro component. Original implementation, GPL-3.0.

## Design tokens

| Token | Semantics |
| --- | --- |
| --uiw-accent | Selected states and decoration |
| --uiw-accent-2 | Focus indicator and secondary decoration |
| --uiw-bg | Page background |
| --uiw-blur | Glass backdrop blur |
| --uiw-border | Surface and control borders |
| --uiw-duration | Decorative submenu animation duration |
| --uiw-font | System font stack |
| --uiw-radius-lg | Large surface radius |
| --uiw-shadow | Composite theme shadow; color overrides are adapted to a full shadow |
| --uiw-surface | Control and content surface |
| --uiw-surface-2 | Hover and secondary surface |
| --uiw-text | Primary readable text |
| --uiw-text-muted | Supporting text |

## Structure

The document sits over a patterned backdrop below a horizontal editing toolbar. Bold, italic, underline, highlight, strikethrough and alignment change the paragraph. More opens a pinned submenu; only its decorative goo layer scales through an inline SVG filter, behind stationary controls. Tab cycles through toolbar and submenu while open; Escape closes and restores focus, and a deferred departure check closes only after focus and hover leave. Captured pointer presses hold the submenu open through pointerup and click dispatch, so internal focus transfers cannot interrupt Highlight activation. Underline and strikethrough removal explicitly paint text-decoration-line: none when neither is selected; Clear formatting resets all format flags and alignment. Reduced motion removes goo animation. Reduced transparency makes both glass surfaces solid. Action and open/close announcements wait for settled presentation and invalidate older messages.

The sticky appearance toolbar exposes all seven canonical themes and high contrast. All controls preserve visible keyboard focus; hover uses a secondary surface. No disabled controls are used. The permanently rendered live region is outside the component. Where announcements are used, a version token invalidates older pending messages; finite animations settle before an additional animation frame precedes the write.

## Constraints

Zero-dependency, single-file demo; no external resources, fonts, images or React Bits patterns. Canonical tokens are embedded verbatim. Maintain contrast ≥ 4.5:1 for body text; content uses token text on token surfaces. Accent colors decorate rather than replace body text. Glass uses the CSS backdrop-filter degraded route, without liquidGL. Reduced transparency makes glass solid. The default shadow uses the complete theme token verbatim; color shadow overrides are validated with CSS.supports and converted to a composite shadow.

## Porting notes

Store formatting flags, alignment and submenu visibility independently. Keep focus trapping within the complete editing group; do not transform or clip live controls. Map DOM state into React state/refs or Vue reactive state, and register Pointer Events and keyboard handlers on the same elements. In Next, use a client component. Clean up timers, animation frames and listeners on unmount. Keep canonical tokens in scope and retain the uiw-theme/uiw-contrast/uiw-vars message contract (including digits in token names).
