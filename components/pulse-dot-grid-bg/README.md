# pulse-dot-grid-bg

A pulsing dot field brightens around the pointer.

## Parameters

Defaults describe native-auto. Range defaults are numeric; append the listed unit when applying them. Theme colors follow the selected theme unless overridden.

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | Hex color | #0b5fff |
| `--uiw-radius` | Grid scale | range | 4..24 step 1 (px) | 12 |
| `--uiw-blur` | Glow softness | range | 0..64 step 1 (px) | 16 |
| `--uiw-duration` | Duration | select | 0.15s/0.35s/0.6s | 0.35s |

## Component

**Pulse Dot Grid Bg** — A pulsing dot field brightens around the pointer. Category: `backgrounds-lighting`. Tier: free. Original implementation, MIT. The following sections are the AI Rebuild Pack.

## Design tokens

Canonical tokens are embedded verbatim; theme and inline overrides determine current values.

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Primary accent and action border |
| `--uiw-accent-2` | Secondary accent and focus ring |
| `--uiw-bg` | Page background |
| `--uiw-blur` | Blur radius |
| `--uiw-border` | Surface boundary |
| `--uiw-duration` | Transition and interaction timing |
| `--uiw-font` | System font stack |
| `--uiw-radius` | Control radius / component scale |
| `--uiw-radius-lg` | Large surface radius |
| `--uiw-surface` | Solid readable surface |
| `--uiw-surface-2` | Hover surface |
| `--uiw-text` | Readable body text |
| `--uiw-text-muted` | Secondary foreground |

## Structure

A section paints all dots with one radial-gradient background, using --uiw-radius for dot size and spacing. One decorative radial glow follows pointer coordinates and pulses with a period of 20 × --uiw-duration. The foreground is a solid readable content card. Reduced motion hides the glow and keeps the static grid. No per-dot DOM is created.

The standard seven-theme toolbar and high-contrast toggle share root theme state with postMessage updates. Hover emphasizes borders; active buttons use an inset accent; all keyboard focus remains visibly outlined. Disabled native controls are inert and dimmed. Reduced motion disables CSS animations/transitions and cancels active WAAPI animations. Body copy uses --uiw-text on --uiw-bg or a solid --uiw-surface backing.

## Constraints

Zero-dependency single-file HTML, under 30 KB, with no external resources, network calls, fonts, libraries, or React Bits patterns. Preserve contrast ≥ 4.5:1 for body text across canonical themes and high contrast; custom color overrides require separate contrast validation. Keep native keyboard behavior, ARIA state, visible focus, and reduced-motion fallbacks.

## Porting notes

React: map component state to hooks, DOM references to refs, and click/input/pointer/keyboard events to handlers. Vue: map state to refs, derived ARIA attributes to computed values, and listeners to template handlers. Next: put browser-only code in a client component with deterministic initial markup; restore storage after mount. Preserve the DOM and states described above. Clean up intervals, animation frames, animations, and media-query/event listeners on unmount. Preserve uiw-theme, uiw-contrast, and uiw-vars handlers and their --uiw-* property allowlist.
