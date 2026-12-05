import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getDestinationBySlug, destinations } from "@/data/destinations";
import { locales } from "@/i18n/config";
import { products } from "@/app/lib/products-data";
import { getLocalizedPath, getLocalizedUrl } from "@/app/lib/i18n-utils";
import Navigation from "@/app/components/Navigation";
import Breadcrumb from "@/app/components/Breadcrumb";
import PageCTA from "@/app/components/PageCTA";
import Footer from "@/app/components/Footer";

interface DestinationPageProps {
  params: Promise<{ locale: string; country: string }>;
}

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    destinations.map((destination) => ({
      locale,
      country: destination.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: DestinationPageProps): Promise<Metadata> {
  const { locale, country } = await params;
  const destination = getDestinationBySlug(country);

  if (!destination) {
    return {
      title: "Destination Not Found",
    };
  }

  const t = await getTranslations({ locale, namespace: "destination" });
  const countryName = locale === "de" && destination.nameDe ? destination.nameDe : destination.name;

  const url = getLocalizedUrl(`/export-to/${country}`, locale);

  const localeMap: Record<string, string> = {
    en: "en_US",
    de: "de_DE",
  };

  return {
    title: t("metaTitle", { country: countryName }),
    description: t("metaDescription", { country: countryName }),
    keywords: destination.keywords[locale as "en" | "de"],
    openGraph: {
      title: t("metaTitle", { country: countryName }),
      description: t("metaDescription", { country: countryName }),
      url,
      siteName: "Indo Tropical Agriculture",
      locale: localeMap[locale] || "en_US",
      type: "website",
      images: [
        {
          url: "https://indotropicalagriculture.com/og-image.svg",
          width: 1200,
          height: 630,
          alt: `Export to ${countryName} - Indo Tropical Agriculture`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("metaTitle", { country: countryName }),
      description: t("metaDescription", { country: countryName }),
      images: ["https://indotropicalagriculture.com/og-image.svg"],
    },
    alternates: {
      canonical: url,
      languages: {
        en: `https://indotropicalagriculture.com/export-to/${country}`,
        de: `https://indotropicalagriculture.com/de/export-to/${country}`,
      },
    },
  };
}

// JSON-LD Structured Data for Country Page
function getCountryJsonLd(destination: NonNullable<ReturnType<typeof getDestinationBySlug>>, locale: string, bt: Awaited<ReturnType<typeof getTranslations>>) {
  const countryName = locale === "de" && destination.nameDe ? destination.nameDe : destination.name;
  const baseUrl = getLocalizedUrl("/", locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: `Export to ${countryName} - Indo Tropical Agriculture`,
        description: destination.importRegulations[locale as "en" | "de"] || "",
        about: {
          "@type": "Country",
          name: countryName,
        },
        audience: {
          "@type": "Audience",
          audienceType: "Importers, wholesalers, and buyers in " + countryName,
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
            name: bt("exportTo", { country: countryName }),
          },
        ],
      },
    ],
  };
}

export default async function DestinationPage({ params }: DestinationPageProps) {
  const { locale, country } = await params;
  const destination = getDestinationBySlug(country);
  const t = await getTranslations({ locale, namespace: "destination" });
  const bt = await getTranslations({ locale, namespace: "breadcrumbs" });
  const pt = await getTranslations({ locale, namespace: "productPage" });

  if (!destination) {
    return (
      <main className="min-h-dvh bg-stone-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-stone-900 mb-4">Destination Not Found</h1>
          <Link href="/" className="text-emerald-700 hover:underline">
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const countryName = locale === "de" && destination.nameDe ? destination.nameDe : destination.name;
  const jsonLd = getCountryJsonLd(destination, locale, bt);

  // Filter products based on popular products for this country
  const popularProductSlugs = destination.popularProducts[locale as "en" | "de"] || [];
  const relevantProducts = products.filter((p) =>
    popularProductSlugs.some((name: string) =>
      p.name.toLowerCase().includes(name.toLowerCase().replace(/\s+/g, "-"))
    )
  );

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
            { label: bt("exportTo", { country: countryName }) },
          ]}
        />

        <section className="pb-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto text-left">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-stone-900 mb-4 hyphens-auto">
              {t("heroTitle", { country: countryName })}
            </h1>
            <p className="text-lg md:text-xl text-stone-600 max-w-2xl">
              {t("heroSubtitle", { country: countryName })}
            </p>
          </div>
        </section>
        </div>

        {/* Import Regulations */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-stone-200">
              <h2 className="text-3xl font-bold text-stone-900 mb-6">
                {t("regulationsTitle")}
              </h2>
              <p className="text-lg text-stone-700 leading-relaxed">
                {destination.importRegulations[locale as "en" | "de"]}
              </p>
            </div>
          </div>
        </section>

        {/* Popular Products */}
        <section className="py-16 px-4 sm:px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-stone-900 mb-12 text-center">
              {t("productsTitle", { country: countryName })}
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
                    <p className="text-sm text-stone-600 mt-1 line-clamp-2">
                      {product.shortDescription}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Shipping Information */}
        <section className="py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Shipping Route */}
              <div className="bg-white rounded-2xl shadow-sm p-8 border border-stone-200">
                <h3 className="text-2xl font-bold text-stone-900 mb-4">
                  {t("shippingRouteTitle")}
                </h3>
                <p className="text-lg text-stone-700">
                  {destination.shippingRoute[locale as "en" | "de"]}
                </p>
              </div>

              {/* Transit Time */}
              <div className="bg-white rounded-2xl shadow-sm p-8 border border-stone-200">
                <h3 className="text-2xl font-bold text-stone-900 mb-4">
                  {t("transitTimeTitle")}
                </h3>
                <p className="text-lg text-stone-700">
                  {destination.transitTime[locale as "en" | "de"]}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="py-16 px-4 sm:px-6 bg-emerald-50">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 border border-stone-200">
              <h2 className="text-3xl font-bold text-stone-900 mb-6">
                {t("paymentTitle")}
              </h2>
              <ul className="grid sm:grid-cols-2 gap-4">
                {destination.preferredPayment[locale as "en" | "de"].map((method) => (
                  <li key={method} className="flex items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mr-3 mt-2.5 shrink-0" aria-hidden="true" />
                    <span className="text-lg text-stone-700">{method}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <PageCTA
          heading={t("ctaTitle", { country: countryName })}
          description={t("ctaSubtitle", { country: countryName })}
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
