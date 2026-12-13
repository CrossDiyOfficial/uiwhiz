# form-validation

A form validation pattern set: blur-first inline errors, live forgiveness, submit summary.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent color | color | hex | #0b5fff |
| `--uiw-radius-lg` | Card corner radius | range | 8..48 step 1 (px) | 20 |

## Component

Fields validate on blur, not on first keystroke; once a field has errored it re-validates live while typing so fixes clear immediately. Errors are wired with `aria-describedby` and `aria-invalid`. The password field adds a strength meter (`role="progressbar"`) and a Show/Hide toggle; confirm-password tracks the original. A failed submit shows a focusable `role="alert"` summary listing every problem; success is announced inline.

This README is the Rebuild Pack for `form-validation`: parameters, tokens, structure, constraints,
and porting notes are sufficient to rebuild the component without the source file.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Primary action, selected and active states |
| `--uiw-accent-2` | Focus ring |
| `--uiw-bg` | Page background and text on accent fills |
| `--uiw-border` | Card, control, and divider borders |
| `--uiw-duration` / `--uiw-easing` | State transition timing |
| `--uiw-error` | Error state |
| `--uiw-font` | Page typography |
| `--uiw-radius` / `--uiw-radius-lg` | Control and card corners |
| `--uiw-shadow` | Card shadow |
| `--uiw-success` | Success state |
| `--uiw-surface` / `--uiw-surface-2` | Card/control fill and muted fill |
| `--uiw-text` / `--uiw-text-muted` | Primary and secondary text |

## Structure

A card with an error-summary region and a form of labelled fields, each with its own error paragraph. Password row pairs the input with a toggle button and strength meter.

## Constraints

Zero-dependency single-file HTML with no external requests. Canonical `--uiw-*` tokens
cover seven themes, the christmas skin, and `data-contrast="high"`; text keeps at least
4.5:1 contrast against `--uiw-bg`. Visible `:focus-visible` rings, full keyboard reach,
ARIA roles/states kept in sync with the visual state, and a polite live region for
outcome announcements. Under `prefers-reduced-motion` all transitions are removed.
Demo data is local; a host wires the exposed API and events to its real data layer.

## Porting notes

In React keep touched/errors in state (or a form library) and validate with the same rule table; in Vue use refs. Preserve blur-first timing, describedby wiring, summary focus, and the `__uiwFormValidation.validate()` shape.
