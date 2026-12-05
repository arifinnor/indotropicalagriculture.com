import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import FAQClient from "./FAQClient";
import Navigation from "../../components/Navigation";
import Breadcrumb from "../../components/Breadcrumb";
import PageCTA from "../../components/PageCTA";
import Footer from "../../components/Footer";
import { getLocalizedPath, getLocalizedUrl } from "../../lib/i18n-utils";

interface FAQPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: FAQPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faq" });

  const url = getLocalizedUrl("/faq", locale);

  const localeMap: Record<string, string> = {
    en: "en_US",
    de: "de_DE",
  };

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    keywords: t.raw("metaKeywords") as string[],
    openGraph: {
      title: t("metaTitle"),
      description: t("metaDescription"),
      url,
      siteName: "Indo Tropical Agriculture",
      locale: localeMap[locale] || "en_US",
      type: "website",
      images: [
        {
          url: "https://indotropicalagriculture.com/og-image.svg",
          width: 1200,
          height: 630,
          alt: "Indo Tropical Agriculture FAQ",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("metaTitle"),
      description: t("metaDescription"),
      images: ["https://indotropicalagriculture.com/og-image.svg"],
    },
    alternates: {
      canonical: url,
      languages: {
        en: "https://indotropicalagriculture.com/en/faq",
        de: "https://indotropicalagriculture.com/de/faq",
      },
    },
  };
}

// JSON-LD FAQ Schema Generator with Breadcrumb
// Note: dangerouslySetInnerHTML is used with trusted, server-side translation data only (not user input)
function getFAQJsonLd(locale: string, t: Awaited<ReturnType<typeof getTranslations>>, bt: Awaited<ReturnType<typeof getTranslations>>) {
  const baseUrl = getLocalizedUrl("/", locale);
  const faqUrl = getLocalizedUrl("/faq", locale);

  const questions = ["moq", "samples", "payment", "shipping", "shippingTime", "documentation", "quality", "sourcing"];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${faqUrl}#faqpage`,
        "url": faqUrl,
        "inLanguage": locale,
        "about": {
          "@type": "Thing",
          "name": "Indo Tropical Agriculture",
          "description": "Indonesian agriculture exporter FAQs"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Indo Tropical Agriculture",
          "url": "https://indotropicalagriculture.com"
        },
        "mainEntity": questions.map((key, index) => ({
          "@type": "Question",
          "@id": `${baseUrl}/faq#question-${index + 1}`,
          "position": index + 1,
          "name": t.raw(`questions.${key}.question`),
          "acceptedAnswer": {
            "@type": "Answer",
            "@id": `${baseUrl}/faq#answer-${index + 1}`,
            "text": t.raw(`questions.${key}.answer`)
          }
        }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${baseUrl}/faq#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": bt("home"),
            "item": baseUrl
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": bt("faq"),
            "item": faqUrl
          }
        ]
      }
    ]
  };
}

export default async function FAQPage({ params }: FAQPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faq" });
  const bt = await getTranslations({ locale, namespace: "breadcrumbs" });
  const pt = await getTranslations({ locale, namespace: "productPage" });
  const jsonLd = getFAQJsonLd(locale, t, bt);

  return (
    <div className="min-h-dvh bg-stone-100">
      {/* JSON-LD Structured Data (trusted server-side translation data only) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navigation />
      <main id="main-content">
        {/* Breadcrumb + Header */}
        <div className="bg-gradient-to-b from-emerald-50/60 to-stone-100">
          <Breadcrumb
            items={[
              { label: bt("home"), href: getLocalizedPath("/", locale) },
              { label: bt("faq") },
            ]}
          />

          <section className="pb-12 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto text-left">
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-stone-900 mb-4 text-balance hyphens-auto">
                {t("title")}
              </h1>
              <p className="text-lg md:text-xl text-stone-600 max-w-2xl text-pretty">
                {t("subtitle")}
              </p>
            </div>
          </section>
        </div>

        <FAQClient />

        {/* CTA */}
        <PageCTA
          heading={t("ctaHeading")}
          description={t("ctaDescription")}
          primaryLabel={t("ctaButton")}
          primaryHref={getLocalizedPath("/#contact", locale)}
          secondaryLabel={pt("viewAllProducts")}
          secondaryHref={getLocalizedPath("/products", locale)}
        />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
