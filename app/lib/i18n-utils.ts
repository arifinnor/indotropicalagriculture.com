import { defaultLocale } from "@/i18n/config";

const SITE_URL = "https://indotropicalagriculture.com";

/**
 * Strip the current locale prefix from a pathname.
 */
export function stripLocalePrefix(pathname: string, locale: string): string {
  if (pathname.startsWith(`/${locale}/`)) {
    return pathname.slice(`/${locale}`.length);
  }
  if (pathname === `/${locale}`) {
    return "/";
  }
  if (pathname.startsWith(`/${locale}`)) {
    return pathname.slice(`/${locale}`.length) || "/";
  }
  return pathname;
}

/**
 * Build a locale-aware path. For the default locale, no prefix is added.
 * @param path - The path without locale prefix (e.g., "/products", "/")
 * @param locale - The current locale (e.g. from useLocale())
 * @returns The full path with locale prefix if needed
 */
export function getLocalizedPath(path: string, locale: string): string {
  if (locale === defaultLocale) {
    return path;
  }
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/**
 * Build the target href when switching locales from the current pathname.
 */
export function getLocaleSwitchHref(
  pathname: string,
  currentLocale: string,
  targetLocale: string
): string {
  const pathWithoutLocale = stripLocalePrefix(pathname, currentLocale);
  return getLocalizedPath(pathWithoutLocale, targetLocale);
}

/**
 * Build a full canonical/JSON-LD URL for a path and locale.
 */
export function getLocalizedUrl(path: string, locale: string): string {
  const localizedPath = getLocalizedPath(path, locale);
  return localizedPath === "/" ? SITE_URL : `${SITE_URL}${localizedPath}`;
}

/**
 * Pick a localized field from a bilingual { en, de } object.
 */
export function pickLocalized<T>(field: { en: T; de: T }, locale: string): T {
  return locale === "de" ? field.de : field.en;
}
