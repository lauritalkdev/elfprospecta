
import "server-only";

import Link from "next/link";

import {
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import type {
  ContentLink,
  ContentSection,
  PageContent,
} from "@/types/content";

import type { Locale } from "@/config/locales";

import {
  getLocalizedRoute,
  getRouteLabel,
  type RouteId,
} from "@/config/routes";

import {
  getPublishedRouteSet,
} from "@/lib/content/registry";

import {
  getAvailableImage,
} from "@/lib/media/discovery";

import Container from "@/components/ui/Container";

import SectionHeading from
  "@/components/ui/SectionHeading";

import Breadcrumbs from
  "@/components/navigation/Breadcrumbs";

import SectionNavigation from
  "@/components/navigation/SectionNavigation";

import MediaImage from
  "@/components/media/MediaImage";

import {
  ButtonLink,
} from "@/components/ui/Button";

import InvestmentFramework from
  "@/components/investment/InvestmentFramework";

import { cn } from "@/lib/utils";

/* =========================================================
   ELF-PROSPECTA-SAS
   Specialized bilingual investment page renderer
   ========================================================= */

interface InvestmentPageProps {
  page: PageContent;
}

/* =========================================================
   SAFE INTERNAL ACTION
   ========================================================= */

interface InvestmentActionProps {
  link?: ContentLink;
  locale: Locale;
  publishedRoutes: ReadonlySet<RouteId>;
  dark?: boolean;
  secondary?: boolean;
}

function InvestmentAction({
  link,
  locale,
  publishedRoutes,
  dark = false,
  secondary = false,
}: InvestmentActionProps) {
  if (
    !link ||
    !publishedRoutes.has(link.routeId)
  ) {
    return null;
  }

  return (
    <ButtonLink
      href={getLocalizedRoute(
        link.routeId,
        locale
      )}
      variant={
        secondary
          ? dark
            ? "outline-light"
            : "outline"
          : "primary"
      }
    >
      {link.label}

      <ArrowUpRight
        aria-hidden="true"
        className="size-4"
      />
    </ButtonLink>
  );
}

/* =========================================================
   INDIVIDUAL INVESTMENT SECTION
   ========================================================= */

interface InvestmentSectionProps {
  section: ContentSection;
  locale: Locale;
  publishedRoutes: ReadonlySet<RouteId>;
}

function InvestmentSection({
  section,
  locale,
  publishedRoutes,
}: InvestmentSectionProps) {
  const dark =
    section.theme === "dark";

  const soft =
    section.theme === "soft";

  const centered =
    section.layout === "cta";

  const textColor = dark
    ? "text-slate-200"
    : "text-text-secondary";

  const primaryAvailable =
    Boolean(
      section.cta?.primary &&
      publishedRoutes.has(
        section.cta.primary.routeId
      )
    );

  const secondaryAvailable =
    Boolean(
      section.cta?.secondary &&
      publishedRoutes.has(
        section.cta.secondary.routeId
      )
    );

  const imageAvailable =
    section.image
      ? getAvailableImage(
          section.image.src
        )
      : null;

  return (
    <section
      id={section.id}
      className={cn(
        "scroll-mt-28 section-padding",

        dark && "section-dark",

        soft && "section-soft"
      )}
    >
      <Container size="wide">

        {/* Main section content */}

        <div
          className={cn(
            "space-y-6",

            centered
              ? "mx-auto max-w-4xl text-center"
              : "max-w-5xl"
          )}
        >
          {section.title && (
            <SectionHeading
              eyebrow={section.eyebrow}
              title={section.title}
              description={
                section.introduction
              }
              theme={
                dark ? "dark" : "light"
              }
              align={
                centered ? "center" : "left"
              }
            />
          )}

          {!section.title &&
            section.introduction && (
              <p
                className={cn(
                  "font-serif text-xl",
                  textColor
                )}
              >
                {section.introduction}
              </p>
            )}

          {Boolean(
            section.paragraphs?.length
          ) && (
            <div
              className={cn(
                "space-y-5 text-base leading-relaxed",
                textColor
              )}
            >
              {section.paragraphs?.map(
                (paragraph, index) => (
                  <p key={index}>
                    {paragraph}
                  </p>
                )
              )}
            </div>
          )}

          {/* Structured highlights */}

          {Boolean(
            section.bullets?.length
          ) && (
            <ul className="grid gap-4 text-left sm:grid-cols-2">
              {section.bullets?.map(
                (bullet, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className={cn(
                        "mt-0.5 size-5 shrink-0",

                        dark
                          ? "text-brand-gold-light"
                          : "text-brand-green"
                      )}
                    />

                    <span
                      className={cn(
                        "text-sm font-medium leading-relaxed",
                        textColor
                      )}
                    >
                      {bullet}
                    </span>
                  </li>
                )
              )}
            </ul>
          )}
        </div>

        {/* Optional section image */}

        {imageAvailable &&
          section.image && (
            <figure className="mt-8 max-w-5xl space-y-3">
              <MediaImage
                src={section.image.src}
                alt={section.image.alt}
                locale={locale}
                aspect="wide"
                position={
                  section.image.position
                }
                fallback="hide"
                theme={
                  dark ? "dark" : "light"
                }
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="rounded-xl shadow-lg"
              />

              {section.image.caption && (
                <figcaption
                  className={cn(
                    "text-xs italic",
                    textColor
                  )}
                >
                  {section.image.caption}
                </figcaption>
              )}
            </figure>
          )}

        {/* Programmatically rendered frameworks */}

        <InvestmentFramework
          section={section}
          locale={locale}
          publishedRoutes={
            publishedRoutes
          }
        />

        {/* Section calls to action */}

        {section.cta && (
          <div
            className={cn(
              "mt-8 space-y-4",

              centered && "text-center"
            )}
          >
            {section.cta.title && (
              <p
                className={cn(
                  "font-serif text-xl font-semibold",

                  dark
                    ? "text-brand-gold-light"
                    : "text-brand-navy"
                )}
              >
                {section.cta.title}
              </p>
            )}

            {section.cta.description && (
              <p className={textColor}>
                {section.cta.description}
              </p>
            )}

            {(primaryAvailable ||
              secondaryAvailable) && (
                <div
                  className={cn(
                    "flex flex-wrap gap-3",

                    centered &&
                      "justify-center"
                  )}
                >
                  <InvestmentAction
                    link={
                      section.cta.primary
                    }
                    locale={locale}
                    publishedRoutes={
                      publishedRoutes
                    }
                    dark={dark}
                  />

                  <InvestmentAction
                    link={
                      section.cta.secondary
                    }
                    locale={locale}
                    publishedRoutes={
                      publishedRoutes
                    }
                    dark={dark}
                    secondary
                  />
                </div>
              )}
          </div>
        )}
      </Container>
    </section>
  );
}

/* =========================================================
   MAIN INVESTMENT PAGE
   ========================================================= */

export default function InvestmentPage({
  page,
}: InvestmentPageProps) {
  const { locale } = page;

  const publishedRoutes =
    getPublishedRouteSet();

  const heroImage =
    page.hero?.image;

  const availableHeroImage =
    heroImage
      ? getAvailableImage(
          heroImage.src
        )
      : null;

  const navigationItems =
    page.sections
      .filter(
        (section) =>
          section.title &&
          section.showInSectionNavigation !== false
      )
      .map((section) => ({
        id: section.id,
        label: section.title ?? "",
      }));

  const relatedPages = (
    page.relatedPages ?? []
  ).filter(
    (routeId) =>
      routeId !== page.routeId &&
      publishedRoutes.has(routeId)
  );

  return (
    <>
      {/* Investment hero */}

      <section className="relative isolate overflow-hidden bg-brand-navy-deep text-white">

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0 -z-10
            bg-linear-to-br
            from-brand-navy-deep
            via-brand-navy
            to-brand-green/60
          "
        />

        <Container
          size="wide"
          className="relative py-8 sm:py-10 lg:py-12"
        >
          <Breadcrumbs
            locale={locale}
            routeId={page.routeId}
            publishedRoutes={
              publishedRoutes
            }
            currentLabel={page.title}
            variant="dark"
          />

          <div
            className={cn(
              "grid items-center gap-12",
              "py-12 sm:py-16 lg:py-20",

              availableHeroImage &&
                "lg:grid-cols-2"
            )}
          >
            <div className="max-w-4xl space-y-6">

              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold-light sm:text-sm">
                {page.hero?.eyebrow ??
                  (locale === "en"
                    ? "Investment Strategy"
                    : "Stratégie d'investissement")}
              </p>

              <h1 className="font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                {page.hero?.title ??
                  page.title}
              </h1>

              <div
                aria-hidden="true"
                className="h-0.5 w-16 bg-brand-gold"
              />

              <p className="max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {page.hero?.description ??
                  page.description}
              </p>

            </div>

            {heroImage &&
              availableHeroImage && (
                <MediaImage
                  src={heroImage.src}
                  alt={heroImage.alt}
                  locale={locale}
                  aspect="classic"
                  position={
                    heroImage.position
                  }
                  fallback="hide"
                  theme="dark"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="rounded-xl shadow-2xl"
                  eager
                />
              )}
          </div>
        </Container>
      </section>

      {/* Responsive on-page navigation */}

      {navigationItems.length > 1 && (
        <div className="border-b border-border bg-surface-soft">
          <Container
            size="wide"
            className="py-5"
          >
            <SectionNavigation
              locale={locale}
              items={navigationItems}
              variant="horizontal"
              theme="light"
            />
          </Container>
        </div>
      )}

      {/* Complete investment page sections */}

      {page.sections.map(
        (section) => (
          <InvestmentSection
            key={section.id}
            section={section}
            locale={locale}
            publishedRoutes={
              publishedRoutes
            }
          />
        )
      )}

      {/* Related investment pages */}

      {relatedPages.length > 0 && (
        <section className="section-padding-compact border-t border-border bg-surface-soft">
          <Container size="wide">
            <SectionHeading
              title={
                locale === "en"
                  ? "Explore Related Pages"
                  : "Découvrir les pages associées"
              }
            />

            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPages.map(
                (routeId) => (
                  <Link
                    key={routeId}
                    href={getLocalizedRoute(
                      routeId,
                      locale
                    )}
                    className="
                      group flex items-center
                      justify-between gap-4
                      rounded-lg border
                      border-border bg-white
                      p-5 transition-colors
                      hover:border-brand-gold
                    "
                  >
                    <span className="font-medium text-brand-navy">
                      {getRouteLabel(
                        routeId,
                        locale
                      )}
                    </span>

                    <ArrowUpRight
                      aria-hidden="true"
                      className="
                        size-4 shrink-0
                        text-brand-gold-dark
                        transition-transform
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                      "
                    />
                  </Link>
                )
              )}
            </div>
          </Container>
        </section>
      )}

      {/* Return to top */}

      <div className="border-t border-border bg-white py-5">
        <Container size="wide">
          <div className="flex justify-end">
            <Link
              href="#main-content"
              className="text-sm font-semibold text-brand-navy hover:text-brand-gold-dark"
            >
              {locale === "en"
                ? "Back to Top ↑"
                : "Retour en haut ↑"}
            </Link>
          </div>
        </Container>
      </div>
    </>
  );
}
