---
name: Indo Tropical Agriculture
description: Bilingual export catalog for Indonesian spices, nuts, coffee and seafood, built for commercial buyers.
colors:
  canopy-emerald: "oklch(50.8% 0.118 165.612)"
  deep-clove-leaf: "oklch(43.2% 0.095 166.913)"
  sunlit-fern: "oklch(59.6% 0.145 163.225)"
  fern-focus: "oklch(69.6% 0.17 162.48)"
  young-shoot-tint: "oklch(97.9% 0.021 166.113)"
  leaf-vein-border: "oklch(90.5% 0.093 164.15)"
  pure-chalk: "#ffffff"
  raw-rice-paper: "oklch(98.5% 0.001 106.423)"
  sun-bleached-linen: "oklch(97% 0.001 106.424)"
  stone-hairline: "oklch(92.3% 0.003 48.717)"
  river-pebble: "oklch(86.9% 0.005 56.366)"
  dried-husk: "oklch(70.9% 0.01 56.259)"
  warm-slate: "oklch(55.3% 0.013 58.071)"
  roasted-bark: "oklch(44.4% 0.011 73.639)"
  smoked-teak: "oklch(37.4% 0.01 67.558)"
  volcanic-ink: "oklch(21.6% 0.006 56.043)"
  chili-alert: "oklch(50.5% 0.213 27.518)"
  chili-wash: "oklch(97.1% 0.013 17.38)"
typography:
  display:
    fontFamily: "Fraunces, Geist, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0em"
  headline:
    fontFamily: "Fraunces, Geist, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.556
    letterSpacing: "0em"
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: "0em"
  mono-index:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
    fontFeature: "tnum"
rounded:
  badge: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
  section-sm: "80px"
  section-lg: "112px"
components:
  button-primary:
    backgroundColor: "{colors.canopy-emerald}"
    textColor: "{colors.pure-chalk}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.deep-clove-leaf}"
    textColor: "{colors.pure-chalk}"
  button-primary-nav:
    backgroundColor: "{colors.canopy-emerald}"
    textColor: "{colors.pure-chalk}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  button-secondary:
    backgroundColor: "{colors.pure-chalk}"
    textColor: "{colors.volcanic-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-secondary-hover:
    backgroundColor: "{colors.raw-rice-paper}"
    textColor: "{colors.volcanic-ink}"
  button-form-submit:
    backgroundColor: "{colors.canopy-emerald}"
    textColor: "{colors.pure-chalk}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "14px 24px"
  input-field:
    backgroundColor: "{colors.pure-chalk}"
    textColor: "{colors.volcanic-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  input-search:
    backgroundColor: "{colors.pure-chalk}"
    textColor: "{colors.volcanic-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "12px 16px 12px 48px"
  card-surface:
    backgroundColor: "{colors.pure-chalk}"
    textColor: "{colors.volcanic-ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  chip-category:
    backgroundColor: "{colors.pure-chalk}"
    textColor: "{colors.smoked-teak}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "4px 10px"
  locale-pill-active:
    backgroundColor: "{colors.canopy-emerald}"
    textColor: "{colors.pure-chalk}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  nav-header:
    backgroundColor: "{colors.pure-chalk}"
    textColor: "{colors.roasted-bark}"
    typography: "{typography.body}"
    padding: "16px 24px"
  accordion-faq:
    backgroundColor: "{colors.pure-chalk}"
    textColor: "{colors.volcanic-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "16px 24px"
---

# Design System: Indo Tropical Agriculture

## Overview

**Creative North Star: "The Tropical Trade Ledger"**

Indo Tropical Agriculture presents Indonesian agricultural and seafood exports with the calm authority of a printed commodity ledger and the clarity of a modern specification sheet. The system is grounded, precise and unhurried: an editorial display serif for headlines, a crisp sans for every trade figure, warm stone paper bands, and one botanical green family that marks what a buyer can act on.

Surfaces lean on generous negative space, 1px hairline borders and specimen-first product photography. Hierarchy reads from tone and type, not from decoration. The system rejects loud marketplace badges, heavy drop shadows, neon gradients and generic SaaS clutter, so a commercial buyer can compare specs, HS codes and contact routes without friction, in English or German.

**Key Characteristics:**
- Warm stone paper bands alternating down the page, anchored by a dark charcoal footer
- One botanical green family: a deep green for every action, a lighter green reserved for large display moments
- Fraunces display headlines over restrained Geist UI type, with Geist Mono for numbered indices
- Hairline-defined containers with whisper-quiet elevation and reduced-motion-aware reveals

## Colors

A disciplined single-family palette: warm mineral neutrals carry the page, and a botanical green family marks action and emphasis so product photography and specification figures stay central.

### Primary
- **Canopy Emerald** (`canopy-emerald`): The action colour. Fills every primary button (hero, navigation, catalog CTAs, form submit), the active locale pill and the skip link; colours the brand wordmark, numbered value indices, specification values and inline link hovers. White text on it clears 4.5:1.
- **Deep Clove Leaf** (`deep-clove-leaf`): The pressed-and-hovered shade. Hover fill for primary buttons and the heading ink inside green-tinted callouts.
- **Sunlit Fern** (`sunlit-fern`): Display-only accent. The highlighted second line of the hero headline, the hero stat figures, and decorative icons beside headings. Never carries small text and never sits behind white text.
- **Fern Focus** (`fern-focus`): Keyboard focus rings (2px with 2px offset), focused input borders, and the small live-status dots beside WhatsApp numbers.
- **Young Shoot Tint** (`young-shoot-tint`): Soft botanical surface for the Quick Response card, pull-quotes, success banners and category card hovers.
- **Leaf Vein Border** (`leaf-vein-border`): Hairline frame for green-tinted callouts and confirmation banners.

### Neutral
- **Pure Chalk** (`pure-chalk`): Card and form panel fill, the About band, secondary button fill, and text on green fills.
- **Raw Rice Paper** (`raw-rice-paper`): The featured catalog band, specification table headers and row hovers, secondary button hover.
- **Sun-Bleached Linen** (`sun-bleached-linen`): Base canvas for the hero, contact band, FAQ and inner catalog pages.
- **Stone Hairline** (`stone-hairline`): The ubiquitous 1px border: cards, navigation bar, section dividers, specification rows.
- **River Pebble** (`river-pebble`): The firmer 1px border on inputs, selects and secondary outline buttons.
- **Dried Husk** (`dried-husk`): Non-text marks only: breadcrumb chevrons, search icons, empty-state glyphs. Too light for text.
- **Warm Slate** (`warm-slate`): Small secondary text: section labels, stat labels, card summaries, parent breadcrumbs. Sits just under 4.5:1 on Sun-Bleached Linen, so keep it on Pure Chalk or Raw Rice Paper for anything a buyer must read.
- **Roasted Bark** (`roasted-bark`): Reading ink for paragraphs, product descriptions, navigation links and specification labels.
- **Smoked Teak** (`smoked-teak`): Strong UI ink for category chips, underlined secondary links and mobile menu items.
- **Volcanic Ink** (`volcanic-ink`): Headlines, section titles, input values, and the footer surface.

### Semantic
- **Chili Alert** (`chili-alert`) on **Chili Wash** (`chili-wash`): Form submission errors only, as a 1px-bordered banner.

### Named Rules
**The Single-Botanical Voice Rule.** Green is the only hue with meaning. Canopy Emerald carries action and specification values; Sunlit Fern carries display emphasis; nothing else gets a brand colour, and categories never get a rainbow.

**The Action-Green Contrast Rule.** Any green that carries text under 24px, or sits behind white text, is Canopy Emerald or darker. Sunlit Fern appears only at display sizes (24px bold and up) or as a non-text mark.

**The Alternating Paper Band Rule.** Adjacent full-width sections step across Sun-Bleached Linen, Raw Rice Paper and Pure Chalk before anchoring in Volcanic Ink at the footer, so hierarchy reads without heavy dividers.

## Typography

**Display Font:** Fraunces (fallback: Geist, system-ui, sans-serif)
**Body Font:** Geist (fallback: system-ui, sans-serif)
**Label/Mono Font:** Geist Mono (fallback: ui-monospace, monospace)

**Character:** Soft-serif botanical authority over crisp European trade utility. Fraunces gives headlines provenance while staying legible with long German compounds (balanced wrapping, automatic hyphenation); Geist keeps dense specifications and inquiry forms easy to scan.

### Hierarchy
- **Display** (700, 60px desktop / 36px mobile, line-height 1 / 40px): The home hero headline only, with its second line in Sunlit Fern.
- **Headline** (700, 48px desktop / 30px mobile, line-height 1 / 36px, -0.025em): Section headings on the home page and product, category, FAQ and CTA titles on inner pages.
- **Title** (600–700, 16–18px, line-height 24–28px): Product card names, value list titles, contact card headings, footer column heads. Always Geist.
- **Lead** (400, 20px desktop / 18px mobile, line-height 1.625): Hero subtitle and section introductions, held to a 36–42rem measure with pretty wrapping.
- **Body** (400, 16px, line-height 1.625): Paragraphs, product descriptions, FAQ answers. Held to a ~74-character measure (`max-w-measure`, 52ch of Geist) with pretty wrapping.
- **Label** (500–600, 12–14px, line-height 16–20px): Form labels, category chips, breadcrumbs, specification keys, stat labels.
- **Mono Index** (600, 14px, tabular figures): The 01–04 value indices and aligned numeric figures.

### Named Rules
**The Editorial-Head, Utilitarian-Spec Rule.** Fraunces is reserved for page titles and section headlines (h1/h2). Cards, navigation, forms and trade specifications stay in Geist, with Geist Mono only for indices and tabular figures.

## Layout

Every page shares one centred 1152px container (896px for the single-column FAQ list), with 16px mobile and 24px tablet-and-up gutters. Section rhythm is generous: 80px vertical padding on mobile, 112px on desktop. The fixed navigation bar needs 96–112px of top clearance on heroes and breadcrumbs.

- **Hero split:** a 12-column grid, 7 columns of copy and pill actions beside 5 columns of feathered specimen photography, with a hairline-topped stats row beneath (4 columns desktop, 2 mobile). Stacks to one column below 1024px, actions going full width.
- **Catalog grids:** featured products run 2 columns on mobile and 3 on desktop (16–24px gaps); the full catalog steps 2 → 3 → 4; category cards 1 → 2 → 3.
- **Editorial and ledger splits:** About pairs narrative and a Vision/Mission definition list beside a hairline-divided numbered values list; product detail pairs 4:3 media with the specification ledger; Contact sets a 3-column form panel against a 2-column stack of contact cards.
- **Footer:** three columns (company, quick links, contact) above a centred copyright rule.

## Elevation & Depth

Depth is tonal and hairline-defined, not shadow-driven. Surfaces separate by stepping across the warm stone paper tones and by crisp 1px Stone Hairline borders. A whisper-quiet shadow gives cards, image frames and primary buttons a faint lift; heavier elevation belongs only to floating overlays.

### Shadow Vocabulary
- **Structural Whisper** (`box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`): Primary buttons, product image frames, form and contact panels, category chips.
- **Overlay Lift** (`box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`): The expanded mobile navigation menu only.
- **Frosted Navigation Surface** (`background: rgb(255 255 255 / 0.8); backdrop-filter: blur(12px)`): The fixed top bar, closed by a 1px Stone Hairline bottom border.

### Motion
Scroll reveals fade up 20px over 0.4s ease-out with a 50ms stagger between cards, and only hide content when JavaScript is present to reveal it. Links and buttons shift colour over 200ms; product photos zoom to 1.03 over 300ms on hover; buttons press down 1px when active. Under reduced motion every element renders immediately at full opacity and anchor scrolling jumps.

### Named Rules
**The Hairline-First Elevation Rule.** Depth comes from tone steps and 1px borders. Structural Whisper is the strongest shadow a resting element gets; Overlay Lift is reserved for things that float over the page.

## Shapes

A tiered radius language with quiet editorial framing:

- **Full pill (9999px):** Hero and catalog CTA buttons, the navigation CTA, the desktop language switcher capsule, product-detail category tags.
- **Large media frame (24px):** The product-detail hero image.
- **Cards and panels (16px):** Product image frames, category cards, the contact form panel, contact cards, CTA banners, the specification ledger.
- **Controls (12px):** Text inputs, selects, textareas, the form submit button, catalog search, FAQ accordions, status banners.
- **Sub-controls (6–8px):** Mobile menu links and language buttons (8px), category chips on product images (6px).
- **Signature treatment:** The hero clove specimen dissolves into the Sun-Bleached Linen canvas through a soft radial mask and multiply blending, so the product sits on the page rather than in a box. Product photography uses a 4:5 portrait crop with a faint dark scrim rising from the bottom.

## Components

Refined and restrained: hairline containers, confident pill actions with a 1px press, and typographic hover shifts rather than bouncy motion.

### Buttons
- **Shape:** Full pill for marketing and navigation actions; 12px corners for the full-width form submit and mobile menu CTA.
- **Primary:** Canopy Emerald fill, white semibold label, 14px × 28px padding (10px × 20px and medium weight in the navigation bar), Structural Whisper shadow.
- **Hover / Focus / Active:** Shifts to Deep Clove Leaf over 200ms; presses down 1px; shows a 2px Fern Focus ring with 2px offset on keyboard focus. Disabled drops to 50% opacity with a not-allowed cursor.
- **Secondary:** Pure Chalk fill, Volcanic Ink semibold label, 1px River Pebble border, Raw Rice Paper on hover.
- **Tertiary:** Underlined 14–16px Smoked Teak text that shifts to Canopy Emerald on hover.

### Chips and Category Badges
- **Style:** A Pure Chalk box at 90% opacity, 12px semibold Smoked Teak label, 4px × 10px padding, 6px corners, floating 12px inside the top-left of each product image. The label is translated per locale.
- **Detail variant:** A full pill (6px × 12px padding, 14px label) on product-detail hero images.

### Cards and Containers
- **Corner style:** 16px.
- **Background:** Pure Chalk with a 1px Stone Hairline border for structured panels; product grids use a frameless 4:5 image with the name and summary set beneath, unboxed.
- **Shadow strategy:** Structural Whisper on image frames and form panels; hairline-only on category cards and CTA banners.
- **Internal padding:** 20–32px, opening to 40px on desktop CTA banners.

### Inputs and Fields
- **Style:** Pure Chalk fill, 1px River Pebble border (Stone Hairline on catalog search), 12px corners, 10px × 16px padding (48px left padding when an icon leads). Labels sit above in 14px medium Volcanic Ink, with an asterisk on required fields.
- **Focus:** The border shifts to Fern Focus with a soft 2px Fern Focus ring at 20% opacity.
- **Feedback:** Success and error banners appear above the fields with polite live announcement: Young Shoot Tint with Canopy-family text for success, Chili Wash with Chili Alert for errors. Error copy is always translated; the form never shows raw server messages.

### Navigation and Language Switcher
- A fixed, full-width frosted bar with a 1px Stone Hairline bottom border. The Canopy Emerald wordmark (20px bold) sits left; 16px medium Roasted Bark links, the pill CTA and a bordered EN/DE capsule sit right, the active locale filled Canopy Emerald. Below 768px it collapses to an icon toggle that opens an Overlay Lift menu with full-width links, a block CTA and full language names.

### Signature Components
- **Specification Ledger Card:** A 16px Pure Chalk panel framed in Stone Hairline. A Raw Rice Paper header bar carries a 14px semibold title and a Fern Focus clipboard icon; hairline-divided definition rows pair Roasted Bark keys on the left with semibold Canopy Emerald trade values on the right.
- **Numbered Values List:** A vertical stack divided by 1px Stone Hairline rules, pairing 14px Geist Mono indices (01–04) in Canopy Emerald with a Geist title and short explanation.

## Do's and Don'ts

### Do:
- **Do** follow **The Single-Botanical Voice Rule**: actions and specification values in Canopy Emerald, display emphasis in Sunlit Fern, everything else in the stone neutrals.
- **Do** follow **The Action-Green Contrast Rule**: check that every green carrying small text or a white label is Canopy Emerald or darker.
- **Do** follow **The Alternating Paper Band Rule**: step full-width sections across Sun-Bleached Linen, Raw Rice Paper and Pure Chalk, separated by 1px hairlines rather than shadows.
- **Do** follow **The Editorial-Head, Utilitarian-Spec Rule**: Fraunces for h1/h2 with balanced wrapping and hyphenation; Geist and Geist Mono for everything else.
- **Do** give every interactive control a visible 2px Fern Focus ring and a reduced-motion fallback that keeps content visible.
- **Do** design every string for German first: flexible widths, hyphenation, and translated labels, chips and error messages.

### Don't:
- **Don't** introduce secondary brand hues, multi-colour category palettes, neon gradients or loud promotional badges.
- **Don't** use Sunlit Fern for button fills, body text or small labels.
- **Don't** give static cards, specification tables or buttons anything heavier than Structural Whisper; Overlay Lift is for floating menus only.
- **Don't** use Fraunces for body paragraphs, specification values, form labels or navigation links.
- **Don't** add unverified badges, fake ratings or decorative overlays on product photography; keep 4:5 and 4:3 images clean with at most one category chip.
- **Don't** drop the 1px borders from inputs or specification rows in favour of shadow-only separation.
