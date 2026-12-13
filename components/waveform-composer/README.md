# waveform-composer

A command composer that turns simulated voice input into a transcript.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Bars and send color | color | CSS color | #0b5fff |
| `--uiw-accent-2` | Mic active color | color | CSS color | #7c3aed |
| `--uiw-radius` | Composer rounding | range | 8–28px, step 1 | 12px |
| `--uiw-duration` | State speed | select | .2s/.35s/.6s | .35s |

## Component

**waveform-composer** — Pro `agent-interface` command input. Original in-house implementation; 形态为我方原创实现; 形态为我方原创实现; the waveform form is an in-house design, with BoardUI Composer as a category-level reference only.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Wave bars and send accent |
| `--uiw-accent-2` | Active mic accent |
| `--uiw-bg` | Page background |
| `--uiw-border` | Bar and input boundaries |
| `--uiw-duration` | State timing preset |
| `--uiw-font` | System font |
| `--uiw-radius` | Composer and controls |
| `--uiw-radius-lg` | Card corners |
| `--uiw-shadow` | Card elevation |
| `--uiw-surface` | Input and waveform backing |
| `--uiw-surface-2` | Composer backing |
| `--uiw-success` | Sent confirmation |
| `--uiw-text` | Input and labels |
| `--uiw-text-muted` | Supporting state copy |
| `--uiw-toolbar-height` | Sticky toolbar height for scroll offset (0px when no toolbar) |

## Structure

The native input remains visible in all states. The separate waveform zone sits between it and the mic button, so the Canvas never covers editable text or live controls. Mic is an `aria-pressed` toggle: it starts and cancels simulated voice mode. Voice input remains read-only through the complete transcript landing, then types “Summarize today's agent runs”; the voice input is simulated and never reads a microphone. Send is a real form submit and collapses the bars to a flat line with one traveling pulse before showing Sent; the settled Text/Sent state repaints a clean flat line. On narrow or enlarged-text layouts, controls stack within the viewport, the command input keeps scroll space below the sticky toolbar, and the card sizes from available content width. The selected duration controls voice timing, transcript/bar settlement speed, and the drawn waveform phase rate. Reduced motion uses one static bar frame and lands the whole transcript immediately, including when enabled during transcription.

## Constraints

Zero-dependency single-file HTML, under 30 KB, no external resources or React Bits patterns. Canvas bars are decorative and capped at 32/48. Text uses opaque token surfaces at ≥4.5:1.

## Porting notes

React/Vue map `state`, transcript text and timer handles to component state, preserving the native form submit and input `readOnly` boundary. Next initializes Canvas and media observers in a client boundary. Cancel timers, frames and observers on unmount, retain the permanent live region and version guard, and keep the simulated voice copy explicit.