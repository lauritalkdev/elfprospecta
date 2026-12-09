
/* =========================================================
   ELF–PROSPECTA–SAS
   Central language configuration
   ========================================================= */

   export const SUPPORTED_LOCALES = [
    "en",
    "fr",
  ] as const;
  
  export type Locale =
    (typeof SUPPORTED_LOCALES)[number];
  
  export type LocalizedText = Readonly<
    Record<Locale, string>
  >;
  
  export type SitePath = "/" | `/${string}`;
  
  export const DEFAULT_LOCALE: Locale = "en";
  
  export const LOCALE_CONFIG = {
    en: {
      code: "en",
      name: "English",
      nativeName: "English",
      shortName: "EN",
      htmlLang: "en",
      hrefLang: "en",
      openGraphLocale: "en_US",
      direction: "ltr",
    },
  
    fr: {
      code: "fr",
      name: "French",
      nativeName: "Français",
      shortName: "FR",
      htmlLang: "fr",
      hrefLang: "fr",
      openGraphLocale: "fr_FR",
      direction: "ltr",
    },
  } as const;
  
  export function isLocale(
    value: string | null | undefined
  ): value is Locale {
    return (
      typeof value === "string" &&
      SUPPORTED_LOCALES.some(
        (locale) => locale === value
      )
    );
  }
  
  export function resolveLocale(
    value: string | null | undefined
  ): Locale {
    return isLocale(value)
      ? value
      : DEFAULT_LOCALE;
  }
  
  export function getAlternateLocale(
    locale: Locale
  ): Locale {
    return locale === "en" ? "fr" : "en";
  }
  
  export function getLocalizedText(
    text: LocalizedText,
    locale: Locale
  ): string {
    return text[locale];
  }
  
  export function localizePath(
    locale: Locale,
    path: SitePath = "/"
  ): string {
    if (path === "/") {
      return `/${locale}`;
    }
  
    return `/${locale}${path}`;
  }
  
  export function removeLocaleFromPath(
    pathname: string
  ): SitePath {
    const segments = pathname
      .split("/")
      .filter(Boolean);
  
    if (isLocale(segments[0])) {
      segments.shift();
    }
  
    return segments.length > 0
      ? (`/${segments.join("/")}` as SitePath)
      : "/";
  }
  