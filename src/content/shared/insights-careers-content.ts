
import type { Locale } from "@/config/locales";
import type { RouteId } from "@/config/routes";

import type {
  PageContent,
  ContentSection,
} from "@/types/content";

/* =========================================================
   ELF-PROSPECTA-SAS
   Investment Insights, Publications and Careers

   Primary sources:
   - Investment Insights.docx
   - ACTION PLAN.docx
   ========================================================= */

export type InsightsCareersRouteId =
  | "insights"
  | "publications"
  | "careers";

type Bilingual = readonly [string, string];

type CardDefinition = readonly [
  string,
  Bilingual,
  Bilingual
];

interface InvestmentPerspective {
  id: string;
  title: Bilingual;
  description: Bilingual;
  perspective: Bilingual;
  relatedRoute: RouteId;
  image?: string;
}

/* =========================================================
   NINE INVESTMENT PERSPECTIVES
   ========================================================= */

const INVESTMENT_PERSPECTIVES:
  readonly InvestmentPerspective[] = [
    {
      id: "africa-urban-transformation",

      title: [
        "Africa's Urban Transformation",
        "La transformation urbaine de l'Afrique",
      ],

      description: [
        "Urban growth is reshaping demand for housing, commercial property, infrastructure, hospitality, mobility, energy, digital connectivity and essential services. These changes influence how people live, work, consume and participate in the economy.",
        "La croissance urbaine transforme la demande de logements, d'immobilier commercial, d'infrastructures, d'hôtellerie, de mobilité, d'énergie, de connectivité numérique et de services essentiels. Ces changements influencent la manière dont les populations vivent, travaillent, consomment et participent à l'économie.",
      ],

      perspective: [
        "The opportunity is not simply to build more. It is to build what growing economies and communities will actually need.",
        "L'opportunité ne consiste pas simplement à construire davantage, mais à construire ce dont les économies et les communautés en croissance auront réellement besoin.",
      ],

      relatedRoute: "africaOpportunity",

      image: "/images/home/emerging-markets.webp",
    },

    {
      id: "underutilized-assets",

      title: [
        "From Underutilized Assets to Productive Value",
        "Des actifs sous-utilisés à la valeur productive",
      ],

      description: [
        "Land, buildings, enterprises and infrastructure may contain unrealized potential. Limited capital, weak management, outdated technology, inadequate planning and restricted market access can prevent these assets from becoming more productive.",
        "Le foncier, les bâtiments, les entreprises et les infrastructures peuvent receler un potentiel inexploité. Le manque de capitaux, une gestion insuffisante, des technologies obsolètes, une planification inadéquate et un accès limité aux marchés peuvent empêcher ces actifs de devenir plus productifs.",
      ],

      perspective: [
        "We look beyond what an asset is worth today to consider what it could become and what economic need it could serve.",
        "Nous allons au-delà de la valeur actuelle d'un actif pour examiner ce qu'il pourrait devenir et le besoin économique auquel il pourrait répondre.",
      ],

      relatedRoute: "assetManagement",

      image: "/images/home/asset-management.webp",
    },

    {
      id: "investable-enterprises",

      title: [
        "Building Investable Enterprises",
        "Développer des entreprises attractives pour l'investissement",
      ],

      description: [
        "A promising business is not automatically an investable business. Sustainable growth may require stronger governance, financial management, leadership, operational systems, reporting, technology, risk management and strategic planning.",
        "Une entreprise prometteuse n'est pas automatiquement attractive pour l'investissement. Une croissance durable peut nécessiter une gouvernance renforcée, une meilleure gestion financière, un leadership solide, des systèmes opérationnels, un reporting, des technologies, une gestion des risques et une planification stratégique.",
      ],

      perspective: [
        "Significant value can be created by strengthening the enterprise that capital can successfully scale.",
        "Une valeur importante peut être créée en renforçant l'entreprise que les capitaux pourront ensuite faire croître.",
      ],

      relatedRoute: "enterpriseGrowth",

      image: "/images/home/enterprise-growth.webp",
    },

    {
      id: "capital-capability-market-access",

      title: [
        "Capital, Capability and Market Access",
        "Capital, capacités et accès aux marchés",
      ],

      description: [
        "Capital alone rarely resolves every business constraint. Enterprises may also need strategic expertise, management capability, technology, distribution networks, partnerships and access to new markets.",
        "Le capital seul résout rarement toutes les contraintes d'une entreprise. Les entreprises peuvent également avoir besoin d'expertise stratégique, de capacités de gestion, de technologies, de réseaux de distribution, de partenariats et d'accès à de nouveaux marchés.",
      ],

      perspective: [
        "Combining capital with capability and market access can unlock opportunities that conventional financing alone may not achieve.",
        "Associer le capital aux capacités et à l'accès aux marchés peut libérer des opportunités que le financement conventionnel seul ne permet pas nécessairement de réaliser.",
      ],

      relatedRoute: "valueCreation",
    },

    {
      id: "technology-real-problems",

      title: [
        "Technology That Solves Real Problems",
        "Des technologies qui résolvent de véritables problèmes",
      ],

      description: [
        "Technology can improve productivity, reduce transaction costs, expand financial and commercial access, strengthen connectivity, improve service delivery and enable scalable business models.",
        "La technologie peut améliorer la productivité, réduire les coûts de transaction, élargir l'accès financier et commercial, renforcer la connectivité, améliorer la prestation de services et permettre des modèles économiques évolutifs.",
      ],

      perspective: [
        "The most valuable technologies are not necessarily the most complex. Their value lies in solving meaningful problems at scale.",
        "Les technologies les plus précieuses ne sont pas nécessairement les plus complexes. Leur valeur réside dans leur capacité à résoudre des problèmes importants à grande échelle.",
      ],

      relatedRoute: "technology",

      image: "/images/home/digital-africa.webp",
    },

    {
      id: "sustainable-real-assets",

      title: [
        "Sustainable Real Assets",
        "Actifs réels durables",
      ],

      description: [
        "Climate risks, resource efficiency, technology, demographic changes and evolving consumer expectations can influence asset quality, operating costs, financing conditions, resilience and long-term performance.",
        "Les risques climatiques, l'efficacité des ressources, la technologie, les changements démographiques et l'évolution des attentes des consommateurs peuvent influencer la qualité des actifs, les coûts d'exploitation, les conditions de financement, la résilience et la performance à long terme.",
      ],

      perspective: [
        "Responsible development and efficient resource use can contribute to more productive, adaptable and resilient assets.",
        "Le développement responsable et l'utilisation efficace des ressources peuvent contribuer à des actifs plus productifs, adaptables et résilients.",
      ],

      relatedRoute: "responsibleInvestment",

      image: "/images/home/sustainable-value.webp",
    },

    {
      id: "inclusive-growth-opportunity",

      title: [
        "Inclusive Growth as Economic Opportunity",
        "La croissance inclusive comme opportunité économique",
      ],

      description: [
        "Productive enterprises, housing, infrastructure, technology, hospitality and essential services can contribute to employment, entrepreneurship, local value chains, household incomes and broader participation in markets.",
        "Les entreprises productives, le logement, les infrastructures, la technologie, l'hôtellerie et les services essentiels peuvent contribuer à l'emploi, à l'entrepreneuriat, aux chaînes de valeur locales, aux revenus des ménages et à une participation accrue aux marchés.",
      ],

      perspective: [
        "Commercial discipline and inclusive economic growth can reinforce one another.",
        "La discipline commerciale et la croissance économique inclusive peuvent se renforcer mutuellement.",
      ],

      relatedRoute: "impactPathways",

      image: "/images/home/impact-investing.webp",
    },

    {
      id: "investment-resilience",

      title: [
        "Resilience as an Investment Characteristic",
        "La résilience comme caractéristique d'investissement",
      ],

      description: [
        "Changing markets, consumer needs, technological developments and environmental pressures require businesses and assets to adapt. Their ability to remain productive, competitive and financially sustainable can influence long-term value.",
        "L'évolution des marchés, des besoins des consommateurs, des technologies et des pressions environnementales exige une adaptation des entreprises et des actifs. Leur capacité à rester productifs, compétitifs et financièrement durables peut influencer leur valeur à long terme.",
      ],

      perspective: [
        "Resilience is more than a social or environmental objective. It is also an important investment characteristic.",
        "La résilience est bien plus qu'un objectif social ou environnemental. Elle constitue également une caractéristique importante de l'investissement.",
      ],

      relatedRoute: "riskManagement",
    },

    {
      id: "transforming-land",

      title: [
        "Transforming Land into Productive Assets",
        "Transformer le foncier en actifs productifs",
      ],

      description: [
        "Land represents potential. Planning, infrastructure, capital, development and execution can transform that potential into housing, commercial facilities, hospitality, industrial activity and mixed-use developments.",
        "Le foncier représente un potentiel. La planification, les infrastructures, le capital, le développement et l'exécution peuvent transformer ce potentiel en logements, installations commerciales, hôtellerie, activités industrielles et projets à usage mixte.",
      ],

      perspective: [
        "The investment question is not simply what land is worth today, but what it could become and what market need it could serve.",
        "La question d'investissement ne concerne pas simplement la valeur actuelle du foncier, mais ce qu'il pourrait devenir et le besoin du marché auquel il pourrait répondre.",
      ],

      relatedRoute: "developmentFocus",

      image: "/images/home/productive-destinations.webp",
    },
  ];

/* =========================================================
   SIX INVESTMENT INSIGHT THEMES
   ========================================================= */

const INSIGHT_THEMES: readonly CardDefinition[] = [
  [
    "investment-markets",
    ["Investment & Markets", "Investissement et marchés"],
    [
      "Structural trends, capital flows, emerging sectors and changing market dynamics.",
      "Tendances structurelles, flux de capitaux, secteurs émergents et évolution des marchés.",
    ],
  ],
  [
    "real-assets",
    ["Real Assets & Development", "Actifs réels et développement"],
    [
      "Real estate, infrastructure, land transformation and productive destinations.",
      "Immobilier, infrastructures, transformation foncière et destinations productives.",
    ],
  ],
  [
    "enterprise-growth",
    ["Enterprise & Growth", "Entreprises et croissance"],
    [
      "SMEs, entrepreneurship, governance, productivity, market access and scale.",
      "PME, entrepreneuriat, gouvernance, productivité, accès aux marchés et changement d'échelle.",
    ],
  ],
  [
    "technology-innovation",
    ["Technology & Innovation", "Technologie et innovation"],
    [
      "Digital transformation, applied research and productivity-enhancing solutions.",
      "Transformation numérique, recherche appliquée et solutions améliorant la productivité.",
    ],
  ],
  [
    "sustainability-resilience",
    ["Sustainability & Resilience", "Durabilité et résilience"],
    [
      "ESG, resource efficiency, responsible development and long-term adaptability.",
      "ESG, efficacité des ressources, développement responsable et adaptabilité à long terme.",
    ],
  ],
  [
    "africa-economic-transformation",
    ["Africa's Economic Transformation", "Transformation économique de l'Afrique"],
    [
      "Urbanization, enterprise development, infrastructure, capital formation and emerging investment opportunities.",
      "Urbanisation, développement des entreprises, infrastructures, formation du capital et opportunités d'investissement émergentes.",
    ],
  ],
];

/* =========================================================
   FIVE FUNDAMENTAL INVESTMENT QUESTIONS
   ========================================================= */

const INSIGHT_QUESTIONS: readonly CardDefinition[] = [
  [
    "what-is-changing",
    ["What Is Changing?", "Qu'est-ce qui change ?"],
    [
      "Understand the demographic, economic, technological, regulatory, environmental and market forces shaping the opportunity.",
      "Comprendre les forces démographiques, économiques, technologiques, réglementaires, environnementales et commerciales qui façonnent l'opportunité.",
    ],
  ],
  [
    "where-opportunity-emerges",
    ["Where Is Opportunity Emerging?", "Où émergent les opportunités ?"],
    [
      "Identify sectors, locations, assets, enterprises and business models positioned to benefit.",
      "Identifier les secteurs, localisations, actifs, entreprises et modèles économiques susceptibles d'en bénéficier.",
    ],
  ],
  [
    "what-could-undermine",
    ["What Could Undermine the Opportunity?", "Qu'est-ce qui pourrait compromettre l'opportunité ?"],
    [
      "Understand the risks, constraints, dependencies and vulnerabilities that could weaken the investment case.",
      "Comprendre les risques, contraintes, dépendances et vulnérabilités susceptibles d'affaiblir la justification de l'investissement.",
    ],
  ],
  [
    "capital-and-capability",
    ["What Can Capital and Capability Change?", "Que peuvent changer le capital et les capacités ?"],
    [
      "Consider where capital, expertise, partnerships, technology and execution could unlock unrealized potential.",
      "Examiner où les capitaux, l'expertise, les partenariats, la technologie et l'exécution pourraient libérer un potentiel inexploité.",
    ],
  ],
  [
    "enduring-value",
    ["What Value Can Endure?", "Quelle valeur peut perdurer ?"],
    [
      "Assess whether the opportunity can become a stronger, more productive, adaptable and resilient enterprise or asset.",
      "Évaluer si l'opportunité peut devenir une entreprise ou un actif plus solide, productif, adaptable et résilient.",
    ],
  ],
];

/* =========================================================
   KNOWLEDGE CENTRE INDEX
   Existing website content rather than fictitious reports.
   ========================================================= */

interface KnowledgeResource {
  id: string;
  title: Bilingual;
  description: Bilingual;
  routeId: RouteId;
}

const KNOWLEDGE_RESOURCES:
  readonly KnowledgeResource[] = [
    {
      id: "investment-insights",

      title: [
        "Investment Insights & Perspectives",
        "Analyses et perspectives d'investissement",
      ],

      description: [
        "Explore nine investment perspectives and the structural forces informing our investment approach.",
        "Découvrez neuf perspectives d'investissement et les forces structurelles qui orientent notre approche.",
      ],

      routeId: "insights",
    },
    {
      id: "africa-opportunities",

      title: [
        "Africa: Where Opportunity Meets Transformation",
        "Afrique : là où l'opportunité rencontre la transformation",
      ],

      description: [
        "Ten structural investment themes shaping Africa's economic transformation.",
        "Dix thèmes structurels d'investissement qui façonnent la transformation économique de l'Afrique.",
      ],

      routeId: "africaOpportunity",
    },
    {
      id: "investment-lens",

      title: [
        "Our Investment Lens",
        "Notre grille d'analyse des investissements",
      ],

      description: [
        "The analytical framework through which we consider investment opportunities.",
        "Le cadre analytique à travers lequel nous examinons les opportunités d'investissement.",
      ],

      routeId: "investmentLens",
    },
    {
      id: "value-creation",

      title: [
        "Our Approach to Value Creation",
        "Notre approche de la création de valeur",
      ],

      description: [
        "Connecting capital, strategy, capabilities, assets and performance to enduring value.",
        "Relier capital, stratégie, capacités, actifs et performance à une valeur durable.",
      ],

      routeId: "valueCreation",
    },
    {
      id: "impact-pathways",

      title: [
        "Our Pathways to Impact",
        "Nos parcours vers l'impact",
      ],

      description: [
        "Five interconnected pathways and their relationship with sustainable development.",
        "Cinq parcours interconnectés et leur relation avec le développement durable.",
      ],

      routeId: "impactPathways",
    },
    {
      id: "sdg-priorities",

      title: [
        "SDG Investment Priorities",
        "Priorités d'investissement liées aux ODD",
      ],

      description: [
        "Eight thematic priorities connecting productive investment with sustainable development.",
        "Huit priorités thématiques reliant l'investissement productif au développement durable.",
      ],

      routeId: "sdgPriorities",
    },
    {
      id: "corporate-governance",

      title: [
        "Corporate Governance & Policies",
        "Gouvernance et politiques d'entreprise",
      ],

      description: [
        "Explore our governance principles, institutional framework and responsible conduct.",
        "Découvrez nos principes de gouvernance, notre cadre institutionnel et notre conduite responsable.",
      ],

      routeId: "governancePolicies",
    },
    {
      id: "investor-faqs",

      title: [
        "Investor Frequently Asked Questions",
        "Questions fréquentes des investisseurs",
      ],

      description: [
        "Answers to 26 questions concerning investment, governance, eligibility and partnerships.",
        "Réponses à 26 questions concernant l'investissement, la gouvernance, l'éligibilité et les partenariats.",
      ],

      routeId: "investorFaqs",
    },
  ];

/* =========================================================
   CAREERS AND TALENT INTERESTS
   These are capability areas, not advertised vacancies.
   ========================================================= */

const TALENT_AREAS: readonly CardDefinition[] = [
  [
    "investment-finance",
    ["Investment & Finance", "Investissement et finance"],
    [
      "Investment analysis, financial modelling, corporate finance, research and capital management.",
      "Analyse d'investissement, modélisation financière, finance d'entreprise, recherche et gestion des capitaux.",
    ],
  ],
  [
    "real-estate-development",
    ["Real Estate & Development", "Immobilier et développement"],
    [
      "Property development, architecture, engineering, construction and project management.",
      "Développement immobilier, architecture, ingénierie, construction et gestion de projets.",
    ],
  ],
  [
    "asset-management",
    ["Asset & Portfolio Management", "Gestion d'actifs et de portefeuilles"],
    [
      "Asset performance, property management, valuation, operations and portfolio strategy.",
      "Performance des actifs, gestion immobilière, évaluation, opérations et stratégie de portefeuille.",
    ],
  ],
  [
    "technology",
    ["Technology & Innovation", "Technologie et innovation"],
    [
      "Software, digital transformation, data, technology research and enterprise solutions.",
      "Logiciels, transformation numérique, données, recherche technologique et solutions d'entreprise.",
    ],
  ],
  [
    "strategy",
    ["Strategy & Enterprise Development", "Stratégie et développement des entreprises"],
    [
      "Strategic advisory, business development, entrepreneurship, market access and partnerships.",
      "Conseil stratégique, développement commercial, entrepreneuriat, accès aux marchés et partenariats.",
    ],
  ],
  [
    "esg-governance",
    ["ESG, Governance & Risk", "ESG, gouvernance et risques"],
    [
      "Sustainability, impact, risk management, compliance and institutional development.",
      "Durabilité, impact, gestion des risques, conformité et développement institutionnel.",
    ],
  ],
  [
    "operations",
    ["Operations & Technical Services", "Opérations et services techniques"],
    [
      "Operational management, technical delivery, contracting and equipment-related services.",
      "Gestion opérationnelle, réalisation technique, travaux et services liés aux équipements.",
    ],
  ],
];

/* =========================================================
   SHARED BILINGUAL PAGE BUILDER
   ========================================================= */

export function buildInsightsCareersContent(
  routeId: InsightsCareersRouteId,
  locale: Locale
): PageContent {
  const t = (en: string, fr: string): string =>
    locale === "en" ? en : fr;

  const local = (value: Bilingual): string =>
    t(...value);

  const translate = (
    values: readonly Bilingual[]
  ): string[] => values.map(local);

  const insightsSource =
    "Investment Insights.docx";

  const actionPlanSource =
    "ACTION PLAN.docx";

  function cards(
    values: readonly CardDefinition[],
    numbered = false
  ) {
    return values.map(
      ([id, title, description], index) => ({
        id,
        title: local(title),
        description: local(description),

        ...(numbered
          ? {
              value: String(index + 1)
                .padStart(2, "0"),
            }
          : {}),
      })
    );
  }

  function readMore(
    destination: RouteId,
    label: Bilingual = [
      "Discover More",
      "En savoir plus",
    ]
  ) {
    return {
      primary: {
        routeId: destination,
        label: local(label),
      },
    };
  }

  function textSection(
    id: string,
    title: Bilingual,
    paragraphs: readonly Bilingual[],
    theme: "light" | "soft" | "dark" = "light"
  ): ContentSection {
    return {
      id,
      title: local(title),
      paragraphs: translate(paragraphs),
      layout: "text",
      theme,
    };
  }

  function createPage(
    title: Bilingual,
    description: Bilingual,
    eyebrow: Bilingual,
    sections: ContentSection[],
    relatedPages: RouteId[],
    sourceReferences: string[],
    heroImage: string,
    heroAlt: Bilingual,
    keywords: readonly Bilingual[]
  ): PageContent {
    return {
      routeId,
      locale,

      status: "published",

      template: "corporate",

      title: local(title),
      description: local(description),

      seo: {
        title: local(title),
        description: local(description),
        keywords: translate(keywords),
        indexable: true,
      },

      hero: {
        title: local(title),
        eyebrow: local(eyebrow),
        description: local(description),

        image: {
          src: heroImage,
          alt: local(heroAlt),
          aspect: "landscape",
          position: "center",
        },
      },

      sections,
      relatedPages,
      sourceReferences,

      searchTerms: translate(keywords),

      searchable: true,
      aiAccessible: true,
    };
  }

  function informationalNotice(): ContentSection {
    return {
      id: "insight-information-notice",

      title: t(
        "Important Information",
        "Informations importantes"
      ),

      paragraphs: [
        t(
          "These perspectives are provided for general information and reflect the company's investment approach. They do not constitute personalized investment advice, an offer of securities or a guarantee of future performance.",
          "Ces perspectives sont fournies à titre informatif général et reflètent l'approche d'investissement de l'entreprise. Elles ne constituent ni des conseils d'investissement personnalisés, ni une offre de titres, ni une garantie de performance future."
        ),
      ],

      layout: "text",
      theme: "soft",

      cta: readMore("investmentDisclaimer"),
    };
  }

  /* =======================================================
     PAGE 01 — INVESTMENT INSIGHTS
     ======================================================= */

  if (routeId === "insights") {
    const sections: ContentSection[] = [
      textSection(
        "investment-insights-overview",
        [
          "Understanding Challenges. Identifying Opportunity. Creating Lasting Value.",
          "Comprendre les défis. Identifier les opportunités. Créer une valeur durable.",
        ],
        [
          [
            "At ELF–PROSPECTA–SAS, we seek to understand the forces shaping Africa's economies, cities, enterprises, technologies and markets.",
            "Chez ELF–PROSPECTA–SAS, nous cherchons à comprendre les forces qui façonnent les économies, les villes, les entreprises, les technologies et les marchés africains.",
          ],
          [
            "Our investment perspectives examine how capital, capability, innovation and partnerships can help convert unmet needs into productive and investable opportunities.",
            "Nos perspectives d'investissement examinent comment le capital, les capacités, l'innovation et les partenariats peuvent contribuer à transformer les besoins non satisfaits en opportunités productives et attractives pour l'investissement.",
          ],
        ]
      ),

      {
        id: "why-insights-matter",

        title: t(
          "Why Investment Insights Matter",
          "Pourquoi les analyses d'investissement sont importantes"
        ),

        paragraphs: [
          t(
            "Understanding structural changes helps identify opportunities capable of generating sustainable financial, economic and social value.",
            "Comprendre les changements structurels aide à identifier des opportunités capables de générer une valeur financière, économique et sociale durable."
          ),
        ],

        bullets: translate([
          ["Affordable and quality housing", "Logements abordables et de qualité"],
          ["Commercial and retail spaces", "Espaces commerciaux et de vente au détail"],
          ["Hospitality and tourism infrastructure", "Infrastructures hôtelières et touristiques"],
          ["Transport, energy, water and connectivity", "Transport, énergie, eau et connectivité"],
          ["Technology-enabled services", "Services fondés sur la technologie"],
          ["Enterprise finance and business support", "Financement et soutien des entreprises"],
          ["Education, skills and innovation", "Éducation, compétences et innovation"],
          ["Sustainable infrastructure and essential services", "Infrastructures durables et services essentiels"],
        ]),

        layout: "text",
        theme: "soft",
      },

      {
        id: "africa-structural-opportunity",

        title: t(
          "Africa's Structural Opportunity",
          "L'opportunité structurelle de l'Afrique"
        ),

        items: cards([
          [
            "urban-growth",
            ["Urbanization Is Reshaping Demand", "L'urbanisation transforme la demande"],
            [
              "Expanding cities create needs for housing, infrastructure, services and productive commercial environments.",
              "L'expansion des villes crée des besoins en logements, infrastructures, services et environnements commerciaux productifs.",
            ],
          ],
          [
            "enterprise-growth",
            ["Enterprise Growth", "Croissance des entreprises"],
            [
              "Stronger enterprises can support employment, innovation, productivity and resilient local value chains.",
              "Des entreprises plus solides peuvent soutenir l'emploi, l'innovation, la productivité et des chaînes de valeur locales résilientes.",
            ],
          ],
          [
            "digital-economy",
            ["The Expanding Digital Economy", "L'expansion de l'économie numérique"],
            [
              "Technology, talent, capital, infrastructure and market access can enable broader economic participation.",
              "La technologie, les talents, les capitaux, les infrastructures et l'accès aux marchés peuvent permettre une participation économique accrue.",
            ],
          ],
        ]),

        layout: "cards",
        theme: "light",

        cta: readMore("africaOpportunity"),
      },

      ...INVESTMENT_PERSPECTIVES.map(
        (perspective, index): ContentSection => ({
          id: perspective.id,

          eyebrow: `${t(
            "Investment Perspective",
            "Perspective d'investissement"
          )} ${String(index + 1).padStart(2, "0")}`,

          title: local(perspective.title),

          paragraphs: [
            local(perspective.description),

            `${t(
              "Our perspective",
              "Notre perspective"
            )}: ${local(perspective.perspective)}`,
          ],

          ...(perspective.image
            ? {
                image: {
                  src: perspective.image,

                  alt: t(
                    `Illustrative image for ${local(perspective.title)}.`,
                    `Image illustrative : ${local(perspective.title)}.`
                  ),

                  aspect: "landscape" as const,

                  position: "center" as const,
                },
              }
            : {}),

          layout: perspective.image
            ? "split"
            : "text",

          theme: index % 2 === 0
            ? "light"
            : "soft",

          cta: readMore(
            perspective.relatedRoute
          ),
        })
      ),

      {
        id: "impact-and-opportunity",

        title: t(
          "Investment, Impact & Opportunity at Scale",
          "Investissement, impact et opportunités à grande échelle"
        ),

        paragraphs: [
          t(
            "We consider opportunities where financial performance can reinforce stronger enterprises, productive assets, resilient infrastructure, inclusive markets and sustainable economic development.",
            "Nous considérons les opportunités où la performance financière peut renforcer les entreprises, les actifs productifs, les infrastructures résilientes, les marchés inclusifs et le développement économique durable."
          ),
        ],

        layout: "text",
        theme: "dark",

        cta: readMore("impact"),
      },

      {
        id: "next-productive-economy",

        title: t(
          "Technology, Innovation & the Next Productive Economy",
          "Technologie, innovation et prochaine économie productive"
        ),

        paragraphs: translate([
          [
            "Artificial intelligence, automation, digital platforms and emerging technologies are changing how businesses operate and create value.",
            "L'intelligence artificielle, l'automatisation, les plateformes numériques et les technologies émergentes transforment le fonctionnement des entreprises et leur création de valeur.",
          ],
          [
            "Their potential depends on the surrounding economic, institutional, regulatory, educational and social environment.",
            "Leur potentiel dépend de l'environnement économique, institutionnel, réglementaire, éducatif et social.",
          ],
          [
            "Through our PROSPECTA–ITIED initiative, we seek to connect applied research, innovation, entrepreneurship and technology with productive economic development.",
            "À travers notre initiative PROSPECTA–ITIED, nous cherchons à relier recherche appliquée, innovation, entrepreneuriat et technologie au développement économique productif.",
          ],
        ]),

        layout: "text",
        theme: "light",

        cta: readMore("technology"),
      },

      {
        id: "from-insight-to-investment",

        title: t(
          "From Insight to Investment",
          "De l'analyse à l'investissement"
        ),

        introduction: t(
          "Five fundamental questions guide our consideration of opportunities.",
          "Cinq questions fondamentales guident notre examen des opportunités."
        ),

        items: cards(
          INSIGHT_QUESTIONS,
          true
        ),

        paragraphs: [
          t(
            "We seek to distinguish structural opportunity from temporary momentum, and investable fundamentals from attractive narratives.",
            "Nous cherchons à distinguer les opportunités structurelles des dynamiques temporaires, et les fondamentaux attractifs pour l'investissement des récits séduisants."
          ),
        ],

        layout: "cards",
        theme: "dark",

        cta: readMore("investmentLens"),
      },

      {
        id: "investment-insight-themes",

        title: t(
          "Our Investment Insight Themes",
          "Nos thèmes d'analyse des investissements"
        ),

        items: cards(INSIGHT_THEMES),

        layout: "cards",
        theme: "soft",
      },

      {
        id: "perspective-led-culture",

        title: t(
          "A Perspective-Led Investment Culture",
          "Une culture d'investissement guidée par l'analyse"
        ),

        items: cards([
          [
            "think",
            ["Think Before Acting", "Réfléchir avant d'agir"],
            [
              "Understand the opportunity before committing resources.",
              "Comprendre l'opportunité avant d'engager des ressources.",
            ],
          ],
          [
            "learn",
            ["Learn Before Scaling", "Apprendre avant de changer d'échelle"],
            [
              "Use research, experience and evidence to inform development.",
              "Utiliser la recherche, l'expérience et les données probantes pour orienter le développement.",
            ],
          ],
          [
            "question",
            ["Question Before Committing", "Questionner avant de s'engager"],
            [
              "Challenge assumptions and understand material risks.",
              "Remettre en question les hypothèses et comprendre les risques significatifs.",
            ],
          ],
          [
            "build",
            ["Build Before Expanding", "Construire avant de s'étendre"],
            [
              "Strengthen the productive foundations required for sustainable growth.",
              "Renforcer les fondements productifs nécessaires à une croissance durable.",
            ],
          ],
        ]),

        layout: "cards",
        theme: "light",
      },

      {
        id: "perspective-to-possibility",

        title: t(
          "From Perspective to Possibility",
          "De la perspective à la possibilité"
        ),

        paragraphs: [
          t(
            "We combine perspective, research and analysis, capital, capability, partnerships and disciplined execution to identify opportunities and help transform potential into lasting economic value.",
            "Nous associons perspectives, recherche et analyse, capitaux, capacités, partenariats et exécution rigoureuse pour identifier les opportunités et contribuer à transformer le potentiel en valeur économique durable."
          ),
        ],

        layout: "text",
        theme: "soft",

        cta: readMore("valueCreation"),
      },

      informationalNotice(),

      {
        id: "continue-exploring",

        title: t(
          "See the Change. Understand the Opportunity. Invest with Discipline.",
          "Voir le changement. Comprendre l'opportunité. Investir avec rigueur."
        ),

        layout: "cta",
        theme: "dark",

        cta: {
          primary: {
            routeId: "publications",
            label: t(
              "Explore Our Knowledge Centre",
              "Découvrir notre centre de connaissances"
            ),
          },

          secondary: {
            routeId: "partnerships",
            label: t(
              "Partner With Us",
              "Devenez notre partenaire"
            ),
          },
        },
      },
    ];

    return createPage(
      [
        "Investment Insights & Perspectives",
        "Analyses et perspectives d'investissement",
      ],

      [
        "Explore nine investment perspectives on Africa's economic transformation, productive assets, enterprise growth, technology and sustainable development.",
        "Découvrez neuf perspectives d'investissement sur la transformation économique de l'Afrique, les actifs productifs, la croissance des entreprises, la technologie et le développement durable.",
      ],

      [
        "Understanding Markets. Identifying Opportunity.",
        "Comprendre les marchés. Identifier les opportunités.",
      ],

      sections,

      [
        "publications",
        "africaOpportunity",
        "investmentLens",
        "enterpriseGrowth",
        "technology",
        "valueCreation",
        "impact",
        "resources",
      ],

      [insightsSource],

      "/images/home/emerging-markets.webp",

      [
        "Illustrative African economic and commercial development.",
        "Illustration du développement économique et commercial africain.",
      ],

      [
        ["Africa investment insights", "Analyses d'investissement Afrique"],
        ["African economic transformation", "Transformation économique africaine"],
        ["Investment perspectives", "Perspectives d'investissement"],
        ["Emerging markets Africa", "Marchés émergents Afrique"],
        ["Sustainable real assets", "Actifs réels durables"],
      ]
    );
  }

  /* =======================================================
     PAGE 02 — PUBLICATIONS AND KNOWLEDGE CENTRE
     ======================================================= */

  if (routeId === "publications") {
    const sections: ContentSection[] = [
      textSection(
        "knowledge-centre-overview",
        [
          "Knowledge That Informs Opportunity",
          "Des connaissances qui éclairent les opportunités",
        ],
        [
          [
            "Our Knowledge Centre brings together institutional perspectives, investment frameworks, development insights and corporate resources.",
            "Notre centre de connaissances rassemble les perspectives institutionnelles, les cadres d'investissement, les analyses de développement et les ressources de l'entreprise.",
          ],
          [
            "These resources help investors, partners, entrepreneurs and other stakeholders understand the principles and perspectives informing our activities.",
            "Ces ressources aident les investisseurs, partenaires, entrepreneurs et autres parties prenantes à comprendre les principes et perspectives qui orientent nos activités.",
          ],
        ]
      ),

      {
        id: "available-knowledge-resources",

        title: t(
          "Explore Our Knowledge Library",
          "Découvrez notre bibliothèque de connaissances"
        ),

        introduction: t(
          "Explore the investment perspectives and institutional frameworks currently available on our website.",
          "Découvrez les perspectives d'investissement et les cadres institutionnels actuellement disponibles sur notre site.",
        ),

        items: KNOWLEDGE_RESOURCES.map(
          (resource) => ({
            id: resource.id,

            title: local(resource.title),

            description: local(
              resource.description
            ),

            link: {
              routeId: resource.routeId,

              label: t(
                "Read Online",
                "Lire en ligne"
              ),
            },
          })
        ),

        layout: "cards",
        theme: "soft",
      },

      {
        id: "knowledge-themes",

        title: t(
          "Explore by Theme",
          "Explorer par thème"
        ),

        items: cards(INSIGHT_THEMES),

        layout: "cards",
        theme: "light",

        cta: readMore("insights"),
      },

      {
        id: "institutional-documents",

        title: t(
          "Corporate Documents & Frameworks",
          "Documents et cadres institutionnels"
        ),

        paragraphs: [
          t(
            "Our Resource Centre provides access to governance and corporate policy documents where they are available for publication.",
            "Notre centre de ressources donne accès aux documents de gouvernance et aux politiques de l'entreprise lorsqu'ils sont disponibles pour publication."
          ),
        ],

        items: cards([
          [
            "business-ethics",
            ["Code of Business Conduct & Ethics", "Code de conduite des affaires et d'éthique"],
            [
              "Principles of ethical and responsible business conduct.",
              "Principes de conduite éthique et responsable des affaires.",
            ],
          ],
          [
            "responsible-investment",
            ["Responsible Investment Policy", "Politique d'investissement responsable"],
            [
              "Principles guiding responsible investment and capital allocation.",
              "Principes guidant l'investissement responsable et l'allocation du capital.",
            ],
          ],
          [
            "risk-framework",
            ["Risk Management Framework", "Cadre de gestion des risques"],
            [
              "Approaches to identifying, assessing and managing material risks.",
              "Approches permettant d'identifier, d'évaluer et de gérer les risques significatifs.",
            ],
          ],
        ]),

        layout: "cards",
        theme: "soft",

        cta: readMore(
          "resources",
          [
            "Visit the Resource Centre",
            "Visiter le centre de ressources",
          ]
        ),
      },

      informationalNotice(),

      {
        id: "knowledge-enquiries",

        title: t(
          "Explore. Understand. Engage.",
          "Explorer. Comprendre. Collaborer."
        ),

        paragraphs: [
          t(
            "For further information about our investment perspectives, corporate resources or strategic opportunities, use our Contact page.",
            "Pour obtenir davantage d'informations sur nos perspectives d'investissement, nos ressources institutionnelles ou nos opportunités stratégiques, utilisez notre page Contact."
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
            routeId: "investorRelations",
            label: t(
              "Investor Relations",
              "Relations investisseurs"
            ),
          },
        },
      },
    ];

    return createPage(
      [
        "Publications & Knowledge Centre",
        "Publications et centre de connaissances",
      ],

      [
        "Explore investment perspectives, corporate frameworks, investor information and institutional resources from ELF–PROSPECTA–SAS.",
        "Découvrez les perspectives d'investissement, cadres institutionnels, informations pour les investisseurs et ressources d'ELF–PROSPECTA–SAS.",
      ],

      [
        "Knowledge. Perspective. Understanding.",
        "Connaissance. Perspective. Compréhension.",
      ],

      sections,

      [
        "insights",
        "resources",
        "investmentLens",
        "governancePolicies",
        "investorFaqs",
        "investorRelations",
        "contact",
      ],

      [
        insightsSource,
        actionPlanSource,
      ],

      "/images/home/asset-management.webp",

      [
        "Illustrative professional research and investment analysis environment.",
        "Illustration d'un environnement professionnel de recherche et d'analyse des investissements.",
      ],

      [
        ["Investment publications", "Publications d'investissement"],
        ["Knowledge centre", "Centre de connaissances"],
        ["Investment frameworks", "Cadres d'investissement"],
        ["Corporate resources", "Ressources institutionnelles"],
        ["Investment research perspectives", "Perspectives de recherche en investissement"],
      ]
    );
  }

  /* =======================================================
     PAGE 03 — CAREERS AND TALENT
     ======================================================= */

  const sections: ContentSection[] = [
    textSection(
      "careers-overview",
      [
        "Building an Institution Powered by People",
        "Construire une institution portée par les personnes",
      ],
      [
        [
          "Our ambition is to build a multidisciplinary institution that brings together people, expertise, innovation and disciplined execution.",
          "Notre ambition est de construire une institution multidisciplinaire réunissant les personnes, l'expertise, l'innovation et une exécution rigoureuse.",
        ],
        [
          "We value the contribution of professionals capable of strengthening enterprises, developing productive assets, supporting responsible investment and creating enduring value.",
          "Nous valorisons la contribution des professionnels capables de renforcer les entreprises, développer des actifs productifs, soutenir l'investissement responsable et créer une valeur durable.",
        ],
      ]
    ),

    {
      id: "our-professional-culture",

      title: t(
        "Our Professional Culture",
        "Notre culture professionnelle"
      ),

      items: cards([
        [
          "integrity",
          ["Integrity & Accountability", "Intégrité et responsabilité"],
          [
            "Act ethically and take responsibility for decisions and outcomes.",
            "Agir de manière éthique et assumer la responsabilité des décisions et des résultats.",
          ],
        ],
        [
          "professional-excellence",
          ["Professional Excellence", "Excellence professionnelle"],
          [
            "Value competence, diligence, quality and continuous improvement.",
            "Valoriser la compétence, la diligence, la qualité et l'amélioration continue.",
          ],
        ],
        [
          "collaboration",
          ["Collaboration", "Collaboration"],
          [
            "Bring complementary knowledge and capabilities together.",
            "Réunir des connaissances et des capacités complémentaires.",
          ],
        ],
        [
          "learning",
          ["Learning & Innovation", "Apprentissage et innovation"],
          [
            "Encourage research, curiosity, learning and practical innovation.",
            "Encourager la recherche, la curiosité, l'apprentissage et l'innovation pratique.",
          ],
        ],
        [
          "execution",
          ["Disciplined Execution", "Exécution rigoureuse"],
          [
            "Translate strategy and ideas into practical, productive action.",
            "Transformer la stratégie et les idées en actions pratiques et productives.",
          ],
        ],
        [
          "responsibility",
          ["Long-Term Responsibility", "Responsabilité à long terme"],
          [
            "Consider the wider consequences of professional and business decisions.",
            "Considérer les conséquences plus larges des décisions professionnelles et commerciales.",
          ],
        ],
      ]),

      layout: "cards",
      theme: "soft",

      cta: readMore("businessEthics"),
    },

    {
      id: "areas-of-talent",

      title: t(
        "Areas of Professional Interest",
        "Domaines de compétences recherchés"
      ),

      introduction: t(
        "Our multidisciplinary business model brings together several professional disciplines. These areas describe relevant capabilities rather than current job openings.",
        "Notre modèle économique multidisciplinaire réunit plusieurs disciplines professionnelles. Ces domaines décrivent des compétences pertinentes plutôt que des postes actuellement vacants."
      ),

      items: cards(TALENT_AREAS),

      layout: "cards",
      theme: "light",
    },

    {
      id: "learning-and-capability",

      title: t(
        "Knowledge, Capability & Professional Growth",
        "Connaissances, capacités et développement professionnel"
      ),

      paragraphs: translate([
        [
          "We believe professional capability, learning and responsible leadership are important foundations for a resilient institution.",
          "Nous croyons que les compétences professionnelles, l'apprentissage et le leadership responsable constituent des fondements importants pour une institution résiliente.",
        ],
        [
          "Our technology and innovation focus also reflects the importance of practical skills, applied knowledge, research and enterprise development.",
          "Nos priorités en matière de technologie et d'innovation reflètent également l'importance des compétences pratiques, des connaissances appliquées, de la recherche et du développement des entreprises.",
        ],
      ]),

      image: {
        src: "/images/home/enterprise-growth.webp",

        alt: t(
          "Illustrative multidisciplinary professional collaboration.",
          "Illustration de la collaboration professionnelle multidisciplinaire."
        ),

        aspect: "landscape",
        position: "center",
      },

      layout: "split",
      theme: "soft",

      cta: readMore("technology"),
    },

    textSection(
      "respectful-workplace",
      [
        "Respect, Professionalism & Inclusion",
        "Respect, professionnalisme et inclusion",
      ],
      [
        [
          "Our business conduct principles emphasize respect, dignity, fairness, professional accountability and responsible workplace practices.",
          "Nos principes de conduite des affaires mettent l'accent sur le respect, la dignité, l'équité, la responsabilité professionnelle et les pratiques responsables sur le lieu de travail.",
        ],
      ],
      "light"
    ),

    {
      id: "career-enquiries",

      title: t(
        "Connect with ELF–PROSPECTA–SAS",
        "Entrer en contact avec ELF–PROSPECTA–SAS"
      ),

      paragraphs: translate([
        [
          "Specific career opportunities will be published when approved and available.",
          "Les opportunités professionnelles spécifiques seront publiées lorsqu'elles seront approuvées et disponibles.",
        ],
        [
          "For general corporate enquiries, please use our Contact page. Do not submit identity documents, confidential records or other sensitive personal information through the general enquiry form.",
          "Pour les demandes institutionnelles générales, veuillez utiliser notre page Contact. Ne transmettez pas de pièces d'identité, de documents confidentiels ou d'autres informations personnelles sensibles par le formulaire général.",
        ],
      ]),

      layout: "cta",
      theme: "dark",

      cta: {
        primary: {
          routeId: "contact",
          label: t(
            "General Enquiries",
            "Demandes générales"
          ),
        },

        secondary: {
          routeId: "about",
          label: t(
            "Discover Our Company",
            "Découvrir notre entreprise"
          ),
        },
      },
    },
  ];

  return createPage(
    [
      "Careers & Talent",
      "Carrières et talents",
    ],

    [
      "Discover the professional culture, multidisciplinary capabilities and talent interests of ELF–PROSPECTA–SAS.",
      "Découvrez la culture professionnelle, les capacités multidisciplinaires et les domaines de compétences d'ELF–PROSPECTA–SAS.",
    ],

    [
      "People. Capability. Purpose.",
      "Personnes. Capacités. Finalité.",
    ],

    sections,

    [
      "about",
      "leadership",
      "team",
      "businessEthics",
      "technology",
      "contact",
    ],

    [
      actionPlanSource,
      "CORPORATE GOVERNANCE.docx",
      "DOWNLOAD CODE OF BUSINESS CONDUCT & ETHICS.docx",
    ],

    "/images/home/enterprise-growth.webp",

    [
      "Illustrative professional team and enterprise environment.",
      "Illustration d'une équipe professionnelle et d'un environnement d'entreprise.",
    ],

    [
      ["ELF PROSPECTA careers", "Carrières ELF PROSPECTA"],
      ["Professional talent", "Talents professionnels"],
      ["Investment professionals", "Professionnels de l'investissement"],
      ["Technology and development talent", "Talents en technologie et développement"],
      ["Corporate culture", "Culture d'entreprise"],
    ]
  );
}
