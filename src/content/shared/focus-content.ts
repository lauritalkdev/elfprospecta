
import type { Locale } from "@/config/locales";
import type { RouteId } from "@/config/routes";

import type {
  PageContent,
  ContentSection,
  ContentImage,
} from "@/types/content";

/* =========================================================
   ELF-PROSPECTA-SAS
   Investment focus, sectors and geographical opportunities

   Primary source:
   FIN  OUR FOCUS.docx
   ========================================================= */

export type FocusRouteId =
  | "focus"
  | "sectors"
  | "geographicalFocus";

type Bilingual = readonly [string, string];

interface SectorDefinition {
  id: string;
  title: Bilingual;
  description: Bilingual;
  image: string;
  imageAlt: Bilingual;
  relatedRoute: RouteId;
}

/* =========================================================
   NINE PRIORITY INVESTMENT SECTORS
   ========================================================= */

const SECTORS: readonly SectorDefinition[] = [
  {
    id: "real-estate",

    title: [
      "Real Estate & Asset Management",
      "Immobilier et gestion d'actifs",
    ],

    description: [
      "Investing in, developing, managing and repositioning residential, commercial, mixed-use, hospitality and other high-potential assets to improve performance and long-term value.",
      "Investir dans des actifs résidentiels, commerciaux, hôteliers, à usage mixte et autres actifs à fort potentiel, les développer, les gérer et les repositionner afin d'améliorer leur performance et leur valeur à long terme.",
    ],

    image:
      "/images/home/asset-management.webp",

    imageAlt: [
      "Illustrative real estate investment and asset portfolio management.",
      "Illustration de l'investissement immobilier et de la gestion de portefeuilles d'actifs.",
    ],

    relatedRoute: "assetManagement",
  },

  {
    id: "affordable-housing",

    title: [
      "Affordable & Mixed-Use Housing",
      "Logements abordables et projets à usage mixte",
    ],

    description: [
      "Developing commercially viable housing and mixed-use environments that respond to the needs of growing urban populations, households, entrepreneurs and SMEs.",
      "Développer des logements commercialement viables et des environnements à usage mixte répondant aux besoins des populations urbaines croissantes, des ménages, des entrepreneurs et des PME.",
    ],

    image:
      "/images/sectors/affordable-housing.webp",

    imageAlt: [
      "Illustrative affordable and sustainable African housing development.",
      "Illustration d'un projet africain de logements abordables et durables.",
    ],

    relatedRoute: "developmentFocus",
  },

  {
    id: "sustainable-tourism",

    title: [
      "Sustainable Tourism & Affordable Lodging",
      "Tourisme durable et hébergement abordable",
    ],

    description: [
      "Supporting hospitality, furnished apartments, affordable lodging, tourism-related real estate and sustainable destinations that create income, employment and local economic opportunities.",
      "Soutenir l'hôtellerie, les appartements meublés, l'hébergement abordable, l'immobilier touristique et les destinations durables favorisant les revenus, l'emploi et les opportunités économiques locales.",
    ],

    image:
      "/images/home/productive-destinations.webp",

    imageAlt: [
      "Illustrative commercial and hospitality development.",
      "Illustration d'un développement commercial et hôtelier.",
    ],

    relatedRoute: "prospectaCapitol",
  },

  {
    id: "enterprise-growth",

    title: [
      "SME & Enterprise Growth",
      "Croissance des PME et des entreprises",
    ],

    description: [
      "Supporting promising businesses and entrepreneurs through capital, strategic advisory, commercial infrastructure, market access, capacity development and growth solutions.",
      "Soutenir les entreprises prometteuses et les entrepreneurs grâce aux capitaux, au conseil stratégique, aux infrastructures commerciales, à l'accès aux marchés, au développement des capacités et aux solutions de croissance.",
    ],

    image:
      "/images/home/enterprise-growth.webp",

    imageAlt: [
      "Illustrative African entrepreneurs and skilled employees.",
      "Illustration d'entrepreneurs africains et de salariés qualifiés.",
    ],

    relatedRoute: "enterpriseGrowth",
  },

  {
    id: "ict-digital-solutions",

    title: [
      "ICT & Digital Solutions",
      "TIC et solutions numériques",
    ],

    description: [
      "Backing technologies and digital platforms that improve connectivity, productivity, market access, service delivery and participation in the digital economy.",
      "Soutenir les technologies et les plateformes numériques qui améliorent la connectivité, la productivité, l'accès aux marchés, la prestation de services et la participation à l'économie numérique.",
    ],

    image:
      "/images/home/digital-africa.webp",

    imageAlt: [
      "Illustrative African technology and innovation environment.",
      "Illustration d'un environnement africain de technologie et d'innovation.",
    ],

    relatedRoute: "technology",
  },

  {
    id: "fintech",

    title: [
      "Fintech & Financial Inclusion",
      "Fintech et inclusion financière",
    ],

    description: [
      "Supporting innovative solutions that expand access to payments, savings, credit, insurance and other financial services, particularly for underserved individuals and businesses.",
      "Soutenir les solutions innovantes qui élargissent l'accès aux paiements, à l'épargne, au crédit, à l'assurance et aux autres services financiers, notamment pour les particuliers et les entreprises insuffisamment desservis.",
    ],

    image:
      "/images/sectors/fintech-financial-inclusion.webp",

    imageAlt: [
      "Illustrative digital financial services supporting African businesses.",
      "Illustration de services financiers numériques soutenant les entreprises africaines.",
    ],

    relatedRoute: "technology",
  },

  {
    id: "renewable-energy",

    title: [
      "Renewable Energy & Energy Access",
      "Énergies renouvelables et accès à l'énergie",
    ],

    description: [
      "Exploring scalable renewable-energy opportunities, including solar and distributed energy systems, that improve access to reliable, affordable and sustainable power.",
      "Explorer les opportunités évolutives dans les énergies renouvelables, notamment les systèmes solaires et énergétiques décentralisés, qui améliorent l'accès à une énergie fiable, abordable et durable.",
    ],

    image:
      "/images/hero/hero-04.webp",

    imageAlt: [
      "Illustrative renewable energy infrastructure.",
      "Illustration d'infrastructures d'énergie renouvelable.",
    ],

    relatedRoute: "responsibleInvestment",
  },

  {
    id: "civil-works",

    title: [
      "Civil Works, Infrastructure & Construction",
      "Génie civil, infrastructures et construction",
    ],

    description: [
      "Participating in opportunities involving site development, construction, urban infrastructure, rehabilitation and productive infrastructure that enable economic and real estate development.",
      "Participer aux opportunités liées à l'aménagement de sites, à la construction, aux infrastructures urbaines, à la réhabilitation et aux infrastructures productives qui favorisent le développement économique et immobilier.",
    ],

    image:
      "/images/services/equipment-rental.webp",

    imageAlt: [
      "Illustrative civil engineering and construction activity.",
      "Illustration d'activités de génie civil et de construction.",
    ],

    relatedRoute: "developmentFocus",
  },

  {
    id: "quarrying-aggregates",

    title: [
      "Quarrying, Aggregates & Construction Equipment",
      "Carrières, granulats et matériel de construction",
    ],

    description: [
      "Supporting the production of construction materials, including rock extraction and crushing into construction aggregates using mobile crushing equipment, alongside heavy-duty construction and earthmoving equipment leasing and related project-support solutions.",
      "Soutenir la production de matériaux de construction, notamment l'extraction et le concassage de roches en granulats à l'aide d'équipements mobiles de concassage, ainsi que la location d'engins lourds de construction et de terrassement et les solutions connexes de soutien aux projets.",
    ],

    image:
      "/images/sectors/quarrying-aggregates.webp",

    imageAlt: [
      "Illustrative quarry, aggregate processing and construction equipment.",
      "Illustration d'une carrière, du traitement des granulats et du matériel de construction.",
    ],

    relatedRoute: "equipmentRental",
  },
];

/* =========================================================
   BILINGUAL CONTENT BUILDER
   ========================================================= */

export function buildFocusContent(
  routeId: FocusRouteId,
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
  ): string[] =>
    entries.map(local);

  function image(
    src: string,
    alt: Bilingual
  ): ContentImage {
    return {
      src,
      alt: local(alt),
      aspect: "landscape",
      position: "center",
    };
  }

  function readMore(
    destination: RouteId
  ) {
    return {
      primary: {
        routeId: destination,
        label: t(
          "Discover More",
          "En savoir plus"
        ),
      },
    };
  }

  function createPage(
    title: string,
    description: string,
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
        title,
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

      sourceReferences: [
        "FIN  OUR FOCUS.docx",
      ],
    };
  }

  function opportunityCTA(): ContentSection {
    return {
      id: "explore-opportunity",

      title: t(
        "Bring Us the Opportunity. Let's Explore Its Potential.",
        "Présentez-nous votre opportunité. Explorons son potentiel."
      ),

      paragraphs: [
        t(
          "We welcome conversations with business owners, entrepreneurs, developers, project sponsors, asset owners, institutions and investment partners whose opportunities align with our investment focus.",
          "Nous encourageons les échanges avec les chefs d'entreprise, entrepreneurs, promoteurs, porteurs de projets, propriétaires d'actifs, institutions et partenaires d'investissement dont les opportunités correspondent à nos priorités."
        ),

        t(
          "Potential investments remain subject to appropriate assessment, due diligence, approvals and applicable requirements.",
          "Les investissements potentiels restent soumis à une évaluation appropriée, à une diligence raisonnable, aux approbations et aux exigences applicables."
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
          routeId: "partnerships",

          label: t(
            "Partner With Us",
            "Devenez notre partenaire"
          ),
        },
      },
    };
  }

  /* =======================================================
     PAGE 01 — OUR FOCUS
     ======================================================= */

  if (routeId === "focus") {
    const sections: ContentSection[] = [
      {
        id: "focus-overview",

        title: t(
          "Leveraging Capital for the SDGs. Advancing Inclusive Growth. Building What Lasts.",
          "Mobiliser les capitaux pour les ODD. Promouvoir la croissance inclusive. Construire ce qui dure."
        ),

        paragraphs: translate([
          [
            "At ELF–PROSPECTA–SAS, our focus is on mobilizing and deploying capital, expertise, innovation and disciplined execution to advance opportunities that contribute to sustainable development and long-term value creation.",
            "Chez ELF–PROSPECTA–SAS, nous mobilisons et déployons des capitaux, de l'expertise, de l'innovation et une exécution rigoureuse pour faire progresser les opportunités contribuant au développement durable et à la création de valeur à long terme.",
          ],
          [
            "We seek to transform capital into productive enterprises, sustainable assets, stronger infrastructure, expanded opportunity and resilient communities, particularly in markets where well-directed investment can generate meaningful economic, social and environmental progress.",
            "Nous cherchons à transformer les capitaux en entreprises productives, actifs durables, infrastructures renforcées, opportunités élargies et communautés résilientes, notamment sur les marchés où des investissements bien orientés peuvent générer un progrès économique, social et environnemental significatif.",
          ],
          [
            "We believe capital creates its greatest value when it does more than finance activity. It builds capability, expands opportunity, strengthens resilience and creates lasting impact.",
            "Nous croyons que le capital crée sa plus grande valeur lorsqu'il fait plus que financer des activités. Il développe les capacités, élargit les opportunités, renforce la résilience et crée un impact durable.",
          ],
        ]),

        layout: "text",
        theme: "light",
      },

      {
        id: "three-focus-pillars",

        title: t(
          "Our Three Focus Pillars",
          "Nos trois piliers stratégiques"
        ),

        items: [
          {
            id: "inclusive-growth",

            value: "01",

            title: t(
              "Empower Inclusive Growth",
              "Favoriser la croissance inclusive"
            ),

            description: t(
              "Turning Capital into Opportunity.",
              "Transformer le capital en opportunités."
            ),

            paragraphs: translate([
              [
                "We support innovative, scalable and commercially viable enterprises and initiatives that expand economic participation and create pathways to shared prosperity.",
                "Nous soutenons les entreprises et initiatives innovantes, évolutives et commercialement viables qui élargissent la participation économique et ouvrent la voie à une prospérité partagée.",
              ],
              [
                "Strengthen businesses and SMEs; support entrepreneurs and innovation; create jobs and productive livelihoods; expand markets and improve access to resources and capabilities.",
                "Renforcer les entreprises et les PME ; soutenir les entrepreneurs et l'innovation ; créer des emplois et des moyens de subsistance productifs ; élargir les marchés et améliorer l'accès aux ressources et aux capacités.",
              ],
              [
                "Our objective is to ensure that capital contributes to broader participation, stronger enterprises and more inclusive economic growth.",
                "Notre objectif est de faire en sorte que le capital contribue à une participation plus large, à des entreprises renforcées et à une croissance économique plus inclusive.",
              ],
            ]),
          },

          {
            id: "sustainable-resilience",

            value: "02",

            title: t(
              "Build Sustainable Resilience",
              "Construire une résilience durable"
            ),

            description: t(
              "Creating Value That Endures.",
              "Créer une valeur qui dure."
            ),

            paragraphs: translate([
              [
                "We focus on businesses, assets, infrastructure and projects designed to deliver long-term performance, adaptability, sustainability and responsible growth.",
                "Nous privilégions les entreprises, les actifs, les infrastructures et les projets conçus pour offrir une performance à long terme, une capacité d'adaptation, une durabilité et une croissance responsable.",
              ],
              [
                "We seek to promote sustainable real estate and infrastructure, productive assets, resource efficiency, responsible development and stronger business models.",
                "Nous cherchons à promouvoir l'immobilier et les infrastructures durables, les actifs productifs, l'efficacité des ressources, le développement responsable et des modèles économiques renforcés.",
              ],
              [
                "Our objective is to build assets, enterprises and systems that can perform today, adapt tomorrow and continue creating value over time.",
                "Notre objectif est de développer des actifs, des entreprises et des systèmes capables d'être performants aujourd'hui, de s'adapter demain et de continuer à créer de la valeur.",
              ],
            ]),
          },

          {
            id: "development-partnerships",

            value: "03",

            title: t(
              "Catalyze Partnerships for Development",
              "Catalyser les partenariats pour le développement"
            ),

            description: t(
              "Combining Capital, Capability and Collective Action.",
              "Associer capital, capacités et action collective."
            ),

            paragraphs: translate([
              [
                "The SDGs and broader development challenges require collaboration among investors, enterprises, institutions, professionals, communities and strategic partners.",
                "Les ODD et les défis plus larges du développement nécessitent une collaboration entre investisseurs, entreprises, institutions, professionnels, communautés et partenaires stratégiques.",
              ],
              [
                "We seek partnerships combining financial and human capital, expertise, technology, networks, market access, institutional capacity and execution capability.",
                "Nous recherchons des partenariats associant capital financier et humain, expertise, technologie, réseaux, accès aux marchés, capacités institutionnelles et capacités d'exécution.",
              ],
              [
                "Our objective is to mobilize complementary resources, unlock opportunities, accelerate progress and multiply investment impact.",
                "Notre objectif est de mobiliser des ressources complémentaires, de libérer les opportunités, d'accélérer le progrès et de multiplier l'impact des investissements.",
              ],
            ]),
          },
        ],

        layout: "cards",
        theme: "soft",
      },

      {
        id: "priority-sectors",

        title: t(
          "Our Priority Investment Sectors",
          "Nos secteurs d'investissement prioritaires"
        ),

        introduction: t(
          "We concentrate on sectors where market demand, investment potential, productive asset creation and measurable development impact intersect.",
          "Nous nous concentrons sur les secteurs où convergent la demande du marché, le potentiel d'investissement, la création d'actifs productifs et un impact mesurable sur le développement."
        ),

        items: SECTORS.map(
          (sector) => ({
            id: sector.id,

            title: local(sector.title),

            description:
              local(sector.description),
          })
        ),

        layout: "cards",
        theme: "light",

        cta: readMore("sectors"),
      },

      {
        id: "geographical-focus",

        title: t(
          "Unlocking Potential. Driving Progress in Sub-Saharan Africa.",
          "Libérer le potentiel. Stimuler le progrès en Afrique subsaharienne."
        ),

        paragraphs: [
          t(
            "Our primary geographical focus is Sub-Saharan Africa, with particular interest in underserved and emerging markets where demographic growth, urbanization, infrastructure requirements and expanding consumer demand create opportunities for transformative investment.",
            "Notre principale zone géographique d'intérêt est l'Afrique subsaharienne, avec un intérêt particulier pour les marchés émergents et insuffisamment desservis, où la croissance démographique, l'urbanisation, les besoins en infrastructures et l'augmentation de la demande créent des opportunités d'investissement transformateur."
          ),
        ],

        image: image(
          "/images/home/emerging-markets.webp",

          [
            "Illustrative African commercial market.",
            "Illustration d'un marché commercial africain.",
          ]
        ),

        layout: "split",
        theme: "soft",

        cta: readMore("geographicalFocus"),
      },

      {
        id: "where-we-invest",

        title: t(
          "Where We Invest",
          "Où nous investissons"
        ),

        introduction: t(
          "We pursue opportunities across the investment lifecycle, from emerging ventures to established businesses and underutilized assets.",
          "Nous recherchons des opportunités tout au long du cycle d'investissement, des entreprises émergentes aux entreprises établies et aux actifs sous-utilisés."
        ),

        items: [
          {
            id: "high-potential-businesses",

            title: t(
              "High-Potential Businesses",
              "Entreprises à fort potentiel"
            ),

            description: t(
              "Businesses with sound fundamentals, clear market opportunities, capable leadership and sustainable growth potential.",
              "Entreprises présentant des fondamentaux solides, des opportunités de marché claires, un leadership compétent et un potentiel de croissance durable."
            ),
          },

          {
            id: "startups-smes",

            title: t(
              "Start-Ups, Growth Ventures & SMEs",
              "Start-up, entreprises en croissance et PME"
            ),

            description: t(
              "Innovative and scalable enterprises, including suitable special-purpose vehicles, with the potential to create jobs, expand markets and generate economic opportunity.",
              "Entreprises innovantes et évolutives, y compris les véhicules d'investissement dédiés appropriés, susceptibles de créer des emplois, d'élargir les marchés et de générer des opportunités économiques."
            ),
          },

          {
            id: "productive-assets",

            title: t(
              "Productive & Underutilized Assets",
              "Actifs productifs et sous-utilisés"
            ),

            description: t(
              "Real estate, land, infrastructure, equipment and other assets where strategic investment and active management can unlock greater productivity and value.",
              "Immobilier, foncier, infrastructures, équipements et autres actifs dont l'investissement stratégique et la gestion active peuvent améliorer la productivité et la valeur."
            ),
          },

          {
            id: "development-opportunities",

            title: t(
              "Development Opportunities",
              "Opportunités de développement"
            ),

            description: t(
              "Projects addressing clear market needs across housing, infrastructure, tourism, energy, technology and community development.",
              "Projets répondant à des besoins clairement identifiés dans le logement, les infrastructures, le tourisme, l'énergie, la technologie et le développement communautaire."
            ),
          },

          {
            id: "impact-opportunities",

            title: t(
              "Purpose-Driven & Impact Opportunities",
              "Opportunités à finalité et à impact"
            ),

            description: t(
              "Businesses and projects combining commercial potential with measurable contributions to inclusive growth, resilience, sustainability and improved livelihoods.",
              "Entreprises et projets associant potentiel commercial et contributions mesurables à la croissance inclusive, à la résilience, à la durabilité et à l'amélioration des conditions de vie."
            ),
          },

          {
            id: "strategic-partnerships",

            title: t(
              "Strategic Partnerships",
              "Partenariats stratégiques"
            ),

            description: t(
              "Co-investments, joint ventures and development partnerships combining capital, assets, expertise, technology and market access.",
              "Co-investissements, coentreprises et partenariats de développement associant capitaux, actifs, expertise, technologie et accès aux marchés."
            ),
          },
        ],

        layout: "cards",
        theme: "light",
      },

      {
        id: "investment-criteria",

        title: t(
          "We Look for Opportunities That Can Grow, Endure and Create Value.",
          "Nous recherchons des opportunités capables de croître, de durer et de créer de la valeur."
        ),

        paragraphs: [
          t(
            "Our investment criteria consider commercial viability, growth potential, resilience, governance, productive value, sustainability, impact and partnership readiness.",
            "Nos critères d'investissement prennent en compte la viabilité commerciale, le potentiel de croissance, la résilience, la gouvernance, la valeur productive, la durabilité, l'impact et l'ouverture aux partenariats."
          ),
        ],

        layout: "text",
        theme: "dark",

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

      {
        id: "our-impact-lens",

        title: t(
          "Our Impact Lens",
          "Notre grille d'analyse de l'impact"
        ),

        introduction: t(
          "Impact is not separate from investment. It is part of how we identify and create value.",
          "L'impact n'est pas distinct de l'investissement. Il fait partie de notre manière d'identifier et de créer de la valeur."
        ),

        items: [
          {
            id: "economic-opportunity",

            title: t(
              "Economic Opportunity",
              "Opportunités économiques"
            ),

            description: t(
              "Jobs, enterprise growth, productive assets and stronger markets.",
              "Emplois, croissance des entreprises, actifs productifs et marchés renforcés."
            ),
          },

          {
            id: "inclusive-growth",

            title: t(
              "Inclusive Growth",
              "Croissance inclusive"
            ),

            description: t(
              "Greater access to housing, finance, technology, energy and economic participation.",
              "Un meilleur accès au logement, à la finance, à la technologie, à l'énergie et à la participation économique."
            ),
          },

          {
            id: "resilient-communities",

            title: t(
              "Resilient Communities",
              "Communautés résilientes"
            ),

            description: t(
              "Infrastructure, sustainable development and enterprises capable of adapting to change.",
              "Infrastructures, développement durable et entreprises capables de s'adapter aux changements."
            ),
          },

          {
            id: "sustainable-development",

            title: t(
              "Sustainable Development",
              "Développement durable"
            ),

            description: t(
              "Responsible resource use, energy efficiency, environmental stewardship and long-term asset value.",
              "Utilisation responsable des ressources, efficacité énergétique, gestion environnementale et valeur durable des actifs."
            ),
          },
        ],

        layout: "cards",
        theme: "soft",

        cta: readMore("impact"),
      },

      {
        id: "integrated-approach",

        title: t(
          "Our Integrated Approach",
          "Notre approche intégrée"
        ),

        introduction: t(
          "We connect investment, advisory, development, asset management and strategic partnerships through a disciplined value-creation process.",
          "Nous relions investissement, conseil, développement, gestion d'actifs et partenariats stratégiques à travers un processus rigoureux de création de valeur."
        ),

        items: [
          {
            id: "identify",
            value: "01",
            title: t("Identify", "Identifier"),
          },
          {
            id: "structure",
            value: "02",
            title: t("Structure", "Structurer"),
          },
          {
            id: "invest",
            value: "03",
            title: t("Invest", "Investir"),
          },
          {
            id: "develop",
            value: "04",
            title: t("Develop", "Développer"),
          },
          {
            id: "manage",
            value: "05",
            title: t("Manage", "Gérer"),
          },
          {
            id: "scale",
            value: "06",
            title: t("Scale", "Changer d'échelle"),
          },
          {
            id: "create-impact",
            value: "07",
            title: t(
              "Create Impact",
              "Créer un impact"
            ),
          },
        ],

        layout: "cards",
        theme: "light",

        cta: readMore("valueCreation"),
      },

      {
        id: "opportunity-to-value",

        title: t(
          "From Opportunity to Lasting Value",
          "De l'opportunité à la valeur durable"
        ),

        paragraphs: translate([
          [
            "Opportunity becomes investment. Investment becomes productive assets. Assets generate performance. Performance creates broader economic value.",
            "L'opportunité devient investissement. L'investissement devient actif productif. Les actifs génèrent des performances. La performance crée une valeur économique plus large.",
          ],
          [
            "We seek to transform overlooked potential into productive value, strengthening businesses, developing assets, enabling markets, creating opportunities and contributing to more resilient and inclusive economies.",
            "Nous cherchons à transformer le potentiel négligé en valeur productive, en renforçant les entreprises, en développant des actifs, en facilitant l'accès aux marchés, en créant des opportunités et en contribuant à des économies plus résilientes et inclusives.",
          ],
        ]),

        layout: "text",
        theme: "soft",
      },

      opportunityCTA(),
    ];

    return createPage(
      t("Our Focus", "Nos priorités"),

      t(
        "Explore our investment focus, three strategic pillars, nine priority sectors and commitment to sustainable development in Sub-Saharan Africa.",
        "Découvrez nos priorités d'investissement, nos trois piliers stratégiques, nos neuf secteurs prioritaires et notre engagement envers le développement durable en Afrique subsaharienne."
      ),

      t(
        "Leveraging Capital for the SDGs",
        "Mobiliser les capitaux pour les ODD"
      ),

      sections,

      [
        "sectors",
        "geographicalFocus",
        "investmentCriteria",
        "investmentLens",
        "opportunityPipeline",
        "impact",
      ],

      image(
        "/images/home/sustainable-value.webp",

        [
          "Illustrative sustainable infrastructure and productive development.",
          "Illustration d'infrastructures durables et de développement productif.",
        ]
      )
    );
  }

  /* =======================================================
     PAGE 02 — SECTOR FOCUS
     ======================================================= */

  if (routeId === "sectors") {
    const sections: ContentSection[] = [
      {
        id: "sector-overview",

        title: t(
          "Where Market Demand Meets Productive Investment",
          "Quand la demande du marché rencontre l'investissement productif"
        ),

        paragraphs: [
          t(
            "We concentrate on sectors where market demand, investment potential, productive asset creation and measurable development impact intersect.",
            "Nous nous concentrons sur les secteurs où convergent la demande du marché, le potentiel d'investissement, la création d'actifs productifs et un impact mesurable sur le développement."
          ),
        ],

        layout: "text",
        theme: "light",
      },

      ...SECTORS.map(
        (sector, index): ContentSection => ({
          id: sector.id,

          eyebrow: `${t(
            "Priority Sector",
            "Secteur prioritaire"
          )} ${String(index + 1).padStart(2, "0")}`,

          title: local(sector.title),

          paragraphs: [
            local(sector.description),
          ],

          image: image(
            sector.image,
            sector.imageAlt
          ),

          layout: "split",

          theme:
            index % 2 === 0
              ? "light"
              : "soft",

          cta: readMore(
            sector.relatedRoute
          ),
        })
      ),

      {
        id: "sector-investment-discipline",

        title: t(
          "Connecting Sector Opportunity with Investment Discipline",
          "Relier les opportunités sectorielles à la discipline d'investissement"
        ),

        paragraphs: [
          t(
            "Our sector focus is supported by a commercial and strategic assessment of opportunities, considering growth potential, financial fundamentals, governance, resilience and long-term value creation.",
            "Nos priorités sectorielles s'appuient sur une évaluation commerciale et stratégique des opportunités, tenant compte du potentiel de croissance, des fondamentaux financiers, de la gouvernance, de la résilience et de la création de valeur à long terme."
          ),
        ],

        layout: "text",
        theme: "dark",

        cta: readMore("investmentCriteria"),
      },

      opportunityCTA(),
    ];

    return createPage(
      t(
        "Our Sector Focus",
        "Nos priorités sectorielles"
      ),

      t(
        "Discover nine priority investment sectors, including real estate, housing, tourism, SMEs, technology, fintech, renewable energy, infrastructure and construction aggregates.",
        "Découvrez neuf secteurs d'investissement prioritaires, notamment l'immobilier, le logement, le tourisme, les PME, la technologie, la fintech, les énergies renouvelables, les infrastructures et les granulats de construction."
      ),

      t(
        "Nine Sectors. Productive Opportunities.",
        "Neuf secteurs. Des opportunités productives."
      ),

      sections,

      [
        "focus",
        "geographicalFocus",
        "developmentFocus",
        "investmentCriteria",
        "opportunityPipeline",
      ],

      image(
        "/images/services/what-we-do.webp",

        [
          "Illustrative integrated commercial and infrastructure development.",
          "Illustration d'un développement commercial et d'infrastructures intégrés.",
        ]
      )
    );
  }

  /* =======================================================
     PAGE 03 — GEOGRAPHICAL FOCUS
     ======================================================= */

  const sections: ContentSection[] = [
    {
      id: "sub-saharan-africa",

      title: t(
        "Unlocking Potential. Driving Progress in Sub-Saharan Africa.",
        "Libérer le potentiel. Stimuler le progrès en Afrique subsaharienne."
      ),

      paragraphs: translate([
        [
          "Our primary geographical focus is Sub-Saharan Africa, with particular interest in underserved and emerging markets where demographic growth, urbanization, infrastructure requirements and expanding consumer demand create opportunities for transformative investment.",
          "Notre principale zone géographique d'intérêt est l'Afrique subsaharienne, avec un intérêt particulier pour les marchés émergents et insuffisamment desservis, où la croissance démographique, l'urbanisation, les besoins en infrastructures et l'augmentation de la demande créent des opportunités d'investissement transformateur.",
        ],
        [
          "We believe investment can be a powerful catalyst for development when commercial discipline is combined with local insight, responsible execution and long-term value creation.",
          "Nous croyons que l'investissement peut être un puissant catalyseur de développement lorsque la discipline commerciale est associée à la connaissance locale, à une exécution responsable et à la création de valeur à long terme.",
        ],
      ]),

      layout: "text",
      theme: "light",
    },

    {
      id: "regional-opportunities",

      title: t(
        "The Opportunities We Seek",
        "Les opportunités que nous recherchons"
      ),

      items: [
        {
          id: "productive-infrastructure",

          title: t(
            "Productive Assets & Infrastructure",
            "Actifs productifs et infrastructures"
          ),

          description: t(
            "Develop productive assets and essential infrastructure.",
            "Développer des actifs productifs et des infrastructures essentielles."
          ),
        },

        {
          id: "enterprise-employment",

          title: t(
            "Enterprise Growth & Employment",
            "Croissance des entreprises et emploi"
          ),

          description: t(
            "Create jobs and strengthen local enterprises.",
            "Créer des emplois et renforcer les entreprises locales."
          ),
        },

        {
          id: "essential-services",

          title: t(
            "Access to Essential Services",
            "Accès aux services essentiels"
          ),

          description: t(
            "Expand access to housing, energy, technology, finance and essential services.",
            "Élargir l'accès au logement, à l'énergie, à la technologie, à la finance et aux services essentiels."
          ),
        },

        {
          id: "underutilized-resources",

          title: t(
            "Underutilized Resources",
            "Ressources sous-utilisées"
          ),

          description: t(
            "Unlock underdeveloped and underutilized resources.",
            "Valoriser les ressources sous-développées et sous-utilisées."
          ),
        },

        {
          id: "resilient-economies",

          title: t(
            "Resilient Economies & Communities",
            "Économies et communautés résilientes"
          ),

          description: t(
            "Strengthen local economies and resilient communities.",
            "Renforcer les économies locales et les communautés résilientes."
          ),
        },
      ],

      layout: "cards",
      theme: "soft",
    },

    {
      id: "african-market-perspective",

      title: t(
        "Local Insight. Responsible Execution. Long-Term Value.",
        "Connaissance locale. Exécution responsable. Valeur à long terme."
      ),

      paragraphs: [
        t(
          "Our geographical approach connects investment potential with the productive needs of emerging markets, supporting opportunities that can strengthen enterprises, develop assets and expand economic participation.",
          "Notre approche géographique relie le potentiel d'investissement aux besoins productifs des marchés émergents, en soutenant les opportunités susceptibles de renforcer les entreprises, de développer des actifs et d'élargir la participation économique."
        ),
      ],

      image: image(
        "/images/about/our-foundation.webp",

        [
          "Illustrative Cameroonian urban landscape.",
          "Illustration d'un paysage urbain camerounais.",
        ]
      ),

      layout: "split",
      theme: "light",

      cta: readMore("africaOpportunity"),
    },

    {
      id: "explore-african-opportunities",

      title: t(
        "Explore Opportunities Across Our Focus Areas",
        "Explorer les opportunités dans nos domaines prioritaires"
      ),

      items: [
        {
          id: "sector-focus",

          title: t(
            "Sector Focus",
            "Priorités sectorielles"
          ),

          description: t(
            "Discover our nine priority investment sectors.",
            "Découvrez nos neuf secteurs d'investissement prioritaires."
          ),

          link: {
            routeId: "sectors",

            label: t(
              "Explore Sectors",
              "Explorer les secteurs"
            ),
          },
        },

        {
          id: "opportunity-pipeline",

          title: t(
            "Our Opportunity Pipeline",
            "Notre portefeuille d'opportunités"
          ),

          description: t(
            "Discover how opportunities progress through assessment, structuring and development.",
            "Découvrez comment les opportunités progressent à travers l'évaluation, la structuration et le développement."
          ),

          link: {
            routeId: "opportunityPipeline",

            label: t(
              "Explore Opportunities",
              "Explorer les opportunités"
            ),
          },
        },

        {
          id: "flagship-project",

          title:
            "Prospecta-Capitol Plaza & Resort",

          description: t(
            "Discover our proposed flagship development in Buea, Cameroon.",
            "Découvrez notre projet phare proposé à Buea, au Cameroun."
          ),

          link: {
            routeId: "prospectaCapitol",

            label: t(
              "Discover the Project",
              "Découvrir le projet"
            ),
          },
        },
      ],

      layout: "cards",
      theme: "soft",
    },

    opportunityCTA(),
  ];

  return createPage(
    t(
      "Our Geographical Focus",
      "Notre zone géographique d'intérêt"
    ),

    t(
      "Explore our geographical investment focus on Sub-Saharan Africa, emerging markets, productive assets, enterprise growth and sustainable development.",
      "Découvrez nos priorités géographiques d'investissement en Afrique subsaharienne, sur les marchés émergents, les actifs productifs, la croissance des entreprises et le développement durable."
    ),

    t(
      "African Roots. Sustainable Ambition.",
      "Des racines africaines. Une ambition durable."
    ),

    sections,

    [
      "focus",
      "sectors",
      "africaOpportunity",
      "opportunityPipeline",
      "prospectaCapitol",
      "partnerships",
    ],

    image(
      "/images/home/emerging-markets.webp",

      [
        "Illustrative emerging African commercial market.",
        "Illustration d'un marché commercial africain émergent.",
      ]
    )
  );
}
