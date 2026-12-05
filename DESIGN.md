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

<!-- impeccable:design-map -->
Name: Indo Tropical Agriculture
Colors: primary: canopy-emerald oklch(50.8% 0.118 165.612); neutral: pure-chalk #ffffff; semantic: chili-alert oklch(50.5% 0.213 27.518); primary: deep-clove-leaf oklch(43.2% 0.095 166.913) (+14 more in the sidecar)
Fonts: Fraunces (display, headline); Geist (title, body, label); Geist Mono (mono-index)
Spacing: xs 8px, sm 16px, md 24px, lg 32px, xl 48px, section-sm 80px, section-lg 112px
Radius: badge 6px, sm 8px, md 12px, lg 16px, xl 24px, pill 9999px
North Star: "The Tropical Trade Ledger"
Rules:
- The Single-Botanical Voice Rule. Green is the only hue with meaning.
- The Action-Green Contrast Rule. Any green that carries text under 24px, or sits behind white text, is Canopy Emerald or darker.
- The Alternating Paper Band Rule. Adjacent full-width sections step across Sun-Bleached Linen, Raw Rice Paper and Pure Chalk before anchoring in Volcanic Ink at the footer, so hierarchy reads without heavy dividers.
- The Editorial-Head, Utilitarian-Spec Rule. Fraunces is reserved for page titles and section headlines (h1/h2).
- The Hairline-First Elevation Rule. Depth comes from tone steps and 1px borders.
Elevation:
- Structural Whisper: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)
- Overlay Lift: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)
- Frosted Navigation Surface: background: rgb(255 255 255 / 0.8); backdrop-filter: blur(12px)
Don't:
- Don't introduce secondary brand hues, multi-colour category palettes, neon gradients or loud promotional badges.
- Don't use Sunlit Fern for button fills, body text or small labels.
- Don't give static cards, specification tables or buttons anything heavier than Structural Whisper; Overlay Lift is for floating menus only.
- Don't use Fraunces for body paragraphs, specification values, form labels or navigation links.
- Don't add unverified badges, fake ratings or decorative overlays on product photography; keep 4:5 and 4:3 images clean with at most one category chip.
- Don't drop the 1px borders from inputs or specification rows in favour of shadow-only separation.
Do:
- Do follow The Single-Botanical Voice Rule: actions and specification values in Canopy Emerald, display emphasis in Sunlit Fern, everything else in the stone neutrals.
- (+5 more)
Full: .impeccable/design-full.md (read a section when you need its detail)
