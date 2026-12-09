
import "server-only";

import {
  SUPPORTED_LOCALES,
  isLocale,
  type Locale,
} from "@/config/locales";

import {
  ROUTES,
  ROUTE_IDS,
  getRouteIdByPath,
  type RouteId,
} from "@/config/routes";

import type {
  PageContent,
} from "@/types/content";

import {
  GENERATED_PAGES,
} from "@/generated/content-registry";

/* =========================================================
   ELF–PROSPECTA–SAS
   Central content and publication registry
   ========================================================= */

const pageRegistry = new Map<
  string,
  PageContent
>();

function buildPageKey(
  routeId: RouteId,
  locale: Locale
): string {
  return `${locale}:${routeId}`;
}

/**
 * Validate and register all discovered
 * website content files.
 */

for (const page of GENERATED_PAGES) {
  if (!isLocale(page.locale)) {
    throw new Error(
      `[ELF Content] Invalid page locale: ${page.locale}`
    );
  }

  if (
    !Object.prototype.hasOwnProperty.call(
      ROUTES,
      page.routeId
    )
  ) {
    throw new Error(
      `[ELF Content] Unknown route: ${page.routeId}`
    );
  }

  const key = buildPageKey(
    page.routeId,
    page.locale
  );

  if (pageRegistry.has(key)) {
    throw new Error(
      `[ELF Content] Duplicate page: ${key}`
    );
  }

  if (page.status === "published") {
    if (
      !page.title.trim() ||
      !page.description.trim() ||
      !page.seo.title.trim() ||
      !page.seo.description.trim()
    ) {
      throw new Error(
        `[ELF Content] Published page has incomplete metadata: ${key}`
      );
    }

    const sectionIds = new Set<string>();

    for (const section of page.sections) {
      if (
        !section.id.trim() ||
        sectionIds.has(section.id)
      ) {
        throw new Error(
          `[ELF Content] Missing or duplicate section ID: ${key}`
        );
      }

      sectionIds.add(section.id);
    }
  }

  pageRegistry.set(
    key,
    page
  );
}

/**
 * Returns a page regardless of its
 * publication status.
 *
 * Do not use this function directly
 * to render public routes.
 */
export function getPageContent(
  routeId: RouteId,
  locale: Locale
): PageContent | null {
  return (
    pageRegistry.get(
      buildPageKey(
        routeId,
        locale
      )
    ) ?? null
  );
}

/**
 * A public page must have both English
 * and French versions approved.
 */
export function isRoutePublished(
  routeId: RouteId
): boolean {
  return SUPPORTED_LOCALES.every(
    (locale) =>
      getPageContent(
        routeId,
        locale
      )?.status === "published"
  );
}

/**
 * Returns approved public content only.
 */
export function getPublishedPage(
  routeId: RouteId,
  locale: Locale
): PageContent | null {
  if (!isRoutePublished(routeId)) {
    return null;
  }

  return getPageContent(
    routeId,
    locale
  );
}

/**
 * Resolves public content using
 * the permanent route path.
 */
export function getPublishedPageByPath(
  pathname: string,
  locale: Locale
): PageContent | null {
  const routeId =
    getRouteIdByPath(pathname);

  if (!routeId) {
    return null;
  }

  return getPublishedPage(
    routeId,
    locale
  );
}

/**
 * Returns the permanent identifiers
 * of all currently published routes.
 */
export function getPublishedRouteIds():
  RouteId[] {
  return ROUTE_IDS.filter(
    isRoutePublished
  );
}

/**
 * Used by our existing header, footer
 * and breadcrumb components.
 */
export function getPublishedRouteSet():
  ReadonlySet<RouteId> {
  return new Set(
    getPublishedRouteIds()
  );
}

/**
 * Returns public pages in one language,
 * or both languages when unspecified.
 */
export function getPublishedPages(
  locale?: Locale
): PageContent[] {
  const selectedLocales = locale
    ? [locale]
    : SUPPORTED_LOCALES;

  return getPublishedRouteIds().flatMap(
    (routeId) =>
      selectedLocales.flatMap(
        (language) => {
          const page = getPublishedPage(
            routeId,
            language
          );

          return page
            ? [page]
            : [];
        }
      )
  );
}

/**
 * Returns public pages that are eligible
 * for search engine indexing.
 */
export function getIndexablePages(
  locale?: Locale
): PageContent[] {
  return getPublishedPages(
    locale
  ).filter(
    (page) =>
      page.seo.indexable !== false
  );
}

/**
 * Returns public pages eligible for
 * internal website search.
 */
export function getSearchablePages(
  locale: Locale
): PageContent[] {
  return getPublishedPages(
    locale
  ).filter(
    (page) =>
      page.searchable !== false
  );
}

/**
 * Returns public website content that
 * may be used by the future AI assistant.
 */
export function getAIAccessiblePages(
  locale?: Locale
): PageContent[] {
  return getPublishedPages(
    locale
  ).filter(
    (page) =>
      page.aiAccessible !== false
  );
}

/**
 * Resolves related published pages.
 */
export function getRelatedPages(
  routeId: RouteId,
  locale: Locale
): PageContent[] {
  const page = getPublishedPage(
    routeId,
    locale
  );

  if (!page?.relatedPages) {
    return [];
  }

  return Array.from(
    new Set(page.relatedPages)
  )
    .filter(
      (relatedId) =>
        relatedId !== routeId
    )
    .flatMap(
      (relatedId) => {
        const related = getPublishedPage(
          relatedId,
          locale
        );

        return related
          ? [related]
          : [];
      }
    );
}
