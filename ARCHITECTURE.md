---
name: uExel Homepage
description: How the AI-integrated uExel homepage is built — files, CSS layers, motion system, JS behaviours, and the WordPress/Elementor Free pipeline.
---

# uExel homepage — architecture

## Files

| Path | Role |
|---|---|
| `index.html` | The homepage: 15 sections in order, with an inline SVG icon sprite at the top of `<body>`. Comment banners mark each section, the reference sites it follows and its Elementor build notes. `<!-- ux-snippet:NAME -->` markers delimit blocks that become Elementor HTML widgets. |
| `assets/css/uexel-home.css` | All styles. Numbered banners in page order: `00 Tokens` → `01 Base` → `02 Primitives` → `03 Motion` → `04–05` header and hero → `05b Shared patterns` → `06–17` one per section → `18` footer → `18b Elementor compatibility` → `19 Responsive` → `20 Reduced motion`. Every selector is prefixed `ux-`; resets use `:where()`, so they have zero specificity. |
| `assets/js/uexel-home.js` | One IIFE with fifteen numbered features (below). It looks up elements by class and does nothing if they're absent, so the same file runs on the static page and inside Elementor. |
| `assets/img/` | WebP logos (optimised from the originals in `logos/` and `uexel-logo.png`), local devicon SVGs in `tech/`, and `photos/code-screen.webp` (from the repo's `Hero-bg-2.jpg`). |
| `elementor/BUILD-GUIDE.md` | The section-by-section Elementor Free recipe, setup, performance and accessibility notes, and content-verification items. |
| `elementor/snippets/` | Generated. One file per `ux-snippet` marker (18). |
| `elementor/wp-plugin/uexel-home/` | `uexel-home.php` is hand-written. The CSS, JS, sprite, header and `img/` are generated copies. |
| `tools/extract-snippets.mjs` | Node 18+, no dependencies. Regenerates the snippets and assembles the plugin folder. `--base=URL` rewrites image paths. |

The legacy root files (`Hero-bg*.jpg`, `Services-*.jpg`, `logos/`, `uexel-logo.png`) are no longer referenced by the page.

## Section design references

The header, hero and footer are uExel's own. Sections 03–14 follow the layout and motion of the reference sites listed in each section's comment banner, rebuilt in uExel's type, colours, copy and assets:

| Section | References | Signature elements |
|---|---|---|
| 03 Trust strip | Master of Code, Thoughtworks | "Trusted by" fact row; stepping logo carousel with square pause/prev/next |
| 04 Intro | HatchWorks, Thoughtworks | dark band, pulsing-dot eyebrow, two-tone headline, particle infinity, numbered belief columns |
| 05 Work | MASK AI, WebPhase | split featured case; hand-drawn ring; staggered gallery with blob and rotating badge |
| 06 Services | HatchWorks, Master of Code | dark bento cards with spotlight and gradient border; question-led cards; banner; engagement cards |
| 07 AI | Globant, Thoughtworks | gradient wordmark and glow; 50/50 slashed-wordmark rows; grey arrow panel; "three ways" columns |
| 08 Industries | Accenture, Globant | black band; spotlight panel with curtain reveal and "Explore" list; dark arrow panel |
| 09 Process | MASK AI, HatchWorks | numbered stepper on a line; phase cards with icon checklist; two-tone closing line with orb button |
| 10 Why | Thoughtworks, WebPhase | centred head; result cards with base bar; uppercase list, laurels, photo |
| 11 Testimonials | Master of Code, HatchWorks | feature card + highlighted quote card per slide |
| 12 Technology | Thoughtworks, Globant | centred head; logo carousel; grey panel of groups |
| 13 Insights | Thoughtworks, Master of Code | wide image-and-text cards, next card peeking, counter |
| 14 CTA | HatchWorks, WebPhase | dark card, aurora, tab glider; pill-labelled contact columns; oversized wordmark; floating bar |

## Motion system

- **Gate.** An inline head script adds `ux-js`, and adds `ux-motion` unless the visitor prefers reduced motion. Hidden "before" states exist only under `.ux-motion`. If the main script hasn't set `window.uxReady` within 2.5 s, `ux-motion` is removed, so content can never stay hidden.
- **Reveals.** `.ux-reveal` (plus the `--right` / `--scale` variants) fade and rise on the shared ease `cubic-bezier(.16,1,.3,1)`. `.ux-stagger` parents index their reveal children as `--i` (85 ms steps). After revealing, the script removes the reveal classes, so hover transitions on the same element are neither delayed nor overridden. `.is-seen` persists and keys inner entrance animations: hand-drawn rings, section rules, wordmark slashes, laurels, case-visual bars, the CTA wordmark letters.
- **Loops.** Floats, comets, circuit pulses, orbs, blobs, the rotating badge, auroras and glows live inside `.ux-loop` containers. An IntersectionObserver adds `.is-paused` while they're off-screen.
- **Scroll-linked.** The process stepper's `--p` (0→1) is computed in a rAF-throttled scroll listener, attached only while the stepper is in view.
- **Reduced motion.** Durations collapse, loops stop, comets and pulses are hidden, carousels start paused, the particle canvas draws one still frame and the stepper is fully lit.

## JS features (`uexel-home.js`)

1. Stagger indices (`--i`)
2. Scroll reveals
3. Off-screen loop pausing
4. Count-up (`.ux-count`; keeps the final text exact)
5. Header:
   - scrolled state
   - hover/click dropdowns that avoid the hover-then-click toggle bug
   - Esc and focus-out handling
   - mobile drawer with scroll lock
6. Hero pointer parallax (fine pointer only)
7. Stepping carousels (`[data-carousel]`): cloned set for a seamless loop, 1 s ease, pause/prev/next, arrow keys, counter, pause on hover/focus/off-screen
8. Intro particle infinity (canvas, DPR-aware, paused off-screen)
9. Cursor spotlight on `.ux-spot` cards (`--mx` / `--my`)
10. Industries spotlight (`[data-spotlight]`): hover/focus swaps the panel with a curtain reveal
11. Process stepper (scroll-linked line, active and current steps)
12. Testimonial slider (controls and autoplay only when there are 2+ slides)
13. CTA tabs: ARIA tabs with a sliding glider and animated panel height
14. Floating "right fit" bar: shows after the hero, hides near the contact section and footer, dismissed per session (`sessionStorage`, wrapped in try/catch)
15. Footer year

## Responsive

The stylesheet is desktop-first, with breakpoints at 1180, 1024 (burger nav, stacked heroes and split rows, vertical stepper), 760 (single column; gallery, service cards, engagement cards and process phases become swipe rows) and 420. The interface mockups scale with container-query units (`cqw`) on their own wrappers, so they keep their proportions at any width.

## Verification used during the build

Headless Chromium (Playwright) was used to check:
- no horizontal overflow at 390 / 834 / 1024 / 1280 / 1440 px
- no console errors
- functional checks: logo and insights carousels (next, previous wrap, pause), particle canvas painting, industries spotlight, stepper progress, exact count-up results, CTA tabs (click, arrow keys, glider), floating bar (show, hide at contact, dismiss), header menu and Esc
- reduced motion: no hidden content, carousels paused, stepper fully lit
- JavaScript disabled: content visible, both CTA panels shown, carousels scrollable, floating bar hidden
