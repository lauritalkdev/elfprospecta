
import type { ReactNode } from "react";
import type { Metadata } from "next";

import { notFound } from "next/navigation";

import "../globals.css";

import {
  SUPPORTED_LOCALES,
  isLocale,
  LOCALE_CONFIG,
} from "@/config/locales";

import { SITE_CONFIG } from "@/config/site";

import {
  FEATURE_CONFIG,
} from "@/config/features";

import {
  getPublishedRouteSet,
  getSearchablePages,
} from "@/lib/content/registry";

import {
  getBrandAvailability,
} from "@/lib/media/discovery";

import Header from "@/components/layout/Header";

import Footer from "@/components/layout/Footer";

import Container from "@/components/ui/Container";

import SiteSearch from
  "@/components/search/SiteSearch";

import FloatingWhatsApp from
  "@/components/contact/FloatingWhatsApp";

import WebsiteAssistant from
  "@/components/ai/WebsiteAssistant";

/* =========================================================
   ELF-PROSPECTA-SAS
   Permanent localized root layout
   ========================================================= */

interface LocaleLayoutProps {
  children: ReactNode;

  params: Promise<{
    locale: string;
  }>;
}

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map(
    (locale) => ({
      locale,
    })
  );
}

export async function generateMetadata({
  params,
}: Pick<
  LocaleLayoutProps,
  "params"
>): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {
      title: SITE_CONFIG.name,

      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const brand =
    getBrandAvailability();

  return {
    metadataBase: new URL(
      SITE_CONFIG.url
    ),

    title: SITE_CONFIG.name,

    description:
      SITE_CONFIG.description[locale],

    applicationName:
      SITE_CONFIG.name,

    robots: {
      index: false,
      follow: false,
    },

    themeColor: undefined,

    icons: brand.symbol
      ? {
          icon: [
            {
              url:
                SITE_CONFIG.brand.logoSymbol,

              type: "image/png",
            },
          ],

          apple: [
            {
              url:
                SITE_CONFIG.brand.logoSymbol,
            },
          ],
        }
      : undefined,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const publishedRoutes =
    getPublishedRouteSet();

  const brand =
    getBrandAvailability();

  const searchAvailable =
    FEATURE_CONFIG.websiteSearch.enabled &&
    getSearchablePages(locale).length > 0;

  return (
    <html
      lang={
        LOCALE_CONFIG[locale].htmlLang
      }
      dir={
        LOCALE_CONFIG[locale].direction
      }
    >
      <body className="min-h-screen bg-background text-foreground">
        <div className="flex min-h-screen flex-col">

          {/* Global corporate header */}

          <Header
            locale={locale}
            publishedRoutes={
              publishedRoutes
            }
            logoAvailable={
              brand.primary
            }
          />

          {/* Shared website search */}

          {searchAvailable && (
            <div className="border-b border-border bg-surface-soft py-2">
              <Container size="wide">
                <div className="flex justify-end">
                  <SiteSearch
                    locale={locale}
                  />
                </div>
              </Container>
            </div>
          )}

          {/* Localized page content */}

          <main
            id="main-content"
            className="min-w-0 flex-1"
            tabIndex={-1}
          >
            {children}
          </main>

          {/* Corporate footer */}

          <Footer
            locale={locale}
            publishedRoutes={
              publishedRoutes
            }
            logoAvailable={
              brand.white
            }
            showDeveloperCredit={false}
          />

          {/* Floating communication tools */}

          <FloatingWhatsApp
            locale={locale}
          />

          {/* Global bilingual AI website assistant */}

          {FEATURE_CONFIG.assistant.enabled && (
            <WebsiteAssistant
              locale={locale}
            />
          )}

        </div>
      </body>
    </html>
  );
}
