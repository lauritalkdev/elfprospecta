
import "server-only";

import Link from "next/link";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  GraduationCap,
  Handshake,
  HeartPulse,
  Monitor,
  Recycle,
  Rocket,
  Sprout,
  Wheat,
  Zap,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";

import type {
  ContentLink,
  ContentSection,
  PageContent,
} from "@/types/content";

import type { Locale } from "@/config/locales";

import {
  getLocalizedRoute,
  type RouteId,
} from "@/config/routes";

import { getWhatsAppLink } from "@/config/contact";

import {
  getPublishedRouteSet,
} from "@/lib/content/registry";

import {
  getAvailableImage,
} from "@/lib/media/discovery";

import {
  HOME_HERO_SLIDES,
} from "@/content/shared/home-hero";

import HomeHero from "@/components/home/HomeHero";

import Container from "@/components/ui/Container";

import SectionHeading from
  "@/components/ui/SectionHeading";

import MediaImage from
  "@/components/media/MediaImage";

import MediaGallery from
  "@/components/media/MediaGallery";

import {
  ButtonLink,
} from "@/components/ui/Button";

import { cn } from "@/lib/utils";

/* =========================================================
   ELF-PROSPECTA-SAS
   Specialized corporate homepage
   ========================================================= */

const ITEM_ICONS: Record<string, LucideIcon> = {
  "building-2": Building2,
  zap: Zap,
  wheat: Wheat,
  "heart-pulse": HeartPulse,
  "graduation-cap": GraduationCap,
  monitor: Monitor,
  "briefcase-business": BriefcaseBusiness,
  recycle: Recycle,
  sprout: Sprout,
  rocket: Rocket,
  handshake: Handshake,
};

/* Homepage destinations for unpublished pages */

const HOME_ANCHORS: Partial<Record<RouteId, string>> = {
  strengths: "our-strengths",
  about: "our-strengths",
  assetManagement: "asset-portfolio-management",
  investmentHolding: "asset-portfolio-management",
  partnerships: "investment-partnerships",
  responsibleInvestment: "enduring-value",
  investmentLens: "integrated-execution",
  investment: "integrated-execution",
  valueCreation: "integrated-execution",
  impact: "impact-investing",
  sdgPriorities: "sdg-priorities",
  technology: "digital-africa",
  africaOpportunity: "emerging-markets",
  enterpriseGrowth: "enterprise-growth",
  developmentFocus: "productive-destinations",
  prospectaCapitol: "prospecta-capitol",
  opportunityPipeline: "prospecta-capitol",
  focus: "private-sector-growth",
  valueAndImpact: "impact-pathways",
  impactPathways: "impact-pathways",
  contact: "build-what-comes-next",
};

function resolveHomeDestination(
  routeId: RouteId,
  locale: Locale,
  publishedRoutes: ReadonlySet<RouteId>
): string {
  if (publishedRoutes.has(routeId)) {
    return getLocalizedRoute(
      routeId,
      locale
    );
  }

  return `#${HOME_ANCHORS[routeId] ?? "build-what-comes-next"}`;
}

/* Homepage section actions */

interface SectionActionProps {
  link: ContentLink;
  locale: Locale;
  publishedRoutes: ReadonlySet<RouteId>;
  sectionId: string;
  dark?: boolean;
  secondary?: boolean;
}

function SectionAction({
  link,
  locale,
  publishedRoutes,
  sectionId,
  dark = false,
  secondary = false,
}: SectionActionProps) {
  const href = resolveHomeDestination(
    link.routeId,
    locale,
    publishedRoutes
  );

  // Avoid linking a section back to itself.

  if (href === `#${sectionId}`) {
    return null;
  }

  return (
    <ButtonLink
      href={href}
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

/* Specialized homepage section */

interface HomeSectionProps {
  section: ContentSection;
  locale: Locale;
  publishedRoutes: ReadonlySet<RouteId>;
  index: number;
}

function HomeSection({
  section,
  locale,
  publishedRoutes,
  index,
}: HomeSectionProps) {
  const dark =
    section.theme === "dark";

  const soft =
    section.theme === "soft";

  const finalSection =
    section.id === "build-what-comes-next";

  const flagship =
    section.id === "prospecta-capitol";

  const priorities =
    section.id === "sdg-priorities";

  const pathways =
    section.id === "impact-pathways";

  const imageAvailable =
    section.image
      ? getAvailableImage(section.image.src)
      : null;

  const split = Boolean(
    imageAvailable &&
    section.layout === "split"
  );

  const bodyColor = dark
    ? "text-slate-200"
    : "text-text-secondary";

  const whatsappHref = finalSection
    ? getWhatsAppLink(locale)
    : null;

  return (
    <section
      id={section.id}
      className={cn(
        "relative scroll-mt-28",
        "section-padding overflow-hidden",
        dark && "section-dark",
        soft && "section-soft"
      )}
    >
      <Container size="wide">

        {/* Section heading and main content */}

        <div
          className={cn(
            "grid gap-10 lg:gap-16",

            split &&
              "lg:grid-cols-2 lg:items-center",

            finalSection &&
              "mx-auto max-w-4xl text-center"
          )}
        >
          <div className="space-y-7">
            <SectionHeading
              eyebrow={section.eyebrow}
              title={section.title ?? ""}
              description={section.introduction}
              theme={dark ? "dark" : "light"}
              align={
                finalSection ||
                priorities ||
                pathways
                  ? "center"
                  : "left"
              }
            />

            <div
              className={cn(
                "space-y-5 text-base leading-relaxed",
                bodyColor,

                !split && !finalSection &&
                  "max-w-4xl",

                (priorities || pathways) &&
                  "mx-auto text-center"
              )}
            >
              {section.paragraphs?.map(
                (paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>
                    {paragraph}
                  </p>
                )
              )}
            </div>

            {/* Highlights */}

            {Boolean(section.bullets?.length) && (
              <ul className="grid gap-3 sm:grid-cols-2">
                {section.bullets?.map(
                  (bullet, bulletIndex) => (
                    <li
                      key={bulletIndex}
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
                          dark
                            ? "text-slate-200"
                            : "text-text-primary"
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

          {/* Supporting section photograph */}

          {imageAvailable && section.image && (
            <figure
              className={cn(
                "space-y-3",

                split && index % 2 !== 0 &&
                  "lg:order-first",

                flagship && "w-full"
              )}
            >
              <MediaImage
                src={section.image.src}
                alt={
                  section.image.decorative
                    ? ""
                    : section.image.alt
                }
                locale={locale}
                aspect={
                  flagship
                    ? "wide"
                    : "classic"
                }
                position={section.image.position}
                fallback="hide"
                theme={dark ? "dark" : "light"}
                sizes={
                  split
                    ? "(max-width: 1024px) 100vw, 50vw"
                    : "100vw"
                }
                className="shadow-lg"
              />

              {section.image.caption && (
                <figcaption
                  className={cn(
                    "text-xs italic leading-relaxed",
                    bodyColor
                  )}
                >
                  {section.image.caption}
                </figcaption>
              )}
            </figure>
          )}
        </div>

        {/* SDG priorities, strengths and impact cards */}

        {Boolean(section.items?.length) && (
          <div
            className={cn(
              "mt-10 grid gap-5 sm:grid-cols-2",

              priorities
                ? "xl:grid-cols-4"
                : pathways
                  ? "lg:grid-cols-3"
                  : "lg:grid-cols-4"
            )}
          >
            {section.items?.map((item) => {
              const ItemIcon =
                ITEM_ICONS[item.icon ?? ""] ??
                CheckCircle2;

              return (
                <article
                  key={item.id}
                  className={cn(
                    "group relative flex min-w-0",
                    "flex-col gap-4 rounded-xl",
                    "border p-6 sm:p-7",
                    "transition-colors duration-300",

                    dark
                      ? "border-white/15 bg-white/5 hover:border-brand-gold/60"
                      : "institutional-card bg-white hover:border-brand-gold/60"
                  )}
                >
                  <div
                    className={cn(
                      "flex size-14 items-center",
                      "justify-center rounded-xl",

                      dark
                        ? "bg-white/10 text-brand-gold-light"
                        : "bg-brand-green-light text-brand-green"
                    )}
                  >
                    <ItemIcon
                      aria-hidden="true"
                      className="size-7"
                    />
                  </div>

                  <h3
                    className={cn(
                      "font-serif text-xl font-semibold",
                      "leading-snug",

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
                        bodyColor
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
                          bodyColor
                        )}
                      >
                        {paragraph}
                      </p>
                    )
                  )}
                </article>
              );
            })}
          </div>
        )}

        {/* Automatically discovered project gallery */}

        {section.galleryDirectory && (
          <div className="mt-8">
            <MediaGallery
              directory={section.galleryDirectory}
              locale={locale}
              columns={3}
              limit={6}
            />
          </div>
        )}

        {/* Section calls to action */}

        {(section.cta || whatsappHref) && (
          <div
            className={cn(
              "mt-8 space-y-4",

              finalSection ||
              priorities ||
              pathways
                ? "text-center"
                : ""
            )}
          >
            {section.cta?.title && (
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

            {section.cta?.description && (
              <p className={bodyColor}>
                {section.cta.description}
              </p>
            )}

            <div
              className={cn(
                "flex flex-wrap gap-3",

                finalSection ||
                priorities ||
                pathways
                  ? "justify-center"
                  : ""
              )}
            >
              {section.cta && (
                <SectionAction
                  link={section.cta.primary}
                  locale={locale}
                  publishedRoutes={publishedRoutes}
                  sectionId={section.id}
                  dark={dark}
                />
              )}

              {section.cta?.secondary && (
                <SectionAction
                  link={section.cta.secondary}
                  locale={locale}
                  publishedRoutes={publishedRoutes}
                  sectionId={section.id}
                  dark={dark}
                  secondary
                />
              )}

              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex min-h-12
                    items-center justify-center
                    gap-3 rounded-md
                    border border-white/30
                    bg-white/5 px-6 py-3
                    text-sm font-semibold text-white
                    transition-colors hover:bg-white/10
                  "
                >
                  <MessageCircle
                    aria-hidden="true"
                    className="size-5"
                  />

                  {locale === "en"
                    ? "Start a Conversation"
                    : "Engager une conversation"}
                </a>
              )}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}

/* =========================================================
   Main homepage
   ========================================================= */

interface HomePageProps {
  page: PageContent;
}

export default function HomePage({
  page,
}: HomePageProps) {
  const { locale } = page;

  const publishedRoutes =
    getPublishedRouteSet();

  const slides = HOME_HERO_SLIDES.map(
    (slide) => ({
      id: slide.id,

      headline: slide.headline[locale],

      image: getAvailableImage(slide.image),

      imagePosition: slide.imagePosition,

      href: resolveHomeDestination(
        slide.destination,
        locale,
        publishedRoutes
      ),
    })
  );

  return (
    <>
      {/* Twelve-slide cinematic hero */}

      <HomeHero
        locale={locale}
        title={page.title}
        descriptor={
          page.hero?.eyebrow ??
          page.description
        }
        slides={slides}
        partnerHref={resolveHomeDestination(
          "partnerships",
          locale,
          publishedRoutes
        )}
      />

      {/* Corporate brand statement */}

      <section className="border-b border-brand-gold/25 bg-brand-navy py-7">
        <Container size="wide">
          <p className="mx-auto max-w-5xl text-center font-serif text-xl font-medium leading-relaxed text-brand-gold-light sm:text-2xl">
            {page.hero?.title ?? page.description}
          </p>
        </Container>
      </section>

      {/* Approved homepage content sections */}

      {page.sections.map(
        (section, index) => (
          <HomeSection
            key={section.id}
            section={section}
            locale={locale}
            publishedRoutes={publishedRoutes}
            index={index}
          />
        )
      )}

      {/* Return to top */}

      <div className="border-t border-border bg-surface-soft py-5">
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
