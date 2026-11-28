import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getHSCodeBySlug, getHSCodes, getRelatedHSCodes } from "@/data/hs-codes";
import { locales } from "@/i18n/config";
import { getLocalizedPath, getLocalizedUrl, pickLocalized } from "../../../lib/i18n-utils";
import Navigation from "../../../components/Navigation";
import Breadcrumb from "../../../components/Breadcrumb";

interface HSCodePageProps {
  params: Promise<{ locale: string; code: string }>;
}

// Generate static params for all HS codes across all locales
export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    getHSCodes().map((hsCode) => ({
      locale,
      code: hsCode.slug,
    }))
  );
}

export async function generateMetadata({ params }: HSCodePageProps): Promise<Metadata> {
  const { locale, code } = await params;
  const hsCode = getHSCodeBySlug(code);

  if (!hsCode) {
    return {
      title: "HS Code Not Found",
    };
  }

  const url = getLocalizedUrl(`/hs-code-${code}`, locale);

  const localeMap: Record<string, string> = {
    en: "en_US",
    de: "de_DE",
  };

  const metaTitle = pickLocalized(hsCode.metaTitle, locale);
  const metaDescription = pickLocalized(hsCode.metaDescription, locale);
  const keywords = pickLocalized(hsCode.keywords, locale);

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
      publishedTime: "2026-03-15T00:00:00.000Z",
      modifiedTime: "2026-03-15T00:00:00.000Z",
      authors: ["Indo Tropical Agriculture"],
      images: [
        {
          url: "https://indotropicalagriculture.com/og-image.svg",
          width: 1200,
          height: 630,
          alt: pickLocalized(hsCode.name, locale),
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
        en: `https://indotropicalagriculture.com/hs-code-${code}`,
        de: `https://indotropicalagriculture.com/de/hs-code-${code}`,
      },
    },
  };
}

// JSON-LD Schema for HS Code pages
function getHSCodeJsonLd(
  locale: string,
  hsCode: ReturnType<typeof getHSCodeBySlug>,
  bt: Awaited<ReturnType<typeof getTranslations>>
) {
  if (!hsCode) return {};

  const baseUrl = getLocalizedUrl("/", locale);
  const hsCodeUrl = getLocalizedUrl(`/hs-code-${hsCode.slug}`, locale);
  const name = pickLocalized(hsCode.name, locale);
  const description = pickLocalized(hsCode.description, locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${hsCodeUrl}#article`,
        headline: name,
        description,
        datePublished: "2026-03-15",
        dateModified: new Date().toISOString(),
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
          "@id": hsCodeUrl,
        },
        articleSection: "Import Regulations",
        keywords: pickLocalized(hsCode.keywords, locale).join(", "),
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
            name: bt("hsCodeReference"),
            item: hsCodeUrl,
          },
        ],
      },
      {
        "@type": "DefinedTerm",
        "@id": `${hsCodeUrl}#hscode`,
        name,
        description,
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          name: "Harmonized System (HS) Codes",
          url: "https://www.wcoomd.org/",
        },
        termCode: hsCode.code,
      },
    ],
  };
}

export default async function HSCodePage({ params }: HSCodePageProps) {
  const { locale, code } = await params;
  const hsCode = getHSCodeBySlug(code);
  const bt = await getTranslations({ locale, namespace: "breadcrumbs" });
  const t = await getTranslations({ locale, namespace: "hsCodePage" });

  if (!hsCode) {
    notFound();
  }

  const jsonLd = getHSCodeJsonLd(locale, hsCode, bt);
  const relatedCodes = getRelatedHSCodes(hsCode.id);

  // Get localized content
  const name = pickLocalized(hsCode.name, locale);
  const description = pickLocalized(hsCode.description, locale);
  const structure = pickLocalized(hsCode.structure, locale);
  const euDuty = pickLocalized(hsCode.euDuty, locale);
  const usDuty = pickLocalized(hsCode.usDuty, locale);
  const certifications = pickLocalized(hsCode.certifications, locale);
  const regulations = pickLocalized(hsCode.regulations, locale);

  return (
    <main id="main-content" className="min-h-dvh bg-stone-100">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Navigation */}
      <Navigation />

      {/* Breadcrumb + Header */}
      <div className="bg-gradient-to-b from-emerald-50/60 to-stone-100">
        <Breadcrumb
          items={[
            { label: bt("home"), href: getLocalizedPath("/", locale) },
            { label: bt("hsCodeReference") },
          ]}
        />

        <section className="pb-8 px-6">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-medium text-stone-500 mb-3">
              {t("hsCodeLabel")} {hsCode.code}
            </p>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-6 text-balance">
              {name}
            </h1>

            <div className="bg-white rounded-lg p-6 border-l-4 border-emerald-500 shadow-sm">
              <p className="text-lg text-stone-700 leading-relaxed">
                {description}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Content Sections */}
      <article className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Products */}
          {hsCode.products.length > 0 && (
            <section className="mb-10">
              <h2 className="text-2xl font-bold text-stone-900 mb-4">
                {t("productsLabel")}
              </h2>
              <div className="flex flex-wrap gap-2">
                {hsCode.products.map((product) => (
                  <span
                    key={product}
                    className="inline-block px-3 py-1 bg-stone-200 text-stone-700 text-sm font-medium rounded-full"
                  >
                    {product}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* HS Code Structure */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              {t("structureLabel")}
            </h2>
            <div className="bg-white rounded-lg p-6 border border-stone-200">
              <code className="text-emerald-700 font-mono text-sm">
                {structure}
              </code>
            </div>
          </section>

          {/* Import Duties */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              {t("importDutiesLabel")}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6 border border-stone-200">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">🇪🇺</span>
                  <h3 className="text-lg font-semibold text-stone-900">{t("euDutyLabel")}</h3>
                </div>
                <div className="mb-2">
                  <span className="text-sm text-stone-500">{t("rateLabel")}:</span>
                  <span className="ml-2 text-xl font-bold text-emerald-600">{hsCode.euDuty.rate}</span>
                </div>
                <p className="text-sm text-stone-600">{euDuty}</p>
              </div>
              <div className="bg-white rounded-lg p-6 border border-stone-200">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">🇺🇸</span>
                  <h3 className="text-lg font-semibold text-stone-900">{t("usDutyLabel")}</h3>
                </div>
                <div className="mb-2">
                  <span className="text-sm text-stone-500">{t("rateLabel")}:</span>
                  <span className="ml-2 text-xl font-bold text-emerald-600">{hsCode.usDuty.rate}</span>
                </div>
                <p className="text-sm text-stone-600">{usDuty}</p>
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              {t("certificationsLabel")}
            </h2>
            <div className="bg-white rounded-lg p-6 border border-stone-200">
              <ul className="space-y-2">
                {certifications.map((cert, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-stone-700">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Regulations */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-stone-900 mb-4">
              {t("regulationsLabel")}
            </h2>
            <div className="space-y-6">
              {regulations.map((regulation, index) => (
                <div key={index} className="bg-white rounded-lg p-6 border border-stone-200">
                  <h3 className="text-lg font-semibold text-stone-900 mb-3">
                    {regulation.title}
                  </h3>
                  <p className="text-stone-600 leading-relaxed whitespace-pre-line">
                    {regulation.content}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Related HS Codes */}
          {relatedCodes.length > 0 && (
            <section className="mt-16 pt-8 border-t border-stone-300">
              <h2 className="text-2xl font-bold text-stone-900 mb-6">
                {t("relatedCodesLabel")}
              </h2>
              <div className="grid gap-6 md:grid-cols-3">
                {relatedCodes.map((relatedCode) => {
                  const relatedName = pickLocalized(relatedCode.name, locale);
                  const relatedDesc = pickLocalized(relatedCode.description, locale).substring(0, 100) + "...";

                  return (
                    <Link
                      key={relatedCode.id}
                      href={getLocalizedPath(`/hs-code-${relatedCode.slug}`, locale)}
                      className="group bg-white rounded-lg p-5 border border-stone-200 hover:border-emerald-300 hover:shadow-md transition-all"
                    >
                      <p className="text-xs font-medium text-stone-500 mb-2">
                        {t("hsCodeLabel")} {relatedCode.code}
                      </p>
                      <h3 className="text-lg font-semibold text-stone-900 mb-2 group-hover:text-emerald-600 transition-colors">
                        {relatedName}
                      </h3>
                      <p className="text-sm text-stone-600 line-clamp-3">
                        {relatedDesc}
                      </p>
                      <span className="inline-flex items-center mt-3 text-sm font-medium text-emerald-600 group-hover:text-emerald-700">
                        {t("viewMore")}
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
      </article>

      {/* CTA */}
      <section className="py-16 px-6 bg-emerald-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {t("ctaHeading")}
          </h2>
          <p className="text-emerald-100 mb-6 text-lg max-w-2xl mx-auto">
            {t("ctaDescription", { name })}
          </p>
          <Link
            href={getLocalizedPath("/#contact", locale)}
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-emerald-700 font-semibold rounded-full hover:bg-emerald-50 active:translate-y-px transition-colors duration-200"
          >
            {t("ctaButton")}
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-100 py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-stone-400 text-sm">
            &copy; {new Date().getFullYear()} Indo Tropical Agriculture. All rights
            reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
