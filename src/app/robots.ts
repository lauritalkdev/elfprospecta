
import type { MetadataRoute } from "next";

import { SEO_CONFIG } from "@/config/seo";

import {
  getAbsoluteUrl,
  isSiteIndexingEnabled,
} from "@/lib/seo/metadata";

/* =========================================================
   ELF–PROSPECTA–SAS
   Search engine crawling configuration
   ========================================================= */

export default function robots():
  MetadataRoute.Robots {
  const indexingEnabled =
    isSiteIndexingEnabled();

  return {
    rules: {
      userAgent: "*",

      allow: "/",

      disallow: [
        ...SEO_CONFIG.robots.disallowedPaths,
      ],
    },

    ...(indexingEnabled
      ? {
          sitemap: getAbsoluteUrl(
            "/sitemap.xml"
          ),

          host: SEO_CONFIG.siteUrl,
        }
      : {}),
  };
}
