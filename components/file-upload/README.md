# file-upload

A drag-and-drop file upload queue with validation and per-file progress.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent color | color | hex | #0b5fff |
| `--uiw-radius-lg` | Card corner radius | range | 8..48 step 1 (px) | 20 |

## Component

Files arrive by drag-and-drop or the Browse button (native file picker). Each file is validated for type (image/PDF/text) and a 5 MB cap before entering the queue; invalid files stay visible with an inline error instead of vanishing. Valid files upload with a `role="progressbar"` bar and percentage; the transport here is simulated on a timer so every state — uploading, done, error, removed — is reachable in the demo. Removing a file cancels its progress.

This README is the Rebuild Pack for `file-upload`: parameters, tokens, structure, constraints,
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

A dashed dropzone card (highlighted on dragover), a visually hidden native file input, and a queue list where each item shows name, size, state, progress bar, and a Remove button. A status line summarises completed uploads.

## Constraints

Zero-dependency single-file HTML with no external requests. Canonical `--uiw-*` tokens
cover seven themes, the christmas skin, and `data-contrast="high"`; text keeps at least
4.5:1 contrast against `--uiw-bg`. Visible `:focus-visible` rings, full keyboard reach,
ARIA roles/states kept in sync with the visual state, and a polite live region for
outcome announcements. Under `prefers-reduced-motion` all transitions are removed.
Demo data is local; a host wires the exposed API and events to its real data layer.

## Porting notes

In React keep the queue in state and drive progress from your transport (XHR upload events or tus); in Vue use refs. Preserve pre-queue validation with visible errors, progressbar ARIA values, cancel-on-remove, and the `__uiwFileUpload` API shape.
