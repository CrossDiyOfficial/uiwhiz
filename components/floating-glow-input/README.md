# floating-glow-input

A floating label and focus glow with an accessible error demo.

## Parameters

Defaults are the native-auto values; theme changes can change color defaults. Range defaults are numeric in the JSON; apply the listed unit when setting CSS properties.

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | Hex color | #0b5fff |
| `--uiw-radius` | Corner radius | range | 0–32px; step 1px | 12 |
| `--uiw-duration` | Duration | select | 0.15s, 0.35s, 0.6s | 0.35s |

## Component

**Floating glow input** — A floating label and focus glow with an accessible error demo. Category: `inputs-feedback`. Original implementation, Apache-2.0.

## Design tokens

The full canonical tokens are embedded verbatim. Values resolve from the selected theme and optional inline parameter overrides.

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Interactive highlight and focus |
| `--uiw-bg` | Page background |
| `--uiw-border` | Surface boundary |
| `--uiw-duration` | Motion duration |
| `--uiw-easing` | Motion easing |
| `--uiw-error` | Invalid field border |
| `--uiw-font` | System font stack |
| `--uiw-radius` | Control corner radius |
| `--uiw-surface` | Solid content surface |
| `--uiw-text` | Readable foreground |

## Structure

A native email input with a persistent associated label uses :placeholder-shown to float the label only when focused or populated. A decorative glow bar scales from its center on focus. An independent native button toggles aria-invalid, an error border, a single shake animation, and a polite live error message linked through aria-describedby. Clearing the error resets the class so a later activation shakes once again. Reduced motion keeps the floating label, focus bar, and error state without movement; disabled inputs retain native semantics.

The surrounding demo has a seven-theme toolbar and a High contrast pressed-state button. Hover emphasizes borders; keyboard focus has a visible accent outline. Native disabled controls are inert and dimmed. Reduced motion cancels active WAAPI animations and disables CSS animations/transitions, leaving the selected end state visible. Content uses --uiw-text on --uiw-bg or a solid --uiw-surface backing for readable contrast.

## Constraints

Zero-dependency, single-file HTML demo under 30 KB; no external resources, network calls, fonts, libraries, or React Bits patterns. Preserve text contrast ≥ 4.5:1 across the seven canonical themes and high contrast. Arbitrary user color overrides must be checked separately. Keep keyboard interactions, labels, ARIA state, reduced-motion behavior, and token-driven colors when rebuilding.

## Porting notes

React: map the described state to hooks, pointer/click/key events to handlers, and geometry/WAAPI work to refs and effects. Vue: use refs for state and template elements, computed ARIA attributes, and mounted/unmounted listeners. Next: place browser event and animation code in a client component; keep initial markup deterministic for hydration. Clean up listeners, media-query subscriptions, observers, and animations on unmount. Keep the demo appearance state separate from component state. Accept `uiw-theme`, `uiw-contrast`, and `uiw-vars` messages; whitelist --uiw-* custom properties and update the root styles.
