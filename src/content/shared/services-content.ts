
import type { Locale } from "@/config/locales";
import type { RouteId } from "@/config/routes";

import type {
  PageContent,
  ContentSection,
  ContentImage,
} from "@/types/content";

/* =========================================================
   ELF-PROSPECTA-SAS
   Bilingual services and business activities

   Primary sources:
   - FIN FIN WHAT WE DO.docx
   - ACTION PLAN.docx
   ========================================================= */

export type ServicesRouteId =
  | "whatWeDo"
  | "investmentHolding"
  | "assetManagement"
  | "strategicAdvisory"
  | "developmentFocus"
  | "equipmentRental";

type Bilingual = readonly [string, string];

export function buildServicesContent(
  routeId: ServicesRouteId,
  locale: Locale
): PageContent {
  const t = (
    en: string,
    fr: string
  ): string => locale === "en" ? en : fr;

  const translate = (
    entries: readonly Bilingual[]
  ): string[] =>
    entries.map(([en, fr]) => t(en, fr));

  function image(
    filename: string,
    en: string,
    fr: string,
    folder = "/images/services"
  ): ContentImage {
    return {
      src: `${folder}/${filename}`,
      alt: t(en, fr),
      aspect: "landscape",
      position: "center",
    };
  }

  function readMore(
    destination: RouteId
  ) {
    return {
      primary: {
        label: t(
          "Discover More",
          "En savoir plus"
        ),
        routeId: destination,
      },
    };
  }

  function partnershipCTA(): ContentSection {
    return {
      id: "build-together",

      title: t(
        "Let's Turn Opportunity into Lasting Value.",
        "Transformons les opportunités en valeur durable."
      ),

      paragraphs: [
        t(
          "We welcome collaboration with investors, businesses, developers, entrepreneurs, institutions and strategic partners.",
          "Nous encourageons la collaboration avec les investisseurs, les entreprises, les promoteurs, les entrepreneurs, les institutions et les partenaires stratégiques."
        ),
      ],

      layout: "cta",
      theme: "dark",

      cta: {
        primary: {
          label: t(
            "Partner With Us",
            "Devenez notre partenaire"
          ),
          routeId: "partnerships",
        },

        secondary: {
          label: t(
            "Contact Us",
            "Contactez-nous"
          ),
          routeId: "contact",
        },
      },
    };
  }

  function createPage(
    title: string,
    description: string,
    seoTitle: string,
    eyebrow: string,
    sections: ContentSection[],
    relatedPages: RouteId[],
    heroImage?: ContentImage
  ): PageContent {
    return {
      routeId,
      locale,

      status: "published",
      template: "corporate",

      title,
      description,

      seo: {
        title: seoTitle,
        description,
        indexable: true,
      },

      hero: {
        title,
        eyebrow,
        description,
        image: heroImage,
      },

      sections,
      relatedPages,

      searchable: true,
      aiAccessible: true,

      sourceReferences:
        routeId === "equipmentRental"
          ? [
              "ACTION PLAN.docx",
              "FIN  FIN WHAT WE DO.docx",
            ]
          : ["FIN  FIN WHAT WE DO.docx"],
    };
  }

  /* =======================================================
     SHARED BUSINESS CAPABILITIES
     ======================================================= */

  const holdingCapabilities = translate([
    [
      "Invests in businesses, real estate, infrastructure, projects and special-purpose vehicles (SPVs).",
      "Investit dans les entreprises, l'immobilier, les infrastructures, les projets et les véhicules d'investissement dédiés (SPV).",
    ],
    [
      "Holds shares, equity, preference and convertible investments.",
      "Détient des actions, des participations, des investissements préférentiels et des instruments convertibles.",
    ],
    [
      "Establishes and participates in subsidiaries, affiliates and SPVs.",
      "Crée des filiales, des sociétés affiliées et des véhicules dédiés, et prend des participations dans ces structures.",
    ],
    [
      "Seeks long-term value through dividends, interest, distributions and capital appreciation.",
      "Recherche une valeur à long terme grâce aux dividendes, aux intérêts, aux distributions et à l'appréciation du capital.",
    ],
    [
      "Exercises strategic shareholder oversight.",
      "Exerce une supervision stratégique en qualité d'actionnaire.",
    ],
  ]);

  const managementCapabilities = translate([
    [
      "Manages real estate, infrastructure, business and investment assets.",
      "Gère les actifs immobiliers, les infrastructures, les actifs d'entreprise et les actifs d'investissement.",
    ],
    [
      "Monitors asset performance and financial returns.",
      "Suit la performance des actifs et les rendements financiers.",
    ],
    [
      "Optimises operations, capital allocation and asset productivity.",
      "Optimise les opérations, l'allocation des capitaux et la productivité des actifs.",
    ],
    [
      "Protects, develops and enhances the value of investments.",
      "Protège, développe et améliore la valeur des investissements.",
    ],
    [
      "Makes strategic investment, development and divestment decisions.",
      "Prend des décisions stratégiques d'investissement, de développement et de désinvestissement.",
    ],
  ]);

  const advisoryCapabilities = translate([
    [
      "Feasibility, investment, financial, business and project advisory.",
      "Conseil en faisabilité, investissement, finance, affaires et projets.",
    ],
    [
      "Investment and financial structuring.",
      "Structuration des investissements et des financements.",
    ],
    [
      "Project development, growth and market-entry strategies.",
      "Développement de projets, stratégies de croissance et d'entrée sur les marchés.",
    ],
    [
      "Partnerships, joint ventures, mergers and acquisitions, and restructuring.",
      "Partenariats, coentreprises, fusions-acquisitions et restructuration.",
    ],
    [
      "Strategic and corporate governance guidance.",
      "Conseil stratégique et accompagnement en gouvernance d'entreprise.",
    ],
  ]);

  /* Seven development priorities */

  const developmentItems = [
    {
      id: "mixed-use-development",

      title: t(
        "Mixed-Use & Urban Development",
        "Développement urbain et projets à usage mixte"
      ),

      description: t(
        "Integrated residential, commercial, hospitality and community environments.",
        "Des environnements intégrant logements, commerces, hôtellerie et équipements communautaires."
      ),
    },

    {
      id: "sustainable-buildings",

      title: t(
        "Sustainable & Resilient Buildings",
        "Bâtiments durables et résilients"
      ),

      description: t(
        "Resource-efficient, technology-enabled and future-ready assets.",
        "Des actifs économes en ressources, intégrant les technologies et préparés pour l'avenir."
      ),
    },

    {
      id: "urban-land-transformation",

      title: t(
        "Urban Land Transformation",
        "Transformation du foncier urbain"
      ),

      description: t(
        "Converting underdeveloped land into productive economic and community assets.",
        "Transformer les terrains sous-développés en actifs économiques et communautaires productifs."
      ),
    },

    {
      id: "affordable-housing",

      title: t(
        "Affordable & Sustainable Housing",
        "Logements abordables et durables"
      ),

      description: t(
        "Accessible, quality, commercially viable and resilient housing solutions.",
        "Des solutions de logement accessibles, de qualité, commercialement viables et résilientes."
      ),
    },

    {
      id: "smart-development",

      title: t(
        "Smart Development Solutions",
        "Solutions de développement intelligent"
      ),

      description: t(
        "Technology-driven improvements in efficiency, connectivity, security and functionality.",
        "Des améliorations fondées sur la technologie en matière d'efficacité, de connectivité, de sécurité et de fonctionnalité."
      ),
    },

    {
      id: "tourism-hospitality",

      title: t(
        "Tourism & Hospitality Infrastructure",
        "Infrastructures touristiques et hôtelières"
      ),

      description: t(
        "Destinations and accommodation that strengthen tourism, enterprise and local economies.",
        "Des destinations et des hébergements qui renforcent le tourisme, les entreprises et les économies locales."
      ),
    },

    {
      id: "enterprise-capacity",

      title: t(
        "Enterprise & Capacity Development",
        "Développement des entreprises et des capacités"
      ),

      description: t(
        "Supporting entrepreneurship, skills, institutional capability and inclusive growth.",
        "Soutenir l'entrepreneuriat, les compétences, les capacités institutionnelles et la croissance inclusive."
      ),
    },
  ];

  /* =======================================================
     PAGE 01 — WHAT WE DO
     ======================================================= */

  if (routeId === "whatWeDo") {
    const sections: ContentSection[] = [
      {
        id: "creating-value",

        title: t(
          "Creating Value by Navigating Complexity",
          "Créer de la valeur en maîtrisant la complexité"
        ),

        introduction: t(
          "Unlocking Opportunities. Building Productive Assets. Creating Lasting Value.",
          "Libérer les opportunités. Développer des actifs productifs. Créer une valeur durable."
        ),

        paragraphs: translate([
          [
            "At ELF–PROSPECTA–SAS, we connect capital, investment insight, development expertise, technical capabilities, strategic partnerships and disciplined execution to transform opportunities into productive, sustainable assets.",
            "Chez ELF–PROSPECTA–SAS, nous réunissons capitaux, expertise en investissement, compétences en développement, capacités techniques, partenariats stratégiques et exécution rigoureuse pour transformer les opportunités en actifs productifs et durables.",
          ],
          [
            "Our integrated approach enables us to identify opportunities, structure investments, develop projects, support enterprises and manage assets throughout their lifecycle—with an ownership mindset and a long-term commitment to value creation.",
            "Notre approche intégrée nous permet d'identifier les opportunités, de structurer les investissements, de développer des projets, d'accompagner les entreprises et de gérer les actifs tout au long de leur cycle de vie, avec une démarche de propriétaire et un engagement à long terme en faveur de la création de valeur.",
          ],
        ]),

        layout: "text",
        theme: "light",
      },

      {
        id: "three-integrated-areas",

        title: t(
          "We Operate Across Three Integrated Areas",
          "Nous intervenons dans trois domaines intégrés"
        ),

        items: [
          {
            id: "investment-holding",

            title: t(
              "Investment Holding",
              "Holding d'investissement"
            ),

            description: t(
              "Invest & Own",
              "Investir et détenir"
            ),

            paragraphs: holdingCapabilities,

            link: {
              label: t(
                "Explore Investment Holding",
                "Découvrir notre holding d'investissement"
              ),
              routeId: "investmentHolding",
            },
          },

          {
            id: "asset-management",

            title: t(
              "Asset Management",
              "Gestion d'actifs"
            ),

            description: t(
              "Manage & Grow",
              "Gérer et développer"
            ),

            paragraphs: managementCapabilities,

            link: {
              label: t(
                "Explore Asset Management",
                "Découvrir la gestion d'actifs"
              ),
              routeId: "assetManagement",
            },
          },

          {
            id: "strategic-advisory",

            title: t(
              "Strategic Advisory",
              "Conseil stratégique"
            ),

            description: t(
              "Advise & Structure",
              "Conseiller et structurer"
            ),

            paragraphs: advisoryCapabilities,

            link: {
              label: t(
                "Explore Strategic Advisory",
                "Découvrir le conseil stratégique"
              ),
              routeId: "strategicAdvisory",
            },
          },
        ],

        layout: "cards",
        theme: "soft",
      },

      {
        id: "development-focus",

        eyebrow: t(
          "Our Development Focus",
          "Nos priorités de développement"
        ),

        title: t(
          "Transforming Underutilized Potential into Productive Opportunity",
          "Transformer le potentiel sous-exploité en opportunités productives"
        ),

        paragraphs: [
          t(
            "We focus on opportunities where capital, land, expertise, technology, infrastructure and disciplined execution can unlock meaningful economic and social value.",
            "Nous privilégions les opportunités où les capitaux, le foncier, l'expertise, la technologie, les infrastructures et une exécution rigoureuse peuvent créer une valeur économique et sociale significative."
          ),
        ],

        items: developmentItems,

        layout: "cards",
        theme: "light",

        cta: readMore("developmentFocus"),
      },

      {
        id: "equipment-and-contracting",

        title: t(
          "Equipment Rental & Contracting",
          "Location de matériel et prestations de travaux"
        ),

        paragraphs: [
          t(
            "We provide equipment rental and contracting services to support real estate development, construction, infrastructure, land development and project-based activities.",
            "Nous proposons des services de location de matériel et des prestations de travaux pour soutenir le développement immobilier, la construction, les infrastructures, l'aménagement foncier et les activités liées aux projets."
          ),
        ],

        layout: "text",
        theme: "soft",

        cta: readMore("equipmentRental"),
      },

      {
        id: "our-strategic-lead",

        eyebrow: t(
          "Our Strategic Lead",
          "Notre approche stratégique"
        ),

        title: t(
          "Integrated Capabilities. Connected Opportunities. Greater Value.",
          "Des capacités intégrées. Des opportunités connectées. Une valeur accrue."
        ),

        paragraphs: [
          t(
            "We bring multiple capabilities together around an opportunity.",
            "Nous réunissons plusieurs capacités autour d'une même opportunité."
          ),
        ],

        items: [
          {
            id: "land",
            title: t("Land", "Foncier"),
          },
          {
            id: "capital",
            title: t("Capital", "Capitaux"),
          },
          {
            id: "development",
            title: t("Development", "Développement"),
          },
          {
            id: "equipment",
            title: t("Equipment", "Matériel"),
          },
          {
            id: "infrastructure",
            title: t("Infrastructure", "Infrastructures"),
          },
          {
            id: "enterprise",
            title: t("Enterprise", "Entreprise"),
          },
          {
            id: "technology",
            title: t("Technology", "Technologie"),
          },
          {
            id: "markets",
            title: t("Markets", "Marchés"),
          },
        ],

        layout: "cards",
        theme: "dark",

        cta: {
          title: t(
            "We Don't Just Look at What an Opportunity Is. We See What It Can Become.",
            "Nous ne regardons pas seulement ce qu'est une opportunité. Nous voyons ce qu'elle peut devenir."
          ),

          primary: {
            label: t(
              "Discover How We Create Value",
              "Découvrir comment nous créons de la valeur"
            ),
            routeId: "valueCreation",
          },
        },
      },

      {
        id: "discover-value",

        title: t(
          "Discover How We Create Value",
          "Découvrez comment nous créons de la valeur"
        ),

        introduction: t(
          "Discover how our platforms, capabilities and development initiatives translate opportunity into lasting results.",
          "Découvrez comment nos plateformes, nos capacités et nos initiatives de développement transforment les opportunités en résultats durables."
        ),

        items: [
          {
            id: "explore-projects",

            title: t(
              "Explore Our Projects",
              "Découvrir nos projets"
            ),

            link: {
              label: t("Explore Projects", "Voir les projets"),
              routeId: "opportunityPipeline",
            },
          },

          {
            id: "explore-investment",

            title: t(
              "Explore Investment Opportunities",
              "Explorer les opportunités d'investissement"
            ),

            link: {
              label: t(
                "Explore Opportunities",
                "Explorer les opportunités"
              ),
              routeId: "focus",
            },
          },

          {
            id: "explore-partnerships",

            title: t(
              "Partner With Us",
              "Devenez notre partenaire"
            ),

            link: {
              label: t(
                "Build Partnerships",
                "Construire des partenariats"
              ),
              routeId: "partnerships",
            },
          },
        ],

        layout: "cards",
        theme: "light",
      },
    ];

    return createPage(
      t("What We Do", "Nos activités"),

      t(
        "Discover our integrated investment holding, asset management, strategic advisory and development capabilities.",
        "Découvrez nos capacités intégrées en holding d'investissement, gestion d'actifs, conseil stratégique et développement."
      ),

      t(
        "What We Do — Investment, Asset Management & Advisory",
        "Nos activités — Investissement, gestion d'actifs et conseil"
      ),

      t(
        "Invest. Develop. Create Value.",
        "Investir. Développer. Créer de la valeur."
      ),

      sections,

      [
        "investmentHolding",
        "assetManagement",
        "strategicAdvisory",
        "developmentFocus",
        "equipmentRental",
      ],

      image(
        "what-we-do.webp",
        "Illustrative commercial and infrastructure development representing integrated investment capabilities.",
        "Illustration d'un développement commercial et d'infrastructures représentant des capacités d'investissement intégrées."
      )
    );
  }

  /* =======================================================
     PAGE 02 — INVESTMENT HOLDING
     ======================================================= */

  if (routeId === "investmentHolding") {
    const sections: ContentSection[] = [
      {
        id: "invest-and-own",

        title: t(
          "Invest & Own",
          "Investir et détenir"
        ),

        paragraphs: [
          t(
            "Investment holding is one of our three integrated business areas. Our approach connects capital with businesses, real estate, infrastructure and development opportunities through investment ownership and strategic shareholder oversight.",
            "La holding d'investissement constitue l'un de nos trois domaines d'activité intégrés. Notre approche relie les capitaux aux entreprises, à l'immobilier, aux infrastructures et aux opportunités de développement par la détention de participations et la supervision stratégique en qualité d'actionnaire."
          ),
        ],

        layout: "text",
        theme: "light",
      },

      {
        id: "holding-capabilities",

        title: t(
          "Our Investment Holding Capabilities",
          "Nos capacités en matière de holding d'investissement"
        ),

        bullets: holdingCapabilities,

        layout: "text",
        theme: "soft",
      },

      {
        id: "ownership-mindset",

        title: t(
          "An Ownership Mindset",
          "Une démarche de propriétaire"
        ),

        paragraphs: [
          t(
            "Our investment holding activities are connected with asset management, development expertise and strategic advisory, supporting a long-term approach to productive investment and value creation.",
            "Nos activités de holding d'investissement sont associées à la gestion d'actifs, à l'expertise en développement et au conseil stratégique, favorisant une approche à long terme de l'investissement productif et de la création de valeur."
          ),
        ],

        layout: "text",
        theme: "light",

        cta: readMore("assetManagement"),
      },

      partnershipCTA(),
    ];

    return createPage(
      t(
        "Investment Holding",
        "Holding d'investissement"
      ),

      t(
        "Explore our ownership-oriented approach to investments in enterprises, real estate, infrastructure, projects and strategic investment structures.",
        "Découvrez notre approche fondée sur la détention de participations dans les entreprises, l'immobilier, les infrastructures, les projets et les structures d'investissement stratégiques."
      ),

      t(
        "Investment Holding — Invest & Own",
        "Holding d'investissement — Investir et détenir"
      ),

      t("Invest & Own", "Investir et détenir"),

      sections,

      [
        "whatWeDo",
        "assetManagement",
        "strategicAdvisory",
        "investmentLens",
        "responsibleInvestment",
      ],

      image(
        "investment-holding.webp",
        "Illustrative investment and productive commercial assets.",
        "Illustration d'investissements et d'actifs commerciaux productifs."
      )
    );
  }

  /* =======================================================
     PAGE 03 — ASSET MANAGEMENT
     ======================================================= */

  if (routeId === "assetManagement") {
    const sections: ContentSection[] = [
      {
        id: "manage-and-grow",

        title: t(
          "Manage & Grow",
          "Gérer et développer"
        ),

        paragraphs: [
          t(
            "Our asset management activities focus on managing real estate, infrastructure, business and investment assets throughout their lifecycle.",
            "Nos activités de gestion d'actifs portent sur la gestion de l'immobilier, des infrastructures, des actifs d'entreprise et des actifs d'investissement tout au long de leur cycle de vie."
          ),

          t(
            "We seek to protect and develop investment value through performance monitoring, operational optimisation and disciplined capital allocation.",
            "Nous cherchons à protéger et à développer la valeur des investissements grâce au suivi des performances, à l'optimisation opérationnelle et à une allocation rigoureuse des capitaux."
          ),
        ],

        layout: "text",
        theme: "light",
      },

      {
        id: "asset-management-capabilities",

        title: t(
          "Our Asset Management Capabilities",
          "Nos capacités en gestion d'actifs"
        ),

        bullets: managementCapabilities,

        layout: "text",
        theme: "soft",
      },

      {
        id: "asset-lifecycle",

        title: t(
          "Managing Assets Throughout Their Lifecycle",
          "Gérer les actifs tout au long de leur cycle de vie"
        ),

        paragraphs: [
          t(
            "By connecting asset performance with strategic investment, development and divestment decisions, we seek to strengthen asset productivity and support long-term value creation.",
            "En reliant la performance des actifs aux décisions stratégiques d'investissement, de développement et de désinvestissement, nous cherchons à renforcer leur productivité et à favoriser la création de valeur à long terme."
          ),
        ],

        layout: "text",
        theme: "light",

        cta: readMore("valueCreation"),
      },

      partnershipCTA(),
    ];

    return createPage(
      t("Asset Management", "Gestion d'actifs"),

      t(
        "Discover our approach to asset performance, operational optimisation, portfolio management and sustainable long-term value creation.",
        "Découvrez notre approche de la performance des actifs, de l'optimisation opérationnelle, de la gestion de portefeuille et de la création de valeur durable."
      ),

      t(
        "Asset Management — Manage & Grow",
        "Gestion d'actifs — Gérer et développer"
      ),

      t("Manage & Grow", "Gérer et développer"),

      sections,

      [
        "whatWeDo",
        "investmentHolding",
        "strategicAdvisory",
        "valueCreation",
        "riskManagement",
      ],

      image(
        "asset-management.webp",
        "Illustrative portfolio management professionals reviewing investment assets.",
        "Illustration de professionnels de la gestion de portefeuille examinant des actifs d'investissement.",
        "/images/home"
      )
    );
  }

  /* =======================================================
     PAGE 04 — STRATEGIC ADVISORY
     ======================================================= */

  if (routeId === "strategicAdvisory") {
    const sections: ContentSection[] = [
      {
        id: "advise-and-structure",

        title: t(
          "Advise & Structure",
          "Conseiller et structurer"
        ),

        paragraphs: [
          t(
            "Our strategic advisory activities connect investment insight, financial structuring, project development and strategic guidance.",
            "Nos activités de conseil stratégique associent expertise en investissement, structuration financière, développement de projets et accompagnement stratégique."
          ),

          t(
            "Through our integrated capabilities, we support businesses and project partners in evaluating opportunities, navigating complexity and developing appropriate structures for growth.",
            "Grâce à nos capacités intégrées, nous accompagnons les entreprises et les partenaires de projets dans l'évaluation des opportunités, la gestion de la complexité et le développement de structures adaptées à la croissance."
          ),
        ],

        layout: "text",
        theme: "light",
      },

      {
        id: "advisory-capabilities",

        title: t(
          "Our Strategic Advisory Capabilities",
          "Nos capacités de conseil stratégique"
        ),

        bullets: advisoryCapabilities,

        layout: "text",
        theme: "soft",
      },

      {
        id: "connected-capabilities",

        title: t(
          "Connecting Expertise with Opportunity",
          "Relier l'expertise aux opportunités"
        ),

        paragraphs: [
          t(
            "Our advisory approach draws on investment insight, technical capabilities, strategic partnerships and practical development expertise.",
            "Notre approche du conseil s'appuie sur l'expertise en investissement, les capacités techniques, les partenariats stratégiques et l'expérience pratique en développement."
          ),
        ],

        layout: "text",
        theme: "light",

        cta: readMore("developmentFocus"),
      },

      partnershipCTA(),
    ];

    return createPage(
      t(
        "Strategic Advisory",
        "Conseil stratégique"
      ),

      t(
        "Explore our feasibility, investment, financial, business, project and corporate strategic advisory capabilities.",
        "Découvrez nos capacités de conseil en faisabilité, investissement, finance, affaires, projets et stratégie d'entreprise."
      ),

      t(
        "Strategic Advisory — Advise & Structure",
        "Conseil stratégique — Conseiller et structurer"
      ),

      t(
        "Advise & Structure",
        "Conseiller et structurer"
      ),

      sections,

      [
        "whatWeDo",
        "investmentHolding",
        "assetManagement",
        "developmentFocus",
        "partnerships",
      ],

      image(
        "strategic-advisory.webp",
        "Illustrative strategic advisors reviewing business and project development plans.",
        "Illustration de conseillers stratégiques examinant des plans d'affaires et de développement de projets."
      )
    );
  }

  /* =======================================================
     PAGE 05 — DEVELOPMENT FOCUS
     ======================================================= */

  if (routeId === "developmentFocus") {
    const sections: ContentSection[] = [
      {
        id: "productive-opportunities",

        title: t(
          "Transforming Underutilized Potential into Productive Opportunity",
          "Transformer le potentiel sous-exploité en opportunités productives"
        ),

        paragraphs: [
          t(
            "We focus on opportunities where capital, land, expertise, technology, infrastructure and disciplined execution can unlock meaningful economic and social value.",
            "Nous privilégions les opportunités où les capitaux, le foncier, l'expertise, la technologie, les infrastructures et une exécution rigoureuse peuvent créer une valeur économique et sociale significative."
          ),
        ],

        layout: "text",
        theme: "light",
      },

      {
        id: "development-priorities",

        title: t(
          "Our Seven Development Priorities",
          "Nos sept priorités de développement"
        ),

        items: developmentItems,

        layout: "cards",
        theme: "soft",
      },

      {
        id: "integrated-development",

        title: t(
          "Integrated Capabilities. Connected Opportunities.",
          "Des capacités intégrées. Des opportunités connectées."
        ),

        paragraphs: [
          t(
            "We connect land, capital, development, equipment, infrastructure, enterprise, technology and markets to pursue greater commercial, economic and developmental value.",
            "Nous relions le foncier, les capitaux, le développement, le matériel, les infrastructures, les entreprises, la technologie et les marchés afin de rechercher une valeur commerciale, économique et de développement accrue."
          ),

          t(
            "This integrated perspective enables us to see how assets, businesses, infrastructure and partnerships can work together to create greater value.",
            "Cette perspective intégrée nous permet de comprendre comment les actifs, les entreprises, les infrastructures et les partenariats peuvent collaborer pour créer davantage de valeur."
          ),
        ],

        layout: "text",
        theme: "light",

        cta: readMore("equipmentRental"),
      },

      {
        id: "explore-development-projects",

        title: t(
          "Explore Our Development Opportunities",
          "Découvrez nos opportunités de développement"
        ),

        items: [
          {
            id: "flagship-development",

            title: "Prospecta-Capitol Plaza & Resort",

            description: t(
              "Explore our proposed mixed-use commercial and hospitality development in Buea.",
              "Découvrez notre projet de développement commercial et hôtelier à usage mixte à Buea."
            ),

            link: {
              label: t(
                "Discover the Project",
                "Découvrir le projet"
              ),
              routeId: "prospectaCapitol",
            },
          },

          {
            id: "development-pipeline",

            title: t(
              "Our Opportunity Pipeline",
              "Notre portefeuille d'opportunités"
            ),

            link: {
              label: t(
                "Explore the Pipeline",
                "Explorer le portefeuille"
              ),
              routeId: "opportunityPipeline",
            },
          },
        ],

        layout: "cards",
        theme: "soft",
      },

      partnershipCTA(),
    ];

    return createPage(
      t(
        "Development Focus",
        "Priorités de développement"
      ),

      t(
        "Explore our seven development priorities across urban development, housing, sustainable buildings, tourism, enterprise and smart infrastructure solutions.",
        "Découvrez nos sept priorités de développement dans l'aménagement urbain, le logement, les bâtiments durables, le tourisme, les entreprises et les solutions d'infrastructures intelligentes."
      ),

      t(
        "Development Focus — Productive & Sustainable Assets",
        "Priorités de développement — Actifs productifs et durables"
      ),

      t(
        "Unlocking Underutilized Potential",
        "Libérer le potentiel sous-exploité"
      ),

      sections,

      [
        "whatWeDo",
        "equipmentRental",
        "focus",
        "opportunityPipeline",
        "prospectaCapitol",
      ],

      image(
        "development-focus.webp",
        "Illustrative mixed-use urban development integrating housing, commercial infrastructure and sustainable design.",
        "Illustration d'un développement urbain à usage mixte intégrant logements, infrastructures commerciales et conception durable."
      )
    );
  }

  /* =======================================================
     PAGE 06 — EQUIPMENT RENTAL & CONTRACTING
     ======================================================= */

  const sections: ContentSection[] = [
    {
      id: "equipment-rental-overview",

      title: t(
        "Reliable Equipment. Practical Solutions. Professional Execution.",
        "Matériel fiable. Solutions pratiques. Exécution professionnelle."
      ),

      paragraphs: translate([
        [
          "ELF–PROSPECTA–SAS provides equipment rental and contracting services to support real estate development, construction, infrastructure, land development and other project-based activities.",
          "ELF–PROSPECTA–SAS propose des services de location de matériel et des prestations de travaux pour soutenir le développement immobilier, la construction, les infrastructures, l'aménagement foncier et d'autres activités liées aux projets.",
        ],
        [
          "We seek to provide clients and project partners with access to appropriate equipment, operational resources and contracting capabilities without requiring them to carry the full burden of equipment ownership and related operational costs.",
          "Nous cherchons à donner aux clients et aux partenaires de projets accès à du matériel adapté, à des ressources opérationnelles et à des capacités de réalisation de travaux, sans leur imposer l'intégralité des coûts de propriété et d'exploitation du matériel.",
        ],
      ]),

      layout: "text",
      theme: "light",
    },

    {
      id: "supported-projects",

      title: t(
        "Projects and Activities We Support",
        "Les projets et activités que nous accompagnons"
      ),

      bullets: translate([
        [
          "Construction and building projects",
          "Projets de construction et de bâtiment",
        ],
        [
          "Real estate and land development",
          "Développement immobilier et aménagement foncier",
        ],
        [
          "Infrastructure and civil works",
          "Infrastructures et travaux de génie civil",
        ],
        [
          "Site preparation and development",
          "Préparation et aménagement de sites",
        ],
        [
          "Project-related contracting",
          "Prestations de travaux liées aux projets",
        ],
        [
          "Equipment deployment and operational support",
          "Déploiement du matériel et soutien opérationnel",
        ],
        [
          "Other commercial and development activities requiring specialized equipment",
          "Autres activités commerciales et de développement nécessitant du matériel spécialisé",
        ],
      ]),

      layout: "text",
      theme: "soft",
    },

    {
      id: "equipment-value-proposition",

      title: t(
        "Our Value Proposition",
        "Notre proposition de valeur"
      ),

      introduction: t(
        "We combine equipment availability, operational capability and project understanding to help clients execute projects more efficiently.",
        "Nous associons disponibilité du matériel, capacités opérationnelles et compréhension des projets pour aider nos clients à réaliser leurs projets plus efficacement."
      ),

      items: [
        {
          id: "reliability",

          title: t("Reliability", "Fiabilité"),

          description: t(
            "Providing practical equipment and contracting solutions aligned with project requirements.",
            "Fournir du matériel et des solutions pratiques de réalisation de travaux adaptés aux exigences des projets."
          ),
        },

        {
          id: "flexibility",

          title: t("Flexibility", "Flexibilité"),

          description: t(
            "Supporting projects through rental and contracting arrangements suited to different operational needs.",
            "Accompagner les projets grâce à des modalités de location et de prestations adaptées aux différents besoins opérationnels."
          ),
        },

        {
          id: "efficiency",

          title: t("Efficiency", "Efficacité"),

          description: t(
            "Helping clients access productive equipment without necessarily making significant upfront capital investments in ownership.",
            "Aider les clients à accéder à du matériel productif sans nécessairement engager d'importants investissements initiaux pour son acquisition."
          ),
        },

        {
          id: "professional-execution",

          title: t(
            "Professional Execution",
            "Exécution professionnelle"
          ),

          description: t(
            "Supporting projects with a disciplined approach to service delivery, coordination and performance.",
            "Accompagner les projets par une approche rigoureuse de la prestation de services, de la coordination et de la performance."
          ),
        },

        {
          id: "partnership",

          title: t(
            "Partnership",
            "Partenariat"
          ),

          description: t(
            "Working alongside developers, contractors, businesses and institutions to help move projects from plan to execution.",
            "Travailler aux côtés des promoteurs, entrepreneurs, entreprises et institutions pour faire passer les projets de la planification à l'exécution."
          ),
        },
      ],

      layout: "cards",
      theme: "light",
    },

    {
      id: "more-than-equipment",

      title: t(
        "More Than Equipment",
        "Bien plus que du matériel"
      ),

      paragraphs: translate([
        [
          "Our objective is not simply to rent equipment.",
          "Notre objectif ne se limite pas à la location de matériel.",
        ],
        [
          "We provide practical resources that help turn projects, development plans and investment opportunities into executed reality.",
          "Nous fournissons des ressources pratiques qui contribuent à concrétiser les projets, les plans de développement et les opportunités d'investissement.",
        ],
        [
          "Through Equipment Rental & Contracting, ELF–PROSPECTA–SAS strengthens its broader platform by connecting assets, equipment, contracting capability and project execution.",
          "Grâce à la location de matériel et aux prestations de travaux, ELF–PROSPECTA–SAS renforce sa plateforme globale en reliant actifs, matériel, capacités de réalisation de travaux et exécution de projets.",
        ],
      ]),

      layout: "text",
      theme: "soft",

      cta: readMore("developmentFocus"),
    },

    {
      id: "equipment-enquiries",

      eyebrow: t(
        "Equipment. Contracting. Project Support.",
        "Matériel. Travaux. Soutien aux projets."
      ),

      title: t(
        "Equipping Development. Supporting Execution. Creating Value.",
        "Équiper le développement. Soutenir l'exécution. Créer de la valeur."
      ),

      layout: "cta",
      theme: "dark",

      cta: {
        primary: {
          label: t(
            "Discuss Your Project",
            "Parlons de votre projet"
          ),
          routeId: "contact",
        },

        secondary: {
          label: t(
            "Partner With Us",
            "Devenez notre partenaire"
          ),
          routeId: "partnerships",
        },
      },
    },
  ];

  return createPage(
    t(
      "Equipment Rental & Contracting",
      "Location de matériel et prestations de travaux"
    ),

    t(
      "Discover equipment rental, contracting and operational support for construction, real estate, infrastructure, land development and commercial projects.",
      "Découvrez nos services de location de matériel, de réalisation de travaux et de soutien opérationnel pour la construction, l'immobilier, les infrastructures, l'aménagement foncier et les projets commerciaux."
    ),

    t(
      "Equipment Rental & Contracting Services",
      "Services de location de matériel et prestations de travaux"
    ),

    t(
      "Supporting Project Execution",
      "Soutenir l'exécution des projets"
    ),

    sections,

    [
      "whatWeDo",
      "developmentFocus",
      "strategicAdvisory",
      "partnerships",
      "contact",
    ],

    image(
      "equipment-rental.webp",
      "Illustrative construction machinery and civil engineering equipment at a development site.",
      "Illustration d'engins de construction et de matériel de génie civil sur un site de développement."
    )
  );
}
