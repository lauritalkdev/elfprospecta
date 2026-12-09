
import type {
    Locale,
    LocalizedText,
  } from "./locales";
  
  /* =========================================================
     ELF–PROSPECTA–SAS
     Central communication configuration
     ========================================================= */
  
  function normalizePhone(
    value: string | undefined
  ): string {
    const digits = (value ?? "").replace(
      /\D/g,
      ""
    );
  
    return /^\d{8,15}$/.test(digits)
      ? `+${digits}`
      : "";
  }
  
  function normalizeSocialUrl(
    value: string | undefined
  ): string {
    if (!value?.trim()) {
      return "";
    }
  
    try {
      const url = new URL(value.trim());
  
      return url.protocol === "https:"
        ? url.toString()
        : "";
    } catch {
      return "";
    }
  }
  
  export const CONTACT_CONFIG = {
    email: {
      primary: "contact@elfprospecta.com",
  
      newsletter: "newsletter@elfprospecta.com",
  
      replyTo: "contact@elfprospecta.com",
    },
  
    address: {
      en: [
        "Buea City, Fako Division",
        "South-West Region",
        "Cameroon, Africa",
      ],
  
      fr: [
        "Ville de Buea, département du Fako",
        "Région du Sud-Ouest",
        "Cameroun, Afrique",
      ],
    },
  
    phone: {
      primary: normalizePhone(
        process.env.NEXT_PUBLIC_COMPANY_PHONE
      ),
  
      secondary: normalizePhone(
        process.env.NEXT_PUBLIC_COMPANY_PHONE_SECONDARY
      ),
    },
  
    whatsapp: {
      number: normalizePhone(
        process.env.NEXT_PUBLIC_FOUNDER_WHATSAPP
      ),
  
      message: {
        en: "Hello, I am contacting you through the ELF–PROSPECTA–SAS website. I would like to learn more about your company and opportunities.",
  
        fr: "Bonjour, je vous contacte depuis le site web d'ELF–PROSPECTA–SAS. Je souhaite en savoir plus sur votre entreprise et vos opportunités.",
      },
    },
  
    social: {
      linkedin: normalizeSocialUrl(
        process.env.NEXT_PUBLIC_LINKEDIN_URL
      ),
  
      facebook: normalizeSocialUrl(
        process.env.NEXT_PUBLIC_FACEBOOK_URL
      ),
  
      instagram: normalizeSocialUrl(
        process.env.NEXT_PUBLIC_INSTAGRAM_URL
      ),
  
      x: normalizeSocialUrl(
        process.env.NEXT_PUBLIC_X_URL
      ),
    },
  } as const;
  
  export const CONTACT_LABELS = {
    heading: {
      en: "Contact Us",
      fr: "Contactez-nous",
    },
  
    email: {
      en: "Email",
      fr: "E-mail",
    },
  
    telephone: {
      en: "Telephone",
      fr: "Téléphone",
    },
  
    address: {
      en: "Address",
      fr: "Adresse",
    },
  
    whatsapp: {
      en: "Chat on WhatsApp",
      fr: "Discuter sur WhatsApp",
    },
  
    socialHeading: {
      en: "Follow Our Journey",
      fr: "Suivez notre parcours",
    },
  
    newsletterHeading: {
      en: "Stay Up to Date",
      fr: "Restez informé",
    },
  
    newsletterDescription: {
      en: "Sign up to hear our latest news.",
  
      fr: "Inscrivez-vous pour recevoir nos dernières actualités.",
    },
  
    firstName: {
      en: "First Name",
      fr: "Prénom",
    },
  
    lastName: {
      en: "Last Name",
      fr: "Nom",
    },
  
    emailAddress: {
      en: "Email Address",
      fr: "Adresse e-mail",
    },
  
    subscribe: {
      en: "Subscribe",
      fr: "S'abonner",
    },
  
    startConversation: {
      en: "Start a Conversation",
      fr: "Entamons une conversation",
    },
  } as const satisfies Record<
    string,
    LocalizedText
  >;
  
  export type SocialPlatform =
    keyof typeof CONTACT_CONFIG.social;
  
  export interface SocialLink {
    platform: SocialPlatform;
    label: string;
    href: string;
  }
  
  const SOCIAL_NAMES: Record<
    SocialPlatform,
    string
  > = {
    linkedin: "LinkedIn",
    facebook: "Facebook",
    instagram: "Instagram",
    x: "X (Twitter)",
  };
  
  export function getSocialLinks(): SocialLink[] {
    const platforms = Object.keys(
      CONTACT_CONFIG.social
    ) as SocialPlatform[];
  
    return platforms.flatMap((platform) => {
      const href =
        CONTACT_CONFIG.social[platform];
  
      if (!href) {
        return [];
      }
  
      return [
        {
          platform,
          label: SOCIAL_NAMES[platform],
          href,
        },
      ];
    });
  }
  
  export function getContactPhones(): string[] {
    return Array.from(
      new Set(
        [
          CONTACT_CONFIG.phone.primary,
          CONTACT_CONFIG.phone.secondary,
        ].filter(Boolean)
      )
    );
  }
  
  export function getWhatsAppLink(
    locale: Locale,
    customMessage?: string
  ): string | null {
    const number =
      CONTACT_CONFIG.whatsapp.number.replace(
        /\D/g,
        ""
      );
  
    if (!number) {
      return null;
    }
  
    const message =
      customMessage?.trim() ||
      CONTACT_CONFIG.whatsapp.message[locale];
  
    return `https://wa.me/${number}?text=${encodeURIComponent(
      message
    )}`;
  }
  
  export function getEmailLink(
    subject?: string
  ): string {
    const email = CONTACT_CONFIG.email.primary;
  
    if (!subject?.trim()) {
      return `mailto:${email}`;
    }
  
    return `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}`;
  }
  
  export function getTelephoneLink(
    phone: string
  ): string {
    return `tel:${phone.replace(
      /[^\d+]/g,
      ""
    )}`;
  }
  