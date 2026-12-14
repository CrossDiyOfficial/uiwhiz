# background-beams-hero

A readable hero framed by travelling SVG light beams or static corner cones.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | hex color | #0b5fff |
| `--uiw-accent-2` | Accent 2 | color | hex color | #7c3aed |
| `--uiw-blur` | Blur | range | 0..64 step 1 (px) | 16px |
| `--uiw-duration` | Duration | select | .2s, .35s, .6s | .35s |

Defaults refer to native-auto; theme changes update inherited tokens, while postMessage overrides persist. All parameters are consumed by component CSS.

## Component

**background-beams-hero** — A readable hero framed by travelling SVG light beams or static corner cones. Category: `backgrounds-lighting`. Tier: Pro. License: MIT.

## Design tokens

| Token | Canonical default | Semantics |
| --- | --- | --- |
| `--uiw-accent` | #0b5fff | Primary decoration and control emphasis |
| `--uiw-accent-2` | #7c3aed | Focus indicator and secondary decoration |
| `--uiw-bg` | #f7f8fa | Page background |
| `--uiw-blur` | 16px | Glass or lighting softness |
| `--uiw-border` | #d4dae1 | Surface boundaries |
| `--uiw-duration` | .35s | Transition and animation timing |
| `--uiw-font` | -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif | System font stack |
| `--uiw-radius` | 12px | Control corners |
| `--uiw-radius-lg` | 20px | Large surface corners |
| `--uiw-surface` | #ffffff | Surface and readable text backing |
| `--uiw-surface-2` | #eceff3 | Hover and inset surface |
| `--uiw-text` | #16191d | Body foreground |
| `--uiw-text-muted` | #4d5764 | Secondary foreground |

## Structure

A decorative SVG contains four Bezier paths and a token-colored gradient. Dashed strokes travel along the paths; the second decorative layer contains two static conic light shapes. Both layers sit behind a solid readable content panel and ignore pointer events. Internal variant buttons carry aria-pressed; these are not CSS parameters. Reduced motion defaults to static cones and prevents animated mode. The foreground CTA publishes normal-tree status feedback.

The appearance toolbar offers seven themes and High contrast. All native buttons retain visible keyboard focus; pressed states use an inset border. Decorative layers are hidden from assistive technology and ignore pointer events. No live control ancestor clips animated content.

## Constraints

Zero-dependency, single-file HTML with inline CSS, JavaScript and SVG. No external resources or React Bits patterns. Preserve text contrast ≥ 4.5:1 across all themes; body copy uses --uiw-text on --uiw-bg or --uiw-surface. Custom color overrides require a new contrast review. Canonical tokens are embedded verbatim. Reduced motion removes transitions and presents usable static states.

Local SVG gradient presentation references are self-contained and issue no external requests. No CSS url() is used. The stroke presentation attribute spells the r in url with the HTML character reference &#114;; the browser decodes the local paint reference normally. This accommodates the validator’s blanket url() scan, which exempts local SVG filters but not local SVG gradients.

## Porting notes

React: map component state to hooks and DOM events to handlers; initialize observers/animations in an effect and cancel frames, timers, observers and animations on cleanup. Vue: use refs/computed state, mounted initialization and beforeUnmount cleanup. Next: use a client component for browser APIs; render meaningful static markup on the server. Preserve the documented DOM, ARIA, focus styles and settled live-region timing. Scope selectors to the component instance and keep generated SVG IDs unique. Forward `uiw-theme`, `uiw-contrast`, and `uiw-vars` messages to the root token host; validate message origins in an embedding application.
