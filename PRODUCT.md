# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are global commodity traders and brokers comparing FOB pricing, HS codes, product specifications, and container loads across Indonesian suppliers. Served in English (`en`) and German (`de`), covering European Union (including DACH), Asia, Middle East, and Americas trade buyers.

## Product Purpose

Showcase Indo Tropical Agriculture's 44-product export catalog (Spices, Herbs, Nuts, Coffee, Beans, Seafood) with reference pricing, HS codes, Incoterms, export compliance/documentation guides, and direct inquiry channels so commercial buyers can evaluate supply readiness and request quotes or verification samples via the contact form, email, phone, or WhatsApp.

## Positioning

Direct Indonesian farm and cooperative network across major growing regions (Sumatra, Java, Kalimantan, Sulawesi, Papua) providing verifiable origin traceability and pre-shipment laboratory testing/quality inspection (moisture content, impurity analysis, grading).

## Operating Context

B2B agricultural and seafood export workflow—comparing USD/TON reference pricing and FOB Surabaya / CIF terms, checking HS codes and EU/US duties, sizing orders from 1 MT bulk MOQ to 20ft FCL (typically 15–18 MT; product-specific loads such as 8 MT for fresh ginger), ordering 500g–1kg verification samples (at cost plus shipping, deductible from first bulk order), and settling via T/T (30% deposit / 70% pre-shipment) or irrevocable L/C at sight in USD or EUR. End-to-end export documentation includes commercial invoice, packing list, bill of lading, certificate of origin, phytosanitary certificate, destination-specific certificates, and lab test reports on request. Typical transit times: 25–35 days to European ports (Rotterdam, Hamburg, Antwerp), 7–20 days to Asia/Middle East, 30–40 days to Americas East Coast. Sales outreach runs via `/api/contact` email (`exports@indotropicalagriculture.com`), phone, and bilingual WhatsApp (`+62813 3126 1210` English; `+62812 3666 994` German) with a 24-hour response commitment.

## Capabilities and Constraints

Existing bilingual Next.js 16 (App Router) statically generated web platform (`en` unprefixed internally, `de` prefixed `/de/...`) deployed on Vercel at `https://indotropicalagriculture.com`. Centralized catalog and reference data in `data/` (`products.json` with 44 items: Spices 22, Herbs 11, Seafood 4, Nuts 3, Coffee 2, Beans 2; plus `hs-codes.ts`, `comparisons.ts`, `destinations.ts`, `industries.ts`, `glossary.ts`, `blog-posts.ts`). Contact form delivers via Resend (`/api/contact`) with inbound email forwarding (`/api/resend-inbound`). All user-facing keys must exist in both `messages/en.json` and `messages/de.json` (`t.raw()` throws on missing keys), and all dynamic routes live under `app/[locale]/` with `generateStaticParams()`. Deliberately undecided: whether Seafood (tuna) will be elevated into top-level brand messaging or remain a catalog category, and whether off-repo certifications, partner logos, or farm/facility photos will be added later.

## Brand Commitments

Brand name **Indo Tropical Agriculture** (Jakarta, Indonesia). Verified company facts and claims that future work must preserve verbatim or accurately: "100% Direct from Farmers", "15+ Years Experience", "24/7 Support", "Worldwide / Global Shipping"; Vision ("Providing fresh and high-quality Indonesian agricultural products to the world."); Mission ("To realize our vision, we are committed to supporting Indonesian farmers to improve their well-being and quality of life through education and training."); FAQ commercial terms (1 MT MOQ / 20ft FCL, 500g–1kg paid samples deductible from first bulk order, T/T 30/70 & L/C at sight in USD/EUR, FOB & CIF, full export documentation, lab test reports on request); catalog USD/TON pricing and specs in `data/products.json`; and official contact channels (`exports@indotropicalagriculture.com`, `+62813 3126 1210` EN, `+62812 3666 994` DE, Jakarta / FOB Surabaya). Existing brand assets: `app/logo.svg`, `app/logo.png`, `app/og-image.svg`, and favicon/PWA icon set. Voice: direct, trade-competent B2B exporter tone in English and German.

## Evidence on Hand

`data/products.json` (44 products with verified prices, HS codes, Incoterms, EN/DE descriptions, specs), `public/products/*.webp` (44 product photos), bilingual trade reference modules in `data/` (`hs-codes.ts`, `destinations.ts`, `industries.ts`, `comparisons.ts`, `glossary.ts`, `blog-posts.ts`), and logo/OG assets (`app/logo.svg`, `app/logo.png`, `app/og-image.svg`). **Absences that future work must not fabricate**: no named buyer testimonials, client logos, case studies, press mentions, downloadable certification PDFs/badges (e.g. ISO, HACCP, Organic, MSC), farm/facility photography, or team portraits exist in the repository.

## Product Principles

1. **Spec-first utility for commodity buyers**: Surface FOB pricing, HS codes, grading/moisture specs, MOQ, and container capacity clearly.
2. **Traceability and lab-backed credibility**: Anchor trust in direct farm/cooperative sourcing, Indonesian origin regions, pre-shipment lab testing, and export documentation.
3. **Frictionless multi-channel trade inquiry**: Keep quote/sample initiation fast across form, email, and EN/DE WhatsApp.
4. **Bilingual EN/DE parity**: Keep catalog, commercial terms, and copy complete in both locales without missing-key regressions.
5. **Verified facts only**: Preserve confirmed metrics, pricing, and terms; never invent testimonials, certifications, or proof.

## Accessibility & Inclusion

Preserve existing web accessibility baseline (skip-to-main-content link, semantic landmarks, ARIA labels/live regions on forms and navigation, keyboard-accessible mobile menu, focus-visible styling, `prefers-reduced-motion` support). No stricter formal compliance target has been established.
