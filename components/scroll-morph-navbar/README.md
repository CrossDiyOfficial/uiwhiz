# scroll-morph-navbar

An article navigation bar that settles into a floating glass capsule on scroll.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-blur` | Blur | range | 0..32 step 1 (px) | 16px |
| `--uiw-radius-lg` | Radius Lg | range | 8..48 step 1 (px) | 20px |
| `--uiw-accent` | Accent | color | hex color | #0b5fff |
| `--uiw-duration` | Duration | select | .2s, .35s, .6s | .35s |

Defaults refer to native-auto; theme changes update inherited tokens, while postMessage overrides persist. All parameters are consumed by component CSS.

## Component

**scroll-morph-navbar** — An article navigation bar that settles into a floating glass capsule on scroll. Category: `navigation-menus`. Tier: Pro. License: MIT.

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

The sticky appearance toolbar is measured by ResizeObserver so the separate article navigation always sits beneath it. An IntersectionObserver watches a sentinel 80px into the demo page. The bar changes width, margin, radius and background without clipping or moving controls to a decorative subtree. Four article sections provide real scrolling. Reduced motion swaps instantly; reduced transparency uses a solid capsule.

**Overflow behaviour (I1, 2026-12-09 urgent batch).** The navbar carries a ToolWhiz-like load in the demo: six secondary links + search + theme + language + CTA. A JS fit engine (`ResizeObserver` on the bar, `window resize`, `document.fonts.ready`) folds items by *measured* width — the fit check reads the bar's `scrollWidth`, the links row's own `scrollWidth` (a shrunken flex item hides its overflow from the bar, so the row must be measured separately), and the leaf controls' bounding rects. While any of them reports overflow, the last at-home collapsible (CTA first, then links in reverse order) moves into the overflow menu; when space returns, items move back one at a time while they still fit. There is no media-query breakpoint for the collapse threshold. The core four — wordmark, search, theme toggle, language button — are `flex-shrink: 0` and never enter the collapsible set; the search input may shrink but never leaves the screen. The More button appears only when the menu is non-empty. Menu presentation: a dropdown panel under the button when the measured bar width is ≥ 640px; a slide-in drawer (fixed panel + overlay + body scroll lock + focus return on close) below 640px — the 640px value is a presentation switch for the menu container only, not the collapse threshold. Escape closes, outside-click closes the dropdown, clicking a link closes. The language button toggles EN/DE demo labels (German strings reproduce the ~1258px content load); the theme button cycles the seven themes. E4 (refraction / continuous scroll drive) is explicitly out of scope here and stays in the spec-revision batch.

The appearance toolbar offers seven themes and High contrast. All native buttons retain visible keyboard focus; pressed states use an inset border. Decorative layers are hidden from assistive technology and ignore pointer events. No live control ancestor clips animated content.

The appearance toolbar offers seven themes and High contrast. All native buttons retain visible keyboard focus; pressed states use an inset border. Decorative layers are hidden from assistive technology and ignore pointer events. No live control ancestor clips animated content.

## Constraints

Zero-dependency, single-file HTML with inline CSS, JavaScript and SVG. No external resources or React Bits patterns. Preserve text contrast ≥ 4.5:1 across all themes; body copy uses --uiw-text on --uiw-bg or --uiw-surface. Custom color overrides require a new contrast review. Canonical tokens are embedded verbatim. Reduced motion removes transitions and presents usable static states.



## Porting notes

React: map component state to hooks and DOM events to handlers; initialize observers/animations in an effect and cancel frames, timers, observers and animations on cleanup. Vue: use refs/computed state, mounted initialization and beforeUnmount cleanup. Next: use a client component for browser APIs; render meaningful static markup on the server. Preserve the documented DOM, ARIA, focus styles and settled live-region timing. Scope selectors to the component instance and keep generated SVG IDs unique. Forward `uiw-theme`, `uiw-contrast`, and `uiw-vars` messages to the root token host; validate message origins in an embedding application.
