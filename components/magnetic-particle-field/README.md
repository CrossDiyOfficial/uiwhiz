# magnetic-particle-field

A full-bleed particle hero with magnetic repulsion, theme-aware colors, and visibility-aware rendering.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | hex color | `#0b5fff` |
| `--uiw-accent-2` | Secondary accent | color | hex color | `#7c3aed` |
| `--uiw-blur` | Heading glow | range | 0..24 step 1 (px) | `16px` |
| `--uiw-duration` | Motion duration | select | .18s, .35s, .6s | `.35s` |

## Component

**magnetic-particle-field** — A full-bleed particle hero with magnetic repulsion, theme-aware colors, and visibility-aware rendering. Category: `backgrounds-lighting`. Tier: Pro. Original MIT implementation.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Interaction accent and decoration |
| `--uiw-accent-2` | Secondary accent and focus indicator |
| `--uiw-bg` | Page background |
| `--uiw-blur` | Glass or glow blur |
| `--uiw-border` | Surface boundary |
| `--uiw-duration` | Motion duration or physics speed preset |
| `--uiw-easing` | Motion easing |
| `--uiw-font` | System font stack |
| `--uiw-radius` | Control corners |
| `--uiw-surface` | Control and content background |
| `--uiw-surface-2` | Secondary surface and hover background |
| `--uiw-text` | Primary readable foreground |
| `--uiw-text-muted` | Supporting copy |

Canonical theme values are embedded verbatim. Parameter defaults are listed above; theme changes retain the canonical palette unless explicitly overridden.

## Structure

A noninteractive, aria-hidden Canvas 2D layer fills the hero behind readable foreground copy and a native CTA. Ninety particles (42 below 600px) drift and connect after squared-distance checks; nearby points repel with falloff and ease home on pointer leave. DPR is capped at 2. IntersectionObserver and document visibility stop the loop; ResizeObserver scales the backing store. Theme/contrast/style mutations reread token colors. Reduced motion draws a static frame with no continuous loop or pointer reaction; theme/resize changes redraw once.

All controls retain visible keyboard focus. Hover uses the secondary surface; active/selected states have a token accent. No disabled state is required by the demo. Reduced motion removes decorative animation and resolves state immediately. The toolbar supports all seven themes and high contrast, including the `uiw-theme`, `uiw-contrast`, and `uiw-vars` message contract.

## Constraints

Zero-dependency, single-file HTML/CSS/JavaScript. No external resources, fonts, network calls, or React Bits patterns. Keep body text on canonical background/surface tokens with contrast ≥ 4.5:1; recheck contrast when overriding colors. Decorative layers do not intercept input. Live regions are permanently rendered outside hidden content, and announcements wait for finite animations plus a painted frame; newer actions cancel stale announcements. The duration preset controls drift speed. The glow uses --uiw-blur and --uiw-accent-2; foreground text is backed by --uiw-bg for predictable contrast.

## Porting notes

React: map demo state to component state and put Pointer Events, WAAPI, observers, and media-query listeners in effects with cleanup. Vue: use refs/computed state and mount/unmount hooks for the same listeners. Next: use a client component for DOM, canvas, and animation APIs; retain deterministic server markup for the live region. Keep presentation-layer animation separate from interactive controls. Preserve pointer capture, focus restoration, ARIA attributes, and announcement cancellation when adapting events.
