
import "server-only";

import type { Locale } from
  "@/config/locales";

import {
  getSearchablePages,
} from "@/lib/content/registry";

import {
  buildSearchIndex,
} from "@/lib/search/engine";

import SearchInterface from
  "@/components/search/SearchInterface";

/* =========================================================
   ELF–PROSPECTA–SAS
   Automatic website search integration
   ========================================================= */

interface SiteSearchProps {
  locale: Locale;

  className?: string;
}

export default function SiteSearch({
  locale,
  className,
}: SiteSearchProps) {
  const pages = getSearchablePages(
    locale
  );

  const index = buildSearchIndex(
    pages
  );

  if (index.length === 0) {
    return null;
  }

  return (
    <SearchInterface
      key={locale}
      locale={locale}
      index={index}
      className={className}
    />
  );
}
