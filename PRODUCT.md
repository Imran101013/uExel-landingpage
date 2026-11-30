# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

The reference build is a static page: `index.html` plus `assets/css/uexel-home.css`, `assets/js/uexel-home.js` and `assets/img/`. There's no framework and no build step. Fonts come from Google Fonts; everything else is local, including the tech logos (devicon 2.16.0 SVGs).

The production target is **WordPress + Astra Free + Elementor Free**. `elementor/` holds the build guide, paste-ready HTML-widget snippets and a small `uexel-home` plugin. `tools/extract-snippets.mjs` regenerates both from `index.html`. GitHub Pages deploys the repo root as a preview.

## Users

Prospective B2B clients (startups, enterprises, public sector) evaluating uExel as a software engineering partner. Healthcare organisations are the lead vertical.

## Product Purpose

uExel (founded 2011, Islamabad and Gilgit-Baltistan) is a software development and IT consulting company. It builds custom software, enterprise platforms (ERP, Odoo), web, mobile and desktop applications, and healthcare systems, and integrates AI where it has a genuine job to do.

## Positioning

An experienced software engineering company that integrates AI into the software, workflows and data clients already rely on. It is **not** an AI-only agency: engineering stays central, and AI extends it. Healthcare IT, including uExel's own LIS360 and HOMS360 products, is the lead specialty.

## Operating Context

A single marketing homepage (no other pages are in scope). The section flow is:

1. Header (mega menu)
2. Hero
3. Clients & partners strip with a logo carousel
4. Intro, "Engineering first" (dark)
5. Selected work: LIS360 featured; HOMS360, HMS360 and Odoo in a staggered gallery
6. Services (dark): six question-led cards, a discovery banner and engagement models
7. AI across capabilities: established service vs AI extension
8. Industries (black): spotlight panel with a list of six industries, then industry solutions
9. Process: seven-step stepper on a scroll-linked line, then three phase cards
10. Why uExel: stats, reasons, affiliations, offices
11. Testimonial (dark)
12. Technology
13. Insights
14. Final CTA with tabs (start a project / contact details) and a floating CTA bar
15. Footer

The primary action is **Discuss your project**, which currently opens `mailto:info@uexel.com`.

## Brand Commitments

- **Name:** "uExel" in running copy. The logo is a white serif "u" in a blue square, then "Exel" in black, with the tagline "Executing ideas".
- **Type:** Poppins 600 sentence-case headings with exactly one Instrument Serif italic accent word in signal blue (`#096dd9`).
- **Palette:** white/cloud/mist ground, ink `#0a0d11`, navy `#0a2e49`/`#0d3a5c` showcase surfaces, dark bands `#070d16` (intro, services, testimonials) and one black band `#050608` (industries). DESIGN.md has the full system.
- **Visual references** for section grammar (user plan, 2026-11-27): Thoughtworks, Master of Code, HatchWorks, MASK AI, WebPhase, Globant and Accenture, two per section; ARCHITECTURE.md lists which section follows which. Layouts and motion are rebuilt in uExel's own type, colours, copy and assets; nothing is copied from those sites.

## Evidence on Hand (verified 2026-11-27 against uexel.com)

**Used, because it is consistent across the homepage and About page:**
- Founded 2011, 14+ years
- 120+ IT professionals
- 1,100+ delivered projects
- 50+ domains (About only, not contradicted)

**uExel's own work:**
- LIS360 lab information system
- HOMS360 hospital management system
- HMS360 hotel management system
- Official Odoo partner in Pakistan
- SDA Technology Hub (education and social impact)

**Contact details:**
- info@uexel.com and +92 319 4933426
- Office #02, 2nd Floor, Building 140, I&T Center G-9/1, Islamabad
- SDA Technology Hub, Princeabad, Danyore, Gilgit
- Social: Facebook, Instagram, YouTube, LinkedIn (company page 1829609), X

**Not used (user decision 2026-11-27):**
- The case studies listed on uexel.com's ERP and Healthcare pages. Their titles match Innowise's published case studies word for word.
- Contradictory figures: 93% vs 100% recurring customers; 600+/800+/1,600+ developers; customer and country counts; 5,000+ clients; 6,000+ projects.

**Needs client confirmation:**
- The one testimonial (Dr. Udo Richter, Director, Uconnect). It's published on uexel.com, but the same quote appears there under five company names.
- Logo permissions.
- Which ISO standard is held.

**No blog exists yet.** The Insights cards link to guide content on existing uexel.com pages and use those pages' own headings.

All interface visuals (hero, case studies) are illustrative and are labelled "Illustrative interface" or "Representative interface".

## Product Principles

1. Engineering first; AI where it earns its place. Never present uExel as AI-only, and never put an AI claim on a service where it doesn't genuinely apply.
2. Always separate **established services** (delivered today) from **AI extensions** (opportunities).
3. Healthcare is the lead specialty, but the page serves every audience. Don't narrow it to healthcare only.
4. Never fabricate stats, clients, testimonials, article titles, dates or project results. If a fact is missing, flag the gap; label anything illustrative.
5. Everything must be buildable with Elementor Free and free plugins. Prefer native widgets; reserve HTML widgets for visuals and motion graphics.

## Accessibility & Inclusion

Target WCAG 2.2 AA in practice:
- body text contrast ≥ 7:1, accent text ≥ 4.6:1
- keyboard-operable menu, drawer and tabs, with visible focus
- semantic heading order and a skip link
- full `prefers-reduced-motion` support
- content stays visible without JS
