import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getGlossaryTermBySlug, getGlossaryTerms, getRelatedTerms } from "@/data/glossary";
import { locales } from "@/i18n/config";
import { getLocalizedPath, getLocalizedUrl, pickLocalized } from "../../../lib/i18n-utils";
import Navigation from "../../../components/Navigation";
import Breadcrumb from "../../../components/Breadcrumb";
import PageCTA from "../../../components/PageCTA";
import Footer from "../../../components/Footer";

interface GlossaryTermPageProps {
  params: Promise<{ locale: string; term: string }>;
}

// Generate static params for all glossary terms across all locales
export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    getGlossaryTerms().map((term) => ({
      locale,
      term: term.slug,
    }))
  );
}

export async function generateMetadata({ params }: GlossaryTermPageProps): Promise<Metadata> {
  const { locale, term: termSlug } = await params;
  const term = getGlossaryTermBySlug(termSlug);

  if (!term) {
    return {
      title: "Term Not Found",
    };
  }

  const url = getLocalizedUrl(`/what-is/${termSlug}`, locale);

  const localeMap: Record<string, string> = {
    en: "en_US",
    de: "de_DE",
  };

  const metaTitle = pickLocalized(term.metaTitle, locale);
  const metaDescription = pickLocalized(term.metaDescription, locale);
  const keywords = pickLocalized(term.keywords, locale);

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
      type: "article",
      publishedTime: term.publishedAt,
      modifiedTime: term.updatedAt,
      authors: ["Indo Tropical Agriculture"],
      images: [
        {
          url: "https://indotropicalagriculture.com/og-image.svg",
          width: 1200,
          height: 630,
          alt: pickLocalized(term.title, locale),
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
        en: `https://indotropicalagriculture.com/what-is/${termSlug}`,
        de: `https://indotropicalagriculture.com/de/what-is/${termSlug}`,
      },
    },
  };
}

// JSON-LD Article Schema for individual glossary term
function getArticleJsonLd(locale: string, term: ReturnType<typeof getGlossaryTermBySlug>, bt: Awaited<ReturnType<typeof getTranslations>>) {
  if (!term) return {};

  const baseUrl = getLocalizedUrl("/", locale);
  const termUrl = getLocalizedUrl(`/what-is/${term.slug}`, locale);
  const title = pickLocalized(term.title, locale);
  const description = pickLocalized(term.definition, locale);
  const content = pickLocalized(term.content, locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${termUrl}#article`,
        headline: title,
        description: content.summary,
        datePublished: term.publishedAt,
        dateModified: term.updatedAt,
        author: {
          "@type": "Organization",
          name: "Indo Tropical Agriculture",
          url: "https://indotropicalagriculture.com",
        },
        publisher: {
          "@type": "Organization",
          name: "Indo Tropical Agriculture",
          url: "https://indotropicalagriculture.com",
          logo: {
            "@type": "ImageObject",
            url: "https://indotropicalagriculture.com/logo.png",
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": termUrl,
        },
        articleSection: term.category,
        keywords: pickLocalized(term.keywords, locale).join(", "),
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
            name: bt("glossary"),
            item: getLocalizedUrl("/glossary", locale),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: title,
          },
        ],
      },
      {
        "@type": "DefinedTerm",
        "@id": `${termUrl}#term`,
        name: title,
        description,
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          name: "Indonesian Agricultural Export Glossary",
          url: getLocalizedUrl("/glossary", locale),
        },
        termCode: term.id,
      },
    ],
  };
}

export default async function GlossaryTermPage({ params }: GlossaryTermPageProps) {
  const { locale, term: termSlug } = await params;
  const term = getGlossaryTermBySlug(termSlug);
  const bt = await getTranslations({ locale, namespace: "breadcrumbs" });
  const t = await getTranslations({ locale, namespace: "glossaryTermPage" });
  const pt = await getTranslations({ locale, namespace: "productPage" });

  if (!term) {
    notFound();
  }

  const jsonLd = getArticleJsonLd(locale, term, bt);
  const relatedTerms = getRelatedTerms(term.id, locale);

  // Get localized content
  const title = pickLocalized(term.title, locale);
  const definition = pickLocalized(term.definition, locale);
  const content = pickLocalized(term.content, locale);
  const category = term.category;
  const dateLocale = locale === "de" ? "de-DE" : "en-US";

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(dateLocale, { year: "numeric", month: "long", day: "numeric" });
  };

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
              { label: bt("glossary"), href: getLocalizedPath("/glossary", locale) },
              { label: title },
            ]}
          />

          <section className="pb-8 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto">
              <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="text-sm font-medium text-stone-600">
                  {t("categoryLabel")}: {category}
                </span>
                <span className="text-stone-300" aria-hidden="true">·</span>
                <span className="text-sm text-stone-600">
                  {t("lastUpdated")}: {formatDate(term.updatedAt)}
                </span>
              </div>

              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-6 text-balance hyphens-auto">
                What is {title}?
              </h1>

              <div className="bg-emerald-50/70 rounded-xl p-6 border border-emerald-200">
                <p className="text-lg text-stone-700 leading-relaxed max-w-measure text-pretty">
                  {definition}
                </p>
              </div>
            </div>
            </div>
          </section>
        </div>

        {/* Content Sections */}
        <article className="py-12 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-4xl">
            {/* Summary */}
            <section className="mb-10">
              <p className="text-lg text-stone-600 leading-relaxed max-w-measure text-pretty">
                {content.summary}
              </p>
            </section>

            {/* Detailed Sections */}
            {content.sections.map((section, index) => (
              <section key={index} className="mb-10">
                <h2 className="text-2xl font-bold text-stone-900 mb-4">
                  {section.heading}
                </h2>
                <div className="prose prose-stone max-w-none">
                  <p className="text-stone-600 leading-relaxed whitespace-pre-line max-w-measure text-pretty">
                    {section.content}
                  </p>
                </div>
              </section>
            ))}

            {/* Related Terms */}
            {relatedTerms.length > 0 && (
              <section className="mt-16 pt-8 border-t border-stone-300">
                <h2 className="text-2xl font-bold text-stone-900 mb-6">
                  {t("relatedTermsLabel")}
                </h2>
                <div className="grid gap-6 md:grid-cols-3">
                  {relatedTerms.map((relatedTerm) => {
                    const relatedTitle = pickLocalized(relatedTerm.title, locale);
                    const relatedDef = pickLocalized(relatedTerm.definition, locale).substring(0, 100) + "...";

                    return (
                      <Link
                        key={relatedTerm.id}
                        href={getLocalizedPath(`/what-is/${relatedTerm.slug}`, locale)}
                        className="group bg-white rounded-lg p-5 border border-stone-200 hover:border-emerald-300 hover:shadow-md transition-all"
                      >
                        <h3 className="text-lg font-semibold text-stone-900 mb-2 group-hover:text-emerald-700 transition-colors">
                          {relatedTitle}
                        </h3>
                        <p className="text-sm text-stone-600 line-clamp-3 text-pretty">
                          {relatedDef}
                        </p>
                        <span className="inline-flex items-center mt-3 text-sm font-medium text-emerald-700 group-hover:text-emerald-800">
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
              </section>
            )}
            </div>
          </div>
        </article>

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
