"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { getLocalizedPath, stripLocalePrefix } from "../lib/i18n-utils";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations("navigation");
  const locale = useLocale();
  const pathname = usePathname();

  // Close menu when clicking outside
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!isOpen) return;

    const handleClickOutside = () => setIsOpen(false);
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const navLinks = [
    { href: "/products", label: t("products"), isLocaleLink: true },
    { href: "/faq", label: t("faq"), isLocaleLink: true },
    { href: "#about", label: t("about") },
    { href: "#contact", label: t("contact"), isButton: true },
  ];

  const pathWithoutLocale = useMemo(
    () => stripLocalePrefix(pathname, locale),
    [pathname, locale]
  );

  const getHashHref = (hash: string) => {
    if (pathWithoutLocale === "/") return hash;
    return getLocalizedPath("/", locale) + hash;
  };

  return (
    <nav aria-label="Main navigation" className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto py-4 flex items-center justify-between">
        <Link href={getLocalizedPath("/", locale)} className="text-xl font-bold text-emerald-600">
          {t("brand")}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) =>
            link.isButton ? (
              <Link
                key={link.href}
                href={getHashHref(link.href)}
                className="px-5 py-2.5 bg-emerald-600 text-white font-medium rounded-full hover:bg-emerald-700 active:translate-y-px shadow-sm focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 transition-colors duration-200"
              >
                {link.label}
              </Link>
            ) : link.isLocaleLink ? (
              <Link
                key={link.href}
                href={getLocalizedPath(link.href, locale)}
                className="text-stone-600 hover:text-emerald-600 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 rounded-md transition-colors duration-200 font-medium"
              >
                {link.label}
              </Link>
            ) : (
              <Link
                key={link.href}
                href={getHashHref(link.href)}
                className="text-stone-600 hover:text-emerald-600 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 rounded-md transition-colors duration-200 font-medium"
              >
                {link.label}
              </Link>
            )
          )}

          {/* Language Switcher */}
          <LanguageSwitcher />
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? t("closeMenu") : t("openMenu")}
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(!isOpen);
          }}
          className="md:hidden p-2 rounded-lg hover:bg-stone-100 focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 transition-colors"
        >
          <svg
            className="w-6 h-6 text-stone-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-white border-b border-stone-200 shadow-lg -mx-4 sm:-mx-6 px-4 sm:px-6"
          role="region"
          aria-label={t("mobileNav")}
        >
          <div className="max-w-6xl mx-auto py-4 flex flex-col gap-4">
            {navLinks.map((link) =>
              link.isButton ? (
                <Link
                  key={link.href}
                  href={getHashHref(link.href)}
                  className="px-5 py-3 bg-emerald-600 text-white font-medium rounded-xl hover:bg-emerald-700 active:translate-y-px shadow-sm text-center focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 transition-colors duration-200"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ) : link.isLocaleLink ? (
                <Link
                  key={link.href}
                  href={getLocalizedPath(link.href, locale)}
                  className="px-4 py-3 text-stone-700 hover:text-emerald-600 hover:bg-stone-100 rounded-lg focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-1 transition-colors font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ) : (
                <Link
                  key={link.href}
                  href={getHashHref(link.href)}
                  className="px-4 py-3 text-stone-700 hover:text-emerald-600 hover:bg-stone-100 rounded-lg focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-1 transition-colors font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              )
            )}

            {/* Mobile Language Switcher */}
            <LanguageSwitcher variant="mobile" onSelect={() => setIsOpen(false)} />
          </div>
        </div>
      )}
    </nav>
  );
}
