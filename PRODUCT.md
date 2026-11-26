# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Existing codebase: a single self-contained static HTML file (`index.html`) with inline `<style>` and `<script>`, no framework, no build step, no backend. Fonts load from Google Fonts and tech-stack icons from the devicon CDN; everything else is local (`uexel-logo.png`, `logos/`).

## Users

Prospective B2B clients evaluating uExel as a software development partner. Healthcare IT is the primary specialty and focus; startups and enterprises across other domains (software development, AI & automation) are also served, but healthcare is the lead vertical.

## Product Purpose

uExel is a software consulting and product engineering partner. It builds web, mobile, and AI-powered products for clients, with particular depth in healthcare software (compliant infrastructure, lab information systems, EHR integrations) alongside general software development and AI/automation work for startups and enterprises.

## Positioning

Ships fast without sacrificing reliability ("ships fast without breaking things"), paired with healthcare-specific regulatory/compliance depth (HIPAA compliance, EHR integrations, lab information systems) that a generalist dev shop would not credibly claim.

## Operating Context

A marketing landing page. A prospective client arrives (search, referral, or direct) and lands on the hero: the rotating headline, the three-point value strip, and the illustrative delivery console. They pass the partner logos, then "About uExel" / "Why choose uExel", "Case studies", "What we build" (services), "Our expertise" (Healthcare IT and Applied AI), "We work with" (Startups / Enterprises / Governments & NGOs tabs), the "What we believe" quote, "Our process", "The journey" (stats, history and credentials), "Engineering stack", and "Featured insights". From there they book a call through the "Book a Call" buttons (header, hero, services, footer) or the closing contact card.

## Capabilities and Constraints

**This is a prototype, not a live functional website** (explicitly confirmed by the user). Concretely:
- There is no contact form. The closing contact card's buttons are `mailto:info@uexel.com` links, and the other "Book a Call" buttons scroll to that card.
- Header and mobile nav links point to real sections on the page. These links are still placeholders (`#`): "View All Projects", "Read the case study", the case-study card links, insight "Read more", footer FAQ / Careers / Privacy Policy, and all social links.
- The hero's "Delivery console" card is synthetic demonstration content (example pipeline rows, "Weekly demo shipped" toast), labeled "Illustrative workflow" on the card.

Future design work on this page should default to **UI/visual enhancement** (layout, typography, color, spacing, contrast, motion, composition) rather than treating the above as bugs to fix, unless the user explicitly asks for functional/content work.

## Brand Commitments

- Name: "uExel". The logo (`uexel-logo.png`) sets a white serif "u" in a blue square followed by "Exel" in black, with the tagline "Executing ideas …" in blue.
- Visual reference: layout and visual grammar follow mask-ai.co (user decision, 2026-11-26), rendered in uExel's own palette. DESIGN.md holds the full system.
- Type pairing: "Poppins" (600, sentence case) for headings and body, plus "Instrument Serif" italic for a single accent word per heading.
- Palette: white and cloud (`#f5f8fc`) ground, near-black ink (`#0a0d11`), signal-blue accent (`#096dd9`, with `#1d4ed8` / `#1e40af` for button hover and press), navy (`#0d3a5c`, `#0a2e49`) reserved for the showcase surfaces (Healthcare IT panel, contact card), and the frost/sky tints (`#cee2f7`, `#dae9f9`).
- Rotating hero word: "We engineer ideas into impact. / growth. / value. / reality.", with the cycling word set in blue Instrument Serif italic (no particle canvas).

## Evidence on Hand

**No real proof content exists yet. The items below are placeholder or unverified content and must not be treated as verified facts, or used as a basis for inventing similar "real-sounding" claims:**
- Company stats ("14+ years", "120+ IT professionals", "93% recurring customers", "1100+ successful projects"). These are explicitly confirmed placeholders, now shown in "The journey".
- Case studies ("Healthcare Platform Modernization", "Clinical & Compliance Document Manager", "VR Training for Meta Quest"): unverified. Their visuals are drawn illustrations, the featured one labeled "Illustrative screen", and their detail links are placeholders.
- No testimonials are currently on the page.
- Footer contact details: only `info@uexel.com` and "Headquarters, Islamabad, Pakistan". No phone number or street address is shown.

## Product Principles

1. Healthcare IT is the differentiator and lead vertical; startups/enterprises across other domains are secondary but real audiences. Don't narrow the page to healthcare-only, but don't dilute it as the headline specialty either.
2. Speed and reliability ("ships fast without breaking things") is the core value proposition across all verticals.
3. Compliance/regulatory depth (HIPAA, EHR, lab systems) is the credibility anchor specifically for the healthcare-focused audience.
4. This is a prototype: prioritize visual/UI craft and polish over backend completeness or content authenticity unless the user asks otherwise.
5. Never fabricate replacement stats, client names, testimonials, or new commitments (compliance badges, response-time promises) that read as more "real" than the current content. Flag the gap instead, and label any illustrative demonstration data as such.

## Accessibility & Inclusion

No formal compliance target specified. Maintain general good practice (adequate contrast, semantic markup, keyboard-operable controls, reduced-motion support) as already applied, without treating WCAG AA as a hard, enforced constraint.
