
import "server-only";

import type {
  Metadata,
} from "next";

import {
  LOCALE_CONFIG,
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  type Locale,
} from "@/config/locales";

import {
  getLocalizedRoute,
  type RouteId,
} from "@/config/routes";

import {
  SITE_CONFIG,
} from "@/config/site";

import {
  SEO_CONFIG,
  SEO_LABELS,
} from "@/config/seo";

import {
  getPublishedPage,
} from "@/lib/content/registry";

import {
  imageExists,
} from "@/lib/media/discovery";

/* =========================================================
   ELF–PROSPECTA–SAS
   Shared bilingual metadata generator
   ========================================================= */

/**
 * Search engine indexing is disabled
 * until explicitly enabled for launch.
 */
export function isSiteIndexingEnabled():
  boolean {
  return (
    process.env.SITE_INDEXABLE === "true"
  );
}

/**
 * Returns an absolute website URL.
 */
export function getAbsoluteUrl(
  pathname: string = "/"
): string {
  const base = SEO_CONFIG.siteUrl;

  if (
    !pathname.startsWith("/") ||
    pathname.startsWith("//") ||
    pathname.includes("\\")
  ) {
    return new URL("/", base).toString();
  }

  return new URL(
    pathname,
    base
  ).toString();
}

/**
 * Returns a page's absolute localized
 * canonical URL.
 */
export function getCanonicalUrl(
  routeId: RouteId,
  locale: Locale
): string {
  return getAbsoluteUrl(
    getLocalizedRoute(
      routeId,
      locale
    )
  );
}

/**
 * Generates hreflang URLs for approved,
 * indexable language equivalents.
 */
export function getLanguageAlternates(
  routeId: RouteId
): Record<string, string> {
  const languages: Record<
    string,
    string
  > = {};

  for (const locale of SUPPORTED_LOCALES) {
    const page = getPublishedPage(
      routeId,
      locale
    );

    if (
      !page ||
      page.seo.indexable === false
    ) {
      continue;
    }

    languages[
      LOCALE_CONFIG[locale].hrefLang
    ] = getCanonicalUrl(
      routeId,
      locale
    );
  }

  const defaultLanguageUrl =
    languages[
      LOCALE_CONFIG[DEFAULT_LOCALE].hrefLang
    ];

  if (defaultLanguageUrl) {
    languages["x-default"] =
      defaultLanguageUrl;
  }

  return languages;
}

/**
 * Builds a consistent branded page title.
 */
export function formatPageTitle(
  title: string
): string {
  const cleanTitle = title.trim();

  if (
    cleanTitle
      .toLowerCase()
      .includes(
        SITE_CONFIG.name.toLowerCase()
      )
  ) {
    return cleanTitle;
  }

  return (
    `${cleanTitle} ` +
    `${SEO_CONFIG.titleSeparator} ` +
    `${SITE_CONFIG.name}`
  );
}

/**
 * Metadata for unavailable pages.
 */
export function buildNotFoundMetadata(
  locale: Locale
): Metadata {
  return {
    title: {
      absolute: formatPageTitle(
        SEO_LABELS.notFoundTitle[locale]
      ),
    },

    description:
      SEO_LABELS.notFoundDescription[locale],

    robots: {
      index: false,
      follow: false,
    },
  };
}

/**
 * Main reusable page metadata generator.
 */
export function buildPageMetadata(
  routeId: RouteId,
  locale: Locale
): Metadata {
  const page = getPublishedPage(
    routeId,
    locale
  );

  if (!page) {
    return buildNotFoundMetadata(
      locale
    );
  }

  const title = formatPageTitle(
    page.seo.title
  );

  const description =
    page.seo.description;

  const canonical = getCanonicalUrl(
    routeId,
    locale
  );

  const indexable =
    isSiteIndexingEnabled() &&
    page.seo.indexable !== false;

  const languages =
    getLanguageAlternates(routeId);

  const alternateLocales =
    SUPPORTED_LOCALES
      .filter(
        (language) =>
          language !== locale &&
          languages[
            LOCALE_CONFIG[language].hrefLang
          ] !== undefined
      )
      .map(
        (language) =>
          LOCALE_CONFIG[
            language
          ].openGraphLocale
      );

  const imageCandidates = [
    {
      path: page.seo.socialImage?.src,

      alt: page.seo.socialImage?.alt,
    },

    {
      path: SEO_CONFIG.defaultSocialImage,

      alt: SITE_CONFIG.name,
    },

    {
      path: page.hero?.image?.src,

      alt: page.hero?.image?.alt,
    },

    {
      path: SITE_CONFIG.brand.logoPrimary,

      alt: SITE_CONFIG.brand.logoAlt[locale],
    },
  ];

  const socialImage =
    imageCandidates.find(
      (candidate) =>
        typeof candidate.path === "string" &&
        imageExists(candidate.path)
    );

  const socialImageUrl =
    socialImage?.path
      ? getAbsoluteUrl(
          socialImage.path
        )
      : undefined;

  const symbolAvailable = imageExists(
    SITE_CONFIG.brand.logoSymbol
  );

  return {
    metadataBase: new URL(
      SEO_CONFIG.siteUrl
    ),

    title: {
      absolute: title,
    },

    description,

    applicationName:
      SITE_CONFIG.name,

    authors: [
      {
        name: SEO_CONFIG.author,
      },
    ],

    creator: SITE_CONFIG.name,

    publisher: SEO_CONFIG.publisher,

    alternates: {
      canonical,

      languages:
        page.seo.indexable !== false
          ? languages
          : undefined,
    },

    robots: {
      index: indexable,

      follow: indexable,

      googleBot: {
        index: indexable,

        follow: indexable,

        "max-image-preview": "large",

        "max-snippet": -1,

        "max-video-preview": -1,
      },
    },

    openGraph: {
      type: "website",

      title,

      description,

      url: canonical,

      siteName: SITE_CONFIG.name,

      locale:
        LOCALE_CONFIG[
          locale
        ].openGraphLocale,

      alternateLocale:
        alternateLocales,

      images: socialImageUrl
        ? [
            {
              url: socialImageUrl,

              alt:
                socialImage?.alt ||
                SITE_CONFIG.name,
            },
          ]
        : undefined,
    },

    twitter: {
      card: socialImageUrl
        ? "summary_large_image"
        : "summary",

      title,

      description,

      images: socialImageUrl
        ? [socialImageUrl]
        : undefined,
    },

    icons: symbolAvailable
      ? {
          icon: [
            {
              url:
                SITE_CONFIG.brand.logoSymbol,

              type: "image/png",
            },
          ],
        }
      : undefined,

    category:
      "Investment and Business",
  };
}
