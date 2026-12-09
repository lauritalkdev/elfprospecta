
import type { MetadataRoute } from "next";

import {
  getIndexablePages,
} from "@/lib/content/registry";

import {
  getCanonicalUrl,
  getLanguageAlternates,
  isSiteIndexingEnabled,
} from "@/lib/seo/metadata";

/* =========================================================
   ELF–PROSPECTA–SAS
   Automatic multilingual XML sitemap
   ========================================================= */

export default function sitemap():
  MetadataRoute.Sitemap {
  // Do not advertise unfinished or
  // pre-launch content to search engines.

  if (!isSiteIndexingEnabled()) {
    return [];
  }

  const pages = getIndexablePages();

  return pages.map((page) => {
    const lastModified = page.updatedAt
      ? new Date(page.updatedAt)
      : undefined;

    const validDate =
      lastModified &&
      !Number.isNaN(
        lastModified.getTime()
      )
        ? lastModified
        : undefined;

    return {
      url: getCanonicalUrl(
        page.routeId,
        page.locale
      ),

      lastModified: validDate,

      alternates: {
        languages: getLanguageAlternates(
          page.routeId
        ),
      },
    };
  });
}
