"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { locales } from "@/i18n/config";
import { getLocaleSwitchHref } from "../lib/i18n-utils";

const LOCALE_LABELS: Record<string, string> = {
  en: "English",
  de: "Deutsch",
};

interface LanguageSwitcherProps {
  variant?: "pill" | "mobile";
  onSelect?: () => void;
}

export default function LanguageSwitcher({
  variant = "pill",
  onSelect,
}: LanguageSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();

  if (variant === "mobile") {
    return (
      <div className="flex justify-center gap-2 pt-2 border-t border-stone-200">
        {locales.map((loc) => (
          <Link
            key={loc}
            href={getLocaleSwitchHref(pathname, locale, loc)}
            onClick={onSelect}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
              locale === loc
                ? "bg-emerald-700 text-white"
                : "text-stone-600 hover:bg-stone-100"
            }`}
          >
            {LOCALE_LABELS[loc] || loc.toUpperCase()}
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1 border border-stone-200 rounded-full p-1">
      {locales.map((loc) => (
        <Link
          key={loc}
          href={getLocaleSwitchHref(pathname, locale, loc)}
          onClick={onSelect}
          className={`px-3 py-1 text-sm font-medium rounded-full transition-colors duration-200 ${
            locale === loc
              ? "bg-emerald-700 text-white"
              : "text-stone-600 hover:bg-stone-100"
          }`}
        >
          {loc.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
