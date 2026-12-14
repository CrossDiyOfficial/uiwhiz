# morph-mega-menu

A shared navigation panel that morphs its backdrop while keeping its links stable and tappable.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | hex color | `#0b5fff` |
| `--uiw-radius-lg` | Menu corners | range | 8..28 step 1 (px) | `20px` |
| `--uiw-duration` | Motion duration | select | .18s, .35s, .6s | `.35s` |
| `--uiw-shadow` | Shadow color | color | hex color | `#16191d` |

## Component

**morph-mega-menu** — A shared navigation panel that morphs its backdrop while keeping its links stable and tappable. Category: `navigation-menus`. Tier: Pro. Original MIT implementation.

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

The navigation contains a brand, three disclosure buttons, a plain link, and one shared panel. Menu links and a featured card swap immediately into their final layout; Only the aria-hidden panel background animates (FLIP); content appears at full opacity immediately. Nothing clips the link subtree. Mouse hover previews menus, click pins, and touch never depends on hover. Pointer-down guards defer focus-based closing until the tap finishes. Escape restores the active trigger; focus leaving closes. Arrow keys move triggers, ArrowDown enters links, and Tab follows native order. Reduced motion removes the FLIP/fade.

All controls retain visible keyboard focus. Hover uses the secondary surface; active/selected states have a token accent. No disabled state is required by the demo. Reduced motion removes decorative animation and resolves state immediately. The toolbar supports all seven themes and high contrast, including the `uiw-theme`, `uiw-contrast`, and `uiw-vars` message contract.

## Constraints

Zero-dependency, single-file HTML/CSS/JavaScript. No external resources, fonts, network calls, or React Bits patterns. Keep body text on canonical background/surface tokens with contrast ≥ 4.5:1; recheck contrast when overriding colors. Decorative layers do not intercept input. Live regions are permanently rendered outside hidden content, and announcements wait for finite animations plus a painted frame; newer actions cancel stale announcements. The `--uiw-shadow` color parameter is converted to a complete shadow with offsets and color-mix: `0 12px 32px color-mix(in srgb, <color> 18%, transparent)`. A full shadow value is applied as-is; without an override, the canonical shadow token remains intact. Disclosure navigation uses ordinary links rather than application-menu roles.

## Porting notes

React: map demo state to component state and put Pointer Events, WAAPI, observers, and media-query listeners in effects with cleanup. Vue: use refs/computed state and mount/unmount hooks for the same listeners. Next: use a client component for DOM, canvas, and animation APIs; retain deterministic server markup for the live region. Keep presentation-layer animation separate from interactive controls. Preserve pointer capture, focus restoration, ARIA attributes, and announcement cancellation when adapting events.
