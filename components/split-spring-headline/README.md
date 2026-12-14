# split-spring-headline

A word-safe, bilingual headline with staggered spring lettering.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | hex color | #0b5fff |
| `--uiw-accent-2` | Accent 2 | color | hex color | #7c3aed |
| `--uiw-duration` | Duration | select | .2s, .35s, .6s | .35s |

Defaults refer to native-auto; theme changes update inherited tokens, while postMessage overrides persist. All parameters are consumed by component CSS.

## Component

**split-spring-headline** — A word-safe, bilingual headline with staggered spring lettering. Category: `text-animations`. Tier: Pro. License: MIT.

## Design tokens

| Token | Canonical default | Semantics |
| --- | --- | --- |
| `--uiw-accent` | #0b5fff | Primary decoration and control emphasis |
| `--uiw-accent-2` | #7c3aed | Focus indicator and secondary decoration |
| `--uiw-bg` | #f7f8fa | Page background |
| `--uiw-border` | #d4dae1 | Surface boundaries |
| `--uiw-duration` | .35s | Transition and animation timing |
| `--uiw-font` | -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif | System font stack |
| `--uiw-radius` | 12px | Control corners |
| `--uiw-surface` | #ffffff | Surface and readable text backing |
| `--uiw-surface-2` | #eceff3 | Hover and inset surface |
| `--uiw-text` | #16191d | Body foreground |
| `--uiw-text-muted` | #4d5764 | Secondary foreground |

## Structure

The h2 carries the full bilingual plain text in aria-label. JavaScript first groups whitespace-separated words into nowrap inline blocks, then creates grapheme spans; every generated span is aria-hidden. Word spaces remain normal wrapping opportunities, including between Latin and Chinese phrases. On load or Replay, prior animations are cancelled and characters rise/rotate with stagger and overshoot. Reduced motion replaces all split markup with plain unsplit text. The reduced-motion presentation uses `word-break: keep-all` so CJK words never split across lines. Replay remains available with visible focus.

The appearance toolbar offers seven themes and High contrast. All native buttons retain visible keyboard focus; pressed states use an inset border. Decorative layers are hidden from assistive technology and ignore pointer events. No live control ancestor clips animated content.

## Constraints

Zero-dependency, single-file HTML with inline CSS, JavaScript and SVG. No external resources or React Bits patterns. Preserve text contrast ≥ 4.5:1 across all themes; body copy uses --uiw-text on --uiw-bg or --uiw-surface. Custom color overrides require a new contrast review. Canonical tokens are embedded verbatim. Reduced motion removes transitions and presents usable static states.



## Porting notes

React: map component state to hooks and DOM events to handlers; initialize observers/animations in an effect and cancel frames, timers, observers and animations on cleanup. Vue: use refs/computed state, mounted initialization and beforeUnmount cleanup. Next: use a client component for browser APIs; render meaningful static markup on the server. Preserve the documented DOM, ARIA, focus styles and settled live-region timing. Scope selectors to the component instance and keep generated SVG IDs unique. Forward `uiw-theme`, `uiw-contrast`, and `uiw-vars` messages to the root token host; validate message origins in an embedding application.
