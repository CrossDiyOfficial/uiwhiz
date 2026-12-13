# trust-dial

A generic three-level trust control: how much may run without asking first.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent color | color | hex | #0b5fff |
| `--uiw-radius` | Corner radius | range | 0..20 step 1 (px) | 12 |
| `--uiw-duration` | Needle animation duration | select | .2s/.35s/.6s | .35s |

## Component

`trust-dial` is a three-position trust control, generalized beyond agent use (any permission
UI can use it). The three levels are "Always ask", "Ask when risky", and "Run on its own".
A semicircular dial with a needle visualizes the level; the segmented control underneath is
the real input. The needle angle is -50° / 0° / +50° and animates over `--uiw-duration`.
This is an original in-house implementation; the three labels follow the absorption review's
correction to match the reference dial's own wording (always-ask end, run-on-its-own end).

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Needle, hub, and selected level fill |
| `--uiw-bg` | Page background, selected level text |
| `--uiw-border` | Dial face and level button borders |
| `--uiw-duration` | Needle animation duration |
| `--uiw-easing` | Needle animation timing |
| `--uiw-font` | Page typography |
| `--uiw-radius` | Level button corners |
| `--uiw-surface` | Level button fill and dial hub ring |
| `--uiw-surface-2` | Dial face fill |
| `--uiw-text` | Headings and level labels |
| `--uiw-text-muted` | Tick marks and description text |

## Structure

The dial is a decorative half-circle (`aria-hidden`) with three tick marks, a needle, and a
hub. Below it, a `role="radiogroup"` holds three `role="radio"` buttons with `aria-checked`.
Arrow keys move the selection (Left/Up = stricter, Right/Down = looser); Home and End jump
to the ends. A readout line under the control names the level and explains what it means.
Selection changes are announced in a dedicated live region.

## Constraints

This is a zero-dependency, single-file standalone HTML component with no external requests.
It uses canonical theme tokens, token-based colors, visible focus indicators, and a live
region for selection changes. Under `prefers-reduced-motion` the needle jumps with no
transition. Text remains paired with the canonical backgrounds for at least 4.5:1 contrast
in the seven themes and high contrast mode.

## Porting notes

In React, keep the selected level index in state; the needle angle, readout, and live
region all derive from it. In Vue, use a ref for the level and a computed angle. In Next,
render the control in a client component after hydration. Preserve the radiogroup
semantics, arrow-key handling, and the `__uiwTrustDial.setLevel` / `getLevel` API in each
port.
