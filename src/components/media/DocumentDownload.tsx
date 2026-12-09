
import {
    Download,
    ExternalLink,
    FileText,
    FileWarning,
  } from "lucide-react";
  
  import type { Locale } from "@/config/locales";
  
  import {
    getDocument,
    getDocumentPath,
    getDocumentsForRoute,
    formatDocumentDate,
    DOCUMENT_LABELS,
    DOCUMENT_CATEGORY_LABELS,
    type DocumentId,
  } from "@/config/documents";
  
  import type { RouteId } from "@/config/routes";
  
  import {
    documentExists,
    getMediaFilename,
  } from "@/lib/media/discovery";
  
  import {
    buttonStyles,
  } from "@/components/ui/Button";
  
  import { cn } from "@/lib/utils";
  
  /* =========================================================
     Document availability
     ========================================================= */
  
  interface AvailableDocument {
    path: string;
    locale: Locale;
  }
  
  export function getAvailableDocument(
    documentId: DocumentId,
    locale: Locale,
    allowEnglishFallback = true
  ): AvailableDocument | null {
    const requestedPath = getDocumentPath(
      documentId,
      locale
    );
  
    if (
      requestedPath &&
      documentExists(requestedPath)
    ) {
      return {
        path: requestedPath,
        locale,
      };
    }
  
    if (
      locale === "fr" &&
      allowEnglishFallback
    ) {
      const englishPath = getDocumentPath(
        documentId,
        "en"
      );
  
      if (
        englishPath &&
        documentExists(englishPath)
      ) {
        return {
          path: englishPath,
          locale: "en",
        };
      }
    }
  
    return null;
  }
  
  /* =========================================================
     Individual document component
     ========================================================= */
  
  interface DocumentDownloadProps {
    documentId: DocumentId;
  
    locale: Locale;
  
    variant?: "card" | "compact" | "button";
  
    theme?: "light" | "dark";
  
    allowEnglishFallback?: boolean;
  
    showUnavailable?: boolean;
  
    showPreview?: boolean;
  
    showDescription?: boolean;
  
    className?: string;
  }
  
  export default function DocumentDownload({
    documentId,
    locale,
    variant = "card",
    theme = "light",
    allowEnglishFallback = true,
    showUnavailable = false,
    showPreview = true,
    showDescription = true,
    className,
  }: DocumentDownloadProps) {
    const document = getDocument(documentId);
  
    const available = getAvailableDocument(
      documentId,
      locale,
      allowEnglishFallback
    );
  
    const dark = theme === "dark";
  
    const title = document.title[locale];
  
    if (!available) {
      if (!showUnavailable) {
        return null;
      }
  
      return (
        <div
          className={cn(
            "flex items-start gap-4",
            "rounded-xl border p-5",
  
            dark
              ? "border-white/15 bg-white/5"
              : "border-border bg-surface-soft",
  
            className
          )}
        >
          <FileWarning
            aria-hidden="true"
            className={cn(
              "mt-1 size-6 shrink-0",
  
              dark
                ? "text-brand-gold-light"
                : "text-brand-gold-dark"
            )}
          />
  
          <div className="space-y-1">
            <p
              className={cn(
                "font-semibold",
  
                dark
                  ? "text-white"
                  : "text-brand-navy"
              )}
            >
              {title}
            </p>
  
            <p
              className={cn(
                "text-xs",
  
                dark
                  ? "text-slate-300"
                  : "text-text-muted"
              )}
            >
              {
                DOCUMENT_LABELS
                  .unavailable[locale]
              }
            </p>
          </div>
        </div>
      );
    }
  
    const languageLabel =
      available.locale === "en"
        ? DOCUMENT_LABELS.englishVersion[locale]
        : DOCUMENT_LABELS.frenchVersion[locale];
  
    const filename = getMediaFilename(
      available.path
    );
  
    /* Standalone download button */
  
    if (variant === "button") {
      return (
        <a
          href={available.path}
          download={filename}
          aria-label={`${DOCUMENT_LABELS.download[locale]} — ${title} — ${languageLabel}`}
          className={buttonStyles({
            variant: dark
              ? "outline-light"
              : "primary",
  
            size: "md",
  
            className,
          })}
        >
          <Download
            aria-hidden="true"
            className="size-4 shrink-0"
          />
  
          <span>
            {title}
  
            {available.locale !== locale && (
              <span className="ml-2 text-xs">
                (EN)
              </span>
            )}
          </span>
        </a>
      );
    }
  
    /* Full and compact document cards */
  
    const compact = variant === "compact";
  
    return (
      <article
        className={cn(
          "flex min-w-0 flex-col",
          "gap-5 rounded-xl border",
  
          compact
            ? "p-4"
            : "p-6 sm:p-7",
  
          dark
            ? "border-white/15 bg-white/5"
            : "institutional-card bg-white",
  
          className
        )}
      >
        <div className="flex items-start gap-4">
  
          {/* Document icon */}
  
          <div
            className={cn(
              "flex shrink-0 items-center",
              "justify-center rounded-xl",
  
              compact
                ? "size-12"
                : "size-16",
  
              dark
                ? "bg-white/10 text-brand-gold-light"
                : "bg-surface-soft text-brand-gold-dark"
            )}
          >
            <FileText
              aria-hidden="true"
              className={cn(
                compact
                  ? "size-6"
                  : "size-8"
              )}
            />
          </div>
  
          {/* Document information */}
  
          <div className="min-w-0 flex-1 space-y-2">
            <span
              className={cn(
                "text-[10px] font-semibold",
                "uppercase tracking-wider",
  
                dark
                  ? "text-brand-gold-light"
                  : "text-brand-gold-dark"
              )}
            >
              {
                DOCUMENT_CATEGORY_LABELS[
                  document.category
                ][locale]
              }
            </span>
  
            <h3
              className={cn(
                "font-serif font-semibold",
                "leading-snug",
  
                compact
                  ? "text-base"
                  : "text-xl",
  
                dark
                  ? "text-white"
                  : "text-brand-navy"
              )}
            >
              {title}
            </h3>
  
            <div
              className={cn(
                "flex flex-wrap items-center",
                "gap-x-2 gap-y-1 text-xs",
  
                dark
                  ? "text-slate-300"
                  : "text-text-muted"
              )}
            >
              <span>PDF</span>
  
              <span aria-hidden="true">·</span>
  
              <span>{languageLabel}</span>
  
              {document.version && (
                <>
                  <span aria-hidden="true">·</span>
  
                  <span>
                    {
                      DOCUMENT_LABELS
                        .version[locale]
                    }{" "}
                    {document.version}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
  
        {showDescription && (
          <p
            className={cn(
              "text-sm leading-relaxed",
  
              dark
                ? "text-slate-300"
                : "text-text-secondary"
            )}
          >
            {document.description[locale]}
          </p>
        )}
  
        {document.effectiveDate && (
          <p
            className={cn(
              "text-xs leading-relaxed",
  
              dark
                ? "text-slate-300"
                : "text-text-muted"
            )}
          >
            {
              DOCUMENT_LABELS
                .effectiveDate[locale]
            }
            :{" "}
  
            <time
              dateTime={
                document.effectiveDate
              }
            >
              {formatDocumentDate(
                document.effectiveDate,
                locale
              )}
            </time>
          </p>
        )}
  
        {/* Document actions */}
  
        <div className="mt-auto flex flex-wrap items-center gap-3">
          <a
            href={available.path}
            download={filename}
            aria-label={`${DOCUMENT_LABELS.download[locale]} — ${title} — ${languageLabel}`}
            className={buttonStyles({
              variant: "primary",
              size: "sm",
            })}
          >
            <Download
              aria-hidden="true"
              className="size-4"
            />
  
            {DOCUMENT_LABELS.download[locale]}
          </a>
  
          {showPreview && (
            <a
              href={available.path}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${DOCUMENT_LABELS.view[locale]} — ${title} — ${languageLabel} — ${DOCUMENT_LABELS.newTab[locale]}`}
              className={buttonStyles({
                variant: dark
                  ? "outline-light"
                  : "outline",
  
                size: "sm",
              })}
            >
              <ExternalLink
                aria-hidden="true"
                className="size-4"
              />
  
              {DOCUMENT_LABELS.view[locale]}
            </a>
          )}
        </div>
      </article>
    );
  }
  
  /* =========================================================
     Automatic document collection
     ========================================================= */
  
  interface DocumentListProps {
    locale: Locale;
  
    documentIds?: readonly DocumentId[];
  
    routeId?: RouteId;
  
    title?: string;
  
    columns?: 1 | 2 | 3;
  
    theme?: "light" | "dark";
  
    allowEnglishFallback?: boolean;
  
    showUnavailable?: boolean;
  
    showPreview?: boolean;
  
    className?: string;
  }
  
  const columnClasses = {
    1: "grid-cols-1",
  
    2: "grid-cols-1 md:grid-cols-2",
  
    3: "grid-cols-1 md:grid-cols-2 xl:grid-cols-3",
  } as const;
  
  export function DocumentList({
    locale,
    documentIds,
    routeId,
    title,
    columns = 2,
    theme = "light",
    allowEnglishFallback = true,
    showUnavailable = false,
    showPreview = true,
    className,
  }: DocumentListProps) {
    const requestedIds =
      documentIds ??
      (routeId
        ? getDocumentsForRoute(routeId)
        : []);
  
    const uniqueIds = Array.from(
      new Set(requestedIds)
    );
  
    const visibleIds = showUnavailable
      ? uniqueIds
      : uniqueIds.filter(
          (id) =>
            getAvailableDocument(
              id,
              locale,
              allowEnglishFallback
            ) !== null
        );
  
    if (visibleIds.length === 0) {
      return null;
    }
  
    const heading =
      title ??
      DOCUMENT_LABELS.heading[locale];
  
    return (
      <section
        aria-label={heading}
        className={cn(
          "w-full space-y-6",
          className
        )}
      >
        <h2
          className={cn(
            "font-serif text-3xl font-semibold",
  
            theme === "dark"
              ? "text-white"
              : "text-brand-navy"
          )}
        >
          {heading}
        </h2>
  
        <div
          className={cn(
            "grid gap-5 sm:gap-6",
            columnClasses[columns]
          )}
        >
          {visibleIds.map((documentId) => (
            <DocumentDownload
              key={documentId}
              documentId={documentId}
              locale={locale}
              theme={theme}
              showUnavailable={showUnavailable}
              showPreview={showPreview}
              allowEnglishFallback={
                allowEnglishFallback
              }
            />
          ))}
        </div>
      </section>
    );
  }
  