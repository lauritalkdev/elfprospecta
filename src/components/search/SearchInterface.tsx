
"use client";

import Link from "next/link";

import {
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  ArrowUpRight,
  Search,
  X,
} from "lucide-react";

import type { Locale } from
  "@/config/locales";

import {
  searchWebsite,
  type SearchIndexEntry,
} from "@/lib/search/engine";

import { cn } from "@/lib/utils";

/* =========================================================
   ELF–PROSPECTA–SAS
   Interactive bilingual website search
   ========================================================= */

const SEARCH_LABELS = {
  en: {
    search: "Search",

    title: "Search Our Website",

    placeholder:
      "Search investments, services, policies...",

    instruction:
      "Enter at least two characters to search.",

    noResults:
      "No matching pages were found. Try another search term.",

    results: "Search results",

    clear: "Clear search",

    close: "Close search",
  },

  fr: {
    search: "Rechercher",

    title: "Rechercher sur notre site",

    placeholder:
      "Rechercher des investissements, services, politiques...",

    instruction:
      "Saisissez au moins deux caractères pour effectuer une recherche.",

    noResults:
      "Aucune page correspondante. Essayez un autre terme.",

    results: "Résultats de recherche",

    clear: "Effacer la recherche",

    close: "Fermer la recherche",
  },
} as const;

interface SearchInterfaceProps {
  locale: Locale;

  index: readonly SearchIndexEntry[];

  className?: string;
}

export default function SearchInterface({
  locale,
  index,
  className,
}: SearchInterfaceProps) {
  const [query, setQuery] =
    useState("");

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const triggerRef =
    useRef<HTMLButtonElement>(null);

  const inputRef =
    useRef<HTMLInputElement>(null);

  const titleId = useId();

  const inputId = useId();

  const labels =
    SEARCH_LABELS[locale];

  const results = useMemo(
    () =>
      searchWebsite(
        index,
        query,
        10
      ),
    [index, query]
  );

  function openSearch() {
    dialogRef.current?.showModal();

    inputRef.current?.focus();
  }

  function closeSearch() {
    dialogRef.current?.close();
  }

  function handleClose() {
    setQuery("");

    triggerRef.current?.focus();
  }

  if (index.length === 0) {
    return null;
  }

  return (
    <>
      {/* Search trigger */}

      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        onClick={openSearch}
        className={cn(
          "inline-flex min-h-11",
          "items-center justify-center",
          "gap-2 rounded-lg border",
          "border-border bg-white",
          "px-3 py-2",
          "text-sm font-semibold",
          "text-brand-navy",
          "transition-colors",
          "hover:border-brand-gold",
          "hover:bg-surface-soft",
          className
        )}
      >
        <Search
          aria-hidden="true"
          className="size-5"
        />

        <span>
          {labels.search}
        </span>
      </button>

      {/* Native accessible search dialog */}

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={handleClose}
        onClick={(event) => {
          if (
            event.target ===
            event.currentTarget
          ) {
            closeSearch();
          }
        }}
        className="
          fixed inset-0 m-auto
          max-h-[85dvh]
          w-[calc(100%-2rem)]
          max-w-2xl
          overflow-y-auto
          rounded-2xl border
          border-border bg-white
          p-0 text-brand-navy
          shadow-institutional-elevated
          backdrop:bg-brand-navy-deep/70
        "
      >
        <div className="w-full">

          {/* Dialog heading */}

          <div
            className="
              flex items-center
              justify-between
              gap-4 border-b
              border-border p-5
              sm:p-6
            "
          >
            <h2
              id={titleId}
              className="
                font-serif text-xl
                font-semibold
                text-brand-navy
                sm:text-2xl
              "
            >
              {labels.title}
            </h2>

            <button
              type="button"
              aria-label={labels.close}
              onClick={closeSearch}
              className="
                inline-flex size-10
                shrink-0 items-center
                justify-center
                rounded-lg
                bg-surface-muted
                text-brand-navy
                hover:bg-surface-soft
              "
            >
              <X
                aria-hidden="true"
                className="size-5"
              />
            </button>
          </div>

          {/* Search input */}

          <div
            className="
              space-y-4 p-5 sm:p-6
            "
          >
            <label
              htmlFor={inputId}
              className="sr-only"
            >
              {labels.search}
            </label>

            <div
              className="
                flex min-h-14
                items-center gap-3
                rounded-xl border
                border-brand-gold/60
                bg-surface-soft
                px-4
                focus-within:ring-2
                focus-within:ring-brand-gold
              "
            >
              <Search
                aria-hidden="true"
                className="
                  size-5 shrink-0
                  text-brand-gold-dark
                "
              />

              <input
                ref={inputRef}
                id={inputId}
                type="search"
                value={query}
                maxLength={120}
                autoComplete="off"
                placeholder={
                  labels.placeholder
                }
                onChange={(event) =>
                  setQuery(
                    event.target.value
                  )
                }
                className="
                  min-w-0 flex-1
                  border-0
                  bg-transparent py-4
                  text-sm
                  text-brand-navy
                  outline-none
                  placeholder:text-text-muted
                  focus-visible:outline-none
                  [&::-webkit-search-cancel-button]:appearance-none
                "
              />

              {query.length > 0 && (
                <button
                  type="button"
                  aria-label={labels.clear}
                  onClick={() => {
                    setQuery("");

                    inputRef.current?.focus();
                  }}
                  className="
                    inline-flex size-8
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    bg-white
                    text-text-muted
                    hover:text-brand-navy
                  "
                >
                  <X
                    aria-hidden="true"
                    className="size-4"
                  />
                </button>
              )}
            </div>

            {/* Search feedback */}

            <p
              role="status"
              aria-live="polite"
              className="
                text-xs
                text-text-muted
              "
            >
              {query.trim().length < 2
                ? labels.instruction
                : results.length === 0
                  ? labels.noResults
                  : `${labels.results}: ${results.length}`}
            </p>

            {/* Search results */}

            {results.length > 0 && (
              <ul className="space-y-3">
                {results.map(
                  (result) => (
                    <li
                      key={result.routeId}
                    >
                      <Link
                        href={result.href}
                        onClick={closeSearch}
                        className="
                          group flex
                          items-start
                          justify-between
                          gap-4 rounded-xl
                          border border-border
                          p-4
                          transition-colors
                          hover:border-brand-gold
                          hover:bg-surface-soft
                        "
                      >
                        <div
                          className="
                            min-w-0
                            flex-1
                            space-y-2
                          "
                        >
                          <p
                            className="
                              font-semibold
                              text-brand-navy
                              group-hover:text-brand-gold-dark
                            "
                          >
                            {result.title}
                          </p>

                          <p
                            className="
                              line-clamp-2
                              text-sm
                              leading-relaxed
                              text-text-secondary
                            "
                          >
                            {
                              result.description
                            }
                          </p>

                          <p
                            className="
                              break-all
                              text-xs
                              text-text-muted
                            "
                          >
                            {result.href}
                          </p>
                        </div>

                        <ArrowUpRight
                          aria-hidden="true"
                          className="
                            mt-1 size-5
                            shrink-0
                            text-brand-gold-dark
                          "
                        />
                      </Link>
                    </li>
                  )
                )}
              </ul>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
