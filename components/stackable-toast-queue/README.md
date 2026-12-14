# stackable-toast-queue

A pausable notification queue with a compact depth stack and an expanded list.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | hex color | #0b5fff |
| `--uiw-radius` | Radius | range | 4..24 step 1 (px) | 12px |
| `--uiw-duration` | Duration | select | .2s, .35s, .6s | .35s |

Defaults refer to native-auto; theme changes update inherited tokens, while postMessage overrides persist. All parameters are consumed by component CSS.

## Component

**stackable-toast-queue** — A pausable notification queue with a compact depth stack and an expanded list. Category: `inputs-feedback`. Tier: Pro. License: MIT.

## Design tokens

| Token | Canonical default | Semantics |
| --- | --- | --- |
| `--uiw-accent` | #0b5fff | Primary decoration and control emphasis |
| `--uiw-accent-2` | #7c3aed | Focus indicator and secondary decoration |
| `--uiw-bg` | #f7f8fa | Page background |
| `--uiw-border` | #d4dae1 | Surface boundaries |
| `--uiw-duration` | .35s | Transition and animation timing |
| `--uiw-error` | #c81e1e | Error state tint |
| `--uiw-font` | -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif | System font stack |
| `--uiw-radius` | 12px | Control corners |
| `--uiw-shadow` | 0 12px 32px rgba(0, 0, 0, .18) | Surface elevation; full shadow token |
| `--uiw-success` | #067647 | Successful state tint |
| `--uiw-surface` | #ffffff | Surface and readable text backing |
| `--uiw-surface-2` | #eceff3 | Hover and inset surface |
| `--uiw-text` | #16191d | Body foreground |
| `--uiw-text-muted` | #4d5764 | Secondary foreground |

## Structure

Three buttons add success/info/error toast articles to a fixed polite live region. Collapsed mode shows three depth layers and a +N more chip; all close buttons are hidden and removed from tab order until expansion. Hover or focus expands immediately into a normal-flow list, finishing entrance animations first. Enter pins expansion and focuses the newest close button; Escape returns focus to the trigger. Expanded enter/exit uses opacity only so live buttons are never covered during spring motion. The expanded list is bounded to the viewport height (`max-height: calc(100dvh - 2.5rem)`) with internal vertical scrolling. A horizontal leftward touch swipe of at least 80px dismisses a toast when horizontal travel exceeds twice the vertical travel. A touch tap on the toast body pins expansion; another body tap toggles pinning off, and an outside tap clears it. Layout stays stable from pointerdown through the close-button click. Close buttons use `scroll-margin-block: 8px` to keep focus rings visible when scrolled into view. Five-second per-toast timers pause while hovered/focused/pinned or the document is hidden. Reduced motion uses fades and preserves stack end states.

The appearance toolbar offers seven themes and High contrast. All native buttons retain visible keyboard focus; pressed states use an inset border. Decorative layers are hidden from assistive technology and ignore pointer events. The expanded scroll container has padding and close-button scroll margins to preserve visible keyboard focus.

## Constraints

Zero-dependency, single-file HTML with inline CSS, JavaScript and SVG. No external resources or React Bits patterns. Preserve text contrast ≥ 4.5:1 across all themes; body copy uses --uiw-text on --uiw-bg or --uiw-surface. Custom color overrides require a new contrast review. Canonical tokens are embedded verbatim. Reduced motion removes transitions and presents usable static states.

The brief explicitly allows toast additions to be announced immediately in the active page live region. Spring offsets apply only to the collapsed presentation, where close buttons are not live; expanded controls remain in normal flow. Exit uses opacity to prevent overlapping live controls.

## Porting notes

React: map component state to hooks and DOM events to handlers; initialize observers/animations in an effect and cancel frames, timers, observers and animations on cleanup. Vue: use refs/computed state, mounted initialization and beforeUnmount cleanup. Next: use a client component for browser APIs; render meaningful static markup on the server. Preserve the documented DOM, ARIA, focus styles and settled live-region timing. Scope selectors to the component instance and keep generated SVG IDs unique. Forward `uiw-theme`, `uiw-contrast`, and `uiw-vars` messages to the root token host; validate message origins in an embedding application.
