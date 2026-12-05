import { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getGlossaryTerms, getGlossaryCategories } from "@/data/glossary";
import { getLocalizedPath, getLocalizedUrl, pickLocalized } from "../../lib/i18n-utils";
import Navigation from "../../components/Navigation";
import Breadcrumb from "../../components/Breadcrumb";
import PageCTA from "../../components/PageCTA";
import Footer from "../../components/Footer";

interface GlossaryPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: GlossaryPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "glossaryPage" });

  const url = getLocalizedUrl("/glossary", locale);

  const localeMap: Record<string, string> = {
    en: "en_US",
    de: "de_DE",
  };

  const metaTitle = t("metaTitle");
  const metaDescription = t("metaDescription");
  const keywords = t.raw("metaKeywords") as string[];

  return {
    title: metaTitle,
    description: metaDescription,
    keywords,
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url,
      siteName: "Indo Tropical Agriculture",
      locale: localeMap[locale] || "en_US",
      type: "website",
      images: [
        {
          url: "https://indotropicalagriculture.com/og-image.svg",
          width: 1200,
          height: 630,
          alt: "Indo Tropical Agriculture Glossary",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: ["https://indotropicalagriculture.com/og-image.svg"],
    },
    alternates: {
      canonical: url,
      languages: {
        en: "https://indotropicalagriculture.com/glossary",
        de: "https://indotropicalagriculture.com/de/glossary",
      },
    },
  };
}

// JSON-LD CollectionPage Schema for Glossary Index
function getGlossaryJsonLd(
  locale: string,
  terms: ReturnType<typeof getGlossaryTerms>,
  bt: Awaited<ReturnType<typeof getTranslations>>,
  t: Awaited<ReturnType<typeof getTranslations>>
) {
  const baseUrl = getLocalizedUrl("/", locale);
  const glossaryUrl = getLocalizedUrl("/glossary", locale);
  const title = bt("glossary");
  const description = t("jsonLdDescription");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${glossaryUrl}#collection`,
        url: glossaryUrl,
        name: `Indo Tropical Agriculture ${title}`,
        description,
        numberOfItems: terms.length,
        publisher: {
          "@type": "Organization",
          name: "Indo Tropical Agriculture",
          url: "https://indotropicalagriculture.com",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: bt("home"),
            item: baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: title,
          },
        ],
      },
    ],
  };
}

export default async function GlossaryPage({ params }: GlossaryPageProps) {
  const { locale } = await params;
  const terms = getGlossaryTerms();
  const categories = getGlossaryCategories();
  const bt = await getTranslations({ locale, namespace: "breadcrumbs" });
  const t = await getTranslations({ locale, namespace: "glossaryPage" });
  const pt = await getTranslations({ locale, namespace: "productPage" });
  const jsonLd = getGlossaryJsonLd(locale, terms, bt, t);

  return (
    <div className="min-h-dvh bg-stone-100">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Navigation */}
      <Navigation />
      <main id="main-content">
        {/* Breadcrumb + Header */}
        <div className="bg-gradient-to-b from-emerald-50/60 to-stone-100">
          <Breadcrumb
            items={[
              { label: bt("home"), href: getLocalizedPath("/", locale) },
              { label: bt("glossary") },
            ]}
          />

          <section className="pb-12 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto text-left">
              <h1 className="font-display text-4xl md:text-5xl font-bold text-stone-900 mb-6 text-balance hyphens-auto">
                {t("title")}
              </h1>
              <p className="text-lg text-stone-600 mb-4 text-pretty max-w-2xl">
                {t("subtitle")}
              </p>
              <p className="text-sm text-stone-600 mb-6">
                {t("termsCount", { count: terms.length })}
              </p>
              <p className="text-base text-stone-600 max-w-measure text-pretty leading-relaxed">
                {t("description")}
              </p>
            </div>
          </section>
        </div>

        {/* Glossary Terms by Category */}
        <section className="py-12 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-stone-900 mb-8">{t("browseAll")}</h2>

            {categories.map((category) => {
              const categoryTerms = terms.filter((term) => term.category === category);

              return (
                <div key={category} className="mb-12">
                  <h3 className="text-xl font-semibold text-emerald-700 mb-4 pb-2 border-b border-emerald-200">
                    {category}
                  </h3>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {categoryTerms.map((term) => {
                      const termTitle = pickLocalized(term.title, locale);
                      const termDefinition = pickLocalized(term.definition, locale).substring(0, 120) + "...";

                      return (
                        <Link
                          key={term.id}
                          href={getLocalizedPath(`/what-is/${term.slug}`, locale)}
                          className="group bg-white rounded-lg p-6 border border-stone-200 hover:border-emerald-300 hover:shadow-lg transition-all"
                        >
                          <h4 className="text-lg font-semibold text-stone-900 mb-3 group-hover:text-emerald-700 transition-colors">
                            {termTitle}
                          </h4>
                          <p className="text-sm text-stone-600 mb-4 line-clamp-3">
                            {termDefinition}
                          </p>
                          <span className="inline-flex items-center text-sm font-medium text-emerald-700 group-hover:text-emerald-800">
                            {t("readMore")}
                            <svg
                              className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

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
