import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getComparisonBySlug, getComparisons, getRelatedComparisons } from "@/data/comparisons";
import { locales } from "@/i18n/config";
import { getLocalizedPath, getLocalizedUrl, pickLocalized } from "../../../lib/i18n-utils";
import Navigation from "../../../components/Navigation";
import Breadcrumb from "../../../components/Breadcrumb";

interface ComparisonPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

// Generate static params for all comparisons across all locales
export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    getComparisons().map((comparison) => ({
      locale,
      slug: comparison.slug,
    }))
  );
}

export async function generateMetadata({ params }: ComparisonPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const comparison = getComparisonBySlug(slug);

  if (!comparison) {
    return {
      title: "Comparison Not Found",
    };
  }

  const url = getLocalizedUrl(`/vs/${slug}`, locale);

  const localeMap: Record<string, string> = {
    en: "en_US",
    de: "de_DE",
  };

  const metaTitle = pickLocalized(comparison.metaTitle, locale);
  const metaDescription = pickLocalized(comparison.metaDescription, locale);
  const keywords = pickLocalized(comparison.keywords, locale);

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
      publishedTime: comparison.publishedAt,
      modifiedTime: comparison.updatedAt,
      authors: ["Indo Tropical Agriculture"],
      images: [
        {
          url: "https://indotropicalagriculture.com/og-image.svg",
          width: 1200,
          height: 630,
          alt: `${pickLocalized(comparison.productA.name, locale)} vs ${pickLocalized(comparison.productB.name, locale)}`,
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
        en: `https://indotropicalagriculture.com/vs/${slug}`,
        de: `https://indotropicalagriculture.com/de/vs/${slug}`,
      },
    },
  };
}

// JSON-LD Schema for comparison pages
function getComparisonJsonLd(locale: string, comparison: ReturnType<typeof getComparisonBySlug>, bt: Awaited<ReturnType<typeof getTranslations>>) {
  if (!comparison) return {};

  const baseUrl = getLocalizedUrl("/", locale);
  const vsUrl = getLocalizedUrl(`/vs/${comparison.slug}`, locale);
  const productAName = pickLocalized(comparison.productA.name, locale);
  const productBName = pickLocalized(comparison.productB.name, locale);
  const metaTitle = pickLocalized(comparison.metaTitle, locale);
  const metaDescription = pickLocalized(comparison.metaDescription, locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${vsUrl}#article`,
        headline: metaTitle,
        description: metaDescription,
        datePublished: comparison.publishedAt,
        dateModified: comparison.updatedAt,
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
          "@id": vsUrl,
        },
        articleSection: "Product Comparison",
        keywords: pickLocalized(comparison.keywords, locale).join(", "),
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
            name: bt("comparisons"),
            item: `${baseUrl}/vs/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${productAName} vs ${productBName}`,
          },
        ],
      },
    ],
  };
}

export default async function ComparisonPage({ params }: ComparisonPageProps) {
  const { locale, slug } = await params;
  const comparison = getComparisonBySlug(slug);
  const bt = await getTranslations({ locale, namespace: "breadcrumbs" });
  const t = await getTranslations({ locale, namespace: "comparePage" });

  if (!comparison) {
    notFound();
  }

  const jsonLd = getComparisonJsonLd(locale, comparison, bt);
  const relatedComparisons = getRelatedComparisons(comparison.id, locale, 3);

  // Get localized content
  const productAName = pickLocalized(comparison.productA.name, locale);
  const productBName = pickLocalized(comparison.productB.name, locale);
  const productADesc = pickLocalized(comparison.productA.description, locale);
  const productBDesc = pickLocalized(comparison.productB.description, locale);
  const intro = pickLocalized(comparison.intro, locale);
  const keyDifference = pickLocalized(comparison.keyDifference, locale);
  const chooseATitle = pickLocalized(comparison.chooseA.title, locale);
  const chooseAReasons = pickLocalized(comparison.chooseA.reasons, locale);
  const chooseBTitle = pickLocalized(comparison.chooseB.title, locale);
  const chooseBReasons = pickLocalized(comparison.chooseB.reasons, locale);
  const conclusion = pickLocalized(comparison.conclusion, locale);
  const dateLocale = locale === "de" ? "de-DE" : "en-US";

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(dateLocale, { year: "numeric", month: "long", day: "numeric" });
  };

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
            { label: bt("comparisons") },
            { label: `${productAName} vs ${productBName}` },
          ]}
        />

        <section className="pb-8 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-sm font-medium text-stone-500">
                {t("comparisonLabel")}
              </span>
              <span className="text-stone-300" aria-hidden="true">·</span>
              <span className="text-sm text-stone-500">
                {formatDate(comparison.updatedAt)}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-6 text-balance">
              {productAName} vs {productBName}
            </h1>

            <div className="bg-white rounded-lg p-6 border-l-4 border-emerald-500 shadow-sm">
              <p className="text-lg text-stone-700 leading-relaxed">
                {intro}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Product Cards */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Product A Card */}
            <div className="bg-emerald-50/40 rounded-xl p-6 border border-emerald-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  A
                </div>
                <h2 className="text-2xl font-bold text-stone-900">{productAName}</h2>
              </div>
              <p className="text-stone-600 leading-relaxed">
                {productADesc}
              </p>
              {comparison.productA.slug && (
                <Link
                  href={getLocalizedPath(`/products/${comparison.productA.slug}`, locale)}
                  className="inline-flex items-center mt-4 text-emerald-600 hover:text-emerald-700 font-medium"
                >
                  {t("viewProductDetails")}
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              )}
            </div>

            {/* Product B Card */}
            <div className="bg-stone-50 rounded-xl p-6 border border-stone-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-stone-700 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  B
                </div>
                <h2 className="text-2xl font-bold text-stone-900">{productBName}</h2>
              </div>
              <p className="text-stone-600 leading-relaxed">
                {productBDesc}
              </p>
              {comparison.productB.slug && (
                <Link
                  href={getLocalizedPath(`/products/${comparison.productB.slug}`, locale)}
                  className="inline-flex items-center mt-4 text-emerald-600 hover:text-emerald-700 font-medium"
                >
                  {t("viewProductDetails")}
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Key Difference */}
      <section className="py-12 px-6 bg-stone-100">
        <div className="max-w-4xl mx-auto">
          <div className="bg-emerald-700 rounded-xl p-8 text-white">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {t("keyDifferenceLabel")}
            </h2>
            <p className="text-emerald-50 text-lg leading-relaxed">
              {keyDifference}
            </p>
          </div>
        </div>
      </section>

      {/* Specifications Table */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-stone-900 mb-8">
            {t("specificationsLabel")}
          </h2>
          <div className="overflow-hidden rounded-xl border border-stone-200">
            <table className="w-full">
              <thead className="bg-stone-100">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-stone-900 border-b border-stone-200">
                    {t("specificationColumn")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-emerald-700 border-b border-stone-200 bg-emerald-50">
                    {productAName}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700 border-b border-stone-200 bg-stone-100">
                    {productBName}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {comparison.specs.map((spec, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-stone-50"}>
                    <td className="px-6 py-4 text-sm font-medium text-stone-900">
                      {pickLocalized(spec.label, locale)}
                    </td>
                    <td className="px-6 py-4 text-sm text-stone-700 bg-emerald-50/40">
                      {spec.valueA}
                    </td>
                    <td className="px-6 py-4 text-sm text-stone-700 bg-stone-50">
                      {spec.valueB}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Choosing Guidance */}
      <section className="py-12 px-6 bg-stone-100">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Choose A */}
            <div className="bg-white rounded-xl p-6 border-t-4 border-emerald-500 shadow-sm">
              <h2 className="text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                {productAName}: {chooseATitle}
              </h2>
              <ul className="space-y-3">
                {chooseAReasons.map((reason, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-stone-700">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Choose B */}
            <div className="bg-white rounded-xl p-6 border-t-4 border-stone-500 shadow-sm">
              <h2 className="text-xl font-bold text-stone-900 mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-stone-100 text-stone-700 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                {productBName}: {chooseBTitle}
              </h2>
              <ul className="space-y-3">
                {chooseBReasons.map((reason, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-stone-700">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-stone-900 mb-6">
            {t("conclusionLabel")}
          </h2>
          <div className="prose prose-stone max-w-none">
            <p className="text-stone-700 leading-relaxed text-lg">
              {conclusion}
            </p>
          </div>
        </div>
      </section>

      {/* Related Comparisons */}
      {relatedComparisons.length > 0 && (
        <section className="py-12 px-6 bg-stone-100">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-stone-900 mb-6">
              {t("relatedComparisonsLabel")}
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {relatedComparisons.map((related) => {
                const relatedTitleA = pickLocalized(related.productA.name, locale);
                const relatedTitleB = pickLocalized(related.productB.name, locale);

                return (
                  <Link
                    key={related.id}
                    href={getLocalizedPath(`/vs/${related.slug}`, locale)}
                    className="group bg-white rounded-lg p-5 border border-stone-200 hover:border-emerald-300 hover:shadow-md transition-all"
                  >
                    <p className="text-xs font-medium text-stone-500 mb-2">
                      {t("comparisonLabel")}
                    </p>
                    <h3 className="text-lg font-semibold text-stone-900 mb-2 group-hover:text-emerald-600 transition-colors">
                      {relatedTitleA} vs {relatedTitleB}
                    </h3>
                    <span className="inline-flex items-center mt-3 text-sm font-medium text-emerald-600 group-hover:text-emerald-700">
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
        </section>
      )}

      {/* CTA */}
      <section className="py-16 px-6 bg-emerald-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {t("ctaHeading")}
          </h2>
          <p className="text-emerald-100 mb-6 text-lg max-w-2xl mx-auto">
            {t("ctaDescription")}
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
