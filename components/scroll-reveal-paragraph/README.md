# scroll-reveal-paragraph

A scrollable reading stage that lights words progressively as they cross a reading line.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | hex color | #0b5fff |
| `--uiw-duration` | Duration | select | .2s/.35s/.6s | .35s |
| `--uiw-radius` | Radius | range | 0..24 step 1 (px) | 12px |
| `--uiw-text-muted` | Dim text | color | hex color | #4d5764 |

## Component

**scroll-reveal-paragraph** is a Pro `text-animations` component. It owns a scrollable stage with three meaningful paragraphs and uses progressive word spans to show reading progress. The lit state uses `--uiw-text` on `--uiw-bg`, with bold weight and emphasis; the dimmed state is transient enhancement styling, while the base HTML is fully lit.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Reading line and focus emphasis |
| `--uiw-bg` | Stage background |
| `--uiw-border` | Stage boundary |
| `--uiw-duration` | Word state softness |
| `--uiw-font` | System font |
| `--uiw-radius` | Stage radius |
| `--uiw-surface-2` | Scrollbar track |
| `--uiw-text` | Lit words |
| `--uiw-text-muted` | Transient dim words and notes |
| `--uiw-accent-2` | Secondary accent and keyboard focus indicator |
| `--uiw-surface` | Toolbar and control surface |

## Structure

The base paragraphs contain plain text and are fully readable without JavaScript. The enhancement wraps words in spans while retaining the original text in the accessibility tree, then selects one visual owner: native CSS scroll timelines give each word its own sequential percentage range, while unsupported browsers use IntersectionObserver and rAF scroll geometry to toggle lit classes. The reading line is decorative. Reduced motion skips dimming and leaves every word lit. There are no announcements. Native and fallback classes are mutually exclusive, so timeline animation cannot override fallback lit classes. The fallback forces every word lit within 1px of scroll end. Turning reduced motion off restores enhancement and reselects the supported path.

## Constraints

Zero-dependency single-file HTML, no external resources or React Bits patterns, no scroll hijacking or smooth scrolling, and lit copy uses `--uiw-text` on `--uiw-bg` with strong emphasis. The dim state is never the base content state.

## Porting notes

React/Vue can wrap words during mount or render a presentational word map while keeping one accessible text source. Subscribe to the component scroll container, batch geometry reads in rAF, and clean listeners on unmount. Next renders the plain paragraphs first and applies enhancement after hydration. Preserve reduced-motion and the owned scroll container.

GSAP is an optional enhancement when porting into an application that already supplies it; it is not bundled or requested by this zero-dependency demo. Preserve a single visual owner and the fully lit reduced-motion end state if replacing the native/fallback driver.
