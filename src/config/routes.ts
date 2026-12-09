
import {
    localizePath,
    type Locale,
    type LocalizedText,
    type SitePath,
  } from "./locales";
  
  /* =========================================================
     ELF–PROSPECTA–SAS
     Master website route registry
     ========================================================= */
  
  export type NavigationGroup =
    | "home"
    | "about"
    | "services"
    | "investment"
    | "opportunities"
    | "impact"
    | "governance"
    | "partnerships"
    | "insights"
    | "investorRelations"
    | "contact"
    | "footer";
  
  export interface RouteDefinition {
    readonly path: SitePath;
    readonly group: NavigationGroup;
    readonly label: LocalizedText;
  }
  
  function defineRoute(
    path: SitePath,
    group: NavigationGroup,
    en: string,
    fr: string
  ): RouteDefinition {
    return {
      path,
      group,
      label: { en, fr },
    };
  }
  
  export const ROUTES = {
    /* 01 — Home */
  
    home: defineRoute(
      "/",
      "home",
      "Home",
      "Accueil"
    ),
  
    /* 02 — About Us */
  
    about: defineRoute(
      "/about",
      "about",
      "About Us",
      "À propos"
    ),
  
    ourStory: defineRoute(
      "/about/our-story",
      "about",
      "Our Foundation & Story",
      "Nos origines et notre histoire"
    ),
  
    missionVisionValues: defineRoute(
      "/about/mission-vision-values",
      "about",
      "Mission, Vision & Values",
      "Mission, vision et valeurs"
    ),
  
    chairmansMessage: defineRoute(
      "/about/chairmans-message",
      "about",
      "Chairman's Message",
      "Message du Président"
    ),
  
    leadership: defineRoute(
      "/about/leadership",
      "about",
      "Leadership & Management",
      "Direction et management"
    ),
  
    team: defineRoute(
      "/about/team",
      "about",
      "Meet the Team",
      "Notre équipe"
    ),
  
    strengths: defineRoute(
      "/about/our-strengths",
      "about",
      "Our Strengths",
      "Nos atouts"
    ),
  
    /* 03 — What We Do */
  
    whatWeDo: defineRoute(
      "/what-we-do",
      "services",
      "What We Do",
      "Nos activités"
    ),
  
    investmentHolding: defineRoute(
      "/what-we-do/investment-holding",
      "services",
      "Investment Holding",
      "Holding d'investissement"
    ),
  
    assetManagement: defineRoute(
      "/what-we-do/asset-management",
      "services",
      "Asset Management",
      "Gestion d'actifs"
    ),
  
    strategicAdvisory: defineRoute(
      "/what-we-do/strategic-advisory",
      "services",
      "Strategic Advisory",
      "Conseil stratégique"
    ),
  
    developmentFocus: defineRoute(
      "/what-we-do/development",
      "services",
      "Development Focus",
      "Axes de développement"
    ),
  
    equipmentRental: defineRoute(
      "/what-we-do/equipment-rental",
      "services",
      "Equipment Rental & Contracting",
      "Location d'équipements et travaux"
    ),
  
    /* 04 — Investment */
  
    investment: defineRoute(
      "/investment",
      "investment",
      "Investment Strategy",
      "Stratégie d'investissement"
    ),
  
    investmentPhilosophy: defineRoute(
      "/investment/philosophy",
      "investment",
      "Investment Philosophy & Approaches",
      "Philosophie et approches d'investissement"
    ),
  
    investmentLens: defineRoute(
      "/investment/lens",
      "investment",
      "Our Investment Lens",
      "Notre cadre d'analyse des investissements"
    ),
  
    investmentCriteria: defineRoute(
      "/investment/criteria",
      "investment",
      "Investment Criteria",
      "Critères d'investissement"
    ),
  
    valueCreation: defineRoute(
      "/investment/value-creation",
      "investment",
      "Our Approach to Value Creation",
      "Notre approche de création de valeur"
    ),
  
    responsibleInvestment: defineRoute(
      "/investment/responsible-investment",
      "investment",
      "Responsible Investment",
      "Investissement responsable"
    ),
  
    /* 05 — Opportunities */
  
    focus: defineRoute(
      "/opportunities/focus",
      "opportunities",
      "Our Focus",
      "Nos axes prioritaires"
    ),
  
    sectors: defineRoute(
      "/opportunities/sectors",
      "opportunities",
      "Sector Focus",
      "Secteurs prioritaires"
    ),
  
    geographicalFocus: defineRoute(
      "/opportunities/geographical-focus",
      "opportunities",
      "Geographical Focus",
      "Zones géographiques prioritaires"
    ),
  
    opportunityPipeline: defineRoute(
      "/opportunities/pipeline",
      "opportunities",
      "Our Opportunity Pipeline",
      "Notre portefeuille d'opportunités"
    ),
  
    prospectaCapitol: defineRoute(
      "/opportunities/prospecta-capitol",
      "opportunities",
      "Prospecta-Capitol Plaza & Resort",
      "Prospecta-Capitol Plaza & Resort"
    ),
  
    africaOpportunity: defineRoute(
      "/opportunities/africa",
      "opportunities",
      "Africa: The Opportunity",
      "Afrique : terre d'opportunités"
    ),
  
    technology: defineRoute(
      "/opportunities/technology",
      "opportunities",
      "Technology & Digital Innovation",
      "Technologie et innovation numérique"
    ),
  
    enterpriseGrowth: defineRoute(
      "/opportunities/enterprise-growth",
      "opportunities",
      "Enterprise & SME Growth",
      "Croissance des entreprises et des PME"
    ),
  
    /* 06 — Impact */
  
    impact: defineRoute(
      "/impact",
      "impact",
      "Impact & Sustainability",
      "Impact et durabilité"
    ),
  
    impactPathways: defineRoute(
      "/impact/pathways",
      "impact",
      "Our Pathways to Impact",
      "Nos voies vers l'impact"
    ),
  
    sdgPriorities: defineRoute(
      "/impact/sdg-priorities",
      "impact",
      "SDG Impact Priorities",
      "Priorités liées aux ODD"
    ),
  
    valueAndImpact: defineRoute(
      "/impact/value-and-impact",
      "impact",
      "How We Create Impact",
      "Comment nous créons de l'impact"
    ),
  
    /* 07 — Governance */
  
    governance: defineRoute(
      "/governance",
      "governance",
      "Corporate Governance",
      "Gouvernance d'entreprise"
    ),
  
    governancePolicies: defineRoute(
      "/governance/policies",
      "governance",
      "Governance Policies",
      "Politiques de gouvernance"
    ),
  
    riskManagement: defineRoute(
      "/governance/risk-management",
      "governance",
      "Risk Management",
      "Gestion des risques"
    ),
  
    businessEthics: defineRoute(
      "/governance/ethics",
      "governance",
      "Business Conduct & Ethics",
      "Conduite des affaires et éthique"
    ),
  
    /* 08 — Partnerships */
  
    partnerships: defineRoute(
      "/partnerships",
      "partnerships",
      "Why Partner With Us",
      "Pourquoi devenir notre partenaire"
    ),
  
    whoWeServe: defineRoute(
      "/partnerships/who-we-serve",
      "partnerships",
      "Who We Serve",
      "À qui s'adressent nos services"
    ),
  
    submitOpportunity: defineRoute(
      "/partnerships/submit-opportunity",
      "partnerships",
      "Submit an Opportunity",
      "Soumettre une opportunité"
    ),
  
    /* 09 — Insights */
  
    insights: defineRoute(
      "/insights",
      "insights",
      "Investment Insights",
      "Perspectives d'investissement"
    ),
  
    publications: defineRoute(
      "/insights/publications",
      "insights",
      "News & Publications",
      "Actualités et publications"
    ),
  
    /* 10 — Investor Relations */
  
    investorRelations: defineRoute(
      "/investor-relations",
      "investorRelations",
      "Investor Relations",
      "Relations investisseurs"
    ),
  
    investorFaqs: defineRoute(
      "/investor-relations/faqs",
      "investorRelations",
      "Investor FAQs",
      "Questions fréquentes des investisseurs"
    ),
  
    /* 11 — Contact */
  
    contact: defineRoute(
      "/contact",
      "contact",
      "Contact Us",
      "Contactez-nous"
    ),
  
    /* 12 — Additional and legal pages */
  
    resources: defineRoute(
      "/resources",
      "footer",
      "Document & Resource Centre",
      "Centre de documentation et de ressources"
    ),
  
    careers: defineRoute(
      "/careers",
      "footer",
      "Careers",
      "Carrières"
    ),
  
    terms: defineRoute(
      "/legal/terms",
      "footer",
      "Terms & Conditions",
      "Conditions générales d'utilisation"
    ),
  
    privacy: defineRoute(
      "/legal/privacy",
      "footer",
      "Privacy Policy",
      "Politique de confidentialité"
    ),
  
    investmentDisclaimer: defineRoute(
      "/legal/investment-disclaimer",
      "footer",
      "Investment Disclaimer",
      "Avertissement relatif aux investissements"
    ),
  
    intellectualProperty: defineRoute(
      "/legal/intellectual-property",
      "footer",
      "Intellectual Property",
      "Propriété intellectuelle"
    ),
  
    fraudWarning: defineRoute(
      "/legal/fraud-warning",
      "footer",
      "Fraud & Impersonation Warning",
      "Avertissement contre la fraude et l'usurpation d'identité"
    ),
  } as const satisfies Record<
    string,
    RouteDefinition
  >;
  
  export type RouteId = keyof typeof ROUTES;
  
  export const ROUTE_IDS = Object.keys(
    ROUTES
  ) as RouteId[];
  
  export const ROUTE_COUNT = ROUTE_IDS.length;
  
  export function getRoute(
    id: RouteId
  ): RouteDefinition {
    return ROUTES[id];
  }
  
  export function getRouteLabel(
    id: RouteId,
    locale: Locale
  ): string {
    return ROUTES[id].label[locale];
  }
  
  export function getLocalizedRoute(
    id: RouteId,
    locale: Locale
  ): string {
    return localizePath(
      locale,
      ROUTES[id].path
    );
  }
  
  export function getRouteIdByPath(
    path: string
  ): RouteId | undefined {
    const normalizedPath =
      path.replace(/\/+$/, "") || "/";
  
    return ROUTE_IDS.find(
      (id) =>
        ROUTES[id].path === normalizedPath
    );
  }
  
  export function getRoutesByGroup(
    group: NavigationGroup
  ): RouteId[] {
    return ROUTE_IDS.filter(
      (id) => ROUTES[id].group === group
    );
  }
  
  export function getAllLocalizedRoutes(
    locale: Locale
  ) {
    return ROUTE_IDS.map((id) => ({
      id,
      path: ROUTES[id].path,
      href: getLocalizedRoute(id, locale),
      label: getRouteLabel(id, locale),
      group: ROUTES[id].group,
    }));
  }
  