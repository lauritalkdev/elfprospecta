
import type { Locale } from "@/config/locales";

import type {
  PageContent,
  ContentSection,
} from "@/types/content";

/* =========================================================
   ELF-PROSPECTA-SAS
   Bilingual opportunity pipeline

   Primary source:
   OUR OPPORTUNITY PIPELINE.docx
   ========================================================= */

type Bilingual = readonly [string, string];

interface PipelineStage {
  id: string;
  title: Bilingual;
  description: Bilingual;
}

/* =========================================================
   SIX OPPORTUNITY PIPELINE STAGES
   ========================================================= */

export const OPPORTUNITY_PIPELINE_STAGES:
  readonly PipelineStage[] = [
    {
      id: "exploring",

      title: [
        "Exploring",
        "Exploration",
      ],

      description: [
        "Identifying promising businesses, projects, assets, markets and investment themes with value-creation potential.",
        "Identifier les entreprises, projets, actifs, marchés et thèmes d'investissement prometteurs présentant un potentiel de création de valeur.",
      ],
    },

    {
      id: "assessing",

      title: [
        "Assessing",
        "Évaluation",
      ],

      description: [
        "Evaluating commercial viability, market demand, management, risk, governance, sustainability and growth potential.",
        "Évaluer la viabilité commerciale, la demande du marché, la gestion, les risques, la gouvernance, la durabilité et le potentiel de croissance.",
      ],
    },

    {
      id: "structuring",

      title: [
        "Structuring",
        "Structuration",
      ],

      description: [
        "Designing appropriate investment, financing, joint-venture, co-investment and strategic partnership structures.",
        "Concevoir des structures adaptées d'investissement, de financement, de coentreprise, de co-investissement et de partenariat stratégique.",
      ],
    },

    {
      id: "developing",

      title: [
        "Developing",
        "Développement",
      ],

      description: [
        "Strengthening credible opportunities through improved business plans, capital readiness, management capacity, governance and execution planning.",
        "Renforcer les opportunités crédibles grâce à l'amélioration des plans d'affaires, à la préparation au financement, aux capacités de gestion, à la gouvernance et à la planification de l'exécution.",
      ],
    },

    {
      id: "scaling",

      title: [
        "Scaling",
        "Changement d'échelle",
      ],

      description: [
        "Supporting opportunities where capital, strategy, capability or market access can accelerate growth and unlock greater value.",
        "Soutenir les opportunités pour lesquelles les capitaux, la stratégie, les capacités ou l'accès aux marchés peuvent accélérer la croissance et créer davantage de valeur.",
      ],
    },

    {
      id: "investing",

      title: [
        "Investing",
        "Investissement",
      ],

      description: [
        "Deploying capital where the opportunity is compelling, appropriately structured, governed and approved, followed by active engagement and value enhancement.",
        "Déployer des capitaux lorsque l'opportunité est pertinente, correctement structurée, gouvernée et approuvée, puis assurer un accompagnement actif et une amélioration de la valeur.",
      ],
    },
  ];

/* =========================================================
   BILINGUAL PAGE BUILDER
   ========================================================= */

export function buildPipelineContent(
  locale: Locale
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

  const sections: ContentSection[] = [

    /* =====================================================
       01 — PIPELINE OVERVIEW
       ===================================================== */

    {
      id: "pipeline-overview",

      eyebrow: t(
        "Our Opportunity Pipeline",
        "Notre portefeuille d'opportunités"
      ),

      title: t(
        "From Promising Opportunities to Investable Value",
        "Des opportunités prometteuses à la valeur investissable"
      ),

      paragraphs: translate([
        [
          "At ELF–PROSPECTA–SAS, we manage a disciplined, dynamic pipeline that moves promising opportunities toward investment, development, growth and sustainable value creation.",
          "Chez ELF–PROSPECTA–SAS, nous gérons un portefeuille d'opportunités dynamique et rigoureux qui fait progresser les opportunités prometteuses vers l'investissement, le développement, la croissance et la création de valeur durable.",
        ],
        [
          "Our pipeline connects opportunity identification with commercial assessment, investment structuring, development readiness and disciplined capital deployment.",
          "Notre processus relie l'identification des opportunités à l'évaluation commerciale, à la structuration des investissements, à la préparation au développement et au déploiement rigoureux des capitaux.",
        ],
      ]),

      layout: "text",

      theme: "light",
    },

    /* =====================================================
       02 — SIX PIPELINE STAGES
       ===================================================== */

    {
      id: "pipeline-stages",

      title: t(
        "Our Six Opportunity Pipeline Stages",
        "Les six étapes de notre portefeuille d'opportunités"
      ),

      items: OPPORTUNITY_PIPELINE_STAGES.map(
        (stage, index) => ({
          id: stage.id,

          value: String(index + 1)
            .padStart(2, "0"),

          title: local(stage.title),

          description: local(
            stage.description
          ),
        })
      ),

      layout: "cards",

      theme: "soft",
    },

    /* =====================================================
       03 — DYNAMIC PIPELINE
       ===================================================== */

    {
      id: "dynamic-pipeline",

      title: t(
        "A Dynamic Pipeline, Not a Checklist",
        "Un processus dynamique, et non une simple liste de contrôle"
      ),

      paragraphs: translate([
        [
          "Opportunities may advance, pause, be restructured, require further development or be declined.",
          "Les opportunités peuvent progresser, être mises en pause, être restructurées, nécessiter un développement supplémentaire ou être refusées.",
        ],
        [
          "Every stage requires evidence. Every investment must earn its place.",
          "Chaque étape exige des éléments probants. Chaque investissement doit justifier sa place.",
        ],
        [
          "We maintain disciplined evaluation while respecting confidentiality and ensuring a transparent approach to opportunity development.",
          "Nous maintenons une évaluation rigoureuse tout en respectant la confidentialité et en garantissant une approche transparente du développement des opportunités.",
        ],
      ]),

      items: [
        {
          id: "advance",

          title: t(
            "Advance",
            "Progression"
          ),
        },

        {
          id: "pause",

          title: t(
            "Pause",
            "Mise en pause"
          ),
        },

        {
          id: "restructure",

          title: t(
            "Restructure",
            "Restructuration"
          ),
        },

        {
          id: "further-development",

          title: t(
            "Further Development",
            "Développement supplémentaire"
          ),
        },

        {
          id: "decline",

          title: t(
            "Decline",
            "Refus"
          ),
        },
      ],

      layout: "cards",

      theme: "light",

      cta: {
        primary: {
          routeId: "investmentCriteria",

          label: t(
            "Explore Our Investment Criteria",
            "Découvrir nos critères d'investissement"
          ),
        },

        secondary: {
          routeId: "investmentLens",

          label: t(
            "Discover Our Investment Lens",
            "Découvrir notre grille d'analyse"
          ),
        },
      },
    },

    /* =====================================================
       04 — OPEN DOOR FOR OPPORTUNITIES
       ===================================================== */

    {
      id: "open-door",

      eyebrow: t(
        "Working Together",
        "Travailler ensemble"
      ),

      title: t(
        "An Open Door for Quality Opportunities",
        "Une porte ouverte aux opportunités de qualité"
      ),

      paragraphs: translate([
        [
          "We engage with entrepreneurs, business owners, developers, project sponsors, asset owners, institutions, strategic partners and co-investors.",
          "Nous collaborons avec les entrepreneurs, chefs d'entreprise, promoteurs, porteurs de projets, propriétaires d'actifs, institutions, partenaires stratégiques et co-investisseurs.",
        ],
        [
          "Whether you have a promising business, project, underutilized asset or compelling idea, we welcome opportunities with credible fundamentals and a clear pathway to value creation.",
          "Que vous disposiez d'une entreprise prometteuse, d'un projet, d'un actif sous-utilisé ou d'une idée pertinente, nous accueillons les opportunités présentant des fondamentaux crédibles et une trajectoire claire de création de valeur.",
        ],
      ]),

      bullets: translate([
        [
          "Entrepreneurs and business owners",
          "Entrepreneurs et chefs d'entreprise",
        ],
        [
          "Developers and project sponsors",
          "Promoteurs et porteurs de projets",
        ],
        [
          "Landowners and asset owners",
          "Propriétaires fonciers et propriétaires d'actifs",
        ],
        [
          "Institutions and strategic partners",
          "Institutions et partenaires stratégiques",
        ],
        [
          "Investors and co-investors",
          "Investisseurs et co-investisseurs",
        ],
      ]),

      image: {
        src: "/images/home/strategic-partnerships.webp",

        alt: t(
          "Illustrative business partners exploring development opportunities.",
          "Illustration de partenaires commerciaux explorant des opportunités de développement."
        ),

        aspect: "landscape",

        position: "center",
      },

      layout: "split",

      theme: "soft",

      cta: {
        primary: {
          routeId: "partnerships",

          label: t(
            "Explore Partnership Opportunities",
            "Explorer les opportunités de partenariat"
          ),
        },
      },
    },

    /* =====================================================
       05 — FLAGSHIP OPPORTUNITY INTRODUCTION
       ===================================================== */

    {
      id: "flagship-investment-opportunity",

      eyebrow: t(
        "Our Flagship Investment Opportunity",
        "Notre opportunité d'investissement phare"
      ),

      title:
        "Prospecta-Capitol Plaza & Resort",

      introduction: t(
        "An Integrated Commercial, Hospitality & Real Estate Platform Designed to Unlock Multiple Sources of Long-Term Value.",
        "Une plateforme intégrée commerciale, hôtelière et immobilière conçue pour libérer plusieurs sources de valeur à long terme."
      ),

      paragraphs: translate([
        [
          "At ELF–PROSPECTA–SAS, we identify opportunities where strategic location, integrated development, diversified uses and disciplined execution can create compelling investment potential.",
          "Chez ELF–PROSPECTA–SAS, nous identifions les opportunités où un emplacement stratégique, un développement intégré, des usages diversifiés et une exécution rigoureuse peuvent créer un potentiel d'investissement significatif.",
        ],
        [
          "Prospecta-Capitol Plaza & Resort is envisioned as a multi-use destination combining commercial real estate, retail, hospitality, accommodation, leisure, services and supporting infrastructure within one coordinated development platform.",
          "Prospecta-Capitol Plaza & Resort est envisagé comme une destination à usage mixte associant immobilier commercial, commerce de détail, hôtellerie, hébergement, loisirs, services et infrastructures connexes au sein d'une plateforme de développement coordonnée.",
        ],
        [
          "By bringing complementary activities together, the project aims to create multiple potential income streams, stronger asset utilization, diversified market demand, development upside and long-term capital appreciation.",
          "En réunissant des activités complémentaires, le projet vise à créer plusieurs sources potentielles de revenus, une meilleure utilisation des actifs, une demande diversifiée, un potentiel de développement et une appréciation du capital à long terme.",
        ],
      ]),

      items: [
        {
          id: "integrated-development",

          title: t(
            "Integrated Development",
            "Développement intégré"
          ),

          description: t(
            "Complementary commercial, hospitality and real estate activities.",
            "Activités commerciales, hôtelières et immobilières complémentaires."
          ),
        },

        {
          id: "diversified-income",

          title: t(
            "Diversified Income Potential",
            "Potentiel de revenus diversifiés"
          ),

          description: t(
            "Multiple potential sources of commercial and operational income.",
            "Plusieurs sources potentielles de revenus commerciaux et opérationnels."
          ),
        },

        {
          id: "productive-assets",

          title: t(
            "Productive Assets",
            "Actifs productifs"
          ),

          description: t(
            "Transforming development potential into long-term asset value.",
            "Transformer le potentiel de développement en valeur d'actifs à long terme."
          ),
        },

        {
          id: "economic-value",

          title: t(
            "Economic Value",
            "Valeur économique"
          ),

          description: t(
            "Potential opportunities for enterprises, employment and strategic partnerships.",
            "Opportunités potentielles pour les entreprises, l'emploi et les partenariats stratégiques."
          ),
        },
      ],

      image: {
        src:
          "/images/projects/prospecta-capitol/project-concept.webp",

        alt: t(
          "Illustrative architectural concept of the proposed Prospecta-Capitol development.",
          "Concept architectural illustratif du projet Prospecta-Capitol envisagé."
        ),

        caption: t(
          "Concept illustration only. Not a confirmed final architectural design.",
          "Illustration conceptuelle uniquement. Ne constitue pas un projet architectural définitif confirmé."
        ),

        aspect: "landscape",

        position: "center",
      },

      layout: "split",

      theme: "dark",

      cta: {
        title: t(
          "More Than a Real Estate Project. A Diversified Asset Platform Built for Sustainable Commercial Value.",
          "Bien plus qu'un projet immobilier. Une plateforme d'actifs diversifiés conçue pour créer une valeur commerciale durable."
        ),

        primary: {
          routeId: "prospectaCapitol",

          label: t(
            "Discover Our Flagship Opportunity",
            "Découvrir notre opportunité phare"
          ),
        },
      },
    },

    /* =====================================================
       06 — CONFIDENTIALITY AND INVESTMENT READINESS
       ===================================================== */

    {
      id: "investment-readiness",

      title: t(
        "Disciplined Evaluation. Responsible Engagement.",
        "Évaluation rigoureuse. Engagement responsable."
      ),

      paragraphs: translate([
        [
          "Detailed financial projections, transaction structures, counterparties and proprietary development information may be shared selectively through appropriate engagement processes.",
          "Les projections financières détaillées, les structures de transaction, les contreparties et les informations confidentielles de développement peuvent être communiquées de manière sélective dans le cadre de processus d'engagement appropriés.",
        ],
        [
          "The inclusion of an opportunity in the pipeline does not constitute investment approval, a funding commitment or a guarantee of financial returns.",
          "L'inclusion d'une opportunité dans le portefeuille ne constitue ni une approbation d'investissement, ni un engagement de financement, ni une garantie de rendement financier.",
        ],
      ]),

      layout: "text",

      theme: "light",

      cta: {
        primary: {
          routeId: "responsibleInvestment",

          label: t(
            "Our Responsible Investment Approach",
            "Notre approche de l'investissement responsable"
          ),
        },
      },
    },

    /* =====================================================
       07 — OPPORTUNITY SUBMISSION CTA
       ===================================================== */

    {
      id: "start-a-conversation",

      eyebrow: t(
        "We Make Capital More Productive",
        "Nous rendons le capital plus productif"
      ),

      title: t(
        "Let's Explore What It Could Become.",
        "Explorons ensemble ce que cela pourrait devenir."
      ),

      paragraphs: [
        t(
          "Start a conversation with ELF–PROSPECTA–SAS about your business, project, asset or strategic investment opportunity.",
          "Engagez une conversation avec ELF–PROSPECTA–SAS au sujet de votre entreprise, projet, actif ou opportunité d'investissement stratégique."
        ),
      ],

      layout: "cta",

      theme: "dark",

      cta: {
        primary: {
          routeId: "submitOpportunity",

          label: t(
            "Submit an Opportunity",
            "Soumettre une opportunité"
          ),
        },

        secondary: {
          routeId: "contact",

          label: t(
            "Start a Conversation",
            "Engager une conversation"
          ),
        },
      },
    },
  ];

  /* =======================================================
     COMPLETE OPPORTUNITY PIPELINE PAGE
     ======================================================= */

  const title = t(
    "Our Opportunity Pipeline",
    "Notre portefeuille d'opportunités"
  );

  const description = t(
    "Explore the disciplined six-stage opportunity pipeline of ELF–PROSPECTA–SAS, from identifying promising investments to development, growth and sustainable value creation.",
    "Découvrez le processus rigoureux en six étapes d'ELF–PROSPECTA–SAS, de l'identification des opportunités d'investissement au développement, à la croissance et à la création de valeur durable."
  );

  return {
    routeId: "opportunityPipeline",

    locale,

    status: "published",

    template: "corporate",

    title,

    description,

    seo: {
      title: t(
        "Our Opportunity Pipeline — From Opportunity to Investable Value",
        "Notre portefeuille d'opportunités — De l'opportunité à la valeur investissable"
      ),

      description,

      indexable: true,

      keywords:
        locale === "en"
          ? [
              "Investment opportunity pipeline",
              "Investment opportunities Cameroon",
              "Investment opportunities Africa",
              "Project development",
              "Strategic investment partnerships",
              "Prospecta Capitol Plaza and Resort",
              "ELF PROSPECTA SAS",
            ]
          : [
              "Portefeuille d'opportunités d'investissement",
              "Opportunités d'investissement Cameroun",
              "Investissement en Afrique",
              "Développement de projets",
              "Partenariats d'investissement",
              "Prospecta Capitol Plaza et Resort",
              "ELF PROSPECTA SAS",
            ],
    },

    hero: {
      title,

      eyebrow: t(
        "From Opportunity to Investable Value",
        "De l'opportunité à la valeur investissable"
      ),

      description,

      image: {
        src:
          "/images/services/investment-holding.webp",

        alt: t(
          "Illustrative investment and productive commercial assets.",
          "Illustration d'investissements et d'actifs commerciaux productifs."
        ),

        aspect: "landscape",

        position: "center",
      },
    },

    sections,

    relatedPages: [
      "focus",
      "sectors",
      "geographicalFocus",
      "investmentLens",
      "investmentCriteria",
      "valueCreation",
      "prospectaCapitol",
      "partnerships",
      "submitOpportunity",
    ],

    searchTerms: translate([
      ["Exploring", "Exploration"],
      ["Assessing", "Évaluation"],
      ["Structuring", "Structuration"],
      ["Developing", "Développement"],
      ["Scaling", "Changement d'échelle"],
      ["Investing", "Investissement"],
      ["Investment readiness", "Préparation à l'investissement"],
      ["Flagship opportunity", "Opportunité phare"],
      ["Co-investment", "Co-investissement"],
    ]),

    searchable: true,

    aiAccessible: true,

    sourceReferences: [
      "OUR OPPORTUNITY PIPELINE.docx",
    ],
  };
}
