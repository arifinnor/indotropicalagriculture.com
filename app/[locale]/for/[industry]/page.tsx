import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getIndustryBySlug, industries } from "@/data/industries";
import { locales } from "@/i18n/config";
import { products } from "@/app/lib/products-data";
import { getLocalizedPath, getLocalizedUrl } from "@/app/lib/i18n-utils";
import Navigation from "@/app/components/Navigation";
import Breadcrumb from "@/app/components/Breadcrumb";
import PageCTA from "@/app/components/PageCTA";
import Footer from "@/app/components/Footer";

interface IndustryPageProps {
  params: Promise<{ locale: string; industry: string }>;
}

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    industries.map((industry) => ({
      locale,
      industry: industry.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: IndustryPageProps): Promise<Metadata> {
  const { locale, industry } = await params;
  const industryData = getIndustryBySlug(industry);

  if (!industryData) {
    return {
      title: "Industry Not Found",
    };
  }

  const t = await getTranslations({ locale, namespace: "industry" });
  const industryName = locale === "de" && industryData.nameDe ? industryData.nameDe : industryData.name;

  const url = getLocalizedUrl(`/for/${industry}`, locale);

  const localeMap: Record<string, string> = {
    en: "en_US",
    de: "de_DE",
  };

  return {
    title: t("metaTitle", { industry: industryName }),
    description: t("metaDescription", { industry: industryName }),
    keywords: industryData.keywords[locale as "en" | "de"],
    openGraph: {
      title: t("metaTitle", { industry: industryName }),
      description: t("metaDescription", { industry: industryName }),
      url,
      siteName: "Indo Tropical Agriculture",
      locale: localeMap[locale] || "en_US",
      type: "website",
      images: [
        {
          url: "https://indotropicalagriculture.com/og-image.svg",
          width: 1200,
          height: 630,
          alt: `For ${industryName} - Indo Tropical Agriculture`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("metaTitle", { industry: industryName }),
      description: t("metaDescription", { industry: industryName }),
      images: ["https://indotropicalagriculture.com/og-image.svg"],
    },
    alternates: {
      canonical: url,
      languages: {
        en: `https://indotropicalagriculture.com/for/${industry}`,
        de: `https://indotropicalagriculture.com/de/for/${industry}`,
      },
    },
  };
}

// JSON-LD Structured Data for Industry Page
function getIndustryJsonLd(industry: NonNullable<ReturnType<typeof getIndustryBySlug>>, locale: string, bt: Awaited<ReturnType<typeof getTranslations>>) {
  const industryName = locale === "de" && industry.nameDe ? industry.nameDe : industry.name;
  const baseUrl = getLocalizedUrl("/", locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: `For ${industryName} - Indo Tropical Agriculture`,
        description: industry.description[locale as "en" | "de"],
        about: {
          "@type": "Industry",
          name: industryName,
        },
        audience: {
          "@type": "Audience",
          audienceType: industryName + " businesses and companies",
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
            name: bt("for", { industry: industryName }),
          },
        ],
      },
    ],
  };
}

export default async function IndustryPage({ params }: IndustryPageProps) {
  const { locale, industry } = await params;
  const industryData = getIndustryBySlug(industry);
  const t = await getTranslations({ locale, namespace: "industry" });
  const bt = await getTranslations({ locale, namespace: "breadcrumbs" });
  const pt = await getTranslations({ locale, namespace: "productPage" });

  if (!industryData) {
    return (
      <main className="min-h-dvh bg-stone-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-stone-900 mb-4">Industry Not Found</h1>
          <Link href="/" className="text-emerald-700 hover:underline">
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const industryName = locale === "de" && industryData.nameDe ? industryData.nameDe : industryData.name;
  const jsonLd = getIndustryJsonLd(industryData, locale, bt);

  // Filter products by relevant categories for this industry
  const relevantProducts = products.filter((product) =>
    industryData.relevantCategories.includes(product.category)
  );

  // Map category names to slugs
  const categorySlugs: Record<string, string> = {
    Spices: "spices",
    Herbs: "herbs",
    Nuts: "nuts",
    Coffee: "coffee",
    Beans: "beans",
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
        {/* Breadcrumb + Hero */}
        <div className="bg-gradient-to-b from-emerald-50/60 to-stone-100">
        <Breadcrumb
          items={[
            { label: bt("home"), href: getLocalizedPath("/", locale) },
            { label: bt("for", { industry: industryName }) },
          ]}
        />

        <section className="pb-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto text-left">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-stone-900 mb-4 hyphens-auto">
              {t("heroTitle", { industry: industryName })}
            </h1>
            <p className="text-lg md:text-xl text-stone-600 max-w-2xl">
              {industryData.description[locale as "en" | "de"]}
            </p>
          </div>
        </section>
        </div>

        {/* Benefits */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-stone-900 mb-12 text-center">
              {t("benefitsTitle")}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {industryData.benefits.map((benefit: Record<string, string>, index: number) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-sm p-6 border border-stone-200"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-sm font-mono font-semibold text-emerald-700 tabular-nums pt-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-lg text-stone-700">
                      {benefit[locale as "en" | "de"]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Case */}
        <section className="py-16 px-4 sm:px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="bg-emerald-50 rounded-2xl p-8 md:p-12 border border-emerald-200">
              <h2 className="text-3xl font-bold text-stone-900 mb-6">
                {t("useCaseTitle")}
              </h2>
              <p className="text-lg text-stone-700 leading-relaxed max-w-measure text-pretty">
                {industryData.useCase[locale as "en" | "de"]}
              </p>
            </div>
          </div>
        </section>

        {/* Relevant Products */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-stone-900 mb-12 text-center">
              {t("productsTitle")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relevantProducts.map((product) => (
                <Link
                  key={product.slug}
                  href={getLocalizedPath(`/products/${product.slug}`, locale)}
                  className="group bg-stone-50 rounded-xl border border-stone-200 overflow-hidden hover:border-emerald-500 transition-colors duration-200"
                >
                  <div className="aspect-square bg-stone-200 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={400}
                      height={400}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-stone-900 group-hover:text-emerald-700 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-stone-600 mt-1 line-clamp-2 text-pretty">
                      {product.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Relevant Categories */}
        <section className="py-16 px-4 sm:px-6 bg-stone-100">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-stone-900 mb-12 text-center">
              {t("categoriesTitle")}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {industryData.relevantCategories.map((category: string) => {
                const slug = categorySlugs[category] || category.toLowerCase().replace(/\s+/g, "-");
                return (
                  <Link
                    key={category}
                    href={getLocalizedPath(`/categories/${slug}`, locale)}
                    className="bg-white rounded-lg p-6 text-center border border-stone-200 hover:border-emerald-500 hover:shadow-md transition-all duration-300"
                  >
                    <h3 className="font-semibold text-stone-900 hover:text-emerald-700 transition-colors">
                      {category}
                    </h3>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <PageCTA
          heading={t("ctaTitle", { industry: industryName })}
          description={t("ctaSubtitle", { industry: industryName })}
          primaryLabel={industryData.ctaText[locale as "en" | "de"]}
          primaryHref={`mailto:exports@indotropicalagriculture.com?subject=${encodeURIComponent(industryData.ctaText[locale as "en" | "de"])}`}
          secondaryLabel={pt("viewAllProducts")}
          secondaryHref={getLocalizedPath("/products", locale)}
        />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
