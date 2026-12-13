# command-palette-k

A searchable native command dialog with complete keyboard navigation.

## Parameters

Defaults describe native-auto. Range defaults are numeric; append the listed unit when applying them. Theme colors follow the selected theme unless overridden.

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | Hex color | #0b5fff |
| `--uiw-radius-lg` | Radius Lg | range | 8..36 step 1 (px) | 20 |
| `--uiw-duration` | Duration | select | 0.15s/0.35s/0.6s | 0.35s |

## Component

**Command Palette K** — A searchable native command dialog with complete keyboard navigation. Category: `navigation-menus`. Tier: pro. Original implementation, MIT. The following sections are the AI Rebuild Pack.

## Design tokens

Canonical tokens are embedded verbatim; theme and inline overrides determine current values.

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Primary accent and action border |
| `--uiw-accent-2` | Secondary accent and focus ring |
| `--uiw-bg` | Page background |
| `--uiw-border` | Surface boundary |
| `--uiw-duration` | Transition and interaction timing |
| `--uiw-easing` | Animation easing |
| `--uiw-font` | System font stack |
| `--uiw-radius` | Control radius / component scale |
| `--uiw-radius-lg` | Large surface radius |
| `--uiw-shadow` | Surface elevation |
| `--uiw-surface` | Solid readable surface |
| `--uiw-surface-2` | Hover surface |
| `--uiw-text` | Readable body text |

## Structure

A native dialog contains a search combobox, listbox, eight generated options, empty state, and close button. Each command has an inline SVG and numbered kbd hint. A case-insensitive subsequence filter highlights matched characters with accent underlines while preserving readable text contrast. Input focus stays on the combobox as ArrowUp/Down wrap active selection; aria-activedescendant and aria-selected stay synchronized. Enter or pointer activation runs the selected demo action, closes the dialog, and updates the live status. Native Esc and focus restoration are preserved. Open palette and Ctrl/⌘K open and focus search. Closing clears expanded/active-descendant state. Empty results remove the active descendant. Reduced motion removes entrance animation. The surface is solid with a translucent backdrop tint.

The standard seven-theme toolbar and high-contrast toggle share root theme state with postMessage updates. Hover emphasizes borders; active buttons use an inset accent; all keyboard focus remains visibly outlined. Disabled native controls are inert and dimmed. Reduced motion disables CSS animations/transitions and cancels active WAAPI animations. Body copy uses --uiw-text on --uiw-bg or a solid --uiw-surface backing.

## Constraints

Zero-dependency single-file HTML, under 30 KB, with no external resources, network calls, fonts, libraries, or React Bits patterns. Preserve contrast ≥ 4.5:1 for body text across canonical themes and high contrast; custom color overrides require separate contrast validation. Keep native keyboard behavior, ARIA state, visible focus, and reduced-motion fallbacks.

## Porting notes

React: map component state to hooks, DOM references to refs, and click/input/pointer/keyboard events to handlers. Vue: map state to refs, derived ARIA attributes to computed values, and listeners to template handlers. Next: put browser-only code in a client component with deterministic initial markup; restore storage after mount. Preserve the DOM and states described above. Clean up intervals, animation frames, animations, and media-query/event listeners on unmount. Preserve uiw-theme, uiw-contrast, and uiw-vars handlers and their --uiw-* property allowlist.
