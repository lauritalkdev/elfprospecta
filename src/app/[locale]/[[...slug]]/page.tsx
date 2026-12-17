
import type { Metadata } from "next";

import { notFound } from "next/navigation";

import {
  isLocale,
  DEFAULT_LOCALE,
  type Locale,
  type SitePath,
} from "@/config/locales";

import { SITE_CONFIG } from "@/config/site";

import {
  getRouteIdByPath,
  getRoute,
  getLocalizedRoute,
} from "@/config/routes";

import {
  getPublishedPage,
  getPublishedRouteIds,
  getPublishedRouteSet,
} from "@/lib/content/registry";

import {
  buildPageMetadata,
  buildNotFoundMetadata,
  isSiteIndexingEnabled,
} from "@/lib/seo/metadata";

import HomePage from "@/components/home/HomePage";

import InvestmentPage from
  "@/components/investment/InvestmentPage";

import PageRenderer from
  "@/components/pages/PageRenderer";

import StructuredData from
  "@/components/seo/StructuredData";

import EnquiryForm from
  "@/components/forms/EnquiryForm";

import Container from "@/components/ui/Container";

import MediaImage from
  "@/components/media/MediaImage";

/* =========================================================
   ELF-PROSPECTA-SAS
   Permanent localized page routing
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
  return slug?.length
    ? `/${slug.join("/")}`
    : "/";
}

/* =========================================================
   PRE-RENDER REGISTERED PUBLIC PAGES
   ========================================================= */

export function generateStaticParams() {
  const paths = new Set<string>(["/"]);

  for (const routeId of getPublishedRouteIds()) {
    paths.add(getRoute(routeId).path);
  }

  return Array.from(paths).map((pathname) => ({
    slug:
      pathname === "/"
        ? []
        : pathname.split("/").filter(Boolean),
  }));
}

/* =========================================================
   AUTOMATIC PAGE METADATA
   ========================================================= */

export async function generateMetadata({
  params,
}: LocalizedPageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    return buildNotFoundMetadata(DEFAULT_LOCALE);
  }

  const routeId = getRouteIdByPath(
    getSitePath(slug)
  );

  if (!routeId) {
    return buildNotFoundMetadata(locale);
  }

  const page = getPublishedPage(
    routeId,
    locale
  );

  if (page) {
    return buildPageMetadata(routeId, locale);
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

  return buildNotFoundMetadata(locale);
}

/* =========================================================
   SAFE FOUNDATION PREVIEW
   ========================================================= */

function FoundationPreview({
  locale,
}: {
  locale: Locale;
}) {
  return (
    <section className="section-dark section-padding">
      <Container>
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-7 text-center">

          <MediaImage
            src={SITE_CONFIG.brand.logoSymbol}
            alt={SITE_CONFIG.brand.logoAlt[locale]}
            locale={locale}
            aspect="square"
            fit="contain"
            fallback="hide"
            theme="light"
            className="max-w-[150px] bg-white sm:max-w-[180px]"
            imageClassName="p-3"
            eager
          />

          <span className="section-eyebrow">
            {locale === "en"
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

          <p className="rounded-lg border border-white/15 bg-white/5 px-6 py-4 text-sm text-slate-300">
            {locale === "en"
              ? "Our corporate website is currently under development."
              : "Notre site web institutionnel est actuellement en cours de développement."}
          </p>
        </div>
      </Container>
    </section>
  );
}

/* =========================================================
   MAIN LOCALIZED PAGE
   ========================================================= */

export default async function LocalizedPage({
  params,
}: LocalizedPageProps) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const routeId = getRouteIdByPath(
    getSitePath(slug)
  );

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
        <FoundationPreview locale={locale} />
      );
    }

    notFound();
  }

  const route = getRoute(routeId);

  const enquirySource =
    routeId === "contact" ||
    routeId === "whoWeServe" ||
    routeId === "submitOpportunity"
      ? routeId
      : null;

  const publishedRoutes =
    getPublishedRouteSet();

  const privacyHref =
    publishedRoutes.has("privacy")
      ? getLocalizedRoute("privacy", locale)
      : undefined;

  /*
   * Actual delivery is disabled by default.
   * Enabling requires both the published Privacy Policy
   * and the explicit server environment setting.
   */
  const deliveryEnabled =
    process.env.ENQUIRY_DELIVERY_ENABLED === "true" &&
    Boolean(privacyHref);

  return (
    <>
      <StructuredData
        routeId={routeId}
        locale={locale}
      />

      {page.template === "home" ? (
        <HomePage page={page} />
      ) : route.group === "investment" ? (
        <InvestmentPage page={page} />
      ) : (
        <PageRenderer page={page} />
      )}

      {enquirySource && (
        <EnquiryForm
          locale={locale}
          source={enquirySource}
          deliveryEnabled={deliveryEnabled}
          privacyHref={privacyHref}
        />
      )}
    </>
  );
}
