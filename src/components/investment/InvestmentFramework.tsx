
import type { ContentSection } from "@/types/content";

import type { Locale } from "@/config/locales";

import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import {
  getLocalizedRoute,
  type RouteId,
} from "@/config/routes";

import { ButtonLink } from "@/components/ui/Button";

import { cn } from "@/lib/utils";

/* =========================================================
   ELF-PROSPECTA-SAS
   Responsive investment framework visualization
   ========================================================= */

interface InvestmentFrameworkProps {
  section: ContentSection;
  locale: Locale;
  publishedRoutes: ReadonlySet<RouteId>;
}

const SEQUENTIAL_FRAMEWORKS = new Set([
  "investment-lifecycle",
  "value-creation-pathway",
  "value-creation-in-action",
]);

const NUMBERED_FRAMEWORKS = new Set([
  "eight-dimensions",
  "what-we-look-for",
  "core-investment-test",
  "value-creation-levers",
  "responsible-investment-principles",
]);

export default function InvestmentFramework({
  section,
  locale,
  publishedRoutes,
}: InvestmentFrameworkProps) {
  const items = section.items ?? [];

  const dark = section.theme === "dark";

  const sequential =
    SEQUENTIAL_FRAMEWORKS.has(section.id);

  const numbered =
    NUMBERED_FRAMEWORKS.has(section.id);

  const textColor = dark
    ? "text-slate-200"
    : "text-text-secondary";

  if (!items.length) {
    return null;
  }

  /* =======================================================
     CONNECTED INVESTMENT PATHWAYS
     ======================================================= */

  if (sequential) {
    return (
      <ol className="mx-auto mt-10 max-w-5xl">
        {items.map((item, index) => {
          const last =
            index === items.length - 1;

          return (
            <li key={item.id}>
              <div
                className={cn(
                  "grid items-center gap-4",
                  "rounded-xl border p-5",
                  "sm:grid-cols-[64px_minmax(0,1fr)]",
                  "sm:p-6",

                  last
                    ? "border-brand-green bg-brand-green text-white"
                    : "border-brand-gold/25 bg-brand-navy text-white"
                )}
              >
                <div
                  aria-hidden="true"
                  className="
                    flex size-12 items-center
                    justify-center rounded-full
                    border border-brand-gold/40
                    bg-white/10 font-serif
                    text-lg font-semibold
                    text-brand-gold-light
                    sm:size-14
                  "
                >
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="grid gap-2 lg:grid-cols-[minmax(160px,1fr)_2fr] lg:items-center lg:gap-8">
                  <h3 className="font-serif text-xl font-semibold text-white">
                    {item.title}
                  </h3>

                  {item.description && (
                    <p className="text-sm leading-relaxed text-slate-100">
                      {item.description}
                    </p>
                  )}
                </div>
              </div>

              {!last && (
                <div
                  aria-hidden="true"
                  className="
                    flex h-10 items-center
                    justify-center text-brand-gold-dark
                  "
                >
                  <ArrowDown className="size-6" />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    );
  }

  /* =======================================================
     NUMBERED AND STANDARD FRAMEWORK CARDS
     ======================================================= */

  return (
    <div
      className={cn(
        "mt-10 grid gap-5 sm:grid-cols-2",

        section.id === "eight-dimensions"
          ? "xl:grid-cols-4"
          : section.id === "esg-integration"
            ? "lg:grid-cols-3"
            : "lg:grid-cols-3"
      )}
    >
      {items.map((item, index) => {
        const link = item.link;

        const linkAvailable =
          link &&
          publishedRoutes.has(link.routeId);

        return (
          <article
            key={item.id}
            className={cn(
              "relative flex min-w-0 flex-col",
              "gap-4 rounded-xl border",
              "p-6 transition-colors sm:p-7",

              dark
                ? "border-white/15 bg-white/5 hover:border-brand-gold/60"
                : "institutional-card bg-white hover:border-brand-gold/60"
            )}
          >
            {(numbered || item.value) && (
              <div
                className={cn(
                  "flex w-fit min-w-12",
                  "items-center justify-center",
                  "rounded-lg px-3 py-2",
                  "font-serif text-xl font-semibold",

                  dark
                    ? "bg-white/10 text-brand-gold-light"
                    : "bg-brand-green-light text-brand-green"
                )}
              >
                {item.value ??
                  String(index + 1).padStart(2, "0")}
              </div>
            )}

            {!numbered && !item.value && (
              <CheckCircle2
                aria-hidden="true"
                className={cn(
                  "size-7",

                  dark
                    ? "text-brand-gold-light"
                    : "text-brand-green"
                )}
              />
            )}

            <h3
              className={cn(
                "font-serif text-xl font-semibold leading-snug",

                dark
                  ? "text-white"
                  : "text-brand-navy"
              )}
            >
              {item.title}
            </h3>

            {item.description && (
              <p
                className={cn(
                  "text-sm leading-relaxed",
                  textColor
                )}
              >
                {item.description}
              </p>
            )}

            {item.paragraphs?.map(
              (paragraph, paragraphIndex) => (
                <p
                  key={paragraphIndex}
                  className={cn(
                    "text-sm leading-relaxed",

                    section.id === "eight-dimensions"
                      ? dark
                        ? "border-t border-white/15 pt-4 font-medium text-brand-gold-light"
                        : "border-t border-brand-gold/25 pt-4 font-medium text-brand-navy"
                      : textColor
                  )}
                >
                  {paragraph}
                </p>
              )
            )}

            {link && linkAvailable && (
              <div className="mt-auto pt-2">
                <ButtonLink
                  href={getLocalizedRoute(
                    link.routeId,
                    locale
                  )}
                  variant={
                    dark ? "outline-light" : "outline"
                  }
                  size="sm"
                >
                  {link.label}

                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4"
                  />
                </ButtonLink>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
