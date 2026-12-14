# draggable-card-stack

A four-card deck with pointer-driven rotation, a spring release, and an accessible cycling path.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | hex color | `#0b5fff` |
| `--uiw-radius-lg` | Card corners | range | 8..32 step 1 (px) | `20px` |
| `--uiw-duration` | Motion duration | select | .18s, .35s, .6s | `.35s` |
| `--uiw-shadow` | Shadow color | color | hex color | `#16191d` |

## Component

**draggable-card-stack** — A four-card deck with pointer-driven rotation, a spring release, and an accessible cycling path. Category: `cards-containers`. Tier: Pro. Original MIT implementation.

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

Four aria-hidden artwork cards use depth offsets. A fixed, transparent native button provides the top card hit area and click counter while pointer capture drives the artwork only. A damped spring runs after release; above 35% width the card cycles to the back. Previous/Next provide keyboard and screen-reader navigation. Drag slop preserves plain taps, and drag clicks are suppressed only after actual movement. Announcements wait for custom spring completion and the shared painted-frame gate. A tap during a pending card-change announcement merges into the settled card announcement, producing a single live-region write after the spring settles. Reduced motion follows drag directly and swaps instantly.

All controls retain visible keyboard focus. Hover uses the secondary surface; active/selected states have a token accent. No disabled state is required by the demo. Reduced motion removes decorative animation and resolves state immediately. The toolbar supports all seven themes and high contrast, including the `uiw-theme`, `uiw-contrast`, and `uiw-vars` message contract.

## Constraints

Zero-dependency, single-file HTML/CSS/JavaScript. No external resources, fonts, network calls, or React Bits patterns. Keep body text on canonical background/surface tokens with contrast ≥ 4.5:1; recheck contrast when overriding colors. Decorative layers do not intercept input. Live regions are permanently rendered outside hidden content, and announcements wait for finite animations plus a painted frame; newer actions cancel stale announcements. The `--uiw-shadow` color parameter is converted to a complete shadow with offsets and color-mix: `0 12px 32px color-mix(in srgb, <color> 18%, transparent)`. A full shadow value is applied as-is; without an override, the canonical shadow token remains intact. The stationary hit layer intentionally avoids moving live controls with artwork.

## Porting notes

React: map demo state to component state and put Pointer Events, WAAPI, observers, and media-query listeners in effects with cleanup. Vue: use refs/computed state and mount/unmount hooks for the same listeners. Next: use a client component for DOM, canvas, and animation APIs; retain deterministic server markup for the live region. Keep presentation-layer animation separate from interactive controls. Preserve pointer capture, focus restoration, ARIA attributes, and announcement cancellation when adapting events.
