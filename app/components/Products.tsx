"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { getFeaturedProducts } from "../lib/products-data";
import { getLocalizedPath } from "../lib/i18n-utils";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Products() {
  const t = useTranslations("products");
  const locale = useLocale();
  const sectionRef = useRef<HTMLDivElement>(null);
  const products = getFeaturedProducts(6);
  useScrollReveal(sectionRef, 0.1);

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative py-20 md:py-28 px-4 sm:px-6 bg-stone-50"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-left mb-12 md:mb-16 reveal-on-scroll opacity-0">
          <p className="text-sm font-medium text-stone-500 mb-3">
            01 — {t("badge")}
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-stone-900 text-balance tracking-tight hyphens-auto">
            {t("title")}
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl text-pretty leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {products.map((product, index) => (
            <Link
              key={product.id}
              href={getLocalizedPath(`/products/${product.slug}`, locale)}
              className="group reveal-on-scroll opacity-0 block focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-50 rounded-2xl outline-none"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-stone-200 shadow-sm">
                {product.image ? (
                  <>
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-stone-900/50 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  <div className={`absolute inset-0 ${product.bgColor}`}>
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 to-transparent" aria-hidden="true" />
                  </div>
                )}

                {/* Category badge */}
                <div className="absolute top-3 left-3">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-white/90 text-stone-700 text-xs font-semibold shadow-sm">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Product info */}
              <div className="mt-3">
                <h3 className="text-stone-900 font-semibold text-base group-hover:text-emerald-700 transition-colors duration-200">
                  {product.name}
                </h3>
                <p className="text-stone-500 text-sm mt-1 line-clamp-1">
                  {product.shortDescription}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Products CTA */}
        <div className="mt-14 md:mt-16 reveal-on-scroll opacity-0">
          <div className="rounded-2xl bg-white border border-stone-200 p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <p className="text-stone-700 text-lg font-medium">
                {t("moreProducts")}
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <Link
                  href={getLocalizedPath("/products", locale)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-emerald-600 text-white font-semibold rounded-full hover:bg-emerald-700 active:translate-y-px focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 transition-colors duration-200 text-base"
                >
                  {t("viewAll")}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href={getLocalizedPath("/categories", locale)}
                  className="text-sm md:text-base font-medium text-stone-700 hover:text-emerald-700 underline underline-offset-4 transition-colors duration-200"
                >
                  {t("browseCategories")}
                </Link>
                <a
                  href="#contact"
                  className="text-sm md:text-base font-medium text-stone-700 hover:text-emerald-700 underline underline-offset-4 transition-colors duration-200"
                >
                  {t("contactMore")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
