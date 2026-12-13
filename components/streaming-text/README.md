# streaming-text

A streaming answer container that never moves the page: reserved height, separate thinking state, throttled tokens.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent color | color | hex | #0b5fff |
| `--uiw-duration` | Stream tick duration | select | .2s/.35s/.6s | .35s |

## Component

`streaming-text` renders incrementally arriving text without layout shift. The container has
a fixed height that reserves the full answer space up front — that fixed height, not the
skeleton bars, is the reservation mechanism — so `offsetHeight` is identical before, during,
and after the stream (±1px — the self-test asserts this). The skeleton bars inside are only
the visual placeholder for the pre-start state. The thinking state (animated dots +
"Thinking…") is visually separate from the body text, which only appears once tokens start
arriving. Tokens render in chunks of 9 characters, throttled to one DOM write per tick
(Slow 140ms / Normal 70ms / Fast 50ms, never faster than one write per 50ms); a token
counter and a "Stream complete" state are shown. Under `prefers-reduced-motion` the full text renders at
once with no incremental steps. The demo stream generator is built in and needs no network;
a host replaces the demo text with its real token stream. This is an original in-house
implementation of a streaming-render specification (a technical pattern, not a visual copy).

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Thinking dots and streaming caret |
| `--uiw-bg` | Page background |
| `--uiw-border` | Stream container border |
| `--uiw-duration` | Stream tick duration |
| `--uiw-easing` | Entrance timing |
| `--uiw-font` | Page typography |
| `--uiw-radius` | Container and control corners |
| `--uiw-surface` | Stream container fill and control fill |
| `--uiw-surface-2` | Skeleton bar fill |
| `--uiw-text` | Body text |
| `--uiw-text-muted` | Thinking label, hint, and status line |

## Structure

The demo holds Start / Replay controls and a speed select above a fixed-height stream
container. The container opens with a skeleton (three bars + hint line); on Start it shows
the thinking block for 600ms, then the body paragraph with a blinking caret. A status line
below reports the state and the token count. Completion is announced in a dedicated live
region.

## Constraints

This is a zero-dependency, single-file standalone HTML component with no external requests.
It uses canonical theme tokens, token-based colors, and visible focus indicators. Under
`prefers-reduced-motion` the thinking animation and caret stop and the text renders whole.
Text remains paired with the canonical backgrounds for at least 4.5:1 contrast in the seven
themes and high contrast mode. The fixed container height is intentional: it is what makes
the no-shift guarantee measurable; a host that needs a growing container should use a
`min-height` variant and re-verify the shift budget.

## Porting notes

In React, keep the streamed text, token count, and phase (idle / thinking / streaming /
complete) in state; append one chunk per tick through a single updater. In Vue, use refs
for the text and a timer in mounted/unmounted hooks. In Next, run the stream in a client
component after hydration. Preserve the fixed-height container, the separate thinking
phase, the one-write-per-tick throttle, the reduced-motion whole-text path, and the
`__uiwStreamingText.start` API in each port.
