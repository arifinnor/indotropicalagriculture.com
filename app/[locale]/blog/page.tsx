import { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getBlogPosts, blogCategories } from "@/data/blog-posts";
import { getLocalizedPath, getLocalizedUrl, pickLocalized } from "../../lib/i18n-utils";
import Navigation from "../../components/Navigation";
import Breadcrumb from "../../components/Breadcrumb";

interface BlogPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blogPage" });

  const title = t("metaTitle");
  const description = t("metaDescription");
  const keywords = t.raw("metaKeywords") as string[];
  const url = getLocalizedUrl("/blog", locale);

  const localeMap: Record<string, string> = {
    en: "en_US",
    de: "de_DE",
  };

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      url,
      siteName: "Indo Tropical Agriculture",
      locale: localeMap[locale] || "en_US",
      type: "website",
      images: [
        {
          url: "https://indotropicalagriculture.com/og-image.svg",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://indotropicalagriculture.com/og-image.svg"],
    },
    alternates: {
      canonical: url,
      languages: {
        en: "https://indotropicalagriculture.com/blog",
        de: "https://indotropicalagriculture.com/de/blog",
      },
    },
  };
}

// JSON-LD Schema for blog index
function getBlogIndexJsonLd(
  locale: string,
  bt: Awaited<ReturnType<typeof getTranslations>>,
  t: Awaited<ReturnType<typeof getTranslations>>
) {
  const baseUrl = getLocalizedUrl("/", locale);
  const blogUrl = getLocalizedUrl("/blog", locale);
  const posts = getBlogPosts();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${blogUrl}#collection`,
        url: blogUrl,
        name: t("collectionName"),
        description: t("collectionDescription"),
        about: {
          "@type": "Thing",
          name: t("aboutName"),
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
            name: bt("blog"),
            item: blogUrl,
          },
        ],
      },
      ...posts.map((post) => ({
        "@type": "BlogPosting",
        "@id": `${getLocalizedUrl(`/blog/${post.slug}`, locale)}#article`,
        headline: pickLocalized(post.title, locale),
        description: pickLocalized(post.excerpt, locale),
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: {
          "@type": "Organization",
          name: post.author.name,
        },
        publisher: {
          "@type": "Organization",
          name: "Indo Tropical Agriculture",
          logo: {
            "@type": "ImageObject",
            url: "https://indotropicalagriculture.com/logo.png",
          },
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": getLocalizedUrl(`/blog/${post.slug}`, locale),
        },
      })),
    ],
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { locale } = await params;
  const posts = getBlogPosts();
  const bt = await getTranslations({ locale, namespace: "breadcrumbs" });
  const t = await getTranslations({ locale, namespace: "blogPage" });
  const jsonLd = getBlogIndexJsonLd(locale, bt, t);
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
            { label: bt("blog") },
          ]}
        />

        <section className="pb-12 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mb-4">
              {t("title")}
            </h1>
            <p className="text-xl text-stone-600">
              {t("subtitle")}
            </p>
          </div>
        </section>
      </div>

      {/* Categories */}
      <section className="py-8 px-6 bg-white border-b border-stone-200">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap items-center gap-4 justify-center">
            <span className="text-sm font-medium text-stone-500">{t("allCategories")}:</span>
            {blogCategories.map((category) => (
              <Link
                key={category}
                href={`#${category.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-4 py-2 bg-stone-100 hover:bg-emerald-100 text-stone-700 hover:text-emerald-700 rounded-full text-sm font-medium transition-colors"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-stone-900 mb-8">{t("recentArticles")}</h2>
          <div className="space-y-8">
            {posts.map((post) => {
              const title = pickLocalized(post.title, locale);
              const excerpt = pickLocalized(post.excerpt, locale);
              const category = post.category;

              return (
                <article
                  key={post.id}
                  id={category.toLowerCase().replace(/\s+/g, "-")}
                  className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-stone-200 hover:border-emerald-300 transition-colors"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-full">
                      {category}
                    </span>
                    <time className="text-sm text-stone-500">
                      {t("publishedOn")}: {formatDate(post.publishedAt)}
                    </time>
                    <span className="text-sm text-stone-500">
                      {post.readTime} {t("readTime")}
                    </span>
                  </div>

                  <Link href={getLocalizedPath(`/blog/${post.slug}`, locale)}>
                    <h3 className="text-2xl font-bold text-stone-900 mb-3 hover:text-emerald-600 transition-colors">
                      {title}
                    </h3>
                  </Link>

                  <p className="text-stone-600 mb-4 leading-relaxed">
                    {excerpt}
                  </p>

                  <Link
                    href={getLocalizedPath(`/blog/${post.slug}`, locale)}
                    className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium"
                  >
                    {t("readMore")}
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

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
