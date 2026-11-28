"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { getLocalizedPath } from "../lib/i18n-utils";
import LanguageSwitcher from "./LanguageSwitcher";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  backHref?: string;
  backLabel?: string;
  breadcrumbs?: BreadcrumbItem[];
  title?: string;
  showLanguageSwitcher?: boolean;
}

export default function PageHeader({
  backHref,
  backLabel,
  breadcrumbs,
  title,
  showLanguageSwitcher = true,
}: PageHeaderProps) {
  const locale = useLocale();
  const t = useTranslations("navigation");

  return (
    <>
      {/* Navigation */}
      <nav
        aria-label="Main navigation"
        className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto py-4 flex items-center justify-between">
          <Link
            href={getLocalizedPath("/", locale)}
            className="text-xl font-bold text-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 rounded"
          >
            {t("brand")}
          </Link>

          <div className="flex items-center gap-4">
            {/* Back button */}
            {backHref && (
              <Link
                href={backHref}
                className="text-sm text-stone-600 hover:text-emerald-600 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 rounded flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                {backLabel || t("back")}
              </Link>
            )}

            {/* Language Switcher */}
            {showLanguageSwitcher && <LanguageSwitcher />}
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <div className="px-4 sm:px-6 pt-28 pb-4">
          <div className="max-w-6xl mx-auto">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
            {breadcrumbs.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                {item.href ? (
                  <Link
                    href={item.href}
                    className="text-stone-500 hover:text-emerald-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-stone-900 font-medium truncate max-w-[200px]" aria-current="page">
                    {item.label}
                  </span>
                )}
                {index < breadcrumbs.length - 1 && (
                  <svg className="w-4 h-4 text-stone-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </div>
            ))}
          </nav>

          {/* Optional Title */}
          {title && (
            <h1 className="font-display text-3xl md:text-4xl font-bold text-stone-900 mt-4 hyphens-auto">{title}</h1>
          )}
          </div>
        </div>
      )}
    </>
  );
}
