
import type { Locale } from
  "@/config/locales";

import {
  getLocalizedRoute,
  type RouteId,
} from "@/config/routes";

import type {
  PageContent,
} from "@/types/content";

/* =========================================================
   ELF–PROSPECTA–SAS
   Lightweight bilingual search engine
   ========================================================= */

export interface SearchIndexEntry {
  readonly routeId: RouteId;

  readonly locale: Locale;

  readonly title: string;

  readonly description: string;

  readonly href: string;

  readonly titleText: string;

  readonly keywordText: string;

  readonly headingText: string;

  readonly descriptionText: string;

  readonly bodyText: string;
}

export interface SearchResult {
  routeId: RouteId;

  title: string;

  description: string;

  href: string;

  score: number;
}

/**
 * Normalizes accents, case and punctuation.
 * Examples:
 *
 * Développement -> developpement
 * INVESTMENT -> investment
 */

export function normalizeSearchText(
  value: string
): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/* Create a public, search-friendly page index */

export function buildSearchIndex(
  pages: readonly PageContent[]
): SearchIndexEntry[] {
  return pages
    .filter(
      (page) =>
        page.status === "published" &&
        page.searchable !== false
    )
    .map((page) => {
      const headings: string[] = [];

      const body: string[] = [];

      if (page.hero) {
        headings.push(
          page.hero.title
        );

        body.push(
          page.hero.description ?? ""
        );
      }

      for (const section of page.sections) {
        headings.push(
          section.title ?? "",
          section.eyebrow ?? ""
        );

        body.push(
          section.introduction ?? "",

          ...(section.paragraphs ?? []),

          ...(section.bullets ?? [])
        );

        for (
          const item of section.items ?? []
        ) {
          headings.push(
            item.title
          );

          body.push(
            item.description ?? "",

            ...(item.paragraphs ?? []),

            item.value ?? ""
          );
        }

        for (
          const faq of section.faqs ?? []
        ) {
          headings.push(
            faq.question
          );

          body.push(
            faq.answer
          );
        }

        if (section.cta) {
          headings.push(
            section.cta.title ?? ""
          );

          body.push(
            section.cta.description ?? ""
          );
        }
      }

      return {
        routeId: page.routeId,

        locale: page.locale,

        title: page.title,

        description: page.description,

        href: getLocalizedRoute(
          page.routeId,
          page.locale
        ),

        titleText: normalizeSearchText(
          [
            page.title,
            page.seo.title,
          ].join(" ")
        ),

        keywordText: normalizeSearchText(
          [
            ...(page.seo.keywords ?? []),
            ...(page.searchTerms ?? []),
          ].join(" ")
        ),

        headingText: normalizeSearchText(
          headings.join(" ")
        ),

        descriptionText:
          normalizeSearchText(
            [
              page.description,
              page.seo.description,
            ].join(" ")
          ),

        bodyText: normalizeSearchText(
          body.join(" ")
        ),
      };
    });
}

function tokenize(
  query: string
): string[] {
  return Array.from(
    new Set(
      query
        .split(" ")
        .filter(
          (word) => word.length >= 2
        )
    )
  ).slice(0, 12);
}

function matchesToken(
  text: string,
  token: string
): boolean {
  return text.includes(token);
}

/* Score relevance using weighted fields */

function scoreEntry(
  entry: SearchIndexEntry,
  query: string,
  tokens: readonly string[]
): number {
  const fields = [
    {
      text: entry.titleText,
      weight: 12,
    },

    {
      text: entry.keywordText,
      weight: 9,
    },

    {
      text: entry.headingText,
      weight: 7,
    },

    {
      text: entry.descriptionText,
      weight: 5,
    },

    {
      text: entry.bodyText,
      weight: 2,
    },
  ];

  let score = 0;

  let matchedTokens = 0;

  for (const token of tokens) {
    let tokenScore = 0;

    for (const field of fields) {
      if (
        matchesToken(
          field.text,
          token
        )
      ) {
        tokenScore += field.weight;
      }
    }

    if (tokenScore > 0) {
      matchedTokens++;
      score += tokenScore;
    }
  }

  // Require all meaningful search terms
  // to occur somewhere on the page.

  if (
    matchedTokens !== tokens.length
  ) {
    return 0;
  }

  if (entry.titleText.includes(query)) {
    score += 25;
  }

  if (
    entry.keywordText.includes(query)
  ) {
    score += 15;
  }

  if (
    entry.headingText.includes(query)
  ) {
    score += 10;
  }

  return score;
}

/* Execute a search */

export function searchWebsite(
  index: readonly SearchIndexEntry[],

  query: string,

  limit = 8
): SearchResult[] {
  const normalizedQuery =
    normalizeSearchText(
      query.slice(0, 120)
    );

  if (
    normalizedQuery.length < 2
  ) {
    return [];
  }

  const tokens = tokenize(
    normalizedQuery
  );

  if (tokens.length === 0) {
    return [];
  }

  const safeLimit =
    Number.isFinite(limit)
      ? Math.min(
          30,
          Math.max(
            1,
            Math.floor(limit)
          )
        )
      : 8;

  return index
    .map((entry) => ({
      routeId: entry.routeId,

      title: entry.title,

      description: entry.description,

      href: entry.href,

      score: scoreEntry(
        entry,
        normalizedQuery,
        tokens
      ),
    }))
    .filter(
      (result) => result.score > 0
    )
    .sort(
      (first, second) =>
        second.score - first.score ||
        first.title.localeCompare(
          second.title
        )
    )
    .slice(0, safeLimit);
}
