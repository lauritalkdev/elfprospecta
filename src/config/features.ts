
/* =========================================================
   ELF–PROSPECTA–SAS
   Central feature configuration
   ========================================================= */

   export const FEATURE_CONFIG = {
    websiteSearch: {
      enabled: true,
      minimumQueryLength: 2,
      maximumQueryLength: 120,
      maximumResults: 10,
    },
  
    contact: {
      enabled: true,
      endpoint: "/api/contact",
  
      limits: {
        name: 120,
        email: 254,
        phone: 30,
        organization: 150,
        subject: 180,
        message: 3000,
        minimumMessage: 10,
        requestBytes: 16384,
      },
    },
  
    newsletter: {
      enabled: true,
      endpoint: "/api/newsletter",
  
      limits: {
        firstName: 80,
        lastName: 80,
        email: 254,
        requestBytes: 8192,
      },
  
      doubleOptIn: true,
    },
  
    whatsapp: {
      enabled: true,
      position: "bottom-left",
    },
  
    assistant: {
      enabled: true,
      endpoint: "/api/chat",
  
      defaultMode: "local",
  
      limits: {
        messageLength: 500,
        historyMessages: 6,
        contextPages: 5,
        contextCharacters: 12000,
        outputTokens: 400,
        requestBytes: 16384,
      },
  
      externalWebSearch: false,
  
      allowFileUploads: false,
  
      storeConversations: false,
  
      allowPaidFallback: false,
    },
  
    security: {
      requireTurnstileForContact: true,
  
      requireTurnstileForNewsletter: true,
  
      requireTurnstileForGenerativeAI: true,
  
      providerTimeoutMs: 10000,
  
      turnstileTokenLength: 2048,
    },
  
    hosting: {
      staticContentFirst: true,
  
      useExternalDatabase: false,
  
      useExternalObjectStorage: false,
  
      usePaidImageOptimization: false,
    },
  } as const;
  
  export type AssistantMode =
    | "local"
    | "gemini";
  
  export type CommunicationFeature =
    | "contact"
    | "newsletter"
    | "gemini";
  