---
name: uExel
description: Calm, light engineering-partner world with one dark AI band. White ground, ink sans headings with one blue serif-italic accent, hairline cards, near-black pills, navy showcase panels, purposeful motion.
colors:
  ink: "#0a0d11"
  signal-blue: "#096dd9"
  deep-navy: "#0d3a5c"
  midnight-navy: "#0a2e49"
  night: "#070d16"
  cobalt-hover: "#1d4ed8"
  cobalt-pressed: "#1e40af"
  sky-tint: "#5fb3e6"
  frost: "#cee2f7"
  sky: "#dae9f9"
  frost-soft: "#edf4fc"
  cloud: "#f5f8fc"
  white: "#ffffff"
  slate: "#374151"
  steel: "#4b5563"
  hairline: "#e5e7eb"
  hairline-strong: "#d5dbe3"
  hairline-hover: "#c6d9ee"
  on-dark: "#c3cfdb"
typography:
  display:
    fontFamily: "Poppins, ui-sans-serif, system-ui, -apple-system, Segoe UI, Arial, sans-serif"
    fontSize: "clamp(42px, 5.6vw, 74px)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(30px, 3.5vw, 44px)"
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: "-0.02em"
  accent:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "1.1em"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.005em"
  stat:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(38px, 4.2vw, 54px)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.035em"
    fontFeature: "tnum"
  title:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17.5px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.012em"
  body:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  lede:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16.5px"
    fontWeight: 400
    lineHeight: 1.7
  body-sm:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14.5px"
    fontWeight: 400
    lineHeight: 1.68
  label:
    fontFamily: "Poppins, ui-sans-serif, system-ui, sans-serif"
    fontSize: "11.5px"
    fontWeight: 600
    lineHeight: 1.65
    letterSpacing: "0.18em"
rounded:
  tile: "9px"
  item: "12px"
  card: "16px"
  panel: "22px"
  feature: "24px"
  showcase: "30px"
  pill: "999px"
spacing:
  gutter-mobile: "16px"
  gutter-tablet: "24px"
  gutter: "32px"
  grid-gap: "18px"
  card-pad: "26px"
  head-gap: "56px"
  section: "112px"
  container: "1200px"
components:
  button-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-dark-hover:
    backgroundColor: "{colors.cobalt-hover}"
    textColor: "{colors.white}"
  button-dark-active:
    backgroundColor: "{colors.cobalt-pressed}"
  button-line:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-white:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "48px"
  button-white-hover:
    backgroundColor: "{colors.frost}"
  button-sm:
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "40px"
  nav-link:
    textColor: "{colors.slate}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "40px"
  nav-link-hover:
    backgroundColor: "{colors.cloud}"
    textColor: "{colors.ink}"
  chip:
    backgroundColor: "{colors.cloud}"
    textColor: "{colors.deep-navy}"
    rounded: "{rounded.pill}"
    padding: "7px 14px"
  tab:
    textColor: "{colors.steel}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "42px"
  tab-selected:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.card}"
    padding: "26px"
  icon-tile:
    backgroundColor: "{colors.frost-soft}"
    textColor: "{colors.signal-blue}"
    rounded: "{rounded.tile}"
    size: "32px"
  panel:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.panel}"
    padding: "44px"
  navy-showcase:
    backgroundColor: "{colors.midnight-navy}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.showcase}"
    padding: "76px 68px"
  eyebrow:
    textColor: "{colors.signal-blue}"
    typography: "{typography.label}"
---

# Design System: uExel

## Overview

**Creative North Star: "The Open Delivery Floor"**

uExel presents as a calm, well-lit engineering partner that shows its work. The ground is white and pale cloud blue, sections are separated by single hairlines rather than color blocks, and everything reads at an even, unhurried density. Depth comes from soft navy-tinted shadows that appear on hover, plus a few pale frost radial glows behind the surfaces that matter. The one loud surface is the navy showcase (the Healthcare IT practice panel and the closing call-to-action card). It is lit from a corner with signal blue and carries a faint blueprint grid.

Type does the brand work. Headings are set in Poppins 600, in sentence case, with tight tracking. Each heading has exactly one word (or, in a pull quote, one short phrase) set in Instrument Serif italic in signal blue, and that one word carries the voice. The rest stays plain. Motion is quiet and uses one long ease-out curve. Content rises out of a slight blur into place, icons nudge toward their destination, and the hero's delivery console advances its pipeline row by row.

This world replaces an earlier dark, all-caps "Blueprint Desk" system. Its structure and visual grammar follow the user-pinned reference (mask-ai.co), and it keeps uExel's own blue and navy palette.

**Key Characteristics:**
- White / cloud ground, hairline 1px borders, sections divided by a top hairline.
- Poppins 600 sentence-case headings with a single Instrument Serif italic accent in signal blue.
- Near-black pill buttons that turn cobalt on hover.
- Hairline cards at 16px radius that lift on hover with a navy-tinted shadow.
- One navy showcase surface per context, with a corner glow and a blueprint grid.
- Small uppercase tracked labels above section headings (user-pinned reference grammar).

## Colors

A cool, low-saturation light palette. One saturated blue speaks, navy anchors, and everything else is ink, slate grays and pale blue tints.

### Primary
- **Signal Blue** (`signal-blue`): the voice color. It is used for the serif accent word in every heading, eyebrow labels, text links, card kickers, focus rings, the tab rule, active process nodes and icon-tile glyphs. It meets 4.5:1 on white, so the small labels stay legible.
- **Cobalt Hover / Pressed** (`cobalt-hover`, `cobalt-pressed`): used only as button states. A dark pill turns cobalt on hover and deepens on press. These colors never appear at rest.

### Secondary
- **Deep Navy** (`deep-navy`) and **Midnight Navy** (`midnight-navy`): used for the showcase surfaces as a diagonal gradient (ink, then midnight, then deep navy). Deep Navy is also the stroke color of service icons and the chip text color.
- **Sky Tint** (`sky-tint`): replaces signal blue as the accent on navy (the CTA heading accent, the pulse dot on dark pills, check marks on the dark practice panel).

### Neutral
- **Ink** (`ink`): heading text and dark-button fill. It is also the darkest stop of the navy gradients.
- **Slate** (`slate`): body copy and nav links at rest.
- **Steel** (`steel`): secondary copy (card descriptions, stat captions, uppercase utility labels, unselected tabs).
- **Hairline** (`hairline`): every card and panel border, plus section dividers. It is the most-used value in the system.
- **Hairline Strong** (`hairline-strong`): outline-button border and the dashed "help" row border.
- **Hairline Hover** (`hairline-hover`): the border a card shifts to on hover.
- **Cloud** (`cloud`): alternate section ground, chip fill, nav-hover fill, tab tray and the mega-menu side column.
- **Frost Soft / Sky / Frost** (`frost-soft`, `sky`, `frost`): pale blue tints for icon tiles (frost-soft at rest, sky on card hover), radial background glows, text selection and the hover fill of the white button.
- **On Dark** (`on-dark`): body text on navy.

### Named Rules
**The One Voice Rule.** Signal blue is the only saturated color on a light surface. It marks a word, a label, a link or a state, and never fills a large area. Buttons are ink, not blue.

**The Navy Showcase Rule.** A navy gradient surface appears at most once per visual group (one practice panel in its pair, one closing CTA). It always carries a signal-blue corner glow, and on it the accent shifts to sky tint.

## Typography

**Display Font:** Poppins (with ui-sans-serif, system-ui, Segoe UI, Arial)
**Accent Font:** Instrument Serif italic (with ui-serif, Georgia)

**Character:** A geometric, slightly friendly sans carries every structural word. A condensed, high-contrast italic serif breaks in for one word per heading, so the line reads like an engineer's sentence with one word said with feeling.

### Hierarchy
- **Display** (600, clamp 42-74px, 1.06, -0.03em): the hero H1 only. On mobile it drops to clamp(38px, 11vw, 50px).
- **Headline** (600, clamp 30-44px, 1.14, -0.02em): every section H2. The CTA H2 runs one step larger (clamp 32-52px, 1.1, -0.03em).
- **Accent** (Instrument Serif italic 400, 1.1em of its parent, signal blue): one word inside a display or headline line. It is 1.14em in the hero rotator. The large serif process slogan (clamp 28-36px) uses the same face at standalone size.
- **Stat** (600, clamp 38-54px, line-height 1, -0.035em, tabular numerals): the proof figures. The unit (+, %) is set in the serif accent.
- **Title** (600, 16.5-17.5px, -0.01em): card and story-card titles. Larger panel titles run 21-30px.
- **Body** (400, 16px, 1.65, slate) and **Lede** (16.5-17px, 1.7, max 36em): running text. **Body Small** (14.5px, 1.68, steel) is used for card copy.
- **Label** (600, 11-11.5px, 0.16-0.2em tracking, uppercase): eyebrows, card kickers, strip captions, menu and footer column labels.

### Named Rules
**The Single Accent Rule.** Each heading gets exactly one serif-italic accent: a word, or one short phrase in a pull quote. Never two in a heading, never in body copy, never in buttons.

**The Sentence Case Rule.** Headings, buttons, nav and titles are sentence case. Uppercase is reserved for the 11-11.5px tracked label tier.

## Layout

The container is 1200px wide with a 32px gutter, which becomes 24px at 960px and 16px at 640px. Sections stack at 104px vertical padding, each opened by a 1px hairline top border. Alternating sections sit on cloud with a frost radial glow at the top. A section head is a two-column grid (heading 1.25fr, lede 1fr, aligned to the bottom, lede pushed right) with 56px below it. A stacked variant left-aligns the lede under the heading.

The hero splits about 54/46 (heading block left, delivery console right). Two hairline guide rails fade in and out at the container edges, and a dot grid masked to an ellipse sits behind the console. Card grids use 18-20px gaps: services run three columns (two at 1100px, one on mobile) and practices run two. Proof rows (value strip, stats) are cells divided by vertical hairlines inside one bordered box rather than separate cards. Breakpoints are at 1100, 960 (nav collapses to a burger) and 640px.

## Elevation & Depth

The system is mostly flat with hairlines. Surfaces sit flat at rest with a 1px hairline. Depth is a response to state (a hover lift) or a marker of importance (the console, the showcase panels). Every shadow uses a large negative spread tinted navy (13, 58, 92) rather than gray, so it reads as a soft pool under the object, not an outline. Pale frost radial glows and a masked dot grid add atmosphere without adding layers.

### Shadow Vocabulary
- **Lift** (`0 24px 48px -28px rgba(13,58,92,0.32), 0 2px 6px -2px rgba(10,13,17,0.05)`): the hover state of every hairline card (services, story cards, case cards, insights).
- **Console** (`0 40px 80px -36px rgba(13,58,92,0.38), 0 2px 8px -2px rgba(10,13,17,0.06)`): the always-raised hero console.
- **Showcase** (`0 40px 70px -40px rgba(10,46,73,0.7)` to `0 50px 90px -50px rgba(10,46,73,0.85)`): the navy practice panel and CTA card.
- **Button** (`0 10px 22px -12px rgba(10,13,17,0.55)`, cobalt-tinted on hover): the dark pill only.

### Named Rules
**The Lift-On-Hover Rule.** A light card is flat at rest. On hover its border shifts to hairline-hover, it takes the Lift shadow, and it rises 2-3px. No card carries a resting shadow except the console and the navy showcases.

## Shapes

Corners are soft and graduated by surface size. Icon tiles are 9px (13px for the 48px service icon). Menu items are 12px. Cards are 16px (18px on the logo marquee and insight cards). Panels and the console are 22px, the practice panels 24px, and the CTA card 30px. Every interactive control (buttons, nav links, chips, tabs, the tab tray, badges, the eyebrow chip) is a full pill. Borders are always 1px solid hairline. The one dashed border is the "can't find what you need" help row. Corner arrows on cards point up and to the right and translate diagonally on hover.

## Components

### Buttons
Confident near-black pills.
- **Shape:** full pill (999px), 48px tall (40px for the small size), 15px Poppins 500, icon gap 10px.
- **Dark (primary):** ink fill, white text, with a soft dark shadow. On hover it turns cobalt, gains a cobalt-tinted shadow and rises 1px. On press it goes deeper cobalt and settles.
- **Line (secondary):** white fill, ink text, hairline-strong border. On hover the border turns ink and the button rises 1px.
- **White / Glass (on navy):** a white pill whose hover fill is frost, or a 4% white glass pill with a 24% white border that brightens on hover.
- **Icons:** a trailing arrow slides 3px right, and an up-right arrow moves diagonally.
- **Focus:** 2px signal-blue outline at 3px offset (global).

### Chips
- **Style:** cloud fill, sky border, deep-navy 13px/500 text, pill, 7px 14px. Inside tab panels the fill is white and the chip is slightly larger.

### Tabs
- **Style:** a pill tray (cloud fill, hairline border, 5px padding) holding 42px pill tabs in steel. The selected tab is a white pill with ink text and a small two-part shadow. The panel below is a 22px-radius hairline panel with a frost glow in its bottom-right corner, and its title carries a 48x2px signal-blue rule.

### Cards / Containers
- **Corner Style:** 16px (cards), 22px (panels).
- **Background:** white on white or cloud grounds. Panels may add a frost corner glow.
- **Shadow Strategy:** flat at rest. Lift on hover (see Elevation).
- **Border:** 1px hairline, shifting to hairline-hover on hover.
- **Internal Padding:** 22-28px for cards, 32-44px for panels.
- **Icon tile:** a frost-soft square with a faint blue border and a glyph in signal blue or navy. It turns sky on card hover.
- **Whole-card link:** the title link's pseudo-element covers the card, and a corner arrow signals that the card is clickable.

### Navigation
- **Style:** a sticky 76px bar (66px on mobile) at 86% white with blur. A hairline and a faint shadow appear once the page scrolls.
- **Links:** 14.5px/500 slate pill links. On hover they get a cloud fill and ink text, and the dropdown chevron rotates.
- **Mega menu:** a 20px-radius white panel with a hairline border and soft navy shadow, split into an item column and a cloud side column. Items are 12px-radius rows with a frost icon tile. It opens with a fade and an 8px rise.
- **Mobile:** below 960px the links and CTA collapse into a burger and full-width menu.

### Labels (eyebrows and kickers)
These are kept by explicit user decision (2026-11-26) as part of the pinned reference grammar. They are recorded here so later surfaces apply them consistently, not so they multiply.
- **Section eyebrow:** label type, signal blue, 16px above the H2. Use at most one per section head.
- **Hero / CTA eyebrow chip:** a white pill with a hairline border, steel label text and a pulsing signal-blue dot. On navy the pill is translucent and the dot is sky tint.
- **Card kicker:** 11px label in signal blue above case-study titles.
- **Utility captions:** 11-11.5px label in steel for strip captions ("trusted by" rows), mini labels, mega-menu groups and footer column heads.

### Delivery Console (signature)
A 22px-radius white card with the Console shadow. It has a header with the brand mark and a LIVE pill (frost-soft fill, blue label text, pulsing dot), then five pipeline rows. Each row has an icon tile, a title and a sub-line, and a state of waiting, running (with a filling progress bar) or done (a check). Rows advance one at a time, and when the last finishes a "release shipped" toast floats off the card's lower-left edge.

### Navy Showcase (signature)
A diagonal gradient (ink, then midnight navy, then deep navy) with a signal-blue radial glow in one corner. It carries a 40-46px blueprint grid of 4.5-5% white lines (masked to fade in from one side on the CTA). Text is on-dark and headings are white with a sky-tint accent. The CTA version adds a giant outline serif "u" mark in 28% sky tint.

### Process Timeline
Step nodes sit on a horizontal rail that fills as the steps auto-advance. Past nodes fill, and the selected node is signal blue. The detail panel below pairs a serif slogan with a checked list.

## Do's and Don'ts

### Do:
- **Do** set every section heading in Poppins 600, sentence case, with exactly one Instrument Serif italic accent in signal blue (sky tint on navy).
- **Do** separate sections with a single 1px hairline and 104px of padding. Alternate white and cloud grounds.
- **Do** keep cards flat with a 1px hairline at 16px radius, and let hover add the navy-tinted Lift shadow, a hairline-hover border and a 2-3px rise.
- **Do** make every control a full pill. The primary action is the ink pill that turns cobalt on hover.
- **Do** tint every shadow navy with a large negative spread.
- **Do** run all motion on the one ease-out curve (`cubic-bezier(0.16, 1, 0.3, 1)`) and disable it under reduced motion.

### Don't:
- **Don't** fill buttons, cards or section grounds with signal blue. It is a voice color for words, labels, links and states.
- **Don't** set headings, buttons or nav in uppercase. Uppercase belongs only to the 11-11.5px tracked label tier.
- **Don't** use more than one serif accent in a heading, or use the serif for body text.
- **Don't** give light cards a resting shadow, a heavy border or a hard offset shadow.
- **Don't** stack navy showcase surfaces. One per group, always lit from a corner.
- **Don't** add more than one eyebrow per section head, and don't put kickers on cards that aren't categorized content (case studies, insights).

## Addendum · 2026-11-27 · AI-integrated homepage

This redesign keeps every rule above and extends the system. The implementation is `assets/css/uexel-home.css`, where tokens are prefixed `--ux-`.

### Amended rules
- **Display / Headline sizes.** Display is now clamp(42px, 5.4vw, 76px). H2 is clamp(31px, 3.5vw, 46px). Section padding is 112px (96 / 84 / 72 at the breakpoints).
- **The Navy Showcase Rule still means one navy surface per visual group.** On this page the groups are:
  - Services: the *Enterprise solutions* panel
  - Industries: the *Healthcare* lead card
  - Final CTA: the card
- **One dark band.** The AI section is the page's only full-bleed dark section (`night` #070d16, a blue glow drifting from the top-left, a 56px grid). On it, the accent shifts to sky tint, as on navy.
- **The AI marker.** A spark icon plus 12.5px/500 signal blue text (`.ux-ai-line`). It goes only on services, industries or capabilities where AI genuinely applies. Never use it as decoration.
- **Established vs extension.** Wherever AI is discussed, a solid sky dot marks an *established service* and a dashed sky ring marks an *AI extension*. Keep this distinction in all copy.

### New signature components
- **Hero stage** (replaces the delivery console and the rotating word). An illustrative interface built from four layered panels:
  - a project overview window: Completed / Underway / In queue KPIs, a drawn deliveries chart with a dashed "planned" extension, and rows for the latest completed projects
  - a Delivery assistant chat that types, then answers what's next in the queue
  - a dark code panel for a project underway, with its Design → Build → Testing pipeline
  - a delivery-health chip

  Only "1,100+" completed is a verified figure; the underway and queued counts and the project names are placeholders to replace with current ones.

  Dashed SVG wires carry travelling comets between them. The panels float (8s), follow the pointer at depth-scaled 9px, and pop in on load. The stage is always tagged "Illustrative interface".
- **Featured case card** (after mask-ai.co). A 1.16fr / 1fr split. The left side is a frost gradient with a masked blueprint grid, a large product wordmark, a serif italic subline and a representative app window that bleeds off the edge, plus floating toast and sync chips. The right side has the kicker, title, description, a rule, *The challenge* / *What we built* mini-labels, tags and a link. The visual is tagged "Representative interface".
- **Case cards.** A 16:10 visual with a distinct composition per card: a sidebar app, a booking gantt, a module network. On hover the card lifts 4px, the visual scales 1.04 and the corner arrow turns blue.
- **Service panels.** A 12-column bento with 7/5 and 6/6 spans. The head shows a number, title and line; the rows are icon tiles. On hover a 2px blue→sky top bar sweeps in and the row icon tilts −6°.
- **AI network.** Eight capability nodes on a ring around a pulsing "AI layer" core, with ripple rings and a slowly spinning inner orbit. The spokes draw in and the nodes light up in sequence. The active spoke carries a flowing pulse, and a glass detail panel shows the established service and the AI extension. Below 760px the network becomes a 2-column chip grid.
- **Industry bento.** A 4-column grid: Healthcare (2×2 navy, with an ECG sweep and floating product chips), four small cards with line-art motifs that animate on hover, a wide retail card with a conveyor loop, and a dashed "50+ domains" CTA card.
- **Process rail.** Seven nodes on a rail whose fill is linked to scroll position. Nodes turn blue as the fill reaches them, and the current one pings. Step 04 carries a sky spark badge. The rail is vertical below 1024px.
- **Stats band.** Four cells in one bordered box with count-up numbers. The unit is a serif accent. A soft blue scan line crosses the top edge every 7s.
- **CTA card.** A navy showcase with a drifting glow, a grid masked from the right, network paths carrying comets, and a giant outline serif "u". The *What happens next* glass list holds uExel's real four-step contact flow.

### Motion language
One ease, `cubic-bezier(.16,1,.3,1)`. Entrances rise 22px out of a 6px blur. Staggers step by 85ms. Loops run 3–40s and pause off-screen. Below 760px there's no blur and no floating. Under reduced motion everything is static and fully visible.

## Addendum 2026-11-27 (2) · Reference-led redesign of sections 03–14

Sections 03–14 were rebuilt to follow the user's section plan, two reference sites per section (Thoughtworks, Master of Code, HatchWorks, MASK AI, WebPhase, Globant, Accenture). ARCHITECTURE.md maps each section to its references. The header, hero and footer are unchanged. Type, palette, copy and assets stay uExel's; nothing is copied from the reference sites. This supersedes the "one dark band", AI network, industry bento, process rail, stats band and CTA card notes above.

### Tokens added
- `mist` #eef2f6: Thoughtworks-style grey for text panels, result cards, carousel buttons and Globant-style panels.
- `night-2` #0e1724 and `night-3` #142132: card and card-hover surfaces on dark bands.
- `black` #050608: the industries band (Accenture).

### Rhythm
Light and dark now alternate: hero (light) · trust (white) · intro (night) · work (cloud) · services (night) · AI (white) · industries (black) · process (cloud) · why (white) · testimonials (night) · technology and insights (white) · CTA (dark card on white). On dark bands the serif accent and AI markers shift to sky.

### Patterns
- **Section head with icon** (HatchWorks): sky icon, large white title, small aside on the right, and a sky-to-transparent rule that draws in from the left.
- **Cursor spotlight** (`.ux-spot`): a 340px radial glow follows the pointer on hover. On dark cards there is also a 1px gradient border that fades in, plus a 5px lift.
- **Text link** (Thoughtworks): ink text with a blue chevron that nudges 4px on hover.
- **Square carousel controls** (Thoughtworks): 44px mist squares for pause, previous and next; the track steps one item at a time on a 1s ease-in-out. Since 2026-12-02 only the Insights carousel works this way. The client-logo and technology strips run as continuous right-to-left loops with faded edges and no buttons, and stop on hover (user decision).
- **Arrow panel** (Globant): a mist (or #101317 on black) rounded panel of arrow-led items; the arrow nudges and turns blue on hover.
- **Hand-drawn ring** (WebPhase): a 2.2px signal-blue loop draws around one serif accent word (Work and Why headings only).
- **Slashed wordmark** (Thoughtworks): "Software / AI" and "Workflows / AI" in white with a skewed sky bar, on a circuit-pulse blue panel and a navy panel with floating orbs.
- **Spotlight** (Accenture): a large illustrative panel with a top-down curtain reveal (1.05s, cubic-bezier(.85,0,0,1)) and a list of industries on the right.
- **Stepper** (MASK AI): seven round nodes on a line that fills with scroll.
- **Result cards** (Thoughtworks): mist cards with a 6px signal-blue base bar that turn midnight on hover.
- **Laurels** (WebPhase): affiliation names framed by navy laurel branches that unfurl on reveal.
- **CTA card** (HatchWorks + WebPhase): #0b121c card with two drifting auroras, a pill tab switch with a sky glider, an orb button, pill-labelled contact columns and an oversized gradient "uExel" wordmark whose letters rise in.
- **Floating bar** (WebPhase): a dark glass pill fixed at the bottom centre, shown after the hero and dismissible.

### Motion language additions
HatchWorks hover timing uses cubic-bezier(.22,1,.36,1) at 0.4–0.55s; Thoughtworks colour changes use 0.6s ease-in-out; Accenture reveals use cubic-bezier(.85,0,0,1). Entrances still use the shared ease and stagger.

## Addendum 2026-12-02 (3) · Unslop treatment

A review found the page hard to tell apart from other agency sites, and found three truth problems: placeholder counts in the hero, an unconfirmed testimonial, and an unspecified ISO claim. The user approved this direction and these removals. The palette, type, the one serif accent per heading and the section eyebrows are unchanged. This addendum supersedes the notes above where they conflict.

### Direction
- **Product.** uExel builds custom software, ERP/Odoo and healthcare systems (LIS360, HOMS360) for organisations that want one engineering partner for years, and adds AI where it does a job.
- **Use.** A CTO, hospital IT lead or operations head at a desk, comparing three or four vendors in tabs, often sent the link by a colleague. They skim for proof and a way to get in touch.
- **Character.** Exact, candid, unhurried.
- **Bright spot.** The work (LIS360, HOMS360, HMS360, Odoo) and the four-step "What happens next". Colour and motion go there; the rest stays quiet.
- **Signature.** One blue Instrument Serif word per heading. It is the only flourish.

### Changed
- **Hero.** The H1 is "Custom software, ERP and healthcare systems, *engineered* to last." It is set at clamp(38px, 3.9vw, 50px) so it fits in three lines at 1280. The eyebrow is a plain `ux-eyebrow`; the pill chip and its pulsing dot are retired. The visual is three realistic screens, one per stage of uExel's work: **up next**, a patient app prototype in design (phone wireframes, a comment, a collaborator cursor); **in progress**, lab-results code in an editor with tests passing and a deploy running; **delivered**, the HOMS360 outpatient dashboard, live. Each window carries its state chip (Up next, In progress, Delivered). It names no client, date or project count, so it never needs updating (user request, 2026-12-02). The screens are illustrative and their data is sample data. Motion is quiet and CSS-only: the cursor drifts between the wireframes, the prototype links march, the caret blinks, the deploy bar refills and the chart bars rise once. The delivery dashboard, the LIS360 sample trace and the project board that came before it are retired, as are the AI chat, the comet wires and the "Live" badge.
- **Primary action.** Every contact button uses the label "Discuss your project": the ink pill on light grounds and the white pill on the dark CTA card. The signal-blue orb button is retired, in line with the rule against blue-filled buttons. The CTA card shows the email and phone in plain text under the button, and the offices are always visible, with no tab switch.
- **Intro visual.** A simple picture of the paragraph next to it. Four muted, tilted chips (paper registers, spreadsheets, disconnected systems, manual follow-ups) are captioned "Complex challenges". A sky bracket and arrow gather them into one solid navy card, "Dependable software", with three checks: tested before every release, secure by design, supported after launch. A dashed sky "AI extension" tag (Decisions · Speed · Experience) sits on the card's top edge, in the same dashed language as the AI section. On reveal the chips settle, then the card rises and the AI tag lands last. Afterwards only the chips drift: the challenges move, the software stays still. On phones the chips form a 2×2 grid above a down arrow.
  - History (2026-12-02): the particle infinity, then a dense system blueprint (rejected as too much), then a four-layer stack. The stack was rejected because it repeated the four column headings directly below it. Keep this visual simple, and don't repeat headings that appear nearby.
- **Retired flourishes.** Hand-drawn rings, the slashed "Software / AI" and "Workflows / AI" wordmark panels, laurels, the oversized CTA wordmark, the AI breadcrumb and the pulsing-dot eyebrows.
- **Case.** Uppercase is limited to section eyebrows, case-study kickers and mini-labels. Tabs, links, lists, phase labels, the services banner and interface tags are sentence case.
- **Truth.** The testimonial section, the ISO laurel and the SDA Technology Hub logo in "Clients & partners" are removed until confirmed. The trust strip no longer repeats the hero's numbers. The Why heading no longer states a year count that goes out of date.

### Kept as brand decisions
- Section eyebrows in tracked capitals and the one serif accent per heading.
- Navy-tinted lift shadows and small hover rises on cards and buttons.
- The established-service dot and AI-extension ring, which differ in shape as well as colour.

## Addendum 2026-12-09 (4) · Polish pass

A visual-only refinement (no copy changes, user decision). The world, palette, type and section grammar are unchanged.

- **Statement headings.** The short poster-sized H2s (intro, AI, industries) had drifted to 74, 60 and 64px. They now share one token, `--ux-statement: clamp(38px, 4.4vw, 60px)`, line-height 1.04, tracking -0.036em, balanced wrapping. Regular section H2s keep `.ux-h2`.
- **Hero glows restored.** The Work gallery's morphing blobs and the hero's background glows both used `.ux-blob`, so the gallery rules overwrote the hero and put a large blob behind the headline. The gallery blobs are now `.ux-gblob`; the hero shows its intended corner frost glows again.
- **Logo strip.** Each client logo carries `--logo-h` so the strip reads at one optical weight (dense wordmarks shorter, light emblems taller).
- **Hero proof.** The third cell reads "Odoo / official partner", so the bold slot holds a name, like the figures beside it.
- **Phones.** The hero eyebrow breaks after "Software engineering" instead of leaving a lone "·"; the Why stat cards stay two-up down to 320px; the healthcare "Lead specialty" tag moves to the top-right so it clears the "Patient data" chip.
- **Small fixes.** Service cards' hover "Explore" is sentence case (uppercase stays with labels only). The intro card title has a 1.2 line-height. Centred ledes are balanced, and the Services lede gives each sentence its own line. "G-9/1" never breaks across lines. The HMS360 reservations mock has three more rooms, so the window isn't half empty. The Why stat cards are valid `<dl>` markup (number and note are both `<dd>`).
