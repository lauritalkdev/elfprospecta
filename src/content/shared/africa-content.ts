
import type { Locale } from "@/config/locales";
import type { RouteId } from "@/config/routes";

import type {
  PageContent,
  ContentSection,
  ContentImage,
} from "@/types/content";

/* =========================================================
   ELF-PROSPECTA-SAS
   Africa: Where Opportunity Meets Transformation

   Primary source:
   AFRICA WHERE OPPORTUNITY MEETS TRANSFORMATION.docx
   ========================================================= */

type Bilingual = readonly [string, string];

interface AfricaTheme {
  id: string;
  title: Bilingual;
  headline: Bilingual;
  summary: Bilingual;
  paragraphs: readonly Bilingual[];
  opportunities: readonly Bilingual[];
  conclusion: Bilingual;
  image?: string;
  imageAlt?: Bilingual;
  relatedRoute?: RouteId;
}

/* =========================================================
   TEN STRUCTURAL OPPORTUNITY THEMES
   ========================================================= */

const AFRICA_THEMES: readonly AfricaTheme[] = [
  {
    id: "urbanization",

    title: [
      "Urbanization",
      "Urbanisation",
    ],

    headline: [
      "Urbanization: Africa's Cities Are Becoming Economic Platforms",
      "Urbanisation : les villes africaines deviennent des plateformes économiques",
    ],

    summary: [
      "Growing demand for housing, infrastructure, services, commerce and productive urban spaces.",
      "Une demande croissante en logements, infrastructures, services, commerce et espaces urbains productifs.",
    ],

    paragraphs: [
      [
        "Africa's urban transformation is one of the continent's defining investment themes.",
        "La transformation urbaine de l'Afrique constitue l'un des principaux thèmes d'investissement du continent.",
      ],
      [
        "Expanding urban populations create demand for productive real estate, essential infrastructure, commercial facilities and services.",
        "L'augmentation des populations urbaines crée une demande en immobilier productif, infrastructures essentielles, installations commerciales et services.",
      ],
    ],

    opportunities: [
      ["Housing", "Logement"],
      ["Commercial real estate", "Immobilier commercial"],
      ["Infrastructure", "Infrastructures"],
      ["Mobility & logistics", "Mobilité et logistique"],
      ["Energy & utilities", "Énergie et services publics"],
      ["Water & sanitation", "Eau et assainissement"],
      ["Hospitality & tourism", "Hôtellerie et tourisme"],
      ["Retail & services", "Commerce de détail et services"],
    ],

    conclusion: [
      "The opportunity is not simply to build more cities. It is to help build cities that are productive, connected, resilient and investable.",
      "L'opportunité ne consiste pas simplement à construire davantage de villes, mais à contribuer à la création de villes productives, connectées, résilientes et attractives pour l'investissement.",
    ],

    image: "/images/about/our-foundation.webp",

    imageAlt: [
      "Illustrative African urban development.",
      "Illustration du développement urbain africain.",
    ],

    relatedRoute: "developmentFocus",
  },

  {
    id: "demographics",

    title: [
      "Demographics",
      "Démographie",
    ],

    headline: [
      "Demographics: A Young Continent, A Growing Economic Base",
      "Démographie : un continent jeune, une base économique en croissance",
    ],

    summary: [
      "More people, younger populations and expanding economic participation.",
      "Une population croissante, jeune et une participation économique accrue.",
    ],

    paragraphs: [
      [
        "Africa's demographic trajectory is reshaping its markets.",
        "La trajectoire démographique de l'Afrique transforme ses marchés.",
      ],
      [
        "A growing and increasingly urban population creates demand for housing, education, healthcare, food, financial services, technology, mobility, entertainment and consumer goods.",
        "Une population croissante et de plus en plus urbaine crée une demande en logements, éducation, santé, alimentation, services financiers, technologie, mobilité, divertissement et biens de consommation.",
      ],
      [
        "But demographics alone do not create prosperity.",
        "Cependant, la démographie seule ne crée pas la prospérité.",
      ],
    ],

    opportunities: [
      ["Productive employment", "Emploi productif"],
      ["Enterprise growth", "Croissance des entreprises"],
      ["Consumer purchasing power", "Pouvoir d'achat des consommateurs"],
      ["Business formation", "Création d'entreprises"],
      ["Innovation", "Innovation"],
      ["Economic participation", "Participation économique"],
    ],

    conclusion: [
      "What products, services, businesses and assets will meet the needs of this growing economic population?",
      "Quels produits, services, entreprises et actifs répondront aux besoins de cette population économique croissante ?",
    ],
  },

  {
    id: "private-sector-development",

    title: [
      "Private-Sector Development",
      "Développement du secteur privé",
    ],

    headline: [
      "Private-Sector Development: Backing the Engines of Growth",
      "Développement du secteur privé : soutenir les moteurs de la croissance",
    ],

    summary: [
      "Businesses and entrepreneurs becoming increasingly important engines of employment and growth.",
      "Les entreprises et entrepreneurs deviennent des moteurs de plus en plus importants de l'emploi et de la croissance.",
    ],

    paragraphs: [
      [
        "Africa's transformation will require stronger businesses and deeper private-sector capacity.",
        "La transformation de l'Afrique nécessitera des entreprises plus solides et des capacités accrues du secteur privé.",
      ],
      [
        "Small and growing businesses can play a central role in creating employment, developing supply chains, expanding local production and delivering essential goods and services.",
        "Les petites entreprises et les entreprises en croissance peuvent jouer un rôle central dans la création d'emplois, le développement des chaînes d'approvisionnement, l'expansion de la production locale et la fourniture de biens et services essentiels.",
      ],
    ],

    opportunities: [
      ["Scale", "Changer d'échelle"],
      ["Innovate", "Innover"],
      ["Produce", "Produire"],
      ["Build supply chains", "Développer les chaînes d'approvisionnement"],
      ["Enter new markets", "Accéder à de nouveaux marchés"],
      ["Create productive employment", "Créer des emplois productifs"],
      ["Attract further capital", "Attirer davantage de capitaux"],
    ],

    conclusion: [
      "We believe productive businesses can become productive assets, and productive assets can become engines of broader economic development.",
      "Nous croyons que les entreprises productives peuvent devenir des actifs productifs, et que ces actifs peuvent devenir des moteurs du développement économique.",
    ],

    image: "/images/home/enterprise-growth.webp",

    imageAlt: [
      "Illustrative African enterprise and workforce development.",
      "Illustration du développement des entreprises et de la main-d'œuvre en Afrique.",
    ],

    relatedRoute: "enterpriseGrowth",
  },

  {
    id: "housing-demand",

    title: [
      "Housing Demand",
      "Demande de logements",
    ],

    headline: [
      "Housing: From Shortage to Investment Opportunity",
      "Logement : de la pénurie à l'opportunité d'investissement",
    ],

    summary: [
      "Rapid urban growth creating demand for affordable, quality and sustainable housing.",
      "Une croissance urbaine rapide créant une demande en logements abordables, de qualité et durables.",
    ],

    paragraphs: [
      [
        "Africa's rapid urbanization is creating significant and sustained demand for housing, particularly in growing cities and emerging economic centres.",
        "L'urbanisation rapide de l'Afrique crée une demande importante et durable en logements, notamment dans les villes en croissance et les centres économiques émergents.",
      ],
      [
        "This structural demand creates investment opportunities throughout the housing value chain.",
        "Cette demande structurelle crée des opportunités d'investissement tout au long de la chaîne de valeur du logement.",
      ],
    ],

    opportunities: [
      [
        "Residential Development — housing projects serving growing urban populations.",
        "Développement résidentiel — projets de logement destinés aux populations urbaines croissantes.",
      ],
      [
        "Affordable Housing — scalable solutions for underserved and emerging middle-income markets.",
        "Logements abordables — solutions évolutives pour les marchés insuffisamment desservis et les classes moyennes émergentes.",
      ],
      [
        "Mixed-Use Developments — integrated residential, commercial, retail and community developments.",
        "Projets à usage mixte — développements intégrant logements, commerces et installations communautaires.",
      ],
      [
        "Housing Finance — mortgages, housing credit and innovative financing solutions.",
        "Financement du logement — prêts hypothécaires, crédits immobiliers et solutions de financement innovantes.",
      ],
      [
        "Building Materials — production, distribution and supply of construction materials.",
        "Matériaux de construction — production, distribution et fourniture de matériaux.",
      ],
      [
        "Construction Services — engineering, project management and technical services.",
        "Services de construction — ingénierie, gestion de projets et services techniques.",
      ],
      [
        "Property Technology — digital solutions for property development, transactions, management and financing.",
        "Technologies immobilières — solutions numériques pour le développement, les transactions, la gestion et le financement immobiliers.",
      ],
      [
        "Sustainable Construction — energy-efficient, climate-resilient and resource-efficient solutions.",
        "Construction durable — solutions économes en énergie et en ressources, résilientes face au climat.",
      ],
    ],

    conclusion: [
      "The opportunity extends beyond real estate. It is about developing productive, connected and livable communities.",
      "L'opportunité dépasse le cadre immobilier. Il s'agit de développer des communautés productives, connectées et agréables à vivre.",
    ],

    image: "/images/sectors/affordable-housing.webp",

    imageAlt: [
      "Illustrative affordable African residential development.",
      "Illustration d'un développement résidentiel abordable en Afrique.",
    ],

    relatedRoute: "developmentFocus",
  },

  {
    id: "infrastructure",

    title: [
      "Infrastructure Gaps",
      "Déficits d'infrastructures",
    ],

    headline: [
      "Infrastructure: Closing the Gap, Unlocking Growth",
      "Infrastructures : combler les déficits, libérer la croissance",
    ],

    summary: [
      "Unmet needs in energy, transport, logistics, water, sanitation and connectivity.",
      "Des besoins non satisfaits en énergie, transport, logistique, eau, assainissement et connectivité.",
    ],

    paragraphs: [
      [
        "Infrastructure is one of Africa's largest development needs and therefore one of its most significant investment opportunities.",
        "Les infrastructures constituent l'un des principaux besoins de développement de l'Afrique et, par conséquent, l'une de ses opportunités d'investissement les plus importantes.",
      ],
    ],

    opportunities: [
      ["Energy", "Énergie"],
      ["Transport & logistics", "Transport et logistique"],
      ["Water & sanitation", "Eau et assainissement"],
      ["Digital infrastructure", "Infrastructures numériques"],
      ["Industrial infrastructure", "Infrastructures industrielles"],
      ["Urban infrastructure", "Infrastructures urbaines"],
    ],

    conclusion: [
      "Infrastructure is not simply an asset class. It is the platform on which businesses, cities and economies operate.",
      "Les infrastructures ne constituent pas simplement une catégorie d'actifs. Elles sont la plateforme sur laquelle fonctionnent les entreprises, les villes et les économies.",
    ],

    image: "/images/services/development-focus.webp",

    imageAlt: [
      "Illustrative productive infrastructure and development.",
      "Illustration d'infrastructures productives et de développement.",
    ],

    relatedRoute: "sectors",
  },

  {
    id: "digital-transformation",

    title: [
      "Digital Transformation",
      "Transformation numérique",
    ],

    headline: [
      "Digital Transformation: Leapfrogging Into New Markets",
      "Transformation numérique : accéder à de nouveaux marchés",
    ],

    summary: [
      "Technology enabling new business models, financial services, commerce, connectivity and productivity.",
      "La technologie favorise de nouveaux modèles économiques, services financiers, échanges commerciaux, connectivité et productivité.",
    ],

    paragraphs: [
      [
        "Technology is changing how Africans work, trade, communicate, pay, access services and build businesses.",
        "La technologie transforme la manière dont les Africains travaillent, commercent, communiquent, effectuent des paiements, accèdent aux services et créent des entreprises.",
      ],
      [
        "Digital transformation can reduce traditional barriers to market participation while creating entirely new business models.",
        "La transformation numérique peut réduire les obstacles traditionnels à la participation aux marchés tout en créant de nouveaux modèles économiques.",
      ],
    ],

    opportunities: [
      ["Digital services", "Services numériques"],
      ["Fintech & payments", "Fintech et paiements"],
      ["E-commerce", "Commerce électronique"],
      ["Connectivity", "Connectivité"],
      ["Digital infrastructure", "Infrastructures numériques"],
      ["Enterprise technology", "Technologies d'entreprise"],
      ["Data-enabled services", "Services fondés sur les données"],
    ],

    conclusion: [
      "The opportunity is technology that increases access, reduces friction, improves productivity and creates scalable businesses.",
      "L'opportunité réside dans les technologies qui améliorent l'accès, réduisent les obstacles, renforcent la productivité et créent des entreprises évolutives.",
    ],

    image: "/images/home/digital-africa.webp",

    imageAlt: [
      "Illustrative African digital technology environment.",
      "Illustration d'un environnement technologique numérique africain.",
    ],

    relatedRoute: "technology",
  },

  {
    id: "financial-inclusion",

    title: [
      "Financial Inclusion",
      "Inclusion financière",
    ],

    headline: [
      "Financial Inclusion: Expanding Participation in the Economy",
      "Inclusion financière : élargir la participation à l'économie",
    ],

    summary: [
      "Expanding access to payments, credit, savings, insurance and investment.",
      "Élargir l'accès aux paiements, au crédit, à l'épargne, à l'assurance et à l'investissement.",
    ],

    paragraphs: [
      [
        "Many individuals and businesses remain underserved by traditional financial systems.",
        "De nombreux particuliers et entreprises restent insuffisamment desservis par les systèmes financiers traditionnels.",
      ],
      [
        "Financial inclusion can simultaneously create commercial opportunity and broader economic participation.",
        "L'inclusion financière peut simultanément créer des opportunités commerciales et élargir la participation économique.",
      ],
    ],

    opportunities: [
      ["Payments", "Paiements"],
      ["Credit", "Crédit"],
      ["Savings", "Épargne"],
      ["Insurance", "Assurance"],
      ["Investment", "Investissement"],
      ["Digital financial services", "Services financiers numériques"],
    ],

    conclusion: [
      "More access, more participation, more enterprise, more economic value.",
      "Davantage d'accès, de participation, d'entrepreneuriat et de valeur économique.",
    ],

    image: "/images/sectors/fintech-financial-inclusion.webp",

    imageAlt: [
      "Illustrative African entrepreneurs using digital financial services.",
      "Illustration d'entrepreneurs africains utilisant des services financiers numériques.",
    ],

    relatedRoute: "technology",
  },

  {
    id: "green-transition",

    title: [
      "Green Transition",
      "Transition écologique",
    ],

    headline: [
      "Green Transition: Building the Next Economy",
      "Transition écologique : construire l'économie de demain",
    ],

    summary: [
      "Growing demand for renewable energy, resource efficiency, resilient infrastructure and sustainable production.",
      "Une demande croissante en énergies renouvelables, efficacité des ressources, infrastructures résilientes et production durable.",
    ],

    paragraphs: [
      [
        "Africa's development needs are increasingly intersecting with the global transition toward more resilient and sustainable economies.",
        "Les besoins de développement de l'Afrique rejoignent de plus en plus la transition mondiale vers des économies plus résilientes et durables.",
      ],
    ],

    opportunities: [
      ["Renewable energy", "Énergies renouvelables"],
      ["Energy efficiency", "Efficacité énergétique"],
      ["Circular economy", "Économie circulaire"],
      ["Water efficiency", "Efficacité hydrique"],
      ["Sustainable agriculture", "Agriculture durable"],
      ["Green buildings", "Bâtiments écologiques"],
      ["Cleaner mobility", "Mobilité plus propre"],
      ["Climate-resilient infrastructure", "Infrastructures résilientes face au climat"],
    ],

    conclusion: [
      "The opportunity is to build businesses and assets that are commercially viable and environmentally sound today while remaining relevant in tomorrow's economy.",
      "L'opportunité consiste à développer des entreprises et des actifs commercialement viables et respectueux de l'environnement aujourd'hui, tout en restant pertinents dans l'économie de demain.",
    ],

    image: "/images/home/sustainable-value.webp",

    imageAlt: [
      "Illustrative sustainable development and productive infrastructure.",
      "Illustration du développement durable et des infrastructures productives.",
    ],

    relatedRoute: "responsibleInvestment",
  },

  {
    id: "consumer-market-expansion",

    title: [
      "Consumer & Market Expansion",
      "Expansion des marchés et de la consommation",
    ],

    headline: [
      "Consumer & Market Expansion",
      "Expansion des marchés et de la consommation",
    ],

    summary: [
      "Rising urban populations and changing consumption patterns creating markets for goods and services.",
      "La croissance des populations urbaines et l'évolution des habitudes de consommation créent de nouveaux marchés de biens et services.",
    ],

    paragraphs: [
      [
        "Urbanization, rising incomes and changing lifestyles are creating new patterns of consumption.",
        "L'urbanisation, l'augmentation des revenus et l'évolution des modes de vie créent de nouvelles habitudes de consommation.",
      ],
    ],

    opportunities: [
      ["Food & hospitality", "Alimentation et hôtellerie"],
      ["Housing", "Logement"],
      ["Retail", "Commerce de détail"],
      ["Healthcare", "Santé"],
      ["Education", "Éducation"],
      ["Digital services", "Services numériques"],
      ["Mobility", "Mobilité"],
      ["Leisure & entertainment", "Loisirs et divertissement"],
    ],

    conclusion: [
      "We look beyond consumption to the businesses, infrastructure and supply chains that enable consumers to participate in a larger, more productive economy.",
      "Nous regardons au-delà de la consommation pour considérer les entreprises, les infrastructures et les chaînes d'approvisionnement qui permettent aux consommateurs de participer à une économie plus vaste et plus productive.",
    ],

    image: "/images/home/emerging-markets.webp",

    imageAlt: [
      "Illustrative growing African commercial market.",
      "Illustration d'un marché commercial africain en croissance.",
    ],

    relatedRoute: "geographicalFocus",
  },

  {
    id: "entrepreneurship",

    title: [
      "Entrepreneurship",
      "Entrepreneuriat",
    ],

    headline: [
      "Entrepreneurship: Africa's Builders",
      "Entrepreneuriat : les bâtisseurs de l'Afrique",
    ],

    summary: [
      "African entrepreneurs building businesses, solving local problems and creating new economic value.",
      "Des entrepreneurs africains créant des entreprises, résolvant des problèmes locaux et générant une nouvelle valeur économique.",
    ],

    paragraphs: [
      [
        "Africa's entrepreneurs are not simply responding to market gaps. They are creating new markets, products, services and solutions.",
        "Les entrepreneurs africains ne se contentent pas de répondre aux lacunes du marché. Ils créent de nouveaux marchés, produits, services et solutions.",
      ],
      [
        "We see entrepreneurs as potential partners in transformation.",
        "Nous considérons les entrepreneurs comme des partenaires potentiels de la transformation.",
      ],
    ],

    opportunities: [
      ["Vision", "Vision"],
      ["Execution capability", "Capacité d'exécution"],
      ["Commercial traction", "Traction commerciale"],
      ["Partnership mindset", "Esprit de partenariat"],
      ["Resilience", "Résilience"],
      ["Ambition to scale", "Ambition de croissance"],
    ],

    conclusion: [
      "Capital can accelerate a strong entrepreneur. Strategy and capability can help turn that potential into an enduring enterprise.",
      "Le capital peut accélérer le développement d'un entrepreneur compétent. La stratégie et les capacités peuvent transformer ce potentiel en une entreprise durable.",
    ],

    relatedRoute: "enterpriseGrowth",
  },
];

/* =========================================================
   BILINGUAL AFRICA PAGE BUILDER
   ========================================================= */

export function buildAfricaContent(
  locale: Locale
): PageContent {
  const t = (
    en: string,
    fr: string
  ): string => locale === "en" ? en : fr;

  const local = (
    value: Bilingual
  ): string => t(...value);

  const translate = (
    entries: readonly Bilingual[]
  ): string[] => entries.map(local);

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

  function frameworkCard(
    id: string,
    title: Bilingual,
    description: Bilingual,
    value?: string
  ) {
    return {
      id,
      title: local(title),
      description: local(description),
      ...(value ? { value } : {}),
    };
  }

  function themeSection(
    theme: AfricaTheme,
    index: number
  ): ContentSection {
    return {
      id: theme.id,

      eyebrow: `${t(
        "Africa Opportunity",
        "Opportunité africaine"
      )} ${String(index + 1).padStart(2, "0")}`,

      title: local(theme.headline),

      paragraphs: [
        ...translate(theme.paragraphs),
        local(theme.conclusion),
      ],

      bullets: translate(
        theme.opportunities
      ),

      ...(theme.image && theme.imageAlt
        ? {
            image: image(
              theme.image,
              theme.imageAlt
            ),
          }
        : {}),

      layout: theme.image
        ? "split"
        : "text",

      theme: index % 2 === 0
        ? "light"
        : "soft",

      ...(theme.relatedRoute
        ? {
            cta: {
              primary: {
                routeId: theme.relatedRoute,

                label: t(
                  "Explore Related Opportunities",
                  "Explorer les opportunités associées"
                ),
              },
            },
          }
        : {}),
    };
  }

  const sections: ContentSection[] = [

    /* =====================================================
       INTRODUCTION
       ===================================================== */

    {
      id: "africa-transformation",

      title: t(
        "Africa: Where Opportunity Meets Transformation",
        "Afrique : là où l'opportunité rencontre la transformation"
      ),

      introduction: t(
        "A continent being reshaped by urbanization, enterprise, technology and a new generation of consumers.",
        "Un continent transformé par l'urbanisation, les entreprises, la technologie et une nouvelle génération de consommateurs."
      ),

      paragraphs: translate([
        [
          "At ELF-PROSPECTA-SAS, we see Africa not simply as a collection of markets, but as a continent undergoing a profound economic and structural transformation.",
          "Chez ELF-PROSPECTA-SAS, nous considérons l'Afrique non seulement comme un ensemble de marchés, mais comme un continent connaissant une profonde transformation économique et structurelle.",
        ],
        [
          "Rapid urbanization, a young and growing population, expanding consumer markets, infrastructure needs, digitalization, entrepreneurship and the transition toward more sustainable economies are creating both challenges and investable opportunities.",
          "L'urbanisation rapide, une population jeune et croissante, l'expansion des marchés de consommation, les besoins en infrastructures, la numérisation, l'entrepreneuriat et la transition vers des économies plus durables créent à la fois des défis et des opportunités d'investissement.",
        ],
        [
          "The opportunity is not about betting on Africa's future. It is about helping build it through productive capital, strategic partnerships and investable enterprises and assets.",
          "L'opportunité ne consiste pas à parier sur l'avenir de l'Afrique, mais à contribuer à sa construction grâce au capital productif, aux partenariats stratégiques, aux entreprises et aux actifs attractifs pour l'investissement.",
        ],
      ]),

      layout: "text",
      theme: "light",
    },

    /* =====================================================
       AFRICA OPPORTUNITY OVERVIEW
       ===================================================== */

    {
      id: "africa-opportunity-equation",

      title: t(
        "The Africa Opportunity",
        "L'opportunité africaine"
      ),

      introduction: t(
        "Africa's transformation is creating a powerful investment equation.",
        "La transformation de l'Afrique crée une puissante équation d'investissement."
      ),

      items: [
        AFRICA_THEMES[1],
        AFRICA_THEMES[0],
        ...AFRICA_THEMES.slice(2),
      ].map((theme) => ({
        id: theme.id,
        title: local(theme.title),
        description: local(theme.summary),
      })),

      layout: "cards",
      theme: "soft",
    },

    /* =====================================================
       TEN DETAILED OPPORTUNITY SECTIONS
       ===================================================== */

    ...AFRICA_THEMES.map(themeSection),

    /* =====================================================
       ELF-PROSPECTA'S ROLE
       ===================================================== */

    {
      id: "where-elf-prospecta-fits",

      title: t(
        "So Where Does ELF-PROSPECTA Fit?",
        "Quel est le rôle d'ELF-PROSPECTA ?"
      ),

      introduction: t(
        "We sit at the intersection of capital, opportunity and productive transformation.",
        "Nous nous situons à l'intersection du capital, des opportunités et de la transformation productive."
      ),

      paragraphs: [
        t(
          "Africa does not simply need more capital. It needs productive capital.",
          "L'Afrique n'a pas simplement besoin de davantage de capitaux. Elle a besoin de capital productif."
        ),
      ],

      items: [
        frameworkCard(
          "stronger-businesses",
          ["Stronger Businesses", "Entreprises renforcées"],
          ["Help businesses become stronger.", "Aider les entreprises à devenir plus solides."]
        ),

        frameworkCard(
          "investable-projects",
          ["Investable Projects", "Projets attractifs pour l'investissement"],
          ["Help projects become investable.", "Aider les projets à devenir attractifs pour l'investissement."]
        ),

        frameworkCard(
          "productive-cities",
          ["Productive Cities", "Villes productives"],
          ["Help cities become more productive.", "Aider les villes à devenir plus productives."]
        ),

        frameworkCard(
          "accessible-housing",
          ["Accessible Housing", "Logements accessibles"],
          ["Help housing become more accessible.", "Contribuer à rendre le logement plus accessible."]
        ),

        frameworkCard(
          "resilient-infrastructure",
          ["Resilient Infrastructure", "Infrastructures résilientes"],
          ["Help infrastructure become more resilient.", "Contribuer à rendre les infrastructures plus résilientes."]
        ),

        frameworkCard(
          "useful-technology",
          ["Useful Technology", "Technologies utiles"],
          ["Help technology become more useful.", "Contribuer à rendre les technologies plus utiles."]
        ),

        frameworkCard(
          "scalable-enterprises",
          ["Scalable Enterprises", "Entreprises évolutives"],
          ["Help entrepreneurs scale their businesses.", "Aider les entrepreneurs à développer leurs entreprises."]
        ),

        frameworkCard(
          "sustainable-projects",
          ["Sustainable Projects", "Projets durables"],
          ["Help projects become more sustainable.", "Contribuer à rendre les projets plus durables."]
        ),
      ],

      layout: "cards",
      theme: "dark",

      cta: {
        primary: {
          routeId: "valueCreation",
          label: t(
            "Our Approach to Value Creation",
            "Notre approche de la création de valeur"
          ),
        },
      },
    },

    /* =====================================================
       AFRICA INVESTMENT LENS
       ===================================================== */

    {
      id: "africa-investment-lens",

      title: t(
        "Our Africa Investment Lens",
        "Notre grille d'investissement en Afrique"
      ),

      introduction: t(
        "We connect Africa's structural opportunities with our investment criteria.",
        "Nous relions les opportunités structurelles de l'Afrique à nos critères d'investissement."
      ),

      items: [
        frameworkCard(
          "identify",
          ["Identify", "Identifier"],
          [
            "Businesses, assets, projects, markets and entrepreneurs.",
            "Entreprises, actifs, projets, marchés et entrepreneurs.",
          ],
          "01"
        ),

        frameworkCard(
          "assess",
          ["Assess", "Évaluer"],
          [
            "Commercial viability, market opportunity, risk, governance and sustainability.",
            "Viabilité commerciale, opportunités de marché, risques, gouvernance et durabilité.",
          ],
          "02"
        ),

        frameworkCard(
          "structure",
          ["Structure", "Structurer"],
          [
            "Capital, partnerships, joint ventures and co-investments.",
            "Capitaux, partenariats, coentreprises et co-investissements.",
          ],
          "03"
        ),

        frameworkCard(
          "invest",
          ["Invest", "Investir"],
          [
            "Disciplined deployment of productive capital.",
            "Déploiement rigoureux de capital productif.",
          ],
          "04"
        ),

        frameworkCard(
          "create-value",
          ["Create Value", "Créer de la valeur"],
          [
            "Strategy, capability, assets, markets, growth and performance.",
            "Stratégie, capacités, actifs, marchés, croissance et performance.",
          ],
          "05"
        ),

        frameworkCard(
          "create-impact",
          ["Create Impact", "Créer un impact"],
          [
            "Jobs, enterprises, infrastructure, innovation, resilience and prosperity.",
            "Emplois, entreprises, infrastructures, innovation, résilience et prospérité.",
          ],
          "06"
        ),
      ],

      layout: "cards",
      theme: "light",

      cta: {
        primary: {
          routeId: "investmentLens",

          label: t(
            "Explore Our Investment Lens",
            "Découvrir notre grille d'analyse"
          ),
        },

        secondary: {
          routeId: "investmentCriteria",

          label: t(
            "Our Investment Criteria",
            "Nos critères d'investissement"
          ),
        },
      },
    },

    /* =====================================================
       THREE INTERSECTING INVESTMENT FORCES
       ===================================================== */

    {
      id: "investment-sweet-spot",

      title: t(
        "Where We See the Sweet Spot",
        "Notre zone d'investissement privilégiée"
      ),

      introduction: t(
        "We are particularly interested in opportunities where three forces intersect.",
        "Nous nous intéressons particulièrement aux opportunités situées à l'intersection de trois forces."
      ),

      items: [
        frameworkCard(
          "commercial-potential",
          ["Commercial Potential", "Potentiel commercial"],
          [
            "A credible pathway to financial value.",
            "Une trajectoire crédible vers la création de valeur financière.",
          ]
        ),

        frameworkCard(
          "productive-development",
          ["Productive Development", "Développement productif"],
          [
            "An opportunity to strengthen businesses, assets, infrastructure or economic capacity.",
            "Une opportunité de renforcer les entreprises, les actifs, les infrastructures ou les capacités économiques.",
          ]
        ),

        frameworkCard(
          "structural-transformation",
          ["Structural Transformation", "Transformation structurelle"],
          [
            "A connection to long-term African growth themes.",
            "Un lien avec les thèmes de croissance à long terme de l'Afrique.",
          ]
        ),
      ],

      paragraphs: [
        t(
          "The strongest opportunities sit where all three meet.",
          "Les opportunités les plus solides se situent à l'intersection de ces trois forces."
        ),
      ],

      layout: "cards",
      theme: "soft",
    },

    /* =====================================================
       FROM AFRICA TO ACTION
       ===================================================== */

    {
      id: "from-africa-to-action",

      title: t(
        "From Africa to Action",
        "De l'Afrique à l'action"
      ),

      paragraphs: translate([
        [
          "Our perspective is deliberately Africa-focused but opportunity-driven.",
          "Notre perspective est résolument centrée sur l'Afrique, tout en étant guidée par les opportunités.",
        ],
        [
          "We seek to understand individual markets, sectors and projects rather than treating Africa as a single market.",
          "Nous cherchons à comprendre chaque marché, secteur et projet plutôt que de considérer l'Afrique comme un marché unique.",
        ],
        [
          "That means looking for opportunities where local knowledge, entrepreneurial capability, strategic capital and disciplined execution can create an advantage.",
          "Cela signifie rechercher des opportunités où la connaissance locale, les capacités entrepreneuriales, les capitaux stratégiques et une exécution rigoureuse peuvent créer un avantage.",
        ],
      ]),

      layout: "text",
      theme: "light",

      cta: {
        primary: {
          routeId: "geographicalFocus",

          label: t(
            "Our Geographical Focus",
            "Notre zone géographique d'intérêt"
          ),
        },
      },
    },

    /* =====================================================
       FLAGSHIP PROJECT
       ===================================================== */

    {
      id: "transformation-in-action",

      eyebrow: t(
        "Our Flagship Investment Opportunity",
        "Notre opportunité d'investissement phare"
      ),

      title:
        "Prospecta-Capitol Plaza & Resort",

      paragraphs: [
        t(
          "Our proposed flagship Prospecta-Capitol Plaza & Resort project reflects this approach by connecting real estate, hospitality, commerce, investment and economic activity within an integrated development platform.",
          "Notre projet phare envisagé, Prospecta-Capitol Plaza & Resort, illustre cette approche en reliant l'immobilier, l'hôtellerie, le commerce, l'investissement et l'activité économique au sein d'une plateforme de développement intégrée."
        ),
      ],

      image: {
        src: "/images/projects/prospecta-capitol/project-concept.webp",

        alt: t(
          "Illustrative concept of the proposed Prospecta-Capitol development.",
          "Concept illustratif du projet Prospecta-Capitol envisagé."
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
        primary: {
          routeId: "prospectaCapitol",

          label: t(
            "Discover Our Flagship Project",
            "Découvrir notre projet phare"
          ),
        },
      },
    },

    /* =====================================================
       AFRICA IS NOT ONE OPPORTUNITY
       ===================================================== */

    {
      id: "diverse-opportunities",

      title: t(
        "Africa Is Not One Opportunity",
        "L'Afrique n'est pas une opportunité unique"
      ),

      introduction: t(
        "It is thousands of opportunities moving at different speeds.",
        "Elle représente des milliers d'opportunités évoluant à des rythmes différents."
      ),

      bullets: translate([
        [
          "Some opportunities are already investable.",
          "Certaines opportunités sont déjà attractives pour l'investissement.",
        ],
        [
          "Some need capital.",
          "Certaines ont besoin de capitaux.",
        ],
        [
          "Some need structure.",
          "Certaines nécessitent une structuration.",
        ],
        [
          "Some need stronger management.",
          "Certaines nécessitent une gestion renforcée.",
        ],
        [
          "Some need market access.",
          "Certaines ont besoin d'accéder aux marchés.",
        ],
        [
          "Some need development.",
          "Certaines nécessitent un développement.",
        ],
        [
          "Some need the right partners.",
          "Certaines nécessitent des partenaires appropriés.",
        ],
      ]),

      paragraphs: [
        t(
          "Our role is to find the opportunities where we can make a meaningful difference.",
          "Notre rôle est d'identifier les opportunités où nous pouvons apporter une contribution significative."
        ),
      ],

      layout: "text",
      theme: "light",
    },

    /* =====================================================
       THE OPPORTUNITY IS TRANSFORMATION
       ===================================================== */

    {
      id: "opportunity-is-transformation",

      title: t(
        "The Opportunity Is Transformation",
        "L'opportunité réside dans la transformation"
      ),

      paragraphs: translate([
        [
          "Africa's structural changes are creating both needs and markets.",
          "Les changements structurels de l'Afrique créent à la fois des besoins et des marchés.",
        ],
        [
          "Who will build the businesses, assets, infrastructure, services and platforms capable of meeting Africa's next generation of demand?",
          "Qui construira les entreprises, les actifs, les infrastructures, les services et les plateformes capables de répondre à la prochaine génération de besoins de l'Afrique ?",
        ],
        [
          "At ELF-PROSPECTA-SAS, we want to be part of that answer.",
          "Chez ELF-PROSPECTA-SAS, nous souhaitons faire partie de cette réponse.",
        ],
        [
          "We don't simply invest in Africa's growth. We seek opportunities to help build the productive capacity behind it.",
          "Nous n'investissons pas simplement dans la croissance de l'Afrique. Nous recherchons des opportunités pour contribuer à développer les capacités productives qui la soutiennent.",
        ],
      ]),

      items: [
        {
          id: "africa",
          value: "01",
          title: t("Africa", "Afrique"),
        },
        {
          id: "opportunity",
          value: "02",
          title: t("Opportunity", "Opportunité"),
        },
        {
          id: "capital",
          value: "03",
          title: t("Capital", "Capital"),
        },
        {
          id: "growth",
          value: "04",
          title: t("Growth", "Croissance"),
        },
        {
          id: "value",
          value: "05",
          title: t("Value", "Valeur"),
        },
        {
          id: "impact",
          value: "06",
          title: t("Impact", "Impact"),
        },
      ],

      layout: "cards",
      theme: "soft",
    },

    /* =====================================================
       FINAL CALL TO ACTION
       ===================================================== */

    {
      id: "build-africa-next",

      title: t(
        "Let's Build What Africa Needs Next.",
        "Construisons ce dont l'Afrique aura besoin demain."
      ),

      paragraphs: translate([
        [
          "We welcome conversations with entrepreneurs, business owners, developers, project sponsors, asset owners, institutions, strategic partners, co-investors and capital providers seeking to develop commercially sound opportunities connected to Africa's transformation.",
          "Nous encourageons les échanges avec les entrepreneurs, chefs d'entreprise, promoteurs, porteurs de projets, propriétaires d'actifs, institutions, partenaires stratégiques, co-investisseurs et fournisseurs de capitaux souhaitant développer des opportunités commercialement solides liées à la transformation de l'Afrique.",
        ],
        [
          "If you see an opportunity in Africa, let's explore what it can become.",
          "Si vous voyez une opportunité en Afrique, explorons ensemble ce qu'elle peut devenir.",
        ],
      ]),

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
    },
  ];

  /* =======================================================
     COMPLETE AFRICA OPPORTUNITY PAGE
     ======================================================= */

  const title = t(
    "Africa: Where Opportunity Meets Transformation",
    "Afrique : là où l'opportunité rencontre la transformation"
  );

  const description = t(
    "Explore ten structural investment opportunities shaping Africa's transformation, from urbanization and infrastructure to technology, enterprise growth and sustainable development.",
    "Découvrez dix opportunités structurelles d'investissement qui façonnent la transformation de l'Afrique, de l'urbanisation et des infrastructures à la technologie, à la croissance des entreprises et au développement durable."
  );

  return {
    routeId: "africaOpportunity",

    locale,

    status: "published",

    template: "corporate",

    title,

    description,

    seo: {
      title: t(
        "Africa Investment Opportunities — Growth & Transformation",
        "Opportunités d'investissement en Afrique — Croissance et transformation"
      ),

      description,

      indexable: true,

      keywords: translate([
        [
          "African investment opportunities",
          "Opportunités d'investissement en Afrique",
        ],
        [
          "Investment in Sub-Saharan Africa",
          "Investissement en Afrique subsaharienne",
        ],
        [
          "Africa economic transformation",
          "Transformation économique de l'Afrique",
        ],
        [
          "African infrastructure development",
          "Développement des infrastructures africaines",
        ],
        [
          "African digital transformation",
          "Transformation numérique africaine",
        ],
        [
          "African enterprise growth",
          "Croissance des entreprises africaines",
        ],
        [
          "Sustainable investment Africa",
          "Investissement durable en Afrique",
        ],
        [
          "Investment opportunities Cameroon",
          "Opportunités d'investissement Cameroun",
        ],
      ]),
    },

    hero: {
      title,

      eyebrow: t(
        "Africa: The Opportunity",
        "Afrique : l'opportunité"
      ),

      description: t(
        "Unlocking Opportunities. Building Productive Assets. Creating Lasting Value.",
        "Libérer les opportunités. Développer des actifs productifs. Créer une valeur durable."
      ),

      image: image(
        "/images/home/emerging-markets.webp",

        [
          "Illustrative African economic and commercial development.",
          "Illustration du développement économique et commercial africain.",
        ]
      ),
    },

    sections,

    relatedPages: [
      "focus",
      "sectors",
      "geographicalFocus",
      "investmentLens",
      "investmentCriteria",
      "valueCreation",
      "opportunityPipeline",
      "prospectaCapitol",
      "technology",
      "enterpriseGrowth",
      "partnerships",
    ],

    searchTerms: AFRICA_THEMES.map(
      (theme) => local(theme.title)
    ),

    searchable: true,

    aiAccessible: true,

    sourceReferences: [
      "AFRICA WHERE OPPORTUNITY MEETS TRANSFORMATION.docx",
    ],
  };
}
