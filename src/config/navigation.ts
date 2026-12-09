
import type {
    Locale,
    LocalizedText,
  } from "./locales";
  
  import {
    getLocalizedRoute,
    getRouteLabel,
    getRoutesByGroup,
    type NavigationGroup,
    type RouteId,
  } from "./routes";
  
  /* =========================================================
     ELF–PROSPECTA–SAS
     Central navigation configuration
     ========================================================= */
  
  type MainNavigationGroup = Exclude<
    NavigationGroup,
    "footer"
  >;
  
  interface NavigationGroupConfig {
    id: MainNavigationGroup;
    label: LocalizedText;
  }
  
  export interface NavigationLink {
    id: RouteId;
    label: string;
    href: string;
  }
  
  export interface NavigationItem {
    id: MainNavigationGroup;
    label: string;
    href: string;
    links: NavigationLink[];
  }
  
  export interface FooterNavigationGroup {
    id: string;
    label: string;
    links: NavigationLink[];
  }
  
  export const MAIN_NAVIGATION_GROUPS = [
    {
      id: "home",
      label: {
        en: "Home",
        fr: "Accueil",
      },
    },
    {
      id: "about",
      label: {
        en: "About Us",
        fr: "À propos",
      },
    },
    {
      id: "services",
      label: {
        en: "What We Do",
        fr: "Nos activités",
      },
    },
    {
      id: "investment",
      label: {
        en: "Investment",
        fr: "Investissement",
      },
    },
    {
      id: "opportunities",
      label: {
        en: "Opportunities",
        fr: "Opportunités",
      },
    },
    {
      id: "impact",
      label: {
        en: "Impact",
        fr: "Impact",
      },
    },
    {
      id: "governance",
      label: {
        en: "Governance",
        fr: "Gouvernance",
      },
    },
    {
      id: "partnerships",
      label: {
        en: "Partnerships",
        fr: "Partenariats",
      },
    },
    {
      id: "insights",
      label: {
        en: "Insights",
        fr: "Perspectives",
      },
    },
    {
      id: "investorRelations",
      label: {
        en: "Investor Relations",
        fr: "Relations investisseurs",
      },
    },
    {
      id: "contact",
      label: {
        en: "Contact Us",
        fr: "Contact",
      },
    },
  ] as const satisfies readonly NavigationGroupConfig[];
  
  interface FooterGroupConfig {
    id: string;
    label: LocalizedText;
    routes: readonly RouteId[];
  }
  
  export const FOOTER_NAVIGATION_GROUPS = [
    {
      id: "company",
      label: {
        en: "Our Company",
        fr: "Notre entreprise",
      },
      routes: [
        "about",
        "whatWeDo",
        "strengths",
        "team",
        "governance",
        "careers",
      ],
    },
  
    {
      id: "investment",
      label: {
        en: "Investment & Opportunities",
        fr: "Investissement et opportunités",
      },
      routes: [
        "investment",
        "investmentLens",
        "focus",
        "opportunityPipeline",
        "prospectaCapitol",
        "africaOpportunity",
      ],
    },
  
    {
      id: "quick-links",
      label: {
        en: "Quick Links",
        fr: "Liens rapides",
      },
      routes: [
        "whatWeDo",
        "partnerships",
        "investorRelations",
        "investorFaqs",
        "insights",
        "resources",
        "contact",
      ],
    },
  
    {
      id: "legal",
      label: {
        en: "Legal & Privacy",
        fr: "Mentions légales et confidentialité",
      },
      routes: [
        "terms",
        "privacy",
        "investmentDisclaimer",
        "intellectualProperty",
        "fraudWarning",
      ],
    },
  ] as const satisfies readonly FooterGroupConfig[];
  
  export const PRIMARY_CTA_ROUTE: RouteId =
    "partnerships";
  
  export const SECONDARY_CTA_ROUTE: RouteId =
    "contact";
  
  function buildNavigationLink(
    routeId: RouteId,
    locale: Locale
  ): NavigationLink {
    return {
      id: routeId,
      label: getRouteLabel(routeId, locale),
      href: getLocalizedRoute(routeId, locale),
    };
  }
  
  /**
   * Builds the main navigation using only published routes.
   * Unfinished pages are automatically excluded.
   */
  export function getMainNavigation(
    locale: Locale,
    publishedRoutes: ReadonlySet<RouteId>
  ): NavigationItem[] {
    return MAIN_NAVIGATION_GROUPS.flatMap(
      (group) => {
        const links = getRoutesByGroup(
          group.id
        )
          .filter((id) =>
            publishedRoutes.has(id)
          )
          .map((id) =>
            buildNavigationLink(id, locale)
          );
  
        const firstLink = links[0];
  
        if (!firstLink) {
          return [];
        }
  
        return [
          {
            id: group.id,
            label: group.label[locale],
            href: firstLink.href,
            links,
          },
        ];
      }
    );
  }
  
  /**
   * Builds footer links using only published routes.
   */
  export function getFooterNavigation(
    locale: Locale,
    publishedRoutes: ReadonlySet<RouteId>
  ): FooterNavigationGroup[] {
    return FOOTER_NAVIGATION_GROUPS.flatMap(
      (group) => {
        const links = group.routes
          .filter((id) =>
            publishedRoutes.has(id)
          )
          .map((id) =>
            buildNavigationLink(id, locale)
          );
  
        if (links.length === 0) {
          return [];
        }
  
        return [
          {
            id: group.id,
            label: group.label[locale],
            links,
          },
        ];
      }
    );
  }
  
  export function isNavigationLinkActive(
    pathname: string,
    href: string
  ): boolean {
    const current =
      pathname.replace(/\/+$/, "") || "/";
  
    const target =
      href.replace(/\/+$/, "") || "/";
  
    if (current === target) {
      return true;
    }
  
    // Locale home pages must not appear active
    // when visitors browse other pages.
  
    if (
      target === "/en" ||
      target === "/fr" ||
      target === "/"
    ) {
      return false;
    }
  
    return current.startsWith(
      `${target}/`
    );
  }
  
  export function isNavigationGroupActive(
    pathname: string,
    item: NavigationItem
  ): boolean {
    return item.links.some((link) =>
      isNavigationLinkActive(
        pathname,
        link.href
      )
    );
  }
  