# Chart

Stack: Static HTML, CSS and vanilla JS (index.html, assets/css/uexel-home.css, assets/js/uexel-home.js), no build step. Production is WordPress + Astra Free + Elementor Free; `node tools/extract-snippets.mjs` regenerates elementor/snippets and the plugin folder from index.html.
Platforms: web, desktop and phone. Light only (dark bands are part of the design; there is no dark mode).
Visits: on

## Top tasks
1. Understand what uExel builds and whether it fits: hero, then Selected work (#work).
2. Get in touch: any "Discuss your project" button goes to #contact, where the button opens mailto and the email and phone are shown in plain text.

## Users and context
B2B buyers (CTOs, hospital IT leads, operations heads; healthcare first, but all sectors) comparing three or four vendors at a desk, often sent the link by a colleague. Sometimes they read on a phone between meetings.

## Brand
- Color: signal blue #096dd9 (voice colour for words, links and states, never a fill), ink #0a0d11, navy #0a2e49 / #0d3a5c, sky #5fb3e6 on dark. Source: DESIGN.md.
- Type: Poppins 600 sentence-case headings with exactly one Instrument Serif italic accent word; Poppins for body.
- Keep: one serif accent per heading; tracked-capital section eyebrows; navy-tinted lift shadows on hover; the raster logo with its "Executing ideas" tagline.
- Style: none

## Accepted
- tracked-caps-label: section eyebrows, case-study kickers and mini-labels only. Brand grammar the user pinned (DESIGN.md, 2026-11-27, reaffirmed 2026-12-02). Caps on controls, lists or tags are still a finding.
- glow-shadow, hover-scale: navy-tinted lift shadows and 1–4px hover rises on cards and buttons are DESIGN.md signatures (2026-11-27).
- status-dot on `.ux-key` and the AI arrow items: they mark established service vs AI extension, have a legend, and differ in shape (solid dot vs dashed ring). Product principle 2 in PRODUCT.md.
- invented-stat on "1,100+" and the other headline numbers: verified against uexel.com (PRODUCT.md, 2026-11-27). Interface mocks carry sample data and are labelled as representative.

## Off limits
- Floating "right fit" bar and the process phase cards: the user kept both on 2026-12-02. Ask before removing or hiding either.
- Testimonials, the ISO claim and the SDA Technology Hub client logo stay off the page until the user confirms them (2026-12-02).
- No links to uexel.com pages (user, 2026-12-02). Header, drawer and footer items jump to sections on this page. Work tiles, "Explore LIS360", "View all products & work", service titles and tags, two engagement cards, industry links and Insights cards keep their button styling and hover effects as `<a>` without `href`. The user chose this on purpose, so don't report them as dead controls; they are placeholders for future pages. The info@uexel.com email links stay.
