# glass-keys-grid

Six tactile glass destination keys with exclusive toggle selection.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Selected key | color | CSS color | #0b5fff |
| `--uiw-blur` | Glass blur | range | 0–24px | 16px |
| `--uiw-radius` | Key rounding | range | 8–24px | 12px |
| `--uiw-duration` | Motion preset | select | .18s/.35s/.6s | .35s |

## Component

glass-keys-grid: Six tactile glass destination keys with exclusive toggle selection. Category: `cards-containers`. Original implementation, Apache-2.0; no competitor code.

## Design tokens

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Primary ornament and selection border |
| `--uiw-accent-2` | Focus ring |
| `--uiw-bg` | Page and opaque text backing |
| `--uiw-blur` | Glass backdrop blur |
| `--uiw-border` | Control and face edges |
| `--uiw-duration` | Motion duration preset |
| `--uiw-font` | System font stack |
| `--uiw-radius` | Control or cube rounding |
| `--uiw-surface` | Opaque content backing and glass base |
| `--uiw-surface-2` | Secondary decorative surface |
| `--uiw-text` | Readable foreground |

## Structure

A 3×2 group contains six native aria-pressed buttons. Each fixed hit box holds a decorative translucent skin, highlight and bounded ripple, behind an opaque icon/label. Press sinks the skin and label 3px inside the fixed button; release rebounds to −1px then zero. Highlight shifts by transform; gradient is not repainted per frame. Native Space/Enter clicks select one destination, as do pointer clicks. The committed selection is retained while another key is pressed or canceled, and its announcement waits until release and all current effects have settled plus the required extra frame. Reduced motion retains the 3px visual sink but removes ripple/rebound. Reduced transparency makes keys solid and suppresses blur, highlight and ripple/rebound effects while retaining the CSS sink. Per-frame media guards cancel finite effects even without a media change event. A single gesture has one ripple and two rebound animations; concurrent releases can overlap (three keys can produce seven active effects). There are no perpetual loops or entry animations.

The sticky theme toolbar offers seven palettes and high contrast. A single permanently rendered visually hidden live region announces the committed selection with version-based stale-write rejection. Text uses opaque surface backing. Hover retains geometry; focus has a visible outline. Disabled buttons cannot activate. There are no entrance animations.

## Constraints

Zero dependencies; standalone single HTML file under 30 KB; no external resources, WebGL, GSAP, or React Bits patterns. Canonical tokens are embedded verbatim. Text uses token pairs with contrast ≥4.5:1 across seven themes and high contrast; rendered pixel and hit-testing audits remain browser-stage checks. Motion uses transform/opacity. Decorative layers ignore pointer events. The parameter interface accepts digit-bearing token names.

## Porting notes

React: keep state and animation handles in refs, attach listeners in an effect and cancel frames/animations and disconnect observers on cleanup. Vue: map selection to refs and install/remove listeners in mounted/unmounted hooks. Next: use a client component for browser APIs and initialize motion after hydration. Preserve the real DOM controls, ordered-list semantics where present, media-query fallbacks, and separate live region. Map `uiw-theme`, `uiw-contrast`, and `uiw-vars` messages to root data attributes and CSS custom properties. Use addEventListener for all native event registration; retain stale-announcement invalidation when updating state.
