
import type { Metadata } from "next";

import { notFound } from "next/navigation";

import {
  isLocale,
  DEFAULT_LOCALE,
  type SitePath,
  type Locale,
} from "@/config/locales";

import {
  SITE_CONFIG,
} from "@/config/site";

import {
  getRouteIdByPath,
  getRoute,
} from "@/config/routes";

import {
  getPublishedPage,
  getPublishedRouteIds,
} from "@/lib/content/registry";

import {
  buildPageMetadata,
  buildNotFoundMetadata,
  isSiteIndexingEnabled,
} from "@/lib/seo/metadata";

import PageRenderer from
  "@/components/pages/PageRenderer";

import StructuredData from
  "@/components/seo/StructuredData";

import Container from
  "@/components/ui/Container";

import MediaImage from
  "@/components/media/MediaImage";

/* =========================================================
   ELF-PROSPECTA-SAS
   Automatic localized page routing
   ========================================================= */

interface LocalizedPageProps {
  params: Promise<{
    locale: string;

    slug?: string[];
  }>;
}

function getSitePath(
  slug?: string[]
): SitePath {
  if (!slug?.length) {
    return "/";
  }

  return `/${slug.join("/")}`;
}

/**
 * Pre-render all approved public routes.
 *
 * Include the localized homepage during
 * development, even before its content
 * has been published.
 */

export function generateStaticParams() {
  const paths = new Set<string>([
    "/",
  ]);

  for (
    const routeId of
      getPublishedRouteIds()
  ) {
    paths.add(
      getRoute(routeId).path
    );
  }

  return Array.from(paths).map(
    (pathname) => ({
      slug:
        pathname === "/"
          ? []
          : pathname
              .split("/")
              .filter(Boolean),
    })
  );
}

/* Automatic SEO metadata */

export async function generateMetadata({
  params,
}: LocalizedPageProps): Promise<Metadata> {
  const {
    locale,
    slug,
  } = await params;

  if (!isLocale(locale)) {
    return buildNotFoundMetadata(
      DEFAULT_LOCALE
    );
  }

  const pathname =
    getSitePath(slug);

  const routeId =
    getRouteIdByPath(pathname);

  if (!routeId) {
    return buildNotFoundMetadata(
      locale
    );
  }

  const page = getPublishedPage(
    routeId,
    locale
  );

  if (page) {
    return buildPageMetadata(
      routeId,
      locale
    );
  }

  if (
    routeId === "home" &&
    !isSiteIndexingEnabled()
  ) {
    return {
      title: SITE_CONFIG.name,

      description:
        SITE_CONFIG.description[locale],

      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return buildNotFoundMetadata(
    locale
  );
}

/* Temporary foundation preview */

function FoundationPreview({
  locale,
}: {
  locale: Locale;
}) {
  const english =
    locale === "en";

  return (
    <section className="section-dark section-padding">
      <Container>
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-7 text-center">

          <MediaImage
            src={
              SITE_CONFIG.brand.logoSymbol
            }
            alt={
              SITE_CONFIG.brand.logoAlt[
                locale
              ]
            }
            locale={locale}
            aspect="square"
            fit="contain"
            fallback="hide"
            theme="light"
            className="max-w-[150px] bg-white p-3 sm:max-w-[180px]"
            imageClassName="p-3"
            eager
          />

          <span className="section-eyebrow">
            {english
              ? "Corporate website"
              : "Site web institutionnel"}
          </span>

          <h1 className="text-white">
            {SITE_CONFIG.name}
          </h1>

          <div
            aria-hidden="true"
            className="gold-divider"
          />

          <p className="max-w-3xl font-serif text-2xl leading-relaxed text-brand-gold-light sm:text-3xl">
            {SITE_CONFIG.tagline[locale]}
          </p>

          <p className="max-w-xl text-base leading-relaxed text-slate-300">
            {SITE_CONFIG.description[locale]}
          </p>

          <div className="mt-5 rounded-lg border border-white/15 bg-white/5 px-6 py-4">
            <p className="text-sm text-slate-300">
              {english
                ? "Our corporate website is currently under development."
                : "Notre site web institutionnel est actuellement en cours de développement."}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* Main localized route */

export default async function LocalizedPage({
  params,
}: LocalizedPageProps) {
  const {
    locale,
    slug,
  } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const pathname =
    getSitePath(slug);

  const routeId =
    getRouteIdByPath(pathname);

  if (!routeId) {
    notFound();
  }

  const page = getPublishedPage(
    routeId,
    locale
  );

  if (!page) {
    if (
      routeId === "home" &&
      !isSiteIndexingEnabled()
    ) {
      return (
        <FoundationPreview
          locale={locale}
        />
      );
    }

    notFound();
  }

  return (
    <>
      <StructuredData
        routeId={routeId}
        locale={locale}
      />

      <PageRenderer
        page={page}
      />
    </>
  );
}
