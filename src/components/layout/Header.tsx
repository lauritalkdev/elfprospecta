
import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import type { Locale } from "@/config/locales";

import {
  SITE_CONFIG,
  COMMON_LABELS,
} from "@/config/site";

import {
  getLocalizedRoute,
  type RouteId,
} from "@/config/routes";

import {
  getMainNavigation,
  PRIMARY_CTA_ROUTE,
  SECONDARY_CTA_ROUTE,
} from "@/config/navigation";

import Container from "@/components/ui/Container";

import {
  ButtonLink,
} from "@/components/ui/Button";

import DesktopNavigation from
  "@/components/navigation/DesktopNavigation";

import MobileNavigation from
  "@/components/navigation/MobileNavigation";

import LanguageSwitcher from
  "@/components/navigation/LanguageSwitcher";

interface HeaderProps {
  locale: Locale;

  publishedRoutes: ReadonlySet<RouteId>;

  logoAvailable?: boolean;

  showTopBar?: boolean;
}

interface BrandProps {
  locale: Locale;
  logoAvailable: boolean;
}

function Brand({
  locale,
  logoAvailable,
}: BrandProps) {
  return (
    <Link
      href={getLocalizedRoute(
        "home",
        locale
      )}
      aria-label={`${SITE_CONFIG.name} — ${COMMON_LABELS.home[locale]}`}
      className={cnBrand()}
    >
      {logoAvailable ? (
        <Image
          src={
            SITE_CONFIG.brand.logoPrimary
          }
          alt={
            SITE_CONFIG.brand.logoAlt[
              locale
            ]
          }
          width={280}
          height={100}
          loading="eager"
          unoptimized
          className={`
            h-14 w-auto max-w-[190px]
            object-contain object-left
            sm:h-16 sm:max-w-[250px]
          `}
        />
      ) : (
        <div className="flex min-w-0 flex-col">
          <span
            className={`
              font-serif text-base
              font-bold leading-tight
              tracking-tight text-brand-navy
              sm:text-xl lg:text-2xl
            `}
          >
            {SITE_CONFIG.name}
          </span>

          <span
            className={`
              mt-1 text-[8px]
              font-semibold uppercase
              leading-snug tracking-[0.12em]
              text-brand-gold-dark
              sm:text-[10px]
            `}
          >
            {
              SITE_CONFIG.brandStatement[
                locale
              ]
            }
          </span>
        </div>
      )}
    </Link>
  );
}

function cnBrand(): string {
  return [
    "inline-flex min-w-0",
    "items-center",
    "rounded-sm",
    "no-underline",
  ].join(" ");
}

export default function Header({
  locale,
  publishedRoutes,
  logoAvailable = false,
  showTopBar = true,
}: HeaderProps) {
  const navigation = getMainNavigation(
    locale,
    publishedRoutes
  );

  const primaryAvailable =
    publishedRoutes.has(
      PRIMARY_CTA_ROUTE
    );

  const secondaryAvailable =
    publishedRoutes.has(
      SECONDARY_CTA_ROUTE
    );

  return (
    <header
      className={`
        relative z-40 w-full
        border-b border-border
        bg-white
      `}
    >
      <a
        href="#main-content"
        className="skip-link"
      >
        {
          COMMON_LABELS
            .skipToContent[locale]
        }
      </a>

      {showTopBar && (
        <div className="bg-brand-navy-deep">
          <Container size="wide">
            <div
              className={`
                flex min-h-10
                flex-wrap items-center
                justify-between
                gap-x-4 gap-y-2
                py-1.5
              `}
            >
              <div
                className={`
                  flex min-w-0
                  items-center gap-2
                  text-[10px]
                  font-medium
                  text-brand-gold-light
                  sm:text-xs
                `}
              >
                <MapPin
                  aria-hidden="true"
                  className="size-3.5 shrink-0"
                />

                <span className="hidden sm:inline">
                  {SITE_CONFIG.location.city},{" "}
                  {
                    SITE_CONFIG.location
                      .country[locale]
                  }
                </span>

                <span
                  aria-hidden="true"
                  className="hidden text-white/30 sm:inline"
                >
                  |
                </span>

                <span>
                  {
                    SITE_CONFIG.positioning[
                      locale
                    ]
                  }
                </span>
              </div>

              <LanguageSwitcher
                locale={locale}
                variant="dark"
                className="ml-auto"
              />
            </div>
          </Container>
        </div>
      )}

      <Container size="wide">
        <div
          className={`
            flex min-h-20
            items-center justify-between
            gap-3 py-4
            sm:gap-6
            lg:min-h-24
          `}
        >
          <Brand
            locale={locale}
            logoAvailable={logoAvailable}
          />

          <div className="hidden flex-1 items-center justify-center px-4 lg:flex">
            <p
              className={`
                max-w-sm text-center
                text-xs font-medium
                uppercase leading-relaxed
                tracking-[0.12em]
                text-text-secondary
              `}
            >
              {
                SITE_CONFIG.descriptor[
                  locale
                ]
              }
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {!showTopBar && (
              <LanguageSwitcher
                locale={locale}
                variant="light"
                showIcon={false}
              />
            )}

            {primaryAvailable ? (
              <ButtonLink
                href={getLocalizedRoute(
                  PRIMARY_CTA_ROUTE,
                  locale
                )}
                size="sm"
                variant="primary"
                className="hidden xl:inline-flex"
              >
                {
                  COMMON_LABELS
                    .partnerWithUs[locale]
                }

                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4"
                />
              </ButtonLink>
            ) : secondaryAvailable ? (
              <ButtonLink
                href={getLocalizedRoute(
                  SECONDARY_CTA_ROUTE,
                  locale
                )}
                size="sm"
                variant="primary"
                className="hidden xl:inline-flex"
              >
                {
                  COMMON_LABELS
                    .contactUs[locale]
                }

                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4"
                />
              </ButtonLink>
            ) : null}

            <MobileNavigation
              locale={locale}
              items={navigation}
            />
          </div>
        </div>

        {navigation.length > 0 && (
          <div className="hidden border-t border-border xl:block">
            <DesktopNavigation
              locale={locale}
              items={navigation}
            />
          </div>
        )}
      </Container>
    </header>
  );
}
