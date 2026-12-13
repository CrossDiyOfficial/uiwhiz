# date-time-picker

A date and time picker: calendar grid, time slots, confirm and clear.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent color | color | hex | #0b5fff |
| `--uiw-radius-lg` | Card corner radius | range | 8..48 step 1 (px) | 20 |

## Component

Month navigation moves the calendar; today is ringed, the selected day is filled with `aria-selected` in sync, and full dates are exposed as button labels. Arrow keys move day focus across week and month boundaries. Time slots are toggle buttons (`aria-pressed`), and Confirm announces the combined value while Clear resets it. The output element always mirrors the current selection.

This README is the Rebuild Pack for `date-time-picker`: parameters, tokens, structure, constraints,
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

A card holding a month header with prev/next buttons, a 7-column `role="grid"` calendar with weekday headings, a time-slot toggle group, and an actions row (Confirm / Clear / Today) with a live `<output>`.

## Constraints

Zero-dependency single-file HTML with no external requests. Canonical `--uiw-*` tokens
cover seven themes, the christmas skin, and `data-contrast="high"`; text keeps at least
4.5:1 contrast against `--uiw-bg`. Visible `:focus-visible` rings, full keyboard reach,
ARIA roles/states kept in sync with the visual state, and a polite live region for
outcome announcements. Under `prefers-reduced-motion` all transitions are removed.
Demo data is local; a host wires the exposed API and events to its real data layer.

## Porting notes

In React keep view month, selected date, and time in state; in Vue use refs/computed calendar cells. Preserve gridcell semantics, arrow-key month crossing, today ring, and the `__uiwDateTimePicker.value()` shape.
