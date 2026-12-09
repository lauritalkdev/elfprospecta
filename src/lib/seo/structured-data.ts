
import "server-only";

import {
  SUPPORTED_LOCALES,
  type Locale,
} from "@/config/locales";

import {
  SITE_CONFIG,
} from "@/config/site";

import {
  getRoute,
  getRouteIdByPath,
  getRouteLabel,
  type RouteId,
} from "@/config/routes";

import {
  getSocialLinks,
} from "@/config/contact";

import {
  imageExists,
} from "@/lib/media/discovery";

import {
  getPublishedPage,
  isRoutePublished,
} from "@/lib/content/registry";

import {
  getAbsoluteUrl,
  getCanonicalUrl,
} from "@/lib/seo/metadata";

/* =========================================================
   ELF–PROSPECTA–SAS
   Corporate structured data
   ========================================================= */

export type StructuredData = Record<
  string,
  unknown
>;

function getOrganizationId(): string {
  return getAbsoluteUrl(
    "/#organization"
  );
}

function getWebsiteId(): string {
  return getAbsoluteUrl(
    "/#website"
  );
}

function getWebPageId(
  routeId: RouteId,
  locale: Locale
): string {
  return (
    getCanonicalUrl(routeId, locale) +
    "#webpage"
  );
}

/* Organization schema */

export function buildOrganizationSchema(
  locale: Locale
): StructuredData {
  const brand = SITE_CONFIG.brand;

  const logo = imageExists(
    brand.logoSymbol
  )
    ? brand.logoSymbol
    : imageExists(brand.logoPrimary)
      ? brand.logoPrimary
      : null;

  const socialLinks = getSocialLinks();

  return {
    "@context": "https://schema.org",

    "@type": "Organization",

    "@id": getOrganizationId(),

    name: SITE_CONFIG.name,

    legalName: SITE_CONFIG.legalName,

    alternateName: SITE_CONFIG.shortName,

    url: getAbsoluteUrl("/"),

    description:
      SITE_CONFIG.description[locale],

    ...(logo
      ? {
          logo: {
            "@type": "ImageObject",

            url: getAbsoluteUrl(logo),
          },
        }
      : {}),

    ...(socialLinks.length > 0
      ? {
          sameAs: socialLinks.map(
            (link) => link.href
          ),
        }
      : {}),
  };
}

/* Website schema */

export function buildWebsiteSchema(
  locale: Locale
): StructuredData {
  return {
    "@context": "https://schema.org",

    "@type": "WebSite",

    "@id": getWebsiteId(),

    name: SITE_CONFIG.name,

    url: getAbsoluteUrl("/"),

    description:
      SITE_CONFIG.description[locale],

    inLanguage: [
      ...SUPPORTED_LOCALES,
    ],

    publisher: {
      "@id": getOrganizationId(),
    },
  };
}

/* Individual page schema */

export function buildWebPageSchema(
  routeId: RouteId,
  locale: Locale
): StructuredData | null {
  const page = getPublishedPage(
    routeId,
    locale
  );

  if (!page) {
    return null;
  }

  const schemaType =
    page.template === "contact"
      ? "ContactPage"
      : routeId === "about"
        ? "AboutPage"
        : page.template === "faq"
          ? "WebPage"
          : "WebPage";

  const imageCandidates = [
    page.seo.socialImage?.src,
    page.hero?.image?.src,
    SITE_CONFIG.brand.socialShare,
  ];

  const image = imageCandidates.find(
    (candidate) =>
      typeof candidate === "string" &&
      imageExists(candidate)
  );

  return {
    "@context": "https://schema.org",

    "@type": schemaType,

    "@id": getWebPageId(
      routeId,
      locale
    ),

    url: getCanonicalUrl(
      routeId,
      locale
    ),

    name: page.title,

    description: page.seo.description,

    inLanguage: locale,

    isPartOf: {
      "@id": getWebsiteId(),
    },

    publisher: {
      "@id": getOrganizationId(),
    },

    ...(image
      ? {
          primaryImageOfPage: {
            "@type": "ImageObject",

            url: getAbsoluteUrl(image),
          },
        }
      : {}),

    ...(page.updatedAt
      ? {
          dateModified: page.updatedAt,
        }
      : {}),
  };
}

/* Breadcrumb schema */

export function buildBreadcrumbSchema(
  routeId: RouteId,
  locale: Locale
): StructuredData | null {
  if (
    routeId === "home" ||
    !isRoutePublished(routeId)
  ) {
    return null;
  }

  const route = getRoute(routeId);

  const breadcrumbs: RouteId[] = [
    "home",
  ];

  const segments = route.path
    .split("/")
    .filter(Boolean);

  for (
    let index = 1;
    index < segments.length;
    index++
  ) {
    const parentPath =
      "/" +
      segments.slice(0, index).join("/");

    const parentId =
      getRouteIdByPath(parentPath);

    if (
      parentId &&
      parentId !== "home" &&
      parentId !== routeId &&
      isRoutePublished(parentId)
    ) {
      breadcrumbs.push(parentId);
    }
  }

  breadcrumbs.push(routeId);

  return {
    "@context": "https://schema.org",

    "@type": "BreadcrumbList",

    itemListElement: breadcrumbs.map(
      (id, index) => ({
        "@type": "ListItem",

        position: index + 1,

        name: getRouteLabel(
          id,
          locale
        ),

        item: getCanonicalUrl(
          id,
          locale
        ),
      })
    ),
  };
}

/* Complete page-specific schema collection */

export function buildPageStructuredData(
  routeId: RouteId,
  locale: Locale
): StructuredData[] {
  if (!isRoutePublished(routeId)) {
    return [];
  }

  const schemas: Array<
    StructuredData | null
  > = [
    buildOrganizationSchema(locale),

    buildWebsiteSchema(locale),

    buildWebPageSchema(
      routeId,
      locale
    ),

    buildBreadcrumbSchema(
      routeId,
      locale
    ),
  ];

  return schemas.filter(
    (
      schema
    ): schema is StructuredData =>
      schema !== null
  );
}
