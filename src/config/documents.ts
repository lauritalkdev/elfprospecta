
import type {
    Locale,
    LocalizedText,
  } from "./locales";
  
  import type { RouteId } from "./routes";
  
  /* =========================================================
     ELF–PROSPECTA–SAS
     Downloadable document registry
     ========================================================= */
  
  export type DocumentCategory =
    | "governance"
    | "investment"
    | "risk"
    | "corporate"
    | "legal"
    | "publications";
  
  export interface DocumentDefinition {
    readonly title: LocalizedText;
  
    readonly description: LocalizedText;
  
    readonly category: DocumentCategory;
  
    readonly files: Readonly<
      Partial<Record<Locale, string>>
    >;
  
    readonly relatedRoutes:
      readonly RouteId[];
  
    readonly version?: string;
  
    readonly effectiveDate?: string;
  }
  
  export const DOCUMENTS = {
    /* 01 — Business conduct and ethics */
  
    codeOfConduct: {
      title: {
        en: "Code of Business Conduct & Ethics",
  
        fr: "Code de conduite des affaires et d'éthique",
      },
  
      description: {
        en: "The principles and standards guiding ethical business conduct, integrity, accountability and responsible decision-making.",
  
        fr: "Les principes et normes qui guident la conduite éthique des affaires, l'intégrité, la responsabilité et la prise de décision responsable.",
      },
  
      category: "governance",
  
      files: {
        en: "/documents/code-of-business-conduct-and-ethics.pdf",
  
        fr: "/documents/code-of-business-conduct-and-ethics-fr.pdf",
      },
  
      relatedRoutes: [
        "governance",
        "governancePolicies",
        "businessEthics",
        "resources",
      ],
    },
  
    /* 02 — Responsible investment policy */
  
    responsibleInvestment: {
      title: {
        en: "Responsible Investment Policy",
  
        fr: "Politique d'investissement responsable",
      },
  
      description: {
        en: "Our approach to integrating environmental, social, governance, risk and sustainability considerations into relevant investment decisions and ownership activities.",
  
        fr: "Notre approche d'intégration des considérations environnementales, sociales, de gouvernance, de risques et de durabilité dans les décisions d'investissement et les activités de détention d'actifs.",
      },
  
      category: "investment",
  
      version: "1.0",
  
      effectiveDate: "2027-01-01",
  
      files: {
        en: "/documents/responsible-investment-policy.pdf",
  
        fr: "/documents/responsible-investment-policy-fr.pdf",
      },
  
      relatedRoutes: [
        "investment",
        "responsibleInvestment",
        "governancePolicies",
        "resources",
      ],
    },
  
    /* 03 — Risk management framework */
  
    riskManagement: {
      title: {
        en: "Risk Management Framework",
  
        fr: "Cadre de gestion des risques",
      },
  
      description: {
        en: "Our structured approach to identifying, assessing, mitigating, monitoring and reporting material risks.",
  
        fr: "Notre approche structurée de l'identification, de l'évaluation, de l'atténuation, du suivi et du signalement des risques significatifs.",
      },
  
      category: "risk",
  
      files: {
        en: "/documents/risk-management-framework.pdf",
  
        fr: "/documents/risk-management-framework-fr.pdf",
      },
  
      relatedRoutes: [
        "governance",
        "governancePolicies",
        "riskManagement",
        "resources",
      ],
    },
  } as const satisfies Record<
    string,
    DocumentDefinition
  >;
  
  export type DocumentId =
    keyof typeof DOCUMENTS;
  
  export const DOCUMENT_IDS = Object.keys(
    DOCUMENTS
  ) as DocumentId[];
  
  export const DOCUMENT_LABELS = {
    heading: {
      en: "Documents & Resources",
      fr: "Documents et ressources",
    },
  
    download: {
      en: "Download PDF",
      fr: "Télécharger le PDF",
    },
  
    view: {
      en: "View PDF",
      fr: "Consulter le PDF",
    },
  
    unavailable: {
      en: "Document not yet available",
      fr: "Document pas encore disponible",
    },
  
    englishVersion: {
      en: "English version",
      fr: "Version anglaise",
    },
  
    frenchVersion: {
      en: "French version",
      fr: "Version française",
    },
  
    version: {
      en: "Version",
      fr: "Version",
    },
  
    effectiveDate: {
      en: "Effective date",
      fr: "Date d'entrée en vigueur",
    },
  
    pdf: {
      en: "PDF document",
      fr: "Document PDF",
    },
  
    newTab: {
      en: "Opens in a new tab",
      fr: "S'ouvre dans un nouvel onglet",
    },
  } as const satisfies Record<
    string,
    LocalizedText
  >;
  
  export const DOCUMENT_CATEGORY_LABELS:
    Record<DocumentCategory, LocalizedText> = {
      governance: {
        en: "Governance",
        fr: "Gouvernance",
      },
  
      investment: {
        en: "Investment",
        fr: "Investissement",
      },
  
      risk: {
        en: "Risk Management",
        fr: "Gestion des risques",
      },
  
      corporate: {
        en: "Corporate Information",
        fr: "Informations sur l'entreprise",
      },
  
      legal: {
        en: "Legal",
        fr: "Mentions légales",
      },
  
      publications: {
        en: "Publications",
        fr: "Publications",
      },
    };
  
  export function getDocument(
    id: DocumentId
  ): DocumentDefinition {
    return DOCUMENTS[id];
  }
  
  export function getDocumentsByCategory(
    category: DocumentCategory
  ): DocumentId[] {
    return DOCUMENT_IDS.filter(
      (id) =>
        getDocument(id).category === category
    );
  }
  
  export function getDocumentsForRoute(
    routeId: RouteId
  ): DocumentId[] {
    return DOCUMENT_IDS.filter(
      (id) =>
        getDocument(id)
          .relatedRoutes
          .includes(routeId)
    );
  }
  
  export function getDocumentPath(
    id: DocumentId,
    locale: Locale
  ): string | null {
    return getDocument(id).files[locale] ?? null;
  }
  
  export function formatDocumentDate(
    date: string,
    locale: Locale
  ): string {
    const parsedDate = new Date(
      `${date}T00:00:00Z`
    );
  
    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }
  
    return new Intl.DateTimeFormat(
      locale === "fr" ? "fr-FR" : "en-GB",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }
    ).format(parsedDate);
  }
  