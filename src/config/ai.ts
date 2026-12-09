
import type {
    LocalizedText,
  } from "./locales";
  
  import { SITE_CONFIG } from "./site";
  
  /* =========================================================
     ELF–PROSPECTA–SAS
     Website assistant configuration
     ========================================================= */
  
  export const AI_CONFIG = {
    name: `${SITE_CONFIG.shortName} Assistant`,
  
    provider: "gemini",
  
    allowedScope: [
      "Company information",
      "Corporate history",
      "Company services",
      "Investment strategy",
      "Investment opportunities",
      "Asset management",
      "Strategic advisory",
      "Enterprise development",
      "Published projects",
      "Corporate governance",
      "Sustainability and impact",
      "Strategic partnerships",
      "Investor relations",
      "Website navigation",
      "Official contact information",
      "Published corporate policies",
    ],
  
    prohibitedScope: [
      "Personalized investment advice",
      "Guaranteed investment returns",
      "Unpublished company information",
      "Unverified financial claims",
      "Confidential company information",
      "Private investor information",
      "Unrelated general-purpose assistance",
    ],
  
    requireSourceLinks: true,
  
    allowExternalBrowsing: false,
  
    allowPaidFallback: false,
  } as const;
  
  export const AI_LABELS = {
    title: {
      en: "ELF–PROSPECTA Assistant",
      fr: "Assistant ELF–PROSPECTA",
    },
  
    subtitle: {
      en: "Your guide to our company and opportunities.",
  
      fr: "Votre guide de notre entreprise et de nos opportunités.",
    },
  
    welcome: {
      en: "Welcome to ELF–PROSPECTA–SAS. How may I assist you in learning about our company, services, investment approach or partnership opportunities?",
  
      fr: "Bienvenue chez ELF–PROSPECTA–SAS. Comment puis-je vous aider à découvrir notre entreprise, nos services, notre approche d'investissement ou nos opportunités de partenariat ?",
    },
  
    placeholder: {
      en: "Ask about ELF–PROSPECTA–SAS...",
  
      fr: "Posez une question sur ELF–PROSPECTA–SAS...",
    },
  
    outOfScope: {
      en: "I am designed to assist with information about ELF–PROSPECTA–SAS, its services, investment approach and published opportunities. Please ask a question related to the company.",
  
      fr: "Je suis conçu pour fournir des informations sur ELF–PROSPECTA–SAS, ses services, son approche d'investissement et ses opportunités publiées. Veuillez poser une question concernant l'entreprise.",
    },
  
    noInformation: {
      en: "I could not find sufficient information in the published website content to answer your question. Please contact the company for further assistance.",
  
      fr: "Je n'ai pas trouvé suffisamment d'informations dans le contenu publié du site pour répondre à votre question. Veuillez contacter l'entreprise pour obtenir davantage d'informations.",
    },
  
    unavailable: {
      en: "The assistant is temporarily unavailable. You can still explore our website or use the contact page.",
  
      fr: "L'assistant est temporairement indisponible. Vous pouvez toujours explorer notre site ou utiliser la page de contact.",
    },
  
    disclaimer: {
      en: "This assistant provides general corporate information, not personalized investment advice.",
  
      fr: "Cet assistant fournit des informations générales sur l'entreprise et non des conseils d'investissement personnalisés.",
    },
  
    privacyNotice: {
      en: "Do not enter personal, financial, sensitive or confidential information.",
  
      fr: "Ne saisissez aucune information personnelle, financière, sensible ou confidentielle.",
    },
  
    sources: {
      en: "Relevant website pages",
      fr: "Pages pertinentes du site",
    },
  
    send: {
      en: "Send message",
      fr: "Envoyer le message",
    },
  
    close: {
      en: "Close assistant",
      fr: "Fermer l'assistant",
    },
  
    open: {
      en: "Open website assistant",
      fr: "Ouvrir l'assistant du site",
    },
  
    reset: {
      en: "Start a new conversation",
      fr: "Commencer une nouvelle conversation",
    },
  } as const satisfies Record<
    string,
    LocalizedText
  >;
  
  export const AI_SUGGESTED_QUESTIONS = {
    en: [
      "What does ELF–PROSPECTA–SAS do?",
      "What are your investment priorities?",
      "How can I become a strategic partner?",
      "Tell me about your flagship project.",
      "How can I contact the company?",
    ],
  
    fr: [
      "Quelles sont les activités d'ELF–PROSPECTA–SAS ?",
      "Quelles sont vos priorités d'investissement ?",
      "Comment devenir partenaire stratégique ?",
      "Parlez-moi de votre projet phare.",
      "Comment contacter l'entreprise ?",
    ],
  } as const;
  