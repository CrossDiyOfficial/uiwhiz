# themed-glass-auth-card

A demo-only login/register section with an edge-lit glass card, floating labels, password visibility, and a simulated morphing submit flow.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | CSS color | #0b5fff |
| `--uiw-blur` | Glass blur | range | 0–32px, step 1 | 16px |
| `--uiw-radius-lg` | Corner radius | range | 12–36px, step 1 | 20px |
| `--uiw-shadow` | Shadow color | color | CSS color (shadow adapter) | #000000 |

Parameters are sent through `uiw-vars`; themes through `uiw-theme`, and high contrast through `uiw-contrast`. The seven-button sticky demo toolbar is the shared reskin surface. Values shown above match the header and JSON schema. Color defaults describe the native palette; changing the theme retains its own token values until an explicit override is supplied.

## Reuse map

The following source files were opened and their actual markup, rules and logic transplanted. Composition changes are explicit.

| Source slug | What was transplanted | What was adapted for composition |
| --- | --- | --- |
| [floating-glow-input](../floating-glow-input/index.html) | Field/input/adjacent-label/glow markup, placeholder/focus floating rules, focus glow bar, aria-invalid and source ±5px shake keyframes | Email/password plus a register-only name instance. The password wrapper carries the border and glow around a flex input and sibling 44×44 visibility button separated by 8px; the input has no overlapping toggle or reserved 64px text padding. The focus bar sits just below the input edge and behind the live field; the shake runs on an aria-hidden error frame behind stationary inputs; a text-colored outline reinforces the error frame. Visible errors are plain text, announced through one shared region. |
| [morph-submit-button](../morph-submit-button/index.html) | Idle/loading/success/error state names, 190→145px shape morph, spinner and success/error SVG paths, duration-scaled path draw, 1600ms simulation and 2000ms reset | A stationary 210×64px button contains the animated skin; Native disabled plus aria-disabled and a guarded handler preserve the source lock through idle settling and one additional frame. The 2000ms result hold starts only after the settled result announcement is written. Real form validation chooses outcome; versioned settle/frame announcements replace the source visible result live region. |
| [liquid-glass-card](../liquid-glass-card/index.html) | Pointer radial edge, 52% translucent glass/content, shadow, refraction SVG turbulence/displacement filter, hover refraction and solid RT fallback | Glass skin and refraction sit below live controls; opaque form copy protects contrast. Parent supplies pointer variables to its separate skin. Reduced motion retains static hover refraction scale 1.04 / opacity .85 with no animations or transitions. |
| [liquid-glass-modal](../liquid-glass-modal/index.html) | Striped token backdrop, opaque dialog-copy scrim, arrive translation/scale/easing and RT solidification | A nonmodal auth section; arrival affects only the decorative glass skin, with fresh per-frame RM/RT checks. No dialog/focus-trap logic is imported. |
| [animated-bento-grid](../animated-bento-grid/index.html) | shadowColor adapter promoting CSS color overrides to a full shadow string | Used by uiw-vars-updated; the unoverridden theme shadow remains verbatim and complete shadow values pass through. |
| [collapsible-glass-sidebar](../collapsible-glass-sidebar/index.html) | Held-pointer Set and delayed mutation release pattern | Extended to form mode changes and simulated completions so tap targets remain stationary until pointer release. |

## Component

Name: `themed-glass-auth-card`. Category: `theme-showcases`. Tier: Pro. Subclass: block. Purpose: A demo-only login/register section with an edge-lit glass card, floating labels, password visibility, and a simulated morphing submit flow.

## Design tokens

Canonical `site/assets/tokens.css` is embedded verbatim. The table covers every consumed `--uiw-*` token, including tokens outside the parameter interface.

| Token | Semantics |
| --- | --- |
| `--uiw-accent` | Primary highlights, focus treatments and data ink. |
| `--uiw-accent-2` | Secondary highlight, high-visibility focus outline and redundant status color. |
| `--uiw-bg` | Page background and backed hero copy. |
| `--uiw-blur` | Backdrop and lighting blur amount. |
| `--uiw-border` | Surface, input and toolbar boundaries. |
| `--uiw-duration` | Animation and transition timing base. |
| `--uiw-easing` | Shared transition easing. |
| `--uiw-error` | Error or incident status color. |
| `--uiw-font` | System font stack. |
| `--uiw-radius` | Control and input corner radius. |
| `--uiw-radius-lg` | Block, panel and material corner radius. |
| `--uiw-shadow` | Composite elevation shadow; canonical default remains intact. |
| `--uiw-success` | Success or operational status color. |
| `--uiw-surface` | Opaque readable surfaces and the base of translucent material. |
| `--uiw-surface-2` | Hover and backdrop-pattern surface. |
| `--uiw-text` | Primary text and high-contrast outlines. |
| `--uiw-text-muted` | Secondary copy on backed page surfaces. |

## Structure

The patterned main section contains a glass skin and SVG refraction behind the stationary auth card content. An opaque copy panel holds the Login/Register button group, heading, demo boundary, form, provider buttons and footer mode switch. Register shows and enables the full-name field and changes password autocomplete and submit copy. Hidden name input is disabled in Login. Email and password retain the source adjacent-label floating mechanism. The password button exposes aria-pressed, changes its accessible name between Show/Hide password, and swaps inline eye icons.

This is demo-only authentication: no network, persistence, provider contact, or real account access/creation. Invalid email, password shorter than eight characters, or missing registration name produces Error after the simulated loading interval. Offending fields receive aria-invalid, visible errors, a token error border and a high-contrast shaking frame; valid input produces Success. The source button skin narrows during Loading and the ring rotates, then becomes a check or cross. The actual hit target never shrinks. From Loading through the result hold, the submit button is disabled, aria-disabled is true, and duplicate submits are ignored, matching the source lock through idle settling and one additional frame. Editing, switching modes or choosing a provider cancels pending results and restores the idle button. The idle reset starts two seconds after the result announcement pipeline completes, whether the settled text is written or dropped. If the tab is hidden or the main section scrolls away during settling, the result announcement is dropped and never replayed, but its reset hold still starts. On return to visibility, an overdue hold finishes promptly; otherwise only the remaining hold time is scheduled. Browser suspension can defer timers/frames until return. The button stays locked through idle settling and one additional frame before enabling. Provider buttons only show a local demo message.

All handlers use addEventListener. State mutations affecting layout or submit appearance are deferred while any pointer is held inside the card. Password toggling only changes type/icons. Live controls are not clipped or entrance-transformed. The single rendered sr-only live region is outside the form; finite animation settling (including paused unfinished entrances) plus an additional frame precede every write, and version tokens discard stale mode/submission announcements. Visible result/errors are ordinary elements.

Hover tracks the source glass edge and refraction; focus and active states preserve token rings/inset borders. Reduced motion removes field shake, morph transitions, spinner rotation and glass arrival, leaving full functionality. Reduced transparency solidifies card, glass skin and content with var(--uiw-surface), removes backdrop-filter, hides refraction and makes submit state surfaces opaque. The entrance rAF reads RM and RT freshly every frame and cancels immediately when either becomes true. Offscreen/hidden state pauses arrival and spinner. There is one conditional continuous animation, the loading spinner; arrival, shake and result drawing are finite.

The settled liquidGL downgrade is intentional: v3.0.0 is 297,144 bytes and exceeds the 60 KB single-file cap. This block uses CSS backdrop-filter plus the source inline SVG edge filter; it does not implement optical refraction of arbitrary live page content. A --uiw-shadow color override is validated with CSS.supports and promoted to a full shadow, while a complete shadow string and the default theme shadow pass through unchanged.

## Constraints

Zero dependencies; one self-contained HTML file, at most 60 KB; no external resources, assets, network calls, WebGL or React Bits patterns. All colors consume canonical tokens. Preserve text contrast ≥4.5:1 in all seven themes and high contrast by keeping text on opaque surface/bg patches; data colors never carry meaning alone. Arbitrary user color overrides need their own contrast review. Icons are inline SVG; decoration is aria-hidden, ignores pointer events and stays behind controls. Keep keyboard focus visible and retain the motion/transparency fallbacks. The local validator and deterministic DOM checks do not certify browser pixels or hit testing; those remain the browser audit's responsibility.

## Porting notes

Map mode, field values/errors, visibility and submit state to React/Vue state; keep operation/version counters, held-pointer set, timers and entrance handles in refs. Bind form submit and input events explicitly, preserve stable input IDs, and keep the one hidden live region mounted outside replaceable form content. In Next use a client component for behavior with server-rendered initial login markup. Cancel observers/listeners/timers/rAFs/animations on unmount. Real authentication requires a separate application integration; these provider buttons and timers intentionally simulate only.
