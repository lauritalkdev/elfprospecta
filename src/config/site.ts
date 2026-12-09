
/* =========================================================
   ELF–PROSPECTA–SAS
   Central website and company configuration
   ========================================================= */

   import type { LocalizedText } from "./locales";

   export const SITE_CONFIG = {
     name: "ELF–PROSPECTA–SAS",
   
     shortName: "ELF–PROSPECTA",
   
     legalName: "ELF–PROSPECTA–SAS",
   
     domain: "elfprospecta.com",
   
     url: "https://www.elfprospecta.com",
   
     tagline: {
       en: "Unlocking Opportunities. Building Sustainable Assets. Creating Lasting Value.",
   
       fr: "Libérer les opportunités. Bâtir des actifs durables. Créer une valeur pérenne.",
     },
   
     brandStatement: {
       en: "Invest. Develop. Create Value.",
   
       fr: "Investir. Développer. Créer de la valeur.",
     },
   
     positioning: {
       en: "African Roots. International Reach.",
   
       fr: "Des racines africaines. Une portée internationale.",
     },
   
     descriptor: {
       en: "Investment Holding, Asset Management & Strategic Advisory",
   
       fr: "Holding d'investissement, gestion d'actifs et conseil stratégique",
     },
   
     description: {
       en: "ELF–PROSPECTA–SAS is an investment holding, asset management and strategic advisory company focused on productive assets, enterprise development, strategic partnerships and sustainable value creation.",
   
       fr: "ELF–PROSPECTA–SAS est une société holding d'investissement, de gestion d'actifs et de conseil stratégique axée sur les actifs productifs, le développement des entreprises, les partenariats stratégiques et la création de valeur durable.",
     },
   
     location: {
       city: "Buea",
       division: "Fako",
   
       region: {
         en: "South-West Region",
         fr: "Région du Sud-Ouest",
       },
   
       country: {
         en: "Cameroon",
         fr: "Cameroun",
       },
   
       continent: {
         en: "Africa",
         fr: "Afrique",
       },
   
       countryCode: "CM",
     },
   
     brand: {
       logoPrimary: "/images/brand/logo-primary.png",
   
       logoWhite: "/images/brand/logo-white.png",
   
       logoDark: "/images/brand/logo-dark.png",
   
       logoSymbol: "/images/brand/logo-symbol.png",
   
       socialShare: "/images/brand/social-share.webp",
   
       logoAlt: {
         en: "ELF–PROSPECTA–SAS official logo",
   
         fr: "Logo officiel d'ELF–PROSPECTA–SAS",
       },
   
       colors: {
         navy: "#102A43",
         deepNavy: "#071C30",
         gold: "#C5A059",
         lightGold: "#E4C98F",
         darkGold: "#8A6527",
         green: "#164D37",
         ivory: "#F7F5EF",
         white: "#FFFFFF",
         charcoal: "#253443",
       },
     },
   
     developer: {
       name: "Luminix",
       url: "https://www.luminix.space",
     },
   } as const;
   
   export const COMMON_LABELS = {
     menu: {
       en: "Menu",
       fr: "Menu",
     },
   
     openMenu: {
       en: "Open navigation menu",
       fr: "Ouvrir le menu de navigation",
     },
   
     closeMenu: {
       en: "Close navigation menu",
       fr: "Fermer le menu de navigation",
     },
   
     mainNavigation: {
       en: "Main navigation",
       fr: "Navigation principale",
     },
   
     mobileNavigation: {
       en: "Mobile navigation",
       fr: "Navigation mobile",
     },
   
     languageSelection: {
       en: "Select language",
       fr: "Choisir la langue",
     },
   
     partnerWithUs: {
       en: "Partner With Us",
       fr: "Devenez notre partenaire",
     },
   
     contactUs: {
       en: "Contact Us",
       fr: "Contactez-nous",
     },
   
     learnMore: {
       en: "Learn More",
       fr: "En savoir plus",
     },
   
     readMore: {
       en: "Read More",
       fr: "Lire la suite",
     },
   
     exploreOpportunities: {
       en: "Explore Opportunities",
       fr: "Découvrez les opportunités",
     },
   
     download: {
       en: "Download",
       fr: "Télécharger",
     },
   
     backToTop: {
       en: "Back to top",
       fr: "Retour en haut",
     },
   
     skipToContent: {
       en: "Skip to main content",
       fr: "Aller au contenu principal",
     },
   
     allRightsReserved: {
       en: "All rights reserved.",
       fr: "Tous droits réservés.",
     },
   
     search: {
       en: "Search",
       fr: "Rechercher",
     },
   
     close: {
       en: "Close",
       fr: "Fermer",
     },
   
     loading: {
       en: "Loading...",
       fr: "Chargement...",
     },
   
     home: {
       en: "Home",
       fr: "Accueil",
     },
   
     overview: {
       en: "Overview",
       fr: "Vue d'ensemble",
     },
   
     onThisPage: {
       en: "On this page",
       fr: "Sur cette page",
     },
   
     developedBy: {
       en: "Designed and developed by",
       fr: "Conçu et développé par",
     },
   } as const satisfies Record<string, LocalizedText>;
   
   export type CommonLabelKey =
     keyof typeof COMMON_LABELS;
   