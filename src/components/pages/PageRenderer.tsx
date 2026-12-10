
import { ArrowUpRight } from "lucide-react";

import type {
  PageContent,
  ContentSection,
  ContentLink,
} from "@/types/content";

import type {
  Locale,
} from "@/config/locales";

import {
  getLocalizedRoute,
  type RouteId,
} from "@/config/routes";

import {
  getPublishedRouteSet,
  getRelatedPages,
} from "@/lib/content/registry";

import {
  getAvailableImage,
} from "@/lib/media/discovery";

import Container from
  "@/components/ui/Container";

import SectionHeading from
  "@/components/ui/SectionHeading";

import {
  ButtonLink,
} from "@/components/ui/Button";

import {
  Card,
  CardTitle,
  CardDescription,
} from "@/components/ui/Card";

import FAQAccordion from
  "@/components/ui/FAQAccordion";

import Breadcrumbs from
  "@/components/navigation/Breadcrumbs";

import SectionNavigation from
  "@/components/navigation/SectionNavigation";

import MediaImage from
  "@/components/media/MediaImage";

import MediaGallery from
  "@/components/media/MediaGallery";

import {
  DocumentList,
} from "@/components/media/DocumentDownload";

import { cn } from "@/lib/utils";

/* =========================================================
   ELF-PROSPECTA-SAS
   Shared corporate page renderer
   ========================================================= */

interface PageRendererProps {
  page: PageContent;
}

interface PageLinkProps {
  link: ContentLink;

  locale: Locale;

  publishedRoutes: ReadonlySet<RouteId>;

  secondary?: boolean;

  dark?: boolean;
}

function PageLink({
  link,
  locale,
  publishedRoutes,
  secondary = false,
  dark = false,
}: PageLinkProps) {
  if (
    !publishedRoutes.has(
      link.routeId
    )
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

/* Shared content section */

interface PageSectionProps {
  section: ContentSection;

  locale: Locale;

  publishedRoutes: ReadonlySet<RouteId>;
}

function PageSection({
  section,
  locale,
  publishedRoutes,
}: PageSectionProps) {
  const dark =
    section.theme === "dark";

  const soft =
    section.theme === "soft";

  const sectionImage =
    section.image &&
    getAvailableImage(
      section.image.src
    );

  const split =
    section.layout === "split" &&
    Boolean(sectionImage);

  return (
    <section
      id={section.id}
      className={cn(
        "section-padding scroll-mt-8",

        dark && "section-dark",

        soft && "section-soft"
      )}
    >
      <Container>
        <div className="space-y-8 lg:space-y-10">

          {section.title && (
            <SectionHeading
              title={section.title}
              eyebrow={section.eyebrow}
              description={
                section.introduction
              }
              theme={
                dark ? "dark" : "light"
              }
            />
          )}

          <div
            className={cn(
              "grid gap-8 lg:gap-12",

              split &&
                "lg:grid-cols-2 lg:items-center"
            )}
          >
            {(section.paragraphs?.length ||
              section.bullets?.length ||
              (!section.title &&
                section.introduction)) ? (
              <div
                className={cn(
                  "space-y-5",

                  dark
                    ? "text-slate-300"
                    : "text-text-secondary"
                )}
              >
                {!section.title &&
                  section.introduction && (
                    <p>
                      {section.introduction}
                    </p>
                  )}

                {section.paragraphs?.map(
                  (paragraph, index) => (
                    <p
                      key={index}
                      className="leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  )
                )}

                {Boolean(
                  section.bullets?.length
                ) && (
                  <ul className="list-disc space-y-3 pl-6">
                    {section.bullets?.map(
                      (bullet, index) => (
                        <li key={index}>
                          {bullet}
                        </li>
                      )
                    )}
                  </ul>
                )}
              </div>
            ) : null}

            {section.image && (
              <MediaImage
                src={section.image.src}
                alt={
                  section.image.decorative
                    ? ""
                    : section.image.alt
                }
                locale={locale}
                aspect={
                  section.image.aspect
                }
                position={
                  section.image.position
                }
                fallback="hide"
                theme={
                  dark ? "dark" : "light"
                }
              />
            )}
          </div>

          {/* Reusable content cards */}

          {Boolean(section.items?.length) && (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {section.items?.map(
                (item) => (
                  <Card
                    key={item.id}
                    variant={
                      dark
                        ? "dark"
                        : "default"
                    }
                    className="gap-4"
                  >
                    {item.image && (
                      <MediaImage
                        src={item.image.src}
                        alt={
                          item.image.decorative
                            ? ""
                            : item.image.alt
                        }
                        locale={locale}
                        aspect={
                          item.image.aspect
                        }
                        position={
                          item.image.position
                        }
                        fallback="hide"
                      />
                    )}

                    {item.value && (
                      <p
                        className={cn(
                          "font-serif text-4xl font-semibold",

                          dark
                            ? "text-brand-gold-light"
                            : "text-brand-gold-dark"
                        )}
                      >
                        {item.value}
                      </p>
                    )}

                    <CardTitle>
                      {item.title}
                    </CardTitle>

                    {item.description && (
                      <CardDescription>
                        {item.description}
                      </CardDescription>
                    )}

                    {item.paragraphs?.map(
                      (paragraph, index) => (
                        <CardDescription
                          key={index}
                        >
                          {paragraph}
                        </CardDescription>
                      )
                    )}

                    {item.link && (
                      <div className="mt-auto pt-3">
                        <PageLink
                          link={item.link}
                          locale={locale}
                          publishedRoutes={
                            publishedRoutes
                          }
                          secondary
                          dark={dark}
                        />
                      </div>
                    )}
                  </Card>
                )
              )}
            </div>
          )}

          {/* Additional image collection */}

          {Boolean(section.images?.length) && (
            <div className="grid gap-6 sm:grid-cols-2">
              {section.images?.map(
                (image, index) => (
                  <MediaImage
                    key={`${image.src}-${index}`}
                    src={image.src}
                    alt={
                      image.decorative
                        ? ""
                        : image.alt
                    }
                    locale={locale}
                    aspect={image.aspect}
                    position={image.position}
                    fallback="hide"
                  />
                )
              )}
            </div>
          )}

          {/* Automatic media gallery */}

          {section.galleryDirectory && (
            <MediaGallery
              directory={
                section.galleryDirectory
              }
              locale={locale}
            />
          )}

          {/* Expandable frequently asked questions */}

          {Boolean(section.faqs?.length) && (
            <FAQAccordion
              items={section.faqs ?? []}
              variant={
                dark ? "dark" : "default"
              }
            />
          )}

          {/* Downloadable company documents */}

          {Boolean(
            section.documents?.length
          ) && (
            <DocumentList
              locale={locale}
              documentIds={
                section.documents
              }
              theme={
                dark ? "dark" : "light"
              }
            />
          )}

          {/* Section call to action */}

          {section.cta && (
            <div className="space-y-5">
              {section.cta.title && (
                <h3>
                  {section.cta.title}
                </h3>
              )}

              {section.cta.description && (
                <p>
                  {section.cta.description}
                </p>
              )}

              <div className="flex flex-wrap gap-3">
                <PageLink
                  link={
                    section.cta.primary
                  }
                  locale={locale}
                  publishedRoutes={
                    publishedRoutes
                  }
                  dark={dark}
                />

                {section.cta.secondary && (
                  <PageLink
                    link={
                      section.cta.secondary
                    }
                    locale={locale}
                    publishedRoutes={
                      publishedRoutes
                    }
                    secondary
                    dark={dark}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

/* Main page renderer */

export default function PageRenderer({
  page,
}: PageRendererProps) {
  const {
    locale,
    routeId,
    hero,
    sections,
  } = page;

  const publishedRoutes =
    getPublishedRouteSet();

  const relatedPages =
    getRelatedPages(
      routeId,
      locale
    );

  const heroImageAvailable =
    hero?.image &&
    getAvailableImage(
      hero.image.src
    );

  const sectionNavigation = sections
    .filter(
      (section) =>
        Boolean(section.title) &&
        section.showInSectionNavigation !== false
    )
    .map(
      (section) => ({
        id: section.id,

        label: section.title ?? "",
      })
    );

  return (
    <>
      {/* Corporate page hero */}

      <section className="section-dark section-padding">
        <Container>
          <Breadcrumbs
            locale={locale}
            routeId={routeId}
            publishedRoutes={
              publishedRoutes
            }
            currentLabel={page.title}
            variant="dark"
            className="mb-8"
          />

          <div
            className={cn(
              "grid gap-10 lg:gap-16",

              heroImageAvailable &&
                "lg:grid-cols-2 lg:items-center"
            )}
          >
            <div className="space-y-7">
              <SectionHeading
                as="h1"
                title={
                  hero?.title ??
                  page.title
                }
                eyebrow={
                  hero?.eyebrow
                }
                description={
                  hero?.description ??
                  page.description
                }
                theme="dark"
              />

              {hero && (
                <div className="flex flex-wrap gap-3">
                  {hero.primaryCTA && (
                    <PageLink
                      link={
                        hero.primaryCTA
                      }
                      locale={locale}
                      publishedRoutes={
                        publishedRoutes
                      }
                      dark
                    />
                  )}

                  {hero.secondaryCTA && (
                    <PageLink
                      link={
                        hero.secondaryCTA
                      }
                      locale={locale}
                      publishedRoutes={
                        publishedRoutes
                      }
                      secondary
                      dark
                    />
                  )}
                </div>
              )}
            </div>

            {hero?.image && (
              <MediaImage
                src={hero.image.src}
                alt={
                  hero.image.decorative
                    ? ""
                    : hero.image.alt
                }
                locale={locale}
                aspect={
                  hero.image.aspect
                }
                position={
                  hero.image.position
                }
                eager
                fallback="hide"
                theme="dark"
              />
            )}
          </div>
        </Container>
      </section>

      {/* In-page navigation */}

      {sectionNavigation.length >= 3 &&
        routeId !== "home" && (
          <Container className="pt-8">
            <SectionNavigation
              locale={locale}
              items={
                sectionNavigation
              }
              variant="horizontal"
              showNumbers
            />
          </Container>
        )}

      {/* Approved page sections */}

      {sections.map((section) => (
        <PageSection
          key={section.id}
          section={section}
          locale={locale}
          publishedRoutes={
            publishedRoutes
          }
        />
      ))}

      {/* Associated documents */}

      {Boolean(page.documents?.length) && (
        <section className="section-padding-compact">
          <Container>
            <DocumentList
              locale={locale}
              documentIds={
                page.documents
              }
            />
          </Container>
        </section>
      )}

      {/* Related corporate pages */}

      {relatedPages.length > 0 && (
        <section className="section-padding section-soft">
          <Container>
            <div className="space-y-8">
              <SectionHeading
                title={
                  locale === "en"
                    ? "Explore Related Pages"
                    : "Découvrez les pages associées"
                }
              />

              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {relatedPages.map(
                  (related) => (
                    <Card
                      key={
                        related.routeId
                      }
                      className="gap-4"
                    >
                      <CardTitle>
                        {related.title}
                      </CardTitle>

                      <CardDescription>
                        {
                          related.description
                        }
                      </CardDescription>

                      <div className="mt-auto pt-4">
                        <PageLink
                          link={{
                            routeId:
                              related.routeId,

                            label:
                              locale === "en"
                                ? "Learn More"
                                : "En savoir plus",
                          }}
                          locale={locale}
                          publishedRoutes={
                            publishedRoutes
                          }
                          secondary
                        />
                      </div>
                    </Card>
                  )
                )}
              </div>
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
