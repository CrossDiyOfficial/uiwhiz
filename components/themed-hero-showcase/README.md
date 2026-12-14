# themed-hero-showcase

A SaaS hero with a landed glass navbar, spring headline, magnetic primary action, and token-colored beams.

## Parameters

| Var | Label | Type | Range/Options | Default |
| --- | --- | --- | --- | --- |
| `--uiw-accent` | Accent | color | CSS color | #0b5fff |
| `--uiw-blur` | Glass blur | range | 0–32px, step 1 | 16px |
| `--uiw-radius-lg` | Corner radius | range | 8–36px, step 1 | 20px |
| `--uiw-duration` | Duration | select | .2s, .35s, .6s | .35s |

Parameters are sent through `uiw-vars`; themes through `uiw-theme`, and high contrast through `uiw-contrast`. The seven-button sticky demo toolbar is the shared reskin surface. Values shown above match the header and JSON schema. Color defaults describe the native palette; changing the theme retains its own token values until an explicit override is supplied.

## Reuse map

The following source files were opened and their actual markup, rules and logic transplanted. Composition changes are explicit.

| Source slug | What was transplanted | What was adapted for composition |
| --- | --- | --- |
| [scroll-morph-navbar](../scroll-morph-navbar/index.html) | 52% surface glass pill, opaque link patches, brand/links/menu/CTA structure, focus styles, openMenu, Escape and breakpoint handlers | Landed pill is the permanent state; mobile links open in document flow, avoiding overlap with hero actions. |
| [collapsible-glass-sidebar](../collapsible-glass-sidebar/index.html) | Held-link pointer set and deferred collapse pattern; mobile link hit area and hover surface | Applied to the topbar links only; no sidebar is imported. Event properties converted to addEventListener. |
| [split-spring-headline](../split-spring-headline/index.html) | Word/grapheme splitting, ARIA labeling, per-character rise/rotation/overshoot WAAPI keyframes, duration scaling and reduced-motion plain text | SaaS headline copy; entrance runs once and on motion-preference changes, with offscreen/hidden pausing. |
| [magnetic-cta-button](../magnetic-cta-button/index.html) | Magnet zone/button/span markup, bounded 10px attraction, spring/damping solver, counter-translated label, pointer/focus/reduced-motion reset | One primary instance; held pointer freezes motion, offscreen/hidden gates stop work; click response uses the shared hidden live region. |
| [background-beams-hero](../background-beams-hero/index.html) | Four SVG paths, token gradient, dash travel keyframes, lighting/cone layers and reduced-motion static cones | One parent group animates the four paths together to meet the animation budget; opaque bg-backed copy and details protect text contrast. |

## Component

Name: `themed-hero-showcase`. Category: `theme-showcases`. Tier: Pro. Subclass: block. Purpose: A SaaS hero with a landed glass navbar, spring headline, magnetic primary action, and token-colored beams.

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
| `--uiw-font` | System font stack. |
| `--uiw-radius` | Control and input corner radius. |
| `--uiw-radius-lg` | Block, panel and material corner radius. |
| `--uiw-shadow` | Composite elevation shadow; canonical default remains intact. |
| `--uiw-surface` | Opaque readable surfaces and the base of translucent material. |
| `--uiw-surface-2` | Hover and backdrop-pattern surface. |
| `--uiw-text` | Primary text and high-contrast outlines. |
| `--uiw-text-muted` | Secondary copy on backed page surfaces. |

## Structure

The sticky demo toolbar is the only theme switcher. Main contains the patterned hero, landed glass navigation, two presentation-only lighting layers, an opaque copy panel, dual actions, and three feature summaries. Navigation links use ordinary anchors; mobile Menu toggles a normal-flow link list and Escape closes it and returns focus. Collapse is deferred while a link pointer is held.

The headline uses an accessible complete label and hidden grapheme spans. Each character rises from its own position with the source overshoot. The primary button attracts a mouse pointer by at most 10px and springs home. Its label counter-translates by 35%. Touch does not attract; a held pointer freezes the button until release. Keyboard focus resets the transform. The secondary action and small nav CTA update a plain preview message; the single permanently rendered hidden live region announces only after finite animations settle plus one frame, and discards superseded writes.

Hover/active/focus treatments retain token borders, surface fills, and visible rings. Buttons are always usable; there is no disabled workflow. Reduced motion yields plain headline text, stationary CTA, and static light cones. Reduced transparency makes the navbar solid and removes backdrop blur. Navigation never enters or morphs; headline entrances finish. One continuous beam-group animation runs, with at most one additional interaction-driven magnetic spring loop. Offscreen/hidden state pauses beams and headline animations and stops the spring.

## Constraints

Zero dependencies; one self-contained HTML file, at most 60 KB; no external resources, assets, network calls, WebGL or React Bits patterns. All colors consume canonical tokens. Preserve text contrast ≥4.5:1 in all seven themes and high contrast by keeping text on opaque surface/bg patches; data colors never carry meaning alone. Arbitrary user color overrides need their own contrast review. Icons are inline SVG; decoration is aria-hidden, ignores pointer events and stays behind controls. Keep keyboard focus visible and retain the motion/transparency fallbacks. The local validator and deterministic DOM checks do not certify browser pixels or hit testing; those remain the browser audit's responsibility.

## Porting notes

Map Menu state and preview message/count to framework state; retain the source spring values in refs, with pointer and focus listeners installed in an effect. Keep only one magnetic instance. Clean up IntersectionObservers, media listeners, rAFs and WAAPI animations on unmount. In Vue use mounted/unmounted hooks; in Next mark the interactive shell as a client component. Render the complete heading on the server, then split after mount.
