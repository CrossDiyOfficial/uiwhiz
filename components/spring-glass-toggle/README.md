# spring-glass-toggle

A glass switch with a springing, squashable knob.

## Parameters

Defaults are the native-auto values; theme changes can change color defaults. Range defaults are numeric in the JSON; apply the listed unit when setting CSS properties.

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | Hex color | #0b5fff |
| `--uiw-duration` | Duration | select | 0.15s, 0.35s, 0.6s | 0.35s |
| `--uiw-radius` | Corner radius | range | 0–32px; step 1px | 12 |

## Component

**Spring glass toggle** — A glass switch with a springing, squashable knob. Category: `buttons-toggles`. Original implementation, Apache-2.0.

## Design tokens

The full canonical tokens are embedded verbatim. Values resolve from the selected theme and optional inline parameter overrides.

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Interactive highlight and focus |
| `--uiw-bg` | Page background |
| `--uiw-blur` | Glass backdrop blur |
| `--uiw-border` | Surface boundary |
| `--uiw-duration` | Motion duration |
| `--uiw-easing` | Motion easing |
| `--uiw-font` | System font stack |
| `--uiw-radius` | Control corner radius |
| `--uiw-surface` | Solid content surface |
| `--uiw-text` | Readable foreground |

## Structure

A labelled section contains a native button with role=switch and aria-checked plus a decorative knob and visible On/Off text. The accessible label stays stable while the switch state is announced by aria-checked. Native Space and Enter trigger click. State commits before a WAAPI midpoint squash, so cancellation and reduced motion retain the correct final knob position. On adds an accent inner glow. Reduced transparency makes the switch solid.

The surrounding demo has a seven-theme toolbar and a High contrast pressed-state button. Hover emphasizes borders; keyboard focus has a visible accent outline. Native disabled controls are inert and dimmed. Reduced motion cancels active WAAPI animations and disables CSS animations/transitions, leaving the selected end state visible. Content uses --uiw-text on --uiw-bg or a solid --uiw-surface backing for readable contrast.

## Constraints

Zero-dependency, single-file HTML demo under 30 KB; no external resources, network calls, fonts, libraries, or React Bits patterns. Preserve text contrast ≥ 4.5:1 across the seven canonical themes and high contrast. Arbitrary user color overrides must be checked separately. Keep keyboard interactions, labels, ARIA state, reduced-motion behavior, and token-driven colors when rebuilding.

## Porting notes

React: map the described state to hooks, pointer/click/key events to handlers, and geometry/WAAPI work to refs and effects. Vue: use refs for state and template elements, computed ARIA attributes, and mounted/unmounted listeners. Next: place browser event and animation code in a client component; keep initial markup deterministic for hydration. Clean up listeners, media-query subscriptions, observers, and animations on unmount. Keep the demo appearance state separate from component state. Accept `uiw-theme`, `uiw-contrast`, and `uiw-vars` messages; whitelist --uiw-* custom properties and update the root styles.
