# morph-submit-button

A submit control that moves through sending, success and error states.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | hex color | #0b5fff |
| `--uiw-radius` | Radius | range | 4..24 step 1 (px) | 12px |
| `--uiw-duration` | Duration | select | .2s, .35s, .6s | .35s |

Defaults refer to native-auto; theme changes update inherited tokens, while postMessage overrides persist. All parameters are consumed by component CSS.

## Component

**morph-submit-button** — A submit control that moves through sending, success and error states. Category: `buttons-toggles`. Tier: Pro. License: MIT.

## Design tokens

| Token | Canonical default | Semantics |
| --- | --- | --- |
| `--uiw-accent` | #0b5fff | Primary decoration and control emphasis |
| `--uiw-accent-2` | #7c3aed | Focus indicator and secondary decoration |
| `--uiw-bg` | #f7f8fa | Page background |
| `--uiw-border` | #d4dae1 | Surface boundaries |
| `--uiw-duration` | .35s | Transition and animation timing |
| `--uiw-easing` | cubic-bezier(.22, 1, .36, 1) | Transition easing |
| `--uiw-error` | #c81e1e | Error state tint |
| `--uiw-font` | -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif | System font stack |
| `--uiw-radius` | 12px | Control corners |
| `--uiw-success` | #067647 | Successful state tint |
| `--uiw-surface` | #ffffff | Surface and readable text backing |
| `--uiw-surface-2` | #eceff3 | Hover and inset surface |
| `--uiw-text` | #16191d | Body foreground |
| `--uiw-text-muted` | #4d5764 | Secondary foreground |

## Structure

A centered native button morphs its width and radius while disabled and aria-busy during the 1.6s sending phase. The failure checkbox is sampled on activation. A check/cross renders before the external live region is updated; settle() waits for the state transition and check draw. The result announcement is written only after the settled state has painted one additional frame, using a post-settle requestAnimationFrame (rAF) wait. After two seconds the button returns to idle. Reduced motion removes spin/morph/draw and retains static Sending… text.

The appearance toolbar offers seven themes and High contrast. All native buttons retain visible keyboard focus; pressed states use an inset border. Decorative layers are hidden from assistive technology and ignore pointer events. No live control ancestor clips animated content.

## Constraints

Zero-dependency, single-file HTML with inline CSS, JavaScript and SVG. No external resources or React Bits patterns. Preserve text contrast ≥ 4.5:1 across all themes; body copy uses --uiw-text on --uiw-bg or --uiw-surface. Custom color overrides require a new contrast review. Canonical tokens are embedded verbatim. Reduced motion removes transitions and presents usable static states.



## Porting notes

React: map component state to hooks and DOM events to handlers; initialize observers/animations in an effect and cancel frames, timers, observers and animations on cleanup. Vue: use refs/computed state, mounted initialization and beforeUnmount cleanup. Next: use a client component for browser APIs; render meaningful static markup on the server. Preserve the documented DOM, ARIA, focus styles and settled live-region timing. Scope selectors to the component instance and keep generated SVG IDs unique. Forward `uiw-theme`, `uiw-contrast`, and `uiw-vars` messages to the root token host; validate message origins in an embedding application.
