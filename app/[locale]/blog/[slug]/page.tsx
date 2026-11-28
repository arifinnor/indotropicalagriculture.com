import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getBlogPostBySlug, getBlogPosts, getRelatedPosts } from "@/data/blog-posts";
import { locales } from "@/i18n/config";
import { getLocalizedPath, getLocalizedUrl, pickLocalized } from "../../../lib/i18n-utils";
import Navigation from "../../../components/Navigation";

interface BlogPostPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

// Generate static params for all blog posts across all locales
export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return locales.flatMap((locale) =>
    posts.map((post) => ({
      locale,
      slug: post.slug,
    }))
  );
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const url = getLocalizedUrl(`/blog/${slug}`, locale);

  const localeMap: Record<string, string> = {
    en: "en_US",
    de: "de_DE",
  };

  const metaTitle = pickLocalized(post.metaTitle, locale);
  const metaDescription = pickLocalized(post.metaDescription, locale);
  const keywords = pickLocalized(post.keywords, locale);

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
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      section: post.category,
      tags: pickLocalized(post.tags, locale),
      images: post.featuredImage ? [
        {
          url: `https://indotropicalagriculture.com${post.featuredImage}`,
          width: 1200,
          height: 630,
          alt: pickLocalized(post.title, locale),
        },
      ] : [
        {
          url: "https://indotropicalagriculture.com/og-image.svg",
          width: 1200,
          height: 630,
          alt: pickLocalized(post.title, locale),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: post.featuredImage
        ? [`https://indotropicalagriculture.com${post.featuredImage}`]
        : ["https://indotropicalagriculture.com/og-image.svg"],
    },
    alternates: {
      canonical: url,
      languages: {
        en: `https://indotropicalagriculture.com/blog/${slug}`,
        de: `https://indotropicalagriculture.com/de/blog/${slug}`,
      },
    },
  };
}

// JSON-LD Schema for blog posts
function getBlogPostJsonLd(
  locale: string,
  post: ReturnType<typeof getBlogPostBySlug>,
  bt: Awaited<ReturnType<typeof getTranslations>>,
  t: Awaited<ReturnType<typeof getTranslations>>
) {
  if (!post) return {};

  const baseUrl = getLocalizedUrl("/", locale);
  const postUrl = getLocalizedUrl(`/blog/${post.slug}`, locale);
  const title = pickLocalized(post.title, locale);
  const description = pickLocalized(post.excerpt, locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        headline: title,
        description: description,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: {
          "@type": "Organization",
          name: post.author.name,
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
          "@id": postUrl,
        },
        articleSection: post.category,
        keywords: pickLocalized(post.tags, locale).join(", "),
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
            item: getLocalizedUrl("/blog", locale),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: title,
          },
        ],
      },
    ],
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { locale, slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const bt = await getTranslations({ locale, namespace: "breadcrumbs" });
  const t = await getTranslations({ locale, namespace: "blogPostPage" });
  const jsonLd = getBlogPostJsonLd(locale, post, bt, t);
  const relatedPosts = getRelatedPosts(post.id, 3);

  // Get localized content
  const title = pickLocalized(post.title, locale);
  const content = pickLocalized(post.content, locale);
  const category = post.category;
  const tags = pickLocalized(post.tags, locale);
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
        <div className="pt-28 px-6">
          <div className="max-w-4xl mx-auto">
            <nav className="flex items-center gap-2 text-sm text-stone-500" aria-label="Breadcrumb">
              <Link href={getLocalizedPath("/", locale)} className="hover:text-emerald-600">
                {bt("home")}
              </Link>
              <span aria-hidden="true">/</span>
              <Link href={getLocalizedPath("/blog", locale)} className="hover:text-emerald-600">
                {bt("blog")}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-stone-700">{title}</span>
            </nav>
          </div>
        </div>

        <article className="py-12 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="text-sm font-medium text-stone-500">
                {category}
              </span>
              <span className="text-stone-300" aria-hidden="true">·</span>
              <span className="text-sm text-stone-500">
                {post.readTime} {t("readTime")}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-900 mb-6 text-balance">
              {title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-stone-500 mb-8">
              <span>
                {t("publishedOn")}: {formatDate(post.publishedAt)}
              </span>
              <span>•</span>
              <span>
                {t("updatedOn")}: {formatDate(post.updatedAt)}
              </span>
              <span>•</span>
              <span>
                {t("authorLabel")} {post.author.name}
              </span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="text-sm font-medium text-stone-600">{t("tagsLabel")}:</span>
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-sm text-stone-500 bg-stone-200 px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      </div>

      {/* Content */}
      <article className="py-12 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-stone max-w-none prose-lg">
            {content.sections.map((section, index) => (
              <section key={index} className="mb-10">
                <h2 className="text-2xl font-bold text-stone-900 mb-4">
                  {section.heading}
                </h2>
                <p className="text-stone-700 leading-relaxed mb-4 whitespace-pre-line">
                  {section.content}
                </p>
                {section.listItems && section.listItems.length > 0 && (
                  <ul className="space-y-3">
                    {section.listItems.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-stone-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="py-12 px-6 bg-stone-100">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-stone-900 mb-6">
              {t("relatedArticles")}
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {relatedPosts.map((relatedPost) => {
                const relatedTitle = pickLocalized(relatedPost.title, locale);
                const relatedExcerpt = pickLocalized(relatedPost.excerpt, locale).substring(0, 100) + "...";

                return (
                  <Link
                    key={relatedPost.id}
                    href={getLocalizedPath(`/blog/${relatedPost.slug}`, locale)}
                    className="group bg-white rounded-lg p-5 border border-stone-200 hover:border-emerald-300 hover:shadow-md transition-all"
                  >
                    <p className="text-xs font-medium text-stone-500 mb-2">
                      {relatedPost.category}
                    </p>
                    <h3 className="text-lg font-semibold text-stone-900 mb-2 group-hover:text-emerald-600 transition-colors line-clamp-2">
                      {relatedTitle}
                    </h3>
                    <p className="text-sm text-stone-600 line-clamp-3 mb-3">
                      {relatedExcerpt}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span>{relatedPost.readTime} {t("readTime")}</span>
                      <span>•</span>
                      <time>{formatDate(relatedPost.publishedAt)}</time>
                    </div>
                    <span className="inline-flex items-center mt-3 text-sm font-medium text-emerald-600 group-hover:text-emerald-700">
                      {t("readArticle")}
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
