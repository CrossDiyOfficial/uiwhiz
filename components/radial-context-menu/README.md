# radial-context-menu

A fan-shaped quick action menu with keyboard roving focus and touch-safe controls.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | hex color | #0b5fff |
| `--uiw-radius` | Radius | range | 4..24 step 1 (px) | 12px |
| `--uiw-duration` | Duration | select | .2s/.35s/.6s | .35s |
| `--uiw-shadow` | Shadow | color | hex color | #000000 |

## Component

**radial-context-menu** is a Pro `navigation-menus` component with five editing actions around a central Actions button.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Trigger border and emphasis |
| `--uiw-bg` | Demo stage background |
| `--uiw-border` | Button boundaries |
| `--uiw-duration` | Stagger timing |
| `--uiw-font` | System font |
| `--uiw-radius` | Action button radius |
| `--uiw-radius-lg` | Stage radius |
| `--uiw-shadow` | Elevation; color overrides adapt to a full shadow |
| `--uiw-surface` | Button surface |
| `--uiw-surface-2` | Hover surface |
| `--uiw-text` | Primary text |
| `--uiw-text-muted` | Stage copy |
| `--uiw-error` | Delete action |
| `--uiw-accent-2` | Secondary accent and keyboard focus indicator |

## Structure

The stage owns one trigger and a menu of five absolutely positioned live buttons. Each button pops in place at its own final arc slot, including during its stagger delay: scale rises from 0.15 through a 1.08 overshoot to exactly 1 while opacity fades in, with no radial slide. Vertical slot spacing keeps the transformed button boxes separate even at peak scale. Close captures each current transform and opacity, then shrinks to scale 0.15 at that same slot while fading out, including when interrupted mid-opening. Buttons animate their own opacity and transform, with no clipped ancestor or presentation layer over the controls. Arrow keys rove focus, Home/End jump, Escape returns focus, Tab closes naturally, and outside focus or pointer closes. Reduced motion lands instantly. Closed buttons have tabindex −1 and the fully closed fan is inert and hidden; closing controls remain hit-testable until the fade finishes. Pointer presses inside the stage pause both opening motion and the closing fade until all pressed pointers are released or canceled; the closing fade then resumes and finishes before the fan becomes inert and hidden. Roving focus updates tabindex, and focus leaving the menu subtree is rechecked on the next frame before closing. The permanent live region announces open, close and selected actions after animations settle plus one rAF with version invalidation.

## Constraints

Zero-dependency single-file HTML, inline SVG icons, no external resources or React Bits patterns, and token-based contrast of at least 4.5:1. The first touch tap opens and pins the fan; a later tap selects an action.

## Porting notes

React/Vue map `open`, `index` and the pending announcement version to state. Attach keyboard, focus and pointer listeners to the trigger, menu items and document; clean up document listeners on unmount. Next keeps the menu closed in server markup and initializes focus behavior in a client component.
