# uExel homepage — WordPress build guide

**Stack:** WordPress 6.4+ · Astra (free) · Elementor (free) · the `uexel-home` plugin in this folder.
**Not used:** Elementor Pro, Theme Builder, Loop Builder, Motion Effects, paid add-ons, paid sliders, paid form plugins, animation libraries.

The static build (`index.html` + `assets/`) is the reference design and the single source of truth. Everything here is derived from it.

---

## 0 · What's in the kit

| Path | What it is |
|---|---|
| `index.html` | The full homepage. Open it in a browser to see the target. |
| `assets/css/uexel-home.css` | Every style: tokens, motion, the 15 sections, responsive rules, and an Elementor compatibility layer (§18b). All selectors are prefixed `ux-`. |
| `assets/js/uexel-home.js` | Vanilla JS, no dependencies (23 KB raw, 7 KB gzipped). It handles reveals, staggering, count-ups, the header, dropdowns, the drawer, hero parallax, the stepping carousels, the intro particle canvas, the card spotlight, the industries spotlight, the process stepper, the testimonial slider, the CTA tabs, the floating CTA bar and pausing loops while they're off-screen. |
| `elementor/snippets/*.html` | 18 paste-ready blocks for Elementor **HTML** widgets (interface mockups, carousels, SVG and canvas animations, the industries spotlight, the CTA card, header, footer). |
| `elementor/wp-plugin/uexel-home/` | A small plugin: enqueues CSS/JS/fonts, adds the `ux-page` body class, the motion gate, the icon sprite and the sticky header. Bundles the images. |
| `tools/extract-snippets.mjs` | Regenerates the snippets and the plugin folder from `index.html`. |

**Native vs. custom split.** All copy, headings, buttons, service rows, stats and cards are native Elementor widgets inside Flexbox containers. HTML widgets are used only for the illustrative interfaces, carousels, motion graphics, the industries spotlight, the process stepper and the CTA card. That's roughly 85% native by widget count.

---

## 1 · One-time setup (about 30 minutes)

1. **Install** Astra and Elementor (both free) from Plugins → Add New.
2. **Upload the plugin.** Zip `elementor/wp-plugin/uexel-home/` and upload it under Plugins → Add New → Upload Plugin, then activate it.
3. **Elementor → Settings**
   - General: tick *Disable Default Colors* and *Disable Default Fonts* (typography comes from the stylesheet).
   - Advanced: *Google Fonts* → Disable (the plugin loads Poppins + Instrument Serif once). *Load Font Awesome 4 Support* → No.
   - Features: Flexbox Container **Active**, Grid Container **Active**, Optimized DOM Output, Improved CSS Loading, Inline Font Icons **Active**.
4. **Elementor Site Settings → Layout:** Content Width `1264`, Container Padding `0`, Widgets Space `0`.
5. **Create the page** "Home" and set it as the static front page (Settings → Reading).
6. **Page template:** in Elementor's Page Settings choose **Elementor Canvas**. Canvas removes Astra's header, footer and title, and still fires `wp_body_open`, so the plugin can print the sticky uExel header.
   - If you prefer *Elementor Full Width*, open the page's Astra Settings panel and disable the header, title and footer there instead.
7. **Paste order:** first container = hero; last container = `site-footer` snippet. The header and icon sprite come from the plugin, so don't add them to the page.

> The plugin only acts on the front page. To use it on another page:
> `add_filter( 'uexel_home_pages', fn() => array( 'landing' ) );`

---

## 2 · The mapping rule

Elementor Free lets you set **Advanced → CSS Classes** on every container and widget. That is the whole contract:

- **Style tab:** leave typography, colours, padding and borders at their defaults. Elementor's per-element CSS is more specific than the stylesheet and would override it.
- **Containers:** set *Content Width* to **Full Width**, so Elementor adds no `.e-con-inner` wrapper. Each section is two containers:
  - outer: `ux-section` (plus a modifier such as `ux-section--cloud ux-work`)
  - inner: `ux-wrap` (gives the 1200 px column and gutters)
- **Grid layouts:** use a *Grid* container and give it the class from the static build, such as `ux-bento`, `ux-phases` or `ux-results`. The stylesheet sets the columns and spans and the breakpoints too, so you don't need to touch Elementor's column controls.

| Element | Widget | CSS classes | Notes |
|---|---|---|---|
| Eyebrow label | Heading (tag `p`) | `ux-eyebrow` | |
| Section heading | Heading (tag `h2`) | `ux-h2` | Title field accepts HTML: `Real solutions. Meaningful <span class="ux-accent">impact.</span>`. Use exactly **one** accent per heading. |
| Lede paragraph | Text Editor | `ux-lede` | |
| Section head row | Container | `ux-head` | Two children: a container (eyebrow + heading) and the lede. |
| Primary button | Button | `ux-btn--dark` | Icon: arrow-right, position *After*. Add `ux-btn--sm` for the small size. `ux-btn--orb` is the blue button with a round arrow. |
| Secondary button | Button | `ux-btn--line` | `ux-btn--white` / `ux-btn--glass` on dark backgrounds. |
| Service card | Container | `ux-bx ux-spot` | Children: Icon, Heading, Text Editor widgets with the `ux-bx__*` classes (§3 · 06). |
| Text link | Button | `ux-tw-link` | Thoughtworks-style link with a blue chevron icon after the text. |
| Statistic | Counter | `ux-stat-counter` | Native count-up animation. Suffix `+`, which is styled as the serif accent. |
| Snippet | HTML | — | Paste the file content as-is. |

**Motion classes** (all free, handled by `uexel-home.js`):
- `ux-reveal` — fades and rises into view once. Variants: `ux-reveal--right`, `ux-reveal--scale`.
- `ux-stagger` — put this on a parent; its `ux-reveal` children enter one after another.
- `ux-loop` — already present inside the snippets; pauses decorative loops while they're off-screen.
- `ux-spot` — any card: a soft spotlight follows the cursor on hover.
- You can use Elementor's own *Motion Effects → Entrance Animation* (free) instead of `ux-reveal`, but never both on the same element.

---

## 3 · Section by section

Each tree shows container nesting. `[W: …]` marks a widget and `{…}` marks CSS classes.

### 01 · Header

The plugin prints `site-header.html` at `wp_body_open`. It contains the logo, a mega menu with four service groups and an AI feature link, an Industries dropdown, Work / AI / Process / Company anchors, the CTA and the mobile drawer. It's sticky, picks up a hairline and shadow on scroll, opens on hover or click, closes with Esc and works with the keyboard.

To edit the links, change `index.html`, re-run the tool and re-upload the plugin.

*Site-wide alternative:* use Astra Free's Header Builder (Logo · Primary Menu · Button) with a WordPress menu. Dropdowns are then ordinary submenus, which looks simpler but stays consistent across every page.

### 02 · Hero ★

```
Container {ux-hero}                      ← no ux-section (hero has its own padding)
├─ HTML [snippet: hero-bg]               ← optional: copy the .ux-hero__bg div from index.html
└─ Container {ux-wrap ux-hero__grid}
   ├─ Container {ux-hero__copy}
   │  ├─ [W: Heading p]   {ux-chip}      "Software engineering · AI integration · Since 2011"
   │  ├─ [W: Heading h1]  {ux-display}   Engineering <span class="ux-accent">intelligent</span> software for what's next.
   │  ├─ [W: Text Editor] {ux-lede}
   │  ├─ Container {ux-actions}  → [W: Button {ux-btn--dark}] [W: Button {ux-btn--line}]
   │  └─ [W: Text Editor] {ux-hero__proof} ← a <ul> with three <li><strong>…</strong><span>…</span></li>
   └─ [W: HTML] snippet: hero-visual
```

- **Motion:** headline, lede and buttons stagger in on load (`ux-hero-in` with `--d`), or use Elementor Entrance *Fade In Up* with 0 / 90 / 180 / 270 ms delays. The interface panels pop in, float and follow the pointer (desktop only). Data comets travel the wires, status dots pulse and the chart line draws.
- **Mobile:** the visual stacks under the copy. The code panel and wires hide, and floating stops below 760 px.

### 03 · Trust strip — after Master of Code + Thoughtworks

```
Container {ux-trust} › Container {ux-wrap}
├─ Container {ux-trust__bar ux-stagger}
│  ├─ [W: Heading h2] {ux-trust__title ux-reveal}   "Clients & partners"
│  └─ [W: Text Editor] {ux-trust__facts ux-reveal}  ← <ul> of 4 × <li><strong>1,100+</strong>projects delivered</li>
└─ [W: HTML] snippet: partner-carousel
```

The logos sit in a Thoughtworks-style stepping carousel: one logo every 2.8 s on a 1 s ease, with square pause, previous and next buttons. The script clones the set once for a seamless loop (clones are `aria-hidden`). It pauses on hover or focus, off-screen, and under reduced motion. Logos are greyscale and colour on hover. Only add logos you have permission to show.

### 04 · Introduction — after HatchWorks + Thoughtworks

```
Container {ux-section ux-section--night ux-intro} › Container {ux-wrap}
├─ Container {ux-intro__top}
│  ├─ Container {ux-intro__copy ux-stagger}
│  │  ├─ [W: Heading p]  {ux-eyebrow ux-eyebrow--dot ux-reveal}  ← <span class="ux-dot"></span>About uExel
│  │  ├─ [W: Heading h2] {ux-intro__title ux-reveal}  Engineering first. <span class="ux-intro__hl">AI where it <span class="ux-accent">earns</span> its place.</span>
│  │  ├─ [W: Text Editor] {ux-intro__lede ux-reveal}
│  │  └─ [W: Button] {ux-tw-link ux-tw-link--light ux-reveal}
│  └─ [W: HTML] snippet: intro-infinity    ← particle infinity (canvas)
└─ Grid container 4 cols {ux-beliefs ux-stagger} › 4 × Container {ux-belief ux-reveal}: icon · number · h3 · text
```

The canvas draws about 2,600 particles flowing along an infinity curve; the "Engineering" lobe scatters into a cloud and the "AI" lobe stays tight. It pauses off-screen, draws one still frame under reduced motion and falls back to an SVG outline without JavaScript.

### 05 · Selected work / case studies ★ — after MASK AI + WebPhase

```
Container {ux-section ux-section--cloud ux-work}
└─ Container {ux-wrap}
   ├─ Container {ux-work__head ux-stagger}   ← centred
   │  ├─ eyebrow
   │  ├─ [W: HTML] h2 with the hand-drawn ring (copy the <h2> from index.html: span.ux-scribble + svg.ux-scribble__ring)
   │  └─ lede
   ├─ Container {ux-feature ux-reveal ux-reveal--scale}     ← MASK AI featured case, 2 columns
   │  ├─ [W: HTML] snippet: case-lis360-visual
   │  └─ Container {ux-feature__body}: kicker · h3 · text · divider · "The challenge" · "What we built" · tags · link
   ├─ Container {ux-gallery}                                 ← WebPhase staggered gallery (3 columns)
   │  ├─ [W: HTML] blob + rotating badge: copy the two span.ux-blob and div.ux-spin-badge from index.html
   │  └─ 3 × Container {ux-tile ux-reveal}
   │       ├─ [W: HTML] <a class="ux-tile__frame" href="…"> + snippet case-homs-visual | case-hms-visual | case-odoo-visual + arrow </a>
   │       └─ Container {ux-tile__cap}: kicker · h3 {ux-tile__title} · text
   └─ Container {ux-center} › [W: Button {ux-btn--dark}] "View all products & work"
```

- **Motion:** the ring around *impact.* draws itself once the heading is in view. The middle tile sits 104 px lower, as in WebPhase's gallery. Tiles lift and tilt slightly on hover and their interface zooms; the corner arrow turns blue and rotates. The blob morphs slowly and the badge rotates.
- **Phones:** the gallery becomes a swipe row with the next tile peeking in; the blob and badge hide.
- **Content:** uExel's own products only (decision of 2026-11-27, see §6). Visuals are labelled *Representative interface*.

### 06 · Services ★ (dark) — after HatchWorks + Master of Code

```
Container {ux-section ux-section--night ux-services} › Container {ux-wrap}
├─ Container {ux-shead ux-stagger}: [Heading h2 {ux-shead__title ux-reveal}] (icon span + text) · [Heading p {ux-shead__aside ux-reveal}]
├─ [W: Text Editor] {ux-services__ask ux-reveal}   "Where do you need help right now? …"
├─ Grid container 3 cols {ux-bento ux-stagger}
│  └─ 6 × Container {ux-bx ux-spot ux-reveal}
│       ├─ Container {ux-bx__top}: [Icon {ux-bx__ic}] [Heading p {ux-bx__n}] "01"
│       ├─ [Heading p {ux-bx__q}]     the Master of Code-style question, in serif italic
│       ├─ [Heading h3 {ux-bx__title}] with a link (the CSS stretches it over the card)
│       ├─ [Text Editor {ux-bx__desc}]
│       ├─ [Text Editor {ux-bx__links}]  ← <ul> of sub-service links
│       └─ [Text Editor {ux-bx__foot}]   ← AI line + "Explore →"
├─ [W: HTML] <a class="ux-bx-banner ux-spot ux-reveal"> "Not sure where to begin?" </a>
└─ Container {ux-engage-block}: small section head {ux-shead ux-shead--sm} + Grid 3 cols {ux-eng-grid} of 3 linked cards {ux-eng ux-spot ux-reveal}
```

- **Motion (HatchWorks):** cards rise in with the stagger; on hover they lift 5 px, a gradient hairline border fades in, a soft spotlight follows the cursor (`ux-spot`, any element), the icon nudges up, the number turns blue, the title slides 4 px and "Explore →" fades in. The section rule under the head draws from the left.
- **AI lines:** only on the services where AI genuinely applies.
- **Phones:** the six cards and the three engagement cards become swipe rows.

### 07 · AI across capabilities ★ — after Globant + Thoughtworks

```
Container {ux-section ux-ai}
├─ [W: HTML] <div class="ux-ai__glow ux-loop" aria-hidden="true"></div>   ← Globant's drifting glow
├─ Container {ux-wrap} › Container {ux-ai__intro}
│  ├─ left: [Heading p {ux-ai__brand}] "uExel › AI integration" (gradient) · [Heading h2 {ux-ai__title}]
│  └─ right {ux-ai__side}: bold lead {ux-ai__lead} · body · [Button {ux-pill-btn}]
├─ Container {ux-splits}                     ← Thoughtworks 50/50 rows, full width
│  ├─ Container {ux-split}: [W: HTML] snippet: ai-media-build · Container {ux-split__text}
│  └─ Container {ux-split ux-split--rev}: Container {ux-split__text} · [W: HTML] snippet: ai-media-run
└─ Container {ux-wrap}
   ├─ Container {ux-gpanel ux-reveal}: head (title + legend) · [Text Editor] <ul class="ux-arrow-grid"> of 8 items
   └─ Grid 3 cols {ux-ways ux-stagger}: Problem first · People in control · Engineered to last
```

- **What it shows:** every item pairs an **established service** (solid dot) with an **AI extension** (dashed ring). Keep that distinction whenever you edit the copy.
- **Motion:** the glow drifts; circuit traces pulse in the blue panel; orbs float in the navy panel; the slash in each wordmark grows in when the panel is revealed; the bar above each principle fills on hover.

### 08 · Industries ★ (black) — after Accenture + Globant

```
Container {ux-section ux-section--black ux-industries} › Container {ux-wrap}
├─ Container {ux-ind-head ux-stagger}: [Heading h2 {ux-ind-head__title}] · lead {ux-ind-head__lead} + text
├─ [W: HTML] snippet: industry-spotlight    ← featured panel + list of six industries
└─ Container {ux-gpanel ux-gpanel--dark ux-reveal}: head + note ("50+ business domains", count-up) · <ul class="ux-arrow-grid ux-arrow-grid--links">
```

- **Behaviour (Accenture "Client spotlight"):** hovering or focusing an industry in the right-hand list swaps the large panel. The illustration reveals with a top-down curtain (1.05 s, `cubic-bezier(.85,0,0,1)`). The list items are ordinary links, so a tap goes straight to the industry page. Without JavaScript, healthcare shows and the list still links out.
- Only industries and products named on uexel.com appear. AI lines are framed as opportunities.

### 09 · Process ★ — after MASK AI + HatchWorks

```
Container {ux-section ux-section--cloud ux-process} › Container {ux-wrap}
├─ Container {ux-phead ux-stagger}: eyebrow · h2 · lede | link "Start with a conversation"
├─ [W: HTML] snippet: process-stepper       ← MASK AI numbered stepper
├─ Grid 3 cols {ux-phases ux-stagger} › 3 × Container {ux-phase ux-spot ux-reveal}
│     eyebrow "01 · Plan" · h3 · serif "Steps 01–03" · bold lead · text · divider · icon list
└─ Container {ux-pcta ux-reveal}: two-tone statement {ux-pcta__text} · [Button {ux-btn--orb}]
```

The line between the round nodes fills as the visitor scrolls; nodes turn solid blue as it reaches them and the current one ripples. Step 04 carries the "+ AI" tag. The stepper is horizontal on desktop and vertical below 1024 px; the phase cards become a swipe row on phones.

### 10 · Why uExel — after Thoughtworks + WebPhase

```
Container {ux-section ux-why} › Container {ux-wrap}
├─ Container {ux-tw-head ux-stagger}: eyebrow · h2 with the hand-drawn ring (HTML) · text · link {ux-tw-link}
├─ Grid 4 cols {ux-results ux-stagger} › 4 × Container {ux-result ux-reveal}: [W: Counter {ux-stat-counter}] + caption
└─ Container {ux-why-split}
   ├─ left: h3 {ux-why-split__title} · <ul class="ux-why-list"> · [W: HTML] laurels (<ul class="ux-laurels"> from index.html)
   └─ right: Image {ux-why-split__media} · h3 {ux-why-split__sub} · text
```

Counter settings: 14 / 120 / 1100 (thousand separator on) / 50, suffix `+`. The result cards are Thoughtworks' grey cards with a 6 px base bar; they turn navy on hover (0.6 s ease-in-out). The laurels unfurl when revealed. The photo is `assets/img/photos/code-screen.webp`, converted from the repo's `Hero-bg-2.jpg`.

### 11 · Testimonials (dark) — after Master of Code + HatchWorks

```
Container {ux-section ux-section--night ux-testimonials} › Container {ux-wrap}
├─ Container {ux-shead}: h2 with icon · aside
└─ [W: HTML] the <div class="ux-testi"> block from index.html
```

Each slide pairs a blue feature card (a verbatim fragment of the quote plus the client logo) with the full quote card. Quote phrases are highlighted in sky blue. Both cards lift and carry the cursor spotlight. Add more `.ux-testi__slide` items when verified testimonials exist; the previous/next controls and an 8-second autoplay appear automatically. **Verify the current quote before launch (§6).**

### 12 · Technology — after Thoughtworks + Globant

`Container {ux-tw-head}` (centred head) › `[W: HTML] snippet: tech-carousel` › `Container {ux-gpanel}` with a 3-column grid `{ux-tech-grid}` of six groups (arrow + title + comma list). The carousel steps every 2.4 s through 22 devicon 2.16.0 SVGs (MIT), stored in `img/tech/` inside the plugin. Logos are greyscale and colour on hover.

### 13 · Insights — after Thoughtworks + Master of Code

`Container {ux-ins-head}` (heading left, lede right) › `[W: HTML] snippet: insights-carousel`. Wide image-and-text cards step every 6.5 s with the next card peeking, a pause button, a "1 / 3" counter and previous/next. The cards link to guide content already published on uexel.com and use those pages' own headings. When the blog goes live, swap in real posts by editing the snippet.

### 14 · Final CTA ★ — after HatchWorks + WebPhase

```
Container {ux-section ux-cta} › Container {ux-wrap}
└─ [W: HTML] snippet: cta-card   ← aurora · tab switch · two panels · oversized wordmark
[W: HTML] snippet: fit-bar       ← anywhere on the page (it is position: fixed)
```

- **Tabs:** "Start a project" (eyebrow, heading, orb button, "See our work", the four "what happens next" steps from uexel.com's contact flow) and "Contact details" (WebPhase pill-labelled office and contact columns). The glider slides between tabs and the panel height animates. Arrow keys switch tabs. Without JavaScript both panels show.
- **Wordmark:** the letters of "uExel" rise in with a slight overshoot when the card is revealed.
- **Floating bar:** "Let's find the right fit for your project" appears once the hero has scrolled away, hides near the contact section and footer, and stays dismissed for the session.
- "Discuss your project" opens `mailto:info@uexel.com`. To use a form, add WPForms Lite or Contact Form 7 (both free) and point the button there.

### 15 · Footer

The last container gets `[W: HTML] snippet: site-footer`, or you can rebuild it natively: a Grid container `{ux-footer__grid}` with Image, Text, Icon List and Social Icons widgets. It uses the real contact details, offices and social links from uexel.com.

---

## 4 · Responsive behaviour (built into the stylesheet)

| Width | What changes |
|---|---|
| ≤ 1180 px | Service cards go 2 columns; arrow grids go 3 columns; spacing tightens. |
| ≤ 1024 px | Burger + slide-down drawer; the hero, intro, featured case, AI rows, industries spotlight and testimonial stack; the process stepper becomes vertical; result cards become 2×2. |
| ≤ 760 px | Single column; the gallery, service cards, engagement cards and process phases become swipe rows; the hero keeps the dashboard + assistant (code panel and wires hide); no floating; the floating CTA bar shows only its button. |
| ≤ 420 px | The hero proof strip stacks. |

There's no horizontal overflow at 390 / 834 / 1024 / 1280 / 1440 px (checked in Chromium).

---

## 5 · Performance and accessibility

- **Weight:** CSS 120 KB raw, 24 KB gzipped (well commented; minify for production). JS 23 KB raw, 7 KB gzipped. Images are WebP/SVG, 4–13 KB each, plus one 75 KB photo; the logo dropped from 279 KB to 13 KB. Enable minification in your cache plugin.
- **Fonts:** Poppins 400/500/600 and Instrument Serif italic load with `display=swap`. For GDPR or speed, host them locally with OMGF (free) and filter `uexel_home_load_google_fonts` to `false`.
- **Images:** below-the-fold images are `loading="lazy"` with explicit width and height, so there's no layout shift.
- **Motion:** only `transform`, `opacity`, `filter` and `stroke-dashoffset` are animated. Loops pause off-screen. Reveals run once. Under `prefers-reduced-motion`, nothing hides, nothing loops, carousels start paused, the particle canvas shows one still frame and the process stepper is fully lit. If the script fails to load, content becomes visible after 2.5 s.
- **Semantics:** one `h1`, an `h2` per section and `h3` for cards; a skip link; landmark roles; a keyboard-operable menu, drawer, carousels (buttons and arrow keys) and tabs; visible focus rings (sky on dark backgrounds); decorative SVG is `aria-hidden`; the hero visual has a text alternative.
- **Contrast:** body text #374151 on white is 10.3:1; secondary #4b5563 is 7.6:1; accent blue #096dd9 on white is 5.0:1; on-dark #c3cfdb on #0a2e49 is 8.9:1.

---

## 6 · Content sources and items to verify before launch

Everything on the page comes from uexel.com (crawled 2026-11-27). These are the decisions made, and the items the client needs to confirm:

1. **Case studies.** The ERP and Healthcare pages on uexel.com list case studies (for example *"SAP Fiori app development: 21% influx in procurement accuracy"*) whose titles match Innowise's published case studies word for word. By the client's decision, the homepage shows only uExel's own products: LIS360, HOMS360, HMS360 and the Odoo partnership. **Recommend removing the borrowed case studies from the live site as well.**
2. **Statistics.** The page shows only the figures stated consistently on the homepage and About page: **14+ years (founded 2011), 120+ IT professionals, 1,100+ delivered projects, 50+ domains.** Not shown, because the pages contradict each other:
   - recurring customers: 93% vs 100%
   - team size: 600+ / 800+ / 1,600+
   - customers: 100+ from 60+ countries / 1,600+ from 40+ / 300+ from 60+
   - "5,000+ clients" and "6,000+ projects" on the healthcare page
3. **Testimonial.** The quote from Dr. Udo Richter (Director, Uconnect) is used as published. However, uexel.com repeats the same quote under five different companies, so **confirm the attribution and get permission** before launch.
4. **Partner and accreditation logos and names** (Uconnect, Medit360, Execudea, Green Squad, SDA Technology Hub, Odoo; PSEB, SECP, ISO, D&B, P@SHA in the Why section's laurels): confirm permission, and which ISO standard is held.
5. **Insights.** uexel.com has no published blog yet (its "Blogs" link goes to `#`), so the cards link to existing guide pages. Replace them with real posts when available.
6. **Visuals.** The case-study and hero interfaces are illustrative and labelled as such. The only product screenshots on uexel.com are 642 px wide and too small to use; supply full-resolution screenshots to replace them.
7. **Links.** LinkedIn on uexel.com points to an admin-dashboard URL, so the public company URL is used instead. The uXl-POS product page returns 404, so it isn't linked. The office numbers on the About page (05811-123123) look like placeholders, so only +92 319 4933426 is used.
8. **Design references.** Sections 03–14 follow the layouts and motion of Thoughtworks, Master of Code, HatchWorks, MASK AI, WebPhase, Globant and Accenture, rebuilt in uExel's own type, colours, copy and assets. No code, images or copy were taken from those sites. Master of Code and Globant block automated browsers, so they were studied from their page structure and an archived 2025 Globant homepage.

---

## 7 · Changing the design later

1. Edit `index.html` and/or `assets/`, then check the result in a browser.
2. Run `node tools/extract-snippets.mjs` (add `--base=https://your-site/wp-content/plugins/uexel-home/img/` if you paste snippets that contain images).
3. Re-paste only the snippets that changed, then re-zip and update the plugin if the CSS, JS, header or images changed.
