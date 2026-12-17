
import type { Locale } from "@/config/locales";
import type { RouteId } from "@/config/routes";

import type {
  PageContent,
  ContentSection,
} from "@/types/content";

/* =========================================================
   ELF-PROSPECTA-SAS
   Bilingual Resource Centre and Document Library
   ========================================================= */

type Bilingual = readonly [string, string];

type ResourceDocumentId =
  NonNullable<PageContent["documents"]>[number];

type ResourceDocumentIds = readonly [
  ResourceDocumentId,
  ResourceDocumentId,
  ResourceDocumentId,
];

interface ResourceDefinition {
  id: string;
  title: Bilingual;
  description: Bilingual;
  topics: readonly Bilingual[];
  relatedRoute: RouteId;
}

/* =========================================================
   CORPORATE DOCUMENT DEFINITIONS
   ========================================================= */

const RESOURCES: readonly ResourceDefinition[] = [
  {
    id: "business-conduct-and-ethics",

    title: [
      "Code of Business Conduct & Ethics",
      "Code de conduite des affaires et d'éthique",
    ],

    description: [
      "Our ethical principles and professional standards guide responsible conduct, decision-making, business relationships and capital stewardship.",
      "Nos principes éthiques et normes professionnelles orientent la conduite responsable, la prise de décision, les relations commerciales et la gestion du capital.",
    ],

    topics: [
      ["Integrity and accountability", "Intégrité et responsabilité"],
      ["Conflicts of interest", "Conflits d'intérêts"],
      ["Anti-bribery and anti-corruption", "Lutte contre la corruption"],
      ["Confidentiality and data protection", "Confidentialité et protection des données"],
      ["Responsible artificial intelligence", "Intelligence artificielle responsable"],
      ["Speaking up and non-retaliation", "Signalement et protection contre les représailles"],
    ],

    relatedRoute: "businessEthics",
  },

  {
    id: "responsible-investment-policy",

    title: [
      "Responsible Investment Policy",
      "Politique d'investissement responsable",
    ],

    description: [
      "Our framework for integrating financial, environmental, social, governance, risk and sustainability considerations into relevant investment decisions.",
      "Notre cadre d'intégration des considérations financières, environnementales, sociales, de gouvernance, de risque et de durabilité dans les décisions d'investissement pertinentes.",
    ],

    topics: [
      ["Responsible capital allocation", "Allocation responsable du capital"],
      ["Investment principles and approaches", "Principes et approches d'investissement"],
      ["ESG integration", "Intégration des critères ESG"],
      ["Due diligence", "Diligence raisonnable"],
      ["Active ownership and engagement", "Gestion active et engagement"],
      ["Impact measurement and reporting", "Mesure de l'impact et reporting"],
    ],

    relatedRoute: "responsibleInvestment",
  },

  {
    id: "risk-management-framework",

    title: [
      "Risk Management Framework",
      "Cadre de gestion des risques",
    ],

    description: [
      "A structured approach to identifying, assessing, prioritizing, mitigating, monitoring and reporting material risks across investments, projects and operations.",
      "Une approche structurée pour identifier, évaluer, prioriser, atténuer, suivre et communiquer les risques significatifs liés aux investissements, projets et opérations.",
    ],

    topics: [
      ["Risk governance and accountability", "Gouvernance des risques et responsabilité"],
      ["Risk identification and assessment", "Identification et évaluation des risques"],
      ["Principal risk categories", "Principales catégories de risques"],
      ["Risk mitigation and controls", "Atténuation des risques et contrôles"],
      ["Monitoring and escalation", "Suivi et remontée des risques"],
      ["Resilience and continuous improvement", "Résilience et amélioration continue"],
    ],

    relatedRoute: "riskManagement",
  },
];

/* =========================================================
   BILINGUAL RESOURCE CENTRE BUILDER
   ========================================================= */

export function buildResourcesContent(
  locale: Locale,
  documentIds: ResourceDocumentIds
): PageContent {
  const t = (
    en: string,
    fr: string
  ): string => locale === "en" ? en : fr;

  const local = (
    text: Bilingual
  ): string => t(...text);

  const translate = (
    entries: readonly Bilingual[]
  ): string[] => entries.map(local);

  const title = t(
    "Resource Centre",
    "Centre de ressources"
  );

  const description = t(
    "Explore corporate governance documents, responsible investment policies, ethical standards and risk management resources from ELF–PROSPECTA–SAS.",
    "Découvrez les documents de gouvernance, les politiques d'investissement responsable, les normes éthiques et les ressources de gestion des risques d'ELF–PROSPECTA–SAS."
  );

  const resourceSections: ContentSection[] =
    RESOURCES.map((resource, index) => ({
      id: resource.id,

      eyebrow: `${t(
        "Corporate Document",
        "Document institutionnel"
      )} ${String(index + 1).padStart(2, "0")}`,

      title: local(resource.title),

      introduction: local(
        resource.description
      ),

      paragraphs: [
        t(
          "Document format: PDF. Original document language: English.",
          "Format du document : PDF. Langue du document original : anglais."
        ),

        ...(index === 1
          ? [
              t(
                "Version 1.0 — Stated effective date: January 1, 2027.",
                "Version 1.0 — Date d'entrée en vigueur indiquée : 1er janvier 2027."
              ),
            ]
          : []),
      ],

      bullets: translate(
        resource.topics
      ),

      documents: [
        documentIds[index],
      ],

      layout: "text",

      theme:
        index % 2 === 0
          ? "light"
          : "soft",

      cta: {
        primary: {
          routeId: resource.relatedRoute,

          label: t(
            "Read the Framework Overview",
            "Lire la présentation du cadre"
          ),
        },
      },
    }));

  const sections: ContentSection[] = [
    {
      id: "resource-centre-overview",

      title: t(
        "Transparency. Accountability. Responsible Engagement.",
        "Transparence. Responsabilité. Engagement responsable."
      ),

      paragraphs: translate([
        [
          "Our Resource Centre brings together information and corporate documents relating to governance, responsible investment, risk management and ethical business conduct.",
          "Notre centre de ressources rassemble des informations et documents institutionnels relatifs à la gouvernance, à l'investissement responsable, à la gestion des risques et à la conduite éthique des affaires.",
        ],
        [
          "We seek to help investors, partners, clients and other stakeholders better understand the principles and frameworks guiding our activities.",
          "Nous cherchons à aider les investisseurs, partenaires, clients et autres parties prenantes à mieux comprendre les principes et cadres guidant nos activités.",
        ],
      ]),

      layout: "text",
      theme: "light",
    },

    ...resourceSections,

    {
      id: "document-language-and-availability",

      title: t(
        "Document Language & Availability",
        "Langue et disponibilité des documents"
      ),

      paragraphs: translate([
        [
          "The website provides English and French summaries. Downloadable documents are identified by their original language.",
          "Le site fournit des résumés en anglais et en français. Les documents téléchargeables sont identifiés par leur langue originale.",
        ],
        [
          "Documents may be updated as the company's activities, governance arrangements and applicable requirements evolve.",
          "Les documents peuvent être actualisés en fonction de l'évolution des activités, des dispositifs de gouvernance et des exigences applicables à l'entreprise.",
        ],
        [
          "Where a document is not available for download, please consult its corresponding website overview.",
          "Lorsqu'un document n'est pas disponible au téléchargement, veuillez consulter sa présentation correspondante sur le site.",
        ],
      ]),

      layout: "text",
      theme: "soft",
    },

    {
      id: "important-information",

      title: t(
        "Important Information",
        "Informations importantes"
      ),

      paragraphs: translate([
        [
          "These resources are provided for informational purposes and do not constitute an offer of securities, investment advice or a guarantee of investment performance.",
          "Ces ressources sont fournies à titre informatif et ne constituent ni une offre de titres, ni des conseils en investissement, ni une garantie de performance des investissements.",
        ],
        [
          "Individual investments and transactions remain subject to appropriate assessment, approvals, applicable requirements and definitive documentation.",
          "Les investissements et transactions individuels restent soumis à une évaluation appropriée, aux approbations, aux exigences applicables et à la documentation définitive.",
        ],
      ]),

      layout: "text",
      theme: "light",

      cta: {
        primary: {
          routeId: "investmentDisclaimer",

          label: t(
            "Investment Disclaimer",
            "Avertissement relatif aux investissements"
          ),
        },
      },
    },

    {
      id: "further-information",

      title: t(
        "Need Further Information?",
        "Besoin d'informations complémentaires ?"
      ),

      paragraphs: [
        t(
          "Contact ELF–PROSPECTA–SAS for appropriate corporate information, governance enquiries or strategic partnership discussions.",
          "Contactez ELF–PROSPECTA–SAS pour obtenir des informations institutionnelles appropriées, poser des questions sur la gouvernance ou discuter de partenariats stratégiques."
        ),
      ],

      layout: "cta",
      theme: "dark",

      cta: {
        primary: {
          routeId: "contact",

          label: t(
            "Contact Us",
            "Contactez-nous"
          ),
        },

        secondary: {
          routeId: "governance",

          label: t(
            "Explore Our Governance",
            "Découvrir notre gouvernance"
          ),
        },
      },
    },
  ];

  /* =======================================================
     COMPLETE RESOURCE CENTRE PAGE
     ======================================================= */

  return {
    routeId: "resources",

    locale,

    status: "published",

    template: "corporate",

    title,

    description,

    seo: {
      title: t(
        "Resource Centre — Corporate Policies & Documents",
        "Centre de ressources — Politiques et documents institutionnels"
      ),

      description,

      indexable: true,

      keywords: translate([
        ["Corporate documents", "Documents institutionnels"],
        ["Corporate governance", "Gouvernance d'entreprise"],
        ["Responsible investment policy", "Politique d'investissement responsable"],
        ["Risk management framework", "Cadre de gestion des risques"],
        ["Business conduct and ethics", "Conduite des affaires et éthique"],
        ["ELF PROSPECTA SAS", "ELF PROSPECTA SAS"],
      ]),
    },

    hero: {
      title,

      eyebrow: t(
        "Corporate Information & Resources",
        "Informations et ressources institutionnelles"
      ),

      description,

      image: {
        src: "/images/home/strategic-partnerships.webp",

        alt: t(
          "Illustrative professional and institutional collaboration.",
          "Illustration de la collaboration professionnelle et institutionnelle."
        ),

        aspect: "landscape",

        position: "center",
      },
    },

    sections,

    relatedPages: [
      "governance",
      "governancePolicies",
      "businessEthics",
      "riskManagement",
      "responsibleInvestment",
      "investorRelations",
      "contact",
    ],

    searchTerms: translate([
      ["Resource Centre", "Centre de ressources"],
      ["PDF documents", "Documents PDF"],
      ["Policy downloads", "Téléchargement des politiques"],
      ["Business ethics", "Éthique des affaires"],
      ["Responsible investment", "Investissement responsable"],
      ["Risk management", "Gestion des risques"],
    ]),

    searchable: true,

    aiAccessible: true,

    sourceReferences: [
      "DOWNLOAD CODE OF BUSINESS CONDUCT & ETHICS.docx",
      "DOWNLOAD RESPONSIBLE INVESTMENT POLICY.docx",
      "DOWNLOAD  RISK MANAGEMENT FRAMEWORK.docx",
      "CORPORATE GOVERNANCE.docx",
    ],
  };
}
