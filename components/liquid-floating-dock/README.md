# liquid-floating-dock

A floating desktop launcher with proximity magnification and a gently displaced glass sheen.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-blur` | Blur | range | 0..32 step 1 (px) | 16px |
| `--uiw-radius-lg` | Radius Lg | range | 8..36 step 1 (px) | 20px |
| `--uiw-accent` | Accent | color | hex color | #0b5fff |
| `--uiw-duration` | Duration | select | .2s, .35s, .6s | .35s |
| `--uiw-refraction` | Refraction strength | range | 0..40 step 1 | 24 |

Defaults refer to native-auto; theme changes update inherited tokens, while postMessage overrides persist. All parameters are consumed by component CSS.

## Component

**liquid-floating-dock** — A floating desktop launcher with proximity magnification and a gently displaced glass sheen. Category: `liquid-glass`. Tier: Pro. License: MIT.


True refraction (glass batch, 2026-12-09): the component bakes a rounded-rect SDF displacement field to a PNG data URL at load (re-baked on resize) and applies it with `feDisplacementMap` + `backdrop-filter: url(#uiw-refract)`, so the backdrop bends the real page behind the glass. Feature detection gates it — where `backdrop-filter: url()` is unsupported the component keeps its blur-only glass and sets `data-refract="off"`. Refraction technique inspired by bilalgursen/liquid-glass (MIT).
## Design tokens

| Token | Canonical default | Semantics |
| --- | --- | --- |
| `--uiw-accent` | #0b5fff | Primary decoration and control emphasis |
| `--uiw-accent-2` | #7c3aed | Focus indicator and secondary decoration |
| `--uiw-bg` | #f7f8fa | Page background |
| `--uiw-blur` | 16px | Glass or lighting softness |
| `--uiw-border` | #d4dae1 | Surface boundaries |
| `--uiw-duration` | .35s | Transition and animation timing |
| `--uiw-easing` | cubic-bezier(.22, 1, .36, 1) | Transition easing |
| `--uiw-font` | -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif | System font stack |
| `--uiw-radius` | 12px | Control corners |
| `--uiw-radius-lg` | 20px | Large surface corners |
| `--uiw-shadow` | 0 12px 32px rgba(0, 0, 0, .18) | Surface elevation; full shadow token |
| `--uiw-surface` | #ffffff | Surface and readable text backing |
| `--uiw-surface-2` | #eceff3 | Hover and inset surface |
| `--uiw-text` | #16191d | Body foreground |
| `--uiw-text-muted` | #4d5764 | Secondary foreground |

## Structure

The desktop contains a sharp striped backdrop, two blurred blobs, a six-button dock, and a polite status line. Each icon wrapper scales without changing dock layout; the button stays stationary and labels remain readable. Pointer distance uses a parabolic falloff, with a 90px radius (55px below 640px). Keyboard focus alone never magnifies. A click bounces only the SVG and announces the app after the bounce settles. Reduced motion holds scale at 1 and uses opacity feedback. Reduced transparency makes the dock solid.

The appearance toolbar offers seven themes and High contrast. All native buttons retain visible keyboard focus; pressed states use an inset border. Decorative layers are hidden from assistive technology and ignore pointer events. No live control ancestor clips animated content.

## Constraints

Zero-dependency, single-file HTML with inline CSS, JavaScript and SVG. No external resources or React Bits patterns. Preserve text contrast ≥ 4.5:1 across all themes; body copy uses --uiw-text on --uiw-bg or --uiw-surface. Custom color overrides require a new contrast review. Canonical tokens are embedded verbatim. Reduced motion removes transitions and presents usable static states.

liquidGL v3.0.0 probe FAIL: 297,144 bytes raw / 60,946 bytes gzip; the library alone exceeds the 60 KB whole-file cap. No liquidGL is included or requested. Documented degradation: CSS backdrop-filter glass + JavaScript parabolic magnification + a subtle inline SVG displacement filter. The SVG sheen is decorative, behind the controls.

## Porting notes

React: map component state to hooks and DOM events to handlers; initialize observers/animations in an effect and cancel frames, timers, observers and animations on cleanup. Vue: use refs/computed state, mounted initialization and beforeUnmount cleanup. Next: use a client component for browser APIs; render meaningful static markup on the server. Preserve the documented DOM, ARIA, focus styles and settled live-region timing. Scope selectors to the component instance and keep generated SVG IDs unique. Forward `uiw-theme`, `uiw-contrast`, and `uiw-vars` messages to the root token host; validate message origins in an embedding application.
