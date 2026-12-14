# animated-bento-grid

Five linked content cells in an asymmetric, responsive bento grid.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-radius-lg` | Radius Lg | range | 8..36 step 1 (px) | 20px |
| `--uiw-accent` | Accent | color | hex color | #0b5fff |
| `--uiw-duration` | Duration | select | .2s, .35s, .6s | .35s |
| `--uiw-shadow` | Shadow | color | hex color | #000000 |

Defaults refer to native-auto; theme changes update inherited tokens, while postMessage overrides persist. All parameters are consumed by component CSS.

## Component

**animated-bento-grid** — Five linked content cells in an asymmetric, responsive bento grid. Category: `cards-containers`. Tier: Pro. License: MIT.

## Design tokens

| Token | Canonical default | Semantics |
| --- | --- | --- |
| `--uiw-accent` | #0b5fff | Primary decoration and control emphasis |
| `--uiw-accent-2` | #7c3aed | Focus indicator and secondary decoration |
| `--uiw-bg` | #f7f8fa | Page background |
| `--uiw-border` | #d4dae1 | Surface boundaries |
| `--uiw-duration` | .35s | Transition and animation timing |
| `--uiw-easing` | cubic-bezier(.22, 1, .36, 1) | Transition easing |
| `--uiw-font` | -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif | System font stack |
| `--uiw-radius` | 12px | Control corners |
| `--uiw-radius-lg` | 20px | Large surface corners |
| `--uiw-shadow` | 0 12px 32px rgba(0, 0, 0, .18) | Surface elevation; full shadow token |
| `--uiw-success` | #067647 | Successful state tint |
| `--uiw-surface` | #ffffff | Surface and readable text backing |
| `--uiw-surface-2` | #eceff3 | Hover and inset surface |
| `--uiw-text` | #16191d | Body foreground |
| `--uiw-text-muted` | #4d5764 | Secondary foreground |

## Structure

Five CSS Grid cells contain a feature action, stat, div bar chart, text/status badge and decorative SVG panel. The feature occupies two columns and two rows; the wide cell spans two columns. Entrance uses staggered WAAPI rise/fade. Pointer hover lifts a cell and dims/scales only neighbours whose vertical bounds intersect it. Grid/cells never clip controls. Reduced motion leaves the grid static. The feature action publishes workspace feedback after animations settle.

The appearance toolbar offers seven themes and High contrast. All native buttons retain visible keyboard focus; pressed states use an inset border. Decorative layers are hidden from assistive technology and ignore pointer events. No live control ancestor clips animated content.

## Constraints

Zero-dependency, single-file HTML with inline CSS, JavaScript and SVG. No external resources or React Bits patterns. Preserve text contrast ≥ 4.5:1 across all themes; body copy uses --uiw-text on --uiw-bg or --uiw-surface. Custom color overrides require a new contrast review. Canonical tokens are embedded verbatim. Reduced motion removes transitions and presents usable static states.

--uiw-shadow exists in canonical tokens as a full box-shadow, not a color. Its color parameter defaults to #000000 (the canonical shadow color); message color overrides are promoted to a full 0 12px 32px shadow at 18% opacity. Direct CSS integrations should supply a complete shadow value. This adapter preserves canonical tokens unchanged.

## Porting notes

React: map component state to hooks and DOM events to handlers; initialize observers/animations in an effect and cancel frames, timers, observers and animations on cleanup. Vue: use refs/computed state, mounted initialization and beforeUnmount cleanup. Next: use a client component for browser APIs; render meaningful static markup on the server. Preserve the documented DOM, ARIA, focus styles and settled live-region timing. Scope selectors to the component instance and keep generated SVG IDs unique. Forward `uiw-theme`, `uiw-contrast`, and `uiw-vars` messages to the root token host; validate message origins in an embedding application.
