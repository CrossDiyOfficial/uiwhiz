# theme-family-switcher

Seven palette families, one usable interface, with a circular theme reveal.

## Parameters

Defaults describe native-auto. Range defaults are numeric; append the listed unit when applying them. Theme colors follow the selected theme unless overridden.

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-radius` | Radius | range | 0..32 step 1 (px) | 12 |
| `--uiw-duration` | Duration | select | 0.15s/0.35s/0.6s | 0.35s |
| `--uiw-accent` | Accent | color | Hex color | #0b5fff |

## Component

**Theme Family Switcher** — Seven palette families, one usable interface, with a circular theme reveal. Category: `theme-showcases`. Tier: free. Original implementation, MIT. The following sections are the AI Rebuild Pack.

## Design tokens

Canonical tokens are embedded verbatim; theme and inline overrides determine current values.

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Primary accent and action border |
| `--uiw-accent-2` | Secondary accent and focus ring |
| `--uiw-bg` | Page background |
| `--uiw-blur` | Blur radius |
| `--uiw-border` | Surface boundary |
| `--uiw-chip-accent` | Component appearance |
| `--uiw-chip-bg` | Component appearance |
| `--uiw-chip-secondary` | Component appearance |
| `--uiw-duration` | Transition and interaction timing |
| `--uiw-font` | System font stack |
| `--uiw-radius` | Control radius / component scale |
| `--uiw-radius-lg` | Large surface radius |
| `--uiw-surface` | Solid readable surface |
| `--uiw-surface-2` | Hover surface |
| `--uiw-text` | Readable body text |

## Structure

Seven swatch buttons each contain three decorative palette chips derived from the canonical stylesheet. Both swatches and the standard toolbar call setTheme on documentElement, update pressed states, and persist uiw-showcase-theme with storage failure handling. A WAAPI circle expands from the clicked button over the showcase; unsupported clip-path uses a fade. The patterned backdrop surrounds a glass card with solid text backing, badge, editable input, and working action. Reduced transparency makes the glass solid; reduced motion skips the reveal. Storage is restored after markup initialization.

The standard seven-theme toolbar and high-contrast toggle share root theme state with postMessage updates. Hover emphasizes borders; active buttons use an inset accent; all keyboard focus remains visibly outlined. Disabled native controls are inert and dimmed. Reduced motion disables CSS animations/transitions and cancels active WAAPI animations. Body copy uses --uiw-text on --uiw-bg or a solid --uiw-surface backing.

## Constraints

Zero-dependency single-file HTML, under 30 KB, with no external resources, network calls, fonts, libraries, or React Bits patterns. Preserve contrast ≥ 4.5:1 for body text across canonical themes and high contrast; custom color overrides require separate contrast validation. Keep native keyboard behavior, ARIA state, visible focus, and reduced-motion fallbacks.

## Porting notes

React: map component state to hooks, DOM references to refs, and click/input/pointer/keyboard events to handlers. Vue: map state to refs, derived ARIA attributes to computed values, and listeners to template handlers. Next: put browser-only code in a client component with deterministic initial markup; restore storage after mount. Preserve the DOM and states described above. Clean up intervals, animation frames, animations, and media-query/event listeners on unmount. Preserve uiw-theme, uiw-contrast, and uiw-vars handlers and their --uiw-* property allowlist.
