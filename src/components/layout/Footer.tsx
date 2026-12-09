
import Image from "next/image";
import Link from "next/link";

import type { ReactNode } from "react";

import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
} from "lucide-react";

import type { Locale } from "@/config/locales";

import {
  SITE_CONFIG,
  COMMON_LABELS,
} from "@/config/site";

import {
  CONTACT_CONFIG,
  CONTACT_LABELS,
  getContactPhones,
  getEmailLink,
  getTelephoneLink,
  getWhatsAppLink,
  getSocialLinks,
} from "@/config/contact";

import {
  getLocalizedRoute,
  type RouteId,
} from "@/config/routes";

import {
  getFooterNavigation,
} from "@/config/navigation";

import Container from "@/components/ui/Container";

interface FooterProps {
  locale: Locale;

  publishedRoutes: ReadonlySet<RouteId>;

  logoAvailable?: boolean;

  newsletter?: ReactNode;

  showDeveloperCredit?: boolean;

  copyrightYear?: number;
}

const DEFAULT_COPYRIGHT_YEAR =
  new Date().getUTCFullYear();

const FOOTER_LABELS = {
  legalNotice: {
    en: "The information on this website is provided for general informational purposes only and does not constitute investment advice, an offer or a solicitation to invest.",

    fr: "Les informations présentées sur ce site sont fournies à titre informatif uniquement et ne constituent ni un conseil en investissement, ni une offre, ni une sollicitation à investir.",
  },

  companyInformation: {
    en: "Company information",
    fr: "Informations sur l'entreprise",
  },

  footerNavigation: {
    en: "Footer navigation",
    fr: "Navigation de pied de page",
  },

  legalNavigation: {
    en: "Legal information",
    fr: "Informations légales",
  },
} as const;

export default function Footer({
  locale,
  publishedRoutes,
  logoAvailable = false,
  newsletter,
  showDeveloperCredit = false,
  copyrightYear = DEFAULT_COPYRIGHT_YEAR,
}: FooterProps) {
  const navigation = getFooterNavigation(
    locale,
    publishedRoutes
  );

  const mainGroups = navigation.filter(
    (group) => group.id !== "legal"
  );

  const legalGroup = navigation.find(
    (group) => group.id === "legal"
  );

  const socialLinks = getSocialLinks();

  const phoneNumbers = getContactPhones();

  const whatsappLink =
    getWhatsAppLink(locale);

  const contactAvailable =
    publishedRoutes.has("contact");

  const footerHeadingClasses = `
    mb-5 font-sans text-sm
    font-semibold uppercase
    tracking-wider text-brand-gold-light
  `;

  const footerLinkClasses = `
    inline-flex items-start gap-2
    text-sm leading-relaxed
    text-slate-300 transition-colors
    hover:text-brand-gold-light
  `;

  return (
    <footer
      className="
        relative overflow-hidden
        bg-brand-navy-deep text-slate-300
      "
    >
      {/* Corporate gold accent */}

      <div
        aria-hidden="true"
        className="h-1 w-full bg-brand-gold"
      />

      <Container size="wide">

        {/* Brand introduction */}

        <div
          className="
            grid gap-8 border-b
            border-white/10 py-12
            lg:grid-cols-[1.2fr_1fr]
            lg:items-center
            lg:gap-16 lg:py-16
          "
        >
          <div className="space-y-5">

            <Link
              href={getLocalizedRoute(
                "home",
                locale
              )}
              aria-label={SITE_CONFIG.name}
              className="inline-flex"
            >
              {logoAvailable ? (
                <Image
                  src={
                    SITE_CONFIG.brand.logoWhite
                  }
                  alt={
                    SITE_CONFIG.brand.logoAlt[
                      locale
                    ]
                  }
                  width={300}
                  height={110}
                  unoptimized
                  className="
                    h-20 w-auto
                    max-w-[280px]
                    object-contain
                    object-left
                  "
                />
              ) : (
                <div className="flex flex-col gap-2">
                  <span
                    className="
                      font-serif text-2xl
                      font-semibold
                      text-white sm:text-3xl
                    "
                  >
                    {SITE_CONFIG.name}
                  </span>

                  <span
                    className="
                      text-xs font-semibold
                      uppercase
                      tracking-[0.18em]
                      text-brand-gold-light
                    "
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

            <p
              className="
                max-w-xl text-sm
                leading-relaxed
                text-slate-300 sm:text-base
              "
            >
              {SITE_CONFIG.description[locale]}
            </p>
          </div>

          <div
            className="
              rounded-xl border
              border-brand-gold/20
              bg-white/5 p-6 sm:p-8
            "
          >
            <div
              aria-hidden="true"
              className="gold-divider mb-5"
            />

            <p
              className="
                font-serif text-xl
                leading-relaxed text-white
                sm:text-2xl
              "
            >
              {SITE_CONFIG.tagline[locale]}
            </p>

            <p
              className="
                mt-4 text-xs
                font-medium uppercase
                tracking-wider
                text-brand-gold-light
              "
            >
              {SITE_CONFIG.positioning[locale]}
            </p>
          </div>
        </div>

        {/* Main footer navigation */}

        <div
          className="
            grid gap-x-8 gap-y-10
            border-b border-white/10
            py-12 sm:grid-cols-2
            lg:grid-cols-4 lg:py-16
          "
        >
          {mainGroups.map((group) => (
            <nav
              key={group.id}
              aria-label={group.label}
            >
              <h2 className={footerHeadingClasses}>
                {group.label}
              </h2>

              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className={footerLinkClasses}
                    >
                      <ArrowUpRight
                        aria-hidden="true"
                        className="
                          mt-1 size-3.5
                          shrink-0
                          text-brand-gold
                        "
                      />

                      <span>
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Official contact information */}

          <section>
            <h2 className={footerHeadingClasses}>
              {CONTACT_LABELS.heading[locale]}
            </h2>

            <address className="space-y-5 not-italic">

              <div className="flex items-start gap-3">
                <MapPin
                  aria-hidden="true"
                  className="
                    mt-1 size-5 shrink-0
                    text-brand-gold
                  "
                />

                <div
                  className="
                    space-y-1 text-sm
                    leading-relaxed
                    text-slate-300
                  "
                >
                  {CONTACT_CONFIG.address[
                    locale
                  ].map((line) => (
                    <p key={line}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              <a
                href={getEmailLink()}
                className="
                  flex items-start gap-3
                  text-sm leading-relaxed
                  text-slate-300
                  transition-colors
                  hover:text-brand-gold-light
                "
              >
                <Mail
                  aria-hidden="true"
                  className="
                    mt-0.5 size-5
                    shrink-0 text-brand-gold
                  "
                />

                <span className="break-all">
                  {CONTACT_CONFIG.email.primary}
                </span>
              </a>

              {phoneNumbers.map((phone) => (
                <a
                  key={phone}
                  href={getTelephoneLink(phone)}
                  className="
                    flex items-center gap-3
                    text-sm text-slate-300
                    transition-colors
                    hover:text-brand-gold-light
                  "
                >
                  <Phone
                    aria-hidden="true"
                    className="
                      size-5 shrink-0
                      text-brand-gold
                    "
                  />

                  <span>{phone}</span>
                </a>
              ))}

              {whatsappLink && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    flex items-center gap-3
                    text-sm text-slate-300
                    transition-colors
                    hover:text-brand-gold-light
                  "
                >
                  <MessageCircle
                    aria-hidden="true"
                    className="
                      size-5 shrink-0
                      text-brand-gold
                    "
                  />

                  {
                    CONTACT_LABELS.whatsapp[
                      locale
                    ]
                  }
                </a>
              )}
            </address>

            {contactAvailable && (
              <Link
                href={getLocalizedRoute(
                  "contact",
                  locale
                )}
                className="
                  mt-6 inline-flex
                  items-center gap-2
                  text-sm font-semibold
                  text-brand-gold-light
                  transition-colors
                  hover:text-white
                "
              >
                {
                  CONTACT_LABELS
                    .startConversation[locale]
                }

                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4"
                />
              </Link>
            )}
          </section>
        </div>

        {/* Newsletter integration slot */}

        {newsletter != null && (
          <section
            className="
              grid gap-8 border-b
              border-white/10 py-12
              lg:grid-cols-[1fr_1.4fr]
              lg:items-center lg:gap-16
            "
          >
            <div className="space-y-3">
              <h2
                className="
                  font-serif text-2xl
                  font-semibold text-white
                  sm:text-3xl
                "
              >
                {
                  CONTACT_LABELS
                    .newsletterHeading[locale]
                }
              </h2>

              <p
                className="
                  text-sm leading-relaxed
                  text-slate-300
                  sm:text-base
                "
              >
                {
                  CONTACT_LABELS
                    .newsletterDescription[locale]
                }
              </p>
            </div>

            <div className="w-full">
              {newsletter}
            </div>
          </section>
        )}

        {/* Social media links */}

        {socialLinks.length > 0 && (
          <section
            className="
              flex flex-col gap-5
              border-b border-white/10
              py-8 sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >
            <h2
              className="
                font-sans text-sm
                font-semibold
                text-brand-gold-light
              "
            >
              {
                CONTACT_LABELS
                  .socialHeading[locale]
              }
            </h2>

            <ul className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      inline-flex min-h-10
                      items-center gap-2
                      rounded-md border
                      border-white/20
                      px-4 py-2
                      text-xs font-medium
                      text-slate-300
                      transition-colors
                      hover:border-brand-gold
                      hover:text-brand-gold-light
                    "
                  >
                    {social.label}

                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Legal links and investment notice */}

        <div
          className="
            space-y-6 border-b
            border-white/10 py-8
          "
        >
          {legalGroup &&
            legalGroup.links.length > 0 && (
              <nav
                aria-label={
                  FOOTER_LABELS
                    .legalNavigation[locale]
                }
              >
                <ul
                  className="
                    flex flex-wrap
                    gap-x-6 gap-y-3
                  "
                >
                  {legalGroup.links.map(
                    (link) => (
                      <li key={link.id}>
                        <Link
                          href={link.href}
                          className="
                            text-xs font-medium
                            text-slate-300
                            transition-colors
                            hover:text-brand-gold-light
                          "
                        >
                          {link.label}
                        </Link>
                      </li>
                    )
                  )}
                </ul>
              </nav>
            )}

          <p
            className="
              max-w-5xl text-xs
              leading-relaxed
              text-slate-400
            "
          >
            {FOOTER_LABELS.legalNotice[locale]}
          </p>
        </div>

        {/* Copyright and developer attribution */}

        <div
          className="
            flex flex-col gap-3
            py-6 text-xs text-slate-400
            lg:flex-row lg:items-center
            lg:justify-between
          "
        >
          <p>
            © {copyrightYear}{" "}
            {SITE_CONFIG.name}.{" "}
            {
              COMMON_LABELS
                .allRightsReserved[locale]
            }
          </p>

          {showDeveloperCredit && (
            <p>
              {
                COMMON_LABELS
                  .developedBy[locale]
              }{" "}

              <a
                href={SITE_CONFIG.developer.url}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  font-semibold
                  text-brand-gold-light
                  transition-colors
                  hover:text-white
                "
              >
                {SITE_CONFIG.developer.name}
              </a>
            </p>
          )}
        </div>
      </Container>
    </footer>
  );
}
