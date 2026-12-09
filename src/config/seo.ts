
import type {
    LocalizedText,
  } from "./locales";
  
  import { SITE_CONFIG } from "./site";
  
  /* =========================================================
     ELF–PROSPECTA–SAS
     Central search engine optimization
     ========================================================= */
  
  export const SEO_CONFIG = {
    siteUrl: SITE_CONFIG.url,
  
    siteName: SITE_CONFIG.name,
  
    organizationName: SITE_CONFIG.legalName,
  
    defaultDescription:
      SITE_CONFIG.description,
  
    titleSeparator: "|",
  
    defaultSocialImage:
      SITE_CONFIG.brand.socialShare,
  
    publisher: SITE_CONFIG.name,
  
    author: SITE_CONFIG.name,
  
    twitterCard:
      "summary_large_image",
  
    defaultKeywords: {
      en: [
        "ELF PROSPECTA SAS",
        "ELF PROSPECTA Cameroon",
        "investment holding company",
        "investment holding Africa",
        "asset management Cameroon",
        "asset management Africa",
        "strategic advisory Cameroon",
        "strategic investment advisory",
        "African investment opportunities",
        "enterprise development Africa",
        "productive assets investment",
        "sustainable investment Africa",
        "real estate development Cameroon",
        "strategic business partnerships",
        "investment opportunities Cameroon",
      ],
  
      fr: [
        "ELF PROSPECTA SAS",
        "ELF PROSPECTA Cameroun",
        "holding d'investissement",
        "holding d'investissement Afrique",
        "gestion d'actifs Cameroun",
        "gestion d'actifs Afrique",
        "conseil stratégique Cameroun",
        "conseil en investissement",
        "opportunités d'investissement Afrique",
        "développement des entreprises",
        "investissement durable Afrique",
        "développement immobilier Cameroun",
        "partenariats stratégiques",
        "opportunités d'investissement Cameroun",
      ],
    },
  
    robots: {
      disallowedPaths: [
        "/api/",
      ],
    },
  } as const;
  
  export const SEO_LABELS = {
    homeTitle: {
      en: "Investment Holding, Asset Management & Strategic Advisory",
  
      fr: "Holding d'investissement, gestion d'actifs et conseil stratégique",
    },
  
    notFoundTitle: {
      en: "Page Not Found",
      fr: "Page introuvable",
    },
  
    notFoundDescription: {
      en: "The requested page could not be found.",
  
      fr: "La page demandée est introuvable.",
    },
  } as const satisfies Record<
    string,
    LocalizedText
  >;
  