# liquid-glass-modal

A native modal dialog with a translucent, softly refracted surface.

## Parameters

Defaults describe native-auto. Range defaults are numeric; append the listed unit when applying them. Theme colors follow the selected theme unless overridden.

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-blur` | Blur | range | 0..32 step 1 (px) | 16 |
| `--uiw-radius-lg` | Radius Lg | range | 8..36 step 1 (px) | 20 |
| `--uiw-accent` | Accent | color | Hex color | #0b5fff |
| `--uiw-duration` | Duration | select | 0.15s/0.35s/0.6s | 0.35s |
| `--uiw-refraction` | Refraction strength | range | 0..40 step 1 | 24 |

## Component

**Liquid Glass Modal** — A native modal dialog with a translucent, softly refracted surface. Category: `liquid-glass`. Tier: pro. Original implementation, MIT. The following sections are the AI Rebuild Pack.


True refraction (glass batch, 2026-12-09): the component bakes a rounded-rect SDF displacement field to a PNG data URL at load (re-baked on resize) and applies it with `feDisplacementMap` + `backdrop-filter: url(#uiw-refract)`, so the backdrop bends the real page behind the glass. Feature detection gates it — where `backdrop-filter: url()` is unsupported the component keeps its blur-only glass and sets `data-refract="off"`. Refraction technique inspired by bilalgursen/liquid-glass (MIT).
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
| `--uiw-shadow` | Surface elevation |
| `--uiw-surface` | Solid readable surface |
| `--uiw-surface-2` | Hover surface |
| `--uiw-text` | Readable body text |

## Structure

The page contains a sharp repeating diagonal backdrop behind a native dialog. The translucent outer surface blurs that pattern; a solid inner backing keeps heading, paragraph, and form readable. showModal provides focus trapping, inert background, Esc dismissal, and focus restoration. Close receives initial focus. Cancel and Close dismiss; Confirm validates the email and updates the local live status. Entrance uses damped scale/translation; reduced motion uses only a fade. Reduced transparency removes blur and makes the surface solid.

The standard seven-theme toolbar and high-contrast toggle share root theme state with postMessage updates. Hover emphasizes borders; active buttons use an inset accent; all keyboard focus remains visibly outlined. Disabled native controls are inert and dimmed. Reduced motion keeps an opacity-only modal entrance fade, disables other CSS animations/transitions, and cancels active WAAPI animations. Body copy uses --uiw-text on --uiw-bg or a solid --uiw-surface backing.

## Constraints

Zero-dependency single-file HTML, under 30 KB, with no external resources, network calls, fonts, libraries, or React Bits patterns. Preserve contrast ≥ 4.5:1 for body text across canonical themes and high contrast; custom color overrides require separate contrast validation. Keep native keyboard behavior, ARIA state, visible focus, and reduced-motion fallbacks.

## Porting notes

React: map component state to hooks, DOM references to refs, and click/input/pointer/keyboard events to handlers. Vue: map state to refs, derived ARIA attributes to computed values, and listeners to template handlers. Next: put browser-only code in a client component with deterministic initial markup; restore storage after mount. Preserve the DOM and states described above. Clean up intervals, animation frames, animations, and media-query/event listeners on unmount. Preserve uiw-theme, uiw-contrast, and uiw-vars handlers and their --uiw-* property allowlist.
