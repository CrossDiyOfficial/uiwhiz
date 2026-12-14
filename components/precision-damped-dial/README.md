# precision-damped-dial

A tactile rotary control with angular dragging, detents, and complete slider keyboard semantics.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | hex color | `#0b5fff` |
| `--uiw-radius-lg` | Readout corners | range | 8..32 step 1 (px) | `20px` |
| `--uiw-duration` | Motion duration | select | .18s, .35s, .6s | `.35s` |

## Component

**precision-damped-dial** — A tactile rotary control with angular dragging, detents, and complete slider keyboard semantics. Category: `buttons-toggles`. Tier: Pro. Original MIT implementation.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Interaction accent and decoration |
| `--uiw-accent-2` | Secondary accent and focus indicator |
| `--uiw-bg` | Page background |
| `--uiw-border` | Surface boundary |
| `--uiw-duration` | Motion duration or physics speed preset |
| `--uiw-easing` | Motion easing |
| `--uiw-font` | System font stack |
| `--uiw-radius` | Control corners |
| `--uiw-radius-lg` | Panel corners |
| `--uiw-shadow` | Shadow |
| `--uiw-surface` | Control and content background |
| `--uiw-surface-2` | Secondary surface and hover background |
| `--uiw-text` | Primary readable foreground |
| `--uiw-text-muted` | Supporting copy |

Canonical theme values are embedded verbatim. Parameter defaults are listed above; theme changes retain the canonical palette unless explicitly overridden.

## Structure

A fixed circular slider overlays a decorative 5-unit tick ring (25-unit major ticks). The pointer changes only the needle angle, never the hit target. A 5px drag slop prevents a tap from changing the value. The readout and ARIA slider value update during drag; the live region waits for release/key pause and needle settling. Detent capture within 1.4 units supplies resistance during drag only, with duration-controlled visual damping; keyboard and wheel steps are exact. Reduced motion follows input directly.

All controls retain visible keyboard focus. Hover uses the secondary surface; active/selected states have a token accent. No disabled state is required by the demo. Reduced motion removes decorative animation and resolves state immediately. The toolbar supports all seven themes and high contrast, including the `uiw-theme`, `uiw-contrast`, and `uiw-vars` message contract.

## Constraints

Zero-dependency, single-file HTML/CSS/JavaScript. No external resources, fonts, network calls, or React Bits patterns. Keep body text on canonical background/surface tokens with contrast ≥ 4.5:1; recheck contrast when overriding colors. Decorative layers do not intercept input. Live regions are permanently rendered outside hidden content, and announcements wait for finite animations plus a painted frame; newer actions cancel stale announcements. 

## Porting notes

React: map demo state to component state and put Pointer Events, WAAPI, observers, and media-query listeners in effects with cleanup. Vue: use refs/computed state and mount/unmount hooks for the same listeners. Next: use a client component for DOM, canvas, and animation APIs; retain deterministic server markup for the live region. Keep presentation-layer animation separate from interactive controls. Preserve pointer capture, focus restoration, ARIA attributes, and announcement cancellation when adapting events.
