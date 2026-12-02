"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { getLocalizedPath, stripLocalePrefix } from "../lib/i18n-utils";

export default function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const pathname = usePathname();
  const pathWithoutLocale = stripLocalePrefix(pathname, locale);

  const getHashHref = (hash: string) => {
    if (pathWithoutLocale === "/") return hash;
    return getLocalizedPath("/", locale) + hash;
  };

  return (
    <footer aria-label="Site footer" className="bg-stone-900 text-stone-100 py-12 md:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 md:gap-10 mb-8 md:mb-10">
          <div>
            <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4">
              {t("companyName")}
            </h3>
            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
              {t("tagline")}
            </p>
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4">{t("quickLinks")}</h3>
            <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-stone-300">
              <li>
                <Link href={getLocalizedPath("/products", locale)} className="inline-block py-1 hover:text-white transition-colors">
                  {t("products")}
                </Link>
              </li>
              <li>
                <Link href={getHashHref("#about")} className="inline-block py-1 hover:text-white transition-colors">
                  {t("aboutUs")}
                </Link>
              </li>
              <li>
                <Link href={getHashHref("#contact")} className="inline-block py-1 hover:text-white transition-colors">
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4">{t("contactLabel")}</h3>
            <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-stone-300">
              <li>
                <a href="mailto:exports@indotropicalagriculture.com" className="inline-block py-1 hover:text-white transition-colors">
                  exports@indotropicalagriculture.com
                </a>
              </li>
              <li>
                <a href="tel:+6281331261210" className="inline-block py-1 hover:text-white transition-colors">
                  +62813 3126 1210
                </a>
              </li>
              <li className="py-1">{t("location")}</li>
            </ul>
          </div>
        </div>
        <div className="pt-6 md:pt-8 border-t border-stone-800 text-center text-xs text-stone-400">
          <p>&copy; {new Date().getFullYear()} {t("copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
