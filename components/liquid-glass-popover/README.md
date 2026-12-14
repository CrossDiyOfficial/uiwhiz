# liquid-glass-popover

A pinned, anchored glass popover with a droplet entrance and dependable focus handling.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-blur` | Glass blur | range | 0..32 step 1 (px) | `16px` |
| `--uiw-radius` | Popover corners | range | 4..24 step 1 (px) | `12px` |
| `--uiw-accent` | Accent | color | hex color | `#0b5fff` |
| `--uiw-duration` | Motion duration | select | .18s, .35s, .6s | `.35s` |
| `--uiw-refraction` | Refraction strength | range | 0..40 step 1 | 24 |

## Component

**liquid-glass-popover** — A pinned, anchored glass popover with a droplet entrance and dependable focus handling. Category: `liquid-glass`. Tier: Pro. Original MIT implementation.


True refraction (glass batch, 2026-12-09): the component bakes a rounded-rect SDF displacement field to a PNG data URL at load (re-baked on resize) and applies it with `feDisplacementMap` + `backdrop-filter: url(#uiw-refract)`, so the backdrop bends the real page behind the glass. Feature detection gates it — where `backdrop-filter: url()` is unsupported the component keeps its blur-only glass and sets `data-refract="off"`. Refraction technique inspired by bilalgursen/liquid-glass (MIT).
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
| `--uiw-shadow` | Shadow |
| `--uiw-surface` | Control and content background |
| `--uiw-surface-2` | Secondary surface and hover background |
| `--uiw-text` | Primary readable foreground |
| `--uiw-text-muted` | Supporting copy |

Canonical theme values are embedded verbatim. Parameter defaults are listed above; theme changes retain the canonical palette unless explicitly overridden.

## Structure

A trigger pins the panel open on click/tap. Only the aria-hidden glass background scales and morphs; the heading, switch, and Apply button have stationary hit targets. Opening focuses the switch. Escape, Apply, and outside pointerdown close and restore trigger focus. Exit hides controls immediately, then settles the decorative background before announcing. Reduced transparency replaces glass with a solid surface and keeps the panel fully opaque, with no fade or scale animation.

All controls retain visible keyboard focus. Hover uses the secondary surface; active/selected states have a token accent. No disabled state is required by the demo. Reduced motion removes decorative animation and resolves state immediately. The toolbar supports all seven themes and high contrast, including the `uiw-theme`, `uiw-contrast`, and `uiw-vars` message contract.

## Constraints

Zero-dependency, single-file HTML/CSS/JavaScript. No external resources, fonts, network calls, or React Bits patterns. Keep body text on canonical background/surface tokens with contrast ≥ 4.5:1; recheck contrast when overriding colors. Decorative layers do not intercept input. Live regions are permanently rendered outside hidden content, and announcements wait for finite animations plus a painted frame; newer actions cancel stale announcements. 

## Porting notes

React: map demo state to component state and put Pointer Events, WAAPI, observers, and media-query listeners in effects with cleanup. Vue: use refs/computed state and mount/unmount hooks for the same listeners. Next: use a client component for DOM, canvas, and animation APIs; retain deterministic server markup for the live region. Keep presentation-layer animation separate from interactive controls. Preserve pointer capture, focus restoration, ARIA attributes, and announcement cancellation when adapting events.
