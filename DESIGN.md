---
name: "Indo Tropical Agriculture"
description: "Authoritative editorial commodity trade catalog pairing botanical provenance with spec-ready commercial clarity."
colors:
  canopy-emerald: "#059669"
  deep-clove-leaf: "#047857"
  fern-focus: "#10b981"
  young-shoot-tint: "#ecfdf5"
  leaf-vein-border: "#a7f3d0"
  forest-canopy-ink: "#065f46"
  pure-chalk: "#ffffff"
  raw-rice-paper: "#fafaf9"
  sun-bleached-linen: "#f5f5f4"
  stone-hairline: "#e7e5e4"
  river-pebble: "#d6d3d1"
  dried-husk: "#a8a29e"
  warm-slate: "#78716c"
  roasted-bark: "#57534e"
  smoked-teak: "#44403c"
  volcanic-ink: "#1c1917"
  chili-alert: "#b91c1c"
  chili-wash: "#fef2f2"
typography:
  display:
    fontFamily: "Fraunces, Geist, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Fraunces, Geist, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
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
  button-secondary:
    backgroundColor: "{colors.pure-chalk}"
    textColor: "{colors.volcanic-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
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
  nav-header:
    backgroundColor: "{colors.pure-chalk}"
    textColor: "{colors.roasted-bark}"
    typography: "{typography.label}"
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

Indo Tropical Agriculture presents Indonesian agricultural and seafood exports with the calm authority of a printed commodity ledger paired with modern specification clarity. Grounded, precise, and unhurried, the system pairs an expressive display serif with crisp sans-serif trade figures across warm stone paper bands and a single botanical emerald accent.

Rather than chasing noisy marketplace tropes, surfaces rely on generous negative space, crisp 1px borders, and specimen-first photography. The aesthetic explicitly rejects loud marketplace badges, heavy drop shadows, neon gradients, and generic SaaS clutter so commercial buyers can evaluate specs, HS codes, and direct inquiries without friction.

**Key Characteristics:**
- Warm stone paper bands alternating across light neutrals before anchoring in a dark charcoal footer
- Single botanical emerald accent carrying all primary actions, statistical callouts, and verified specification values
- Editorial Fraunces display headlines paired with restrained Geist UI typography and tabular Geist Mono indices
- Tonal-layered, hairline-defined containers with whisper-quiet structural elevation and gentle reduced-motion-aware reveals

## Colors

A disciplined single-accent palette anchored by warm mineral neutrals and one botanical emerald family, keeping product photography and specification figures at the center of attention.

### Primary
- **Canopy Emerald** (`canopy-emerald`): Core brand accent for primary pill CTAs, brand wordmark, active locale pill, hero highlight text, and headline export metrics.
- **Deep Clove Leaf** (`deep-clove-leaf`): Interactive hover fill on primary buttons, specification value emphasis in product ledgers, inline link hovers, and product card title hover shifts.
- **Fern Focus** (`fern-focus`): High-visibility keyboard focus rings (`2px`), active form field borders, live WhatsApp status indicators, and small specification icons.
- **Young Shoot Tint** (`young-shoot-tint`): Soft botanical surface wash for the Quick Response card, left-bordered pull-quotes, success banners, and subtle category card hover states.
- **Leaf Vein Border** (`leaf-vein-border`): Soft botanical hairline framing emerald-tinted callout cards and confirmation banners (paired with slightly deeper `emerald-300` borders on category card hovers).
- **Forest Canopy Ink** (`forest-canopy-ink`): High-contrast dark emerald ink for headings and links nested inside botanical-tinted containers.

### Neutral
- **Pure Chalk** (`pure-chalk`): Elevated card fill, form container surface, About section band, secondary pill CTA background, and crisp text on emerald fills.
- **Raw Rice Paper** (`raw-rice-paper`): Featured catalog section band, specification table header fill, and subtle row hover state.
- **Sun-Bleached Linen** (`sun-bleached-linen`): Base canvas for the Hero, Contact, FAQ, and inner catalog/detail pages.
- **Stone Hairline** (`stone-hairline`): Ubiquitous `1px` border defining cards, navigation bar, section dividers, specification row rules, and fallback media frames.
- **River Pebble** (`river-pebble`): Tactile `1px` border on form inputs, select controls, secondary outline buttons, and muted empty-state icons.
- **Dried Husk** (`dried-husk`): Quiet neutral for input placeholders, breadcrumb chevrons, and search field icons.
- **Warm Slate** (`warm-slate`): Numbered section kickers (`01 —`, `02 —`, `03 —`), product freshness timestamps, card summary excerpts, and parent breadcrumb links.
- **Roasted Bark** (`roasted-bark`): Primary reading ink for paragraphs, product descriptions, desktop navigation links, and specification labels.
- **Smoked Teak** (`smoked-teak`): Strong UI ink for category overlay badges, certification text tags, underlined secondary links, and mobile menu items.
- **Volcanic Ink** (`volcanic-ink`): Primary ink for display headlines, section titles, active input values, and the dark anchor surface of the site footer.

### Semantic Feedback
- **Chili Alert** (`chili-alert`) and **Chili Wash** (`chili-wash`): Used exclusively for form validation and submission error banners (`1px` error border on soft wash).

### Named Rules
**The Single-Botanical Voice Rule.** Canopy Emerald and Deep Clove Leaf carry all interactive intent, specification values, and key statistics; never introduce secondary brand hues or decorative category rainbows.

**The Alternating Paper Band Rule.** Adjacent full-width sections alternate across warm stone tones (`sun-bleached-linen`, `raw-rice-paper`, `pure-chalk`) before anchoring in `volcanic-ink` at the footer so hierarchy reads without heavy dividers.

## Typography

**Display Font:** Fraunces (fallback: Geist, system-ui, sans-serif)
**Body Font:** Geist (fallback: system-ui, sans-serif)
**Label/Mono Font:** Geist Mono (fallback: ui-monospace, monospace)

**Character:** Soft-serif botanical authority meets crisp European trade utility. Fraunces brings editorial provenance to section and product titles without sacrificing legibility in German compound nouns (`hyphens-auto`, `text-balance`), while Geist keeps dense specifications and inquiry forms effortless to scan.

### Hierarchy
- **Display** (`700` bold, `3.75rem` / `60px` desktop scaling from `2.25rem` / `36px` mobile, `1.05` line-height, `-0.025em` tracking): Reserved for the Hero headline and primary product `<h1>` titles.
- **Headline** (`700` bold, `3rem` / `48px` desktop scaling from `1.875rem` / `30px`, `1.1` line-height, `-0.025em` tracking): Major landing section headings (`01` Products, `02` About, `03` Contact) and FAQ/PageCTA headings.
- **Title** (`700` bold / `600` semibold, `1.125rem–1.25rem` / `18px–20px`, `1.4` line-height): Card headings, contact column titles, and value propositions rendered in Geist.
- **Body** (`400` regular, `1rem–1.125rem` / `16px–18px`, `1.625` line-height): Editorial introductions, product descriptions, FAQ answers, and form inputs (`max-w-xl` to `max-w-2xl` measure with `text-pretty`).
- **Label** (`500` medium / `600` semibold, `0.75rem–0.875rem` / `12px–14px`, `1.43` line-height): Section kickers, category badges, breadcrumb paths, form labels, and table keys.
- **Mono Index** (`600` semibold, `0.875rem` / `14px`, `tabular-nums`): Numbered value indices (`01`–`04`) in the About ledger and aligned quantitative figures.

### Named Rules
**The Editorial-Head, Utilitarian-Spec Rule.** Fraunces is reserved strictly for page titles and section headlines (`h1`/`h2`); all cards, navigation, forms, and trade specifications stay in Geist (with Geist Mono for numbered indices and tabular figures).

## Layout

Pages share a disciplined `1152px` (`max-w-6xl`) centered reading and catalog grid (`896px` / `max-w-4xl` for the single-column FAQ accordion list), framed by `16px` mobile and `24px` tablet-and-up horizontal gutters. Vertical section cadence is generous and unhurried (`80px` mobile, `112px` desktop), with a fixed top navigation bar requiring `96px–112px` top clearance (`pt-24` to `pt-28`) on heroes and breadcrumbs.

- **Hero Split**: Asymmetric 12-column grid (`7` columns copy and pill actions on the left, `5` columns feathered clove specimen on the right), anchored below by a top-bordered 4-column metric bar (`2` columns on mobile).
- **Catalog Grids**: Homepage featured products use a `2`-column mobile / `3`-column desktop grid (`16px–24px` gaps); the full 44-item catalog scales `2 → 3 → 4` columns across breakpoints (`md:` to `xl:`), while category cards use `1 → 2 → 3` columns.
- **Editorial & Ledger Splits**: The About section pairs narrative + Vision/Mission (`dl`) beside a hairline-divided numbered values stack (`lg:grid-cols-2`, `40px–64px` gap); Product Detail pages pair `4:3` specimen media beside the specification ledger (`lg:grid-cols-2`); the Contact section balances a `3`-column form card against a `2`-column direct sales stack (`md:grid-cols-5`).
- **Footer**: Dark 3-column summary (`company`, `quick links`, `contact`) above a centered copyright rule.

## Elevation & Depth

Depth is **tonal-layered and hairline-defined** rather than shadow-driven. Surface hierarchy emerges primarily from stepping across warm stone paper tones (`sun-bleached-linen`, `raw-rice-paper`, `pure-chalk`) bounded by crisp `1px` `stone-hairline` borders. Whisper-quiet ambient shadows provide subtle lift on interactive cards and primary controls, while heavier elevation is isolated to floating overlays.

### Shadow Vocabulary
- **Structural Whisper** (`box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`): Applied sparingly to primary CTA pills, search inputs, category overlay chips, and main card shells to gently separate paper planes.
- **Overlay Lift** (`box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`): Reserved exclusively for the expanded mobile navigation drawer overlapping page content.
- **Frosted Navigation Surface** (`background: rgba(255, 255, 255, 0.8); backdrop-filter: blur(12px)`): Keeps the fixed top bar translucent and anchored by a bottom `1px` `stone-hairline` border.
- **Motion Grammar** (gated under `prefers-reduced-motion: no-preference`): IntersectionObserver scroll reveals (`fade-up`, `0.4s ease-out`, `20px` vertical rise, `50ms` card stagger), `200ms` color transitions on links/buttons, and `300ms` `scale(1.03)` image hover zoom. Under `prefers-reduced-motion: reduce`, all elements render immediately at full opacity with auto scroll.

### Named Rules
**The Hairline-First Elevation Rule.** Depth comes from warm tonal steps and crisp `1px` `stone-hairline` borders; `shadow-sm` stays whisper-quiet on cards and primary controls, and `shadow-lg` is reserved exclusively for floating overlays such as the mobile navigation drawer.

## Shapes

The system uses a clear, tiered corner radius hierarchy paired with quiet editorial framing:

- **Full Pill (`9999px`)**: Primary and secondary hero/CTA buttons, desktop language switcher capsule, and product-detail category tags.
- **Large Media Frame (`24px`)**: Hero-scale `4:3` product detail image container (`rounded-3xl`).
- **Card & Panel Containers (`16px`)**: Product cards, category cards, contact form panel, info cards, PageCTA banner, and specification ledger card (`rounded-2xl`).
- **Controls & Inputs (`12px`)**: Text inputs, selects, textareas, form submit button, search bar, FAQ accordions, and status alert banners (`rounded-xl`).
- **Sub-Controls & Overlay Chips (`6px–8px`)**: Mobile menu links and language buttons (`8px`), homepage/catalog product category overlay badges (`6px`).
- **Signature Treatments**: The hero clove specimen blends directly into the `sun-bleached-linen` canvas using a soft radial gradient mask (`ellipse 48% 46% at 52% 50%`) and `mix-blend-multiply`; product gallery frames use a `4:5` portrait crop with a subtle bottom dark scrim (`from-stone-900/50`) for depth; editorial quotes use a sharp `4px` Canopy Emerald left rule with `8px` right corners.

## Components

Refined and restrained — crisp hairline containers, confident pill CTAs with subtle `1px` press feedback, and clean typographic hover shifts rather than bouncy animations.

### Buttons
- **Shape:** Full pill (`9999px` radius) for marketing and navigation actions; softly rounded (`12px` radius) for full-width form submission and mobile block CTAs.
- **Primary:** Solid Canopy Emerald fill with Pure Chalk semibold label, `14px 28px` padding (`10px 20px` in the nav bar), and whisper-quiet structural shadow.
- **Hover / Focus:** Transitions smoothly (`200ms`) to Deep Clove Leaf on hover, depresses `1px` vertically on `:active`, and displays a `2px` Fern Focus ring with `2px` offset on `:focus-visible`.
- **Secondary:** Pure Chalk fill, Volcanic Ink semibold label, `1px` River Pebble border, shifting to Raw Rice Paper on hover. Tertiary links render as underlined `14px–16px` Smoked Teak text shifting to Deep Clove Leaf.

### Chips & Category Badges
- **Style:** Compact Pure Chalk pill-box (`4px 10px` padding, `6px` radius) floating `12px` inset at the top-left of `4:5` product thumbnails with Smoked Teak `12px` semibold text and subtle shadow.
- **Detail Variant:** Full pill (`9999px` radius, `6px 12px` padding) with a `16px` Fern Focus tag icon on product detail hero images.

### Cards & Containers
- **Corner Style:** `16px` (`rounded-2xl`) across catalog cards, category cards, contact form shells, and PageCTA panels.
- **Background:** Pure Chalk for structured panels (`border: 1px solid stone-hairline`), or frameless `4:5` stone-backed image frame with unboxed title/summary stack beneath on product grids.
- **Shadow Strategy:** Structural Whisper (`shadow-sm`) on image frames and form panels; flat `1px` hairline-only on category cards and PageCTA banners.
- **Internal Padding:** `20px–32px` (`p-5` to `p-8`, expanding to `p-10` / `40px` on PageCTA desktop banners).

### Inputs & Fields
- **Style:** Pure Chalk fill, `1px` River Pebble border (`stone-hairline` on catalog search), `12px` radius, `10px 16px` padding (`48px` left padding on icon-prefixed search). Placeholders sit in Dried Husk (`#a8a29e`).
- **Focus:** Shifts border to Fern Focus paired with a `2px` soft botanical ring (`ring-emerald-500/20` on contact inputs; solid `2px` Fern Focus ring on catalog search).
- **Error / Disabled:** Form submit buttons drop to `50%` opacity with `not-allowed` cursor while submitting; errors display in a `12px`-rounded Chili Wash banner with Chili Alert text and `aria-live="polite"`.

### Navigation & Language Switcher
- Fixed full-width frosted header (`Pure Chalk` at `80%` opacity with `12px` backdrop blur and `1px` `stone-hairline` bottom border). Brand wordmark in `20px` bold Canopy Emerald on the left; Roasted Bark `16px` medium links, pill CTA, and bordered EN/DE capsule switcher on the right (`4px` outer padding, active locale filled in Canopy Emerald). Collapses below `768px` into an icon toggle opening an `Overlay Lift` drawer.

### Signature Components
- **Specification Ledger Card:** Pure Chalk `16px`-rounded container framed in `1px` `stone-hairline`. Opens with a Raw Rice Paper header bar (`12px 16px` padding, `1px` bottom border) and `14px` semibold title with a Fern Focus clipboard icon, followed by hairline-divided `<dl>` rows (`10px 16px` padding) pairing Roasted Bark keys (left) with Deep Clove Leaf semibold trade values (right).
- **Numbered Values Index:** Vertical stack divided by `1px` `stone-hairline` rules (`border-y divide-y`), pairing `14px` tabular Geist Mono indices (`01`–`04`) in Canopy Emerald with crisp Geist title + body explanations.

## Do's and Don'ts

### Do:
- **Do** follow **The Single-Botanical Voice Rule**: route primary CTAs, specification values, and key statistics strictly through `canopy-emerald` and `deep-clove-leaf`.
- **Do** follow **The Alternating Paper Band Rule**: alternate full-width sections across `sun-bleached-linen`, `raw-rice-paper`, and `pure-chalk` with `1px` `stone-hairline` borders rather than heavy card drop shadows.
- **Do** follow **The Editorial-Head, Utilitarian-Spec Rule**: reserve Fraunces for `h1`/`h2` titles (`hyphens-auto`, `text-balance`) and keep all forms, specs, cards, and navigation in Geist / Geist Mono (`tabular-nums`).
- **Do** preserve keyboard accessibility and motion restraint on every interactive control (`focus-visible` `2px` `fern-focus` ring with offset, and `@media (prefers-reduced-motion: reduce)` fallbacks).
- **Do** maintain full English and German copy resilience by keeping hyphenation (`hyphens-auto`) and flexible container widths across longer German trade terms.

### Don't:
- **Don't** introduce secondary brand hues, multi-color category palettes, neon gradients, or loud promotional marketplace badges.
- **Don't** apply `shadow-lg` or heavy ambient drop shadows to static cards, spec tables, or buttons — keep cards hairline-defined (`stone-hairline`) and reserve `Overlay Lift` strictly for floating drawers/menus.
- **Don't** use Fraunces for body paragraphs, spec table values, form labels, or navigation links.
- **Don't** add unverified badges, fake ratings, or decorative stock overlays on product specimen photography; keep `4:5` / `4:3` imagery clean with at most one subtle `chip-category` tag.
- **Don't** strip `1px` borders from inputs or specification rows in favor of shadow-only separation.
