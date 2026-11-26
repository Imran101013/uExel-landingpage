---
name: uExel
description: Calm, light engineering-partner world. White ground, ink sans headings with one blue serif-italic accent, hairline cards, near-black pills, navy showcase panels.
colors:
  ink: "#0a0d11"
  signal-blue: "#096dd9"
  deep-navy: "#0d3a5c"
  midnight-navy: "#0a2e49"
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
  section: "104px"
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
