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
| 03 Trust strip | Master of Code, Thoughtworks | "Clients & partners" title; stepping logo carousel with square pause/prev/next |
| 04 Intro | HatchWorks, Thoughtworks | dark band, eyebrow, two-tone headline, challenges-to-dependable-software figure (dashed AI extension on top; does not repeat the columns), numbered belief columns |
| 05 Work | MASK AI, WebPhase | split featured case; staggered gallery with blob and rotating badge |
| 06 Services | HatchWorks, Master of Code | dark bento cards with spotlight and gradient border; question-led cards; banner; engagement cards |
| 07 AI | Globant, Thoughtworks | glow; two-column pair (software we build / workflows you run); grey arrow panel; "three ways" columns |
| 08 Industries | Accenture, Globant | black band; spotlight panel with curtain reveal and "Explore" list; dark arrow panel |
| 09 Process | MASK AI, HatchWorks | numbered stepper on a line; phase cards with icon checklist; closing line with the ink "Discuss your project" button |
| 10 Why | Thoughtworks, WebPhase | centred head; result cards with base bar; list, registrations, photo |
| 12 Technology | Thoughtworks, Globant | centred head; logo carousel; grey panel of groups |
| 13 Insights | Thoughtworks, Master of Code | wide image-and-text cards, next card peeking, counter |
| 14 CTA | HatchWorks, WebPhase | dark card, aurora; button with email and phone in plain text; next steps; office columns; floating bar |

Retired on 2026-12-02 (unslop treatment, see `.unslop-anything/visits/`): the testimonial section (unconfirmed quote), the hero delivery dashboard (placeholder counts), then the LIS360 sample trace and a project board (replaced by three evergreen stage screens), the intro particle infinity (a simple layer stack instead), the trust-strip fact row, hand-drawn rings, slashed "Software / AI" wordmark panels, laurels, CTA tabs and the oversized CTA wordmark, the AI breadcrumb, the pulsing-dot eyebrows and the blue orb buttons.

## Motion system

- **Gate.** An inline head script adds `ux-js`, and adds `ux-motion` unless the visitor prefers reduced motion. Hidden "before" states exist only under `.ux-motion`. If the main script hasn't set `window.uxReady` within 2.5 s, `ux-motion` is removed, so content can never stay hidden.
- **Reveals.** `.ux-reveal` (plus the `--right` / `--scale` variants) fade and rise on the shared ease `cubic-bezier(.16,1,.3,1)`. `.ux-stagger` parents index their reveal children as `--i` (85 ms steps). After revealing, the script removes the reveal classes, so hover transitions on the same element are neither delayed nor overridden. `.is-seen` persists and keys inner entrance animations: section rules and case-visual bars.
- **Loops.** Floats, blobs, the rotating badge, auroras and glows live inside `.ux-loop` containers. An IntersectionObserver adds `.is-paused` while they're off-screen.
- **Scroll-linked.** The process stepper's `--p` (0→1) is computed in a rAF-throttled scroll listener, attached only while the stepper is in view.
- **Hero stages.** Three windows (prototype, code, HOMS360) pop in on load. After that, loops run only while the hero is on screen (`.ux-loop`): the design cursor, the marching prototype links, the caret and the deploy bar. The chart bars rise once. No JS beyond the shared parallax. Below 520px of width (container query on `.ux-hero__visual`) the stage gets taller and the windows stack with less overlap.
- **Reduced motion.** Durations collapse, loops stop, pulses are hidden, carousels start paused, and the stepper, and the intro figure is fully shown.

## JS features (`uexel-home.js`)

1. Stagger indices (`--i`)
2. Scroll reveals
3. Off-screen loop pausing
4. Count-up (`.ux-count`; keeps the final text exact)
5. Header:
   - scrolled state
   - hover/click dropdowns that avoid the hover-then-click toggle bug, and close when an item (an in-page section link) is chosen
   - Esc and focus-out handling
   - mobile drawer with scroll lock
6. Hero pointer parallax (fine pointer only)
7. Carousels (`[data-carousel]`), each with a cloned set for a seamless loop:
   - `[data-marquee]` (client logos, technologies): continuous right-to-left CSS loop (`--dur` = items × seconds), stops on hover/focus, paused off-screen by `.ux-loop`; static and scrollable under reduced motion
   - otherwise (insights): steps 1 s ease with pause/prev/next, arrow keys and a counter; pauses on hover/focus/off-screen
8. Cursor spotlight on `.ux-spot` cards (`--mx` / `--my`)
9. Industries spotlight (`[data-spotlight]`): hover, click or focus on a row button swaps the panel with a curtain reveal; `aria-pressed` follows the active row
10. Process stepper (scroll-linked line, active and current steps)
11. Floating "right fit" bar: shows after the hero, hides near the contact section and footer, dismissed per session (`sessionStorage`, wrapped in try/catch)
12. Footer year

## Responsive

The stylesheet is desktop-first, with breakpoints at 1180, 1024 (burger nav, stacked heroes and split rows, vertical stepper), 760 (single column; gallery, service cards, engagement cards and process phases become swipe rows) and 420. The interface mockups scale with container-query units (`cqw`) on their own wrappers, so they keep their proportions at any width.

## Verification used during the build

Headless Chromium (Playwright) was used to check:
- no horizontal overflow at 390 / 834 / 1024 / 1280 / 1440 px
- no console errors
- functional checks: logo and insights carousels (next, previous wrap, pause), particle canvas painting, industries spotlight, stepper progress, exact count-up results, CTA tabs (click, arrow keys, glider), floating bar (show, hide at contact, dismiss), header menu and Esc
- reduced motion: no hidden content, carousels paused, stepper fully lit
- JavaScript disabled: content visible, both CTA panels shown, carousels scrollable, floating bar hidden

Re-checked after the 2026-12-02 treatment: no overflow and no console errors at 375 / 768 / 1280 / 1920 and 200% zoom; focus visible on all tab stops; no solid-background contrast failures; reduced motion shows the hero trace fully lit; with JavaScript off the contact card, email and phone are visible and the floating bar stays hidden.
