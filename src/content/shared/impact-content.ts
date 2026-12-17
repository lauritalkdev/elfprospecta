
import type { Locale } from "@/config/locales";
import type { RouteId } from "@/config/routes";

import type {
  PageContent,
  ContentSection,
  ContentImage,
} from "@/types/content";

/* =========================================================
   ELF-PROSPECTA-SAS
   Impact investing and sustainable development

   Primary sources:
   - OUR PATHWAYS TO IMPACT.docx
   - FIN HOME PAGE CONTENT update.docx
   - FIN  OUR FOCUS.docx
   - OUR APPROACH TO VALUE CREATION.docx
   ========================================================= */

export type ImpactRouteId =
  | "impact"
  | "impactPathways"
  | "sdgPriorities"
  | "valueAndImpact";

type Bilingual = readonly [string, string];

interface ImpactPathway {
  id: string;
  title: Bilingual;
  headline: Bilingual;
  description: Bilingual;
  intendedImpact: Bilingual;
  image: string;
  imageAlt: Bilingual;
  relatedRoute: RouteId;
}

/* =========================================================
   FIVE INTERCONNECTED IMPACT PATHWAYS
   ========================================================= */

export const IMPACT_PATHWAYS:
  readonly ImpactPathway[] = [
    {
      id: "inclusive-growth",

      title: [
        "Promoting Inclusive Growth",
        "Promouvoir la croissance inclusive",
      ],

      headline: [
        "Turning Opportunity into Shared Prosperity.",
        "Transformer les opportunités en prospérité partagée.",
      ],

      description: [
        "We seek to expand participation in economic activity by supporting entrepreneurship, SMEs, employment, livelihoods, affordable housing, local enterprise development and access to finance and opportunity.",
        "Nous cherchons à élargir la participation aux activités économiques en soutenant l'entrepreneuriat, les PME, l'emploi, les moyens de subsistance, le logement abordable, le développement des entreprises locales et l'accès au financement et aux opportunités.",
      ],

      intendedImpact: [
        "More people and communities participating in productive economic growth.",
        "Davantage de personnes et de communautés participant à une croissance économique productive.",
      ],

      image:
        "/images/home/impact-investing.webp",

      imageAlt: [
        "Illustrative inclusive economic development.",
        "Illustration du développement économique inclusif.",
      ],

      relatedRoute: "enterpriseGrowth",
    },

    {
      id: "stronger-private-sector",

      title: [
        "Fostering a Stronger Private Sector",
        "Favoriser un secteur privé plus solide",
      ],

      headline: [
        "Strengthening Enterprises. Expanding Productive Capacity.",
        "Renforcer les entreprises. Accroître les capacités productives.",
      ],

      description: [
        "We support promising businesses through strategic investment, partnerships, financing solutions, capacity development, technology and market connections.",
        "Nous soutenons les entreprises prometteuses grâce aux investissements stratégiques, aux partenariats, aux solutions de financement, au développement des capacités, à la technologie et aux relations commerciales.",
      ],

      intendedImpact: [
        "Stronger enterprises, increased productivity, job creation and more resilient markets.",
        "Des entreprises plus solides, une productivité accrue, la création d'emplois et des marchés plus résilients.",
      ],

      image:
        "/images/home/enterprise-growth.webp",

      imageAlt: [
        "Illustrative African enterprise development.",
        "Illustration du développement des entreprises africaines.",
      ],

      relatedRoute: "enterpriseGrowth",
    },

    {
      id: "productive-assets",

      title: [
        "Transforming Places & Productive Assets",
        "Transformer les territoires et les actifs productifs",
      ],

      headline: [
        "Unlocking Potential. Creating Enduring Value.",
        "Libérer le potentiel. Créer une valeur durable.",
      ],

      description: [
        "We invest in opportunities to develop or reposition land, real estate, commercial facilities, housing and infrastructure into productive, sustainable assets.",
        "Nous investissons dans des opportunités permettant de développer ou de repositionner le foncier, l'immobilier, les installations commerciales, les logements et les infrastructures en actifs productifs et durables.",
      ],

      intendedImpact: [
        "Better use of land and infrastructure, stronger commercial activity, improved access to services and long-term asset value.",
        "Une meilleure utilisation du foncier et des infrastructures, une activité commerciale renforcée, un meilleur accès aux services et une valeur durable des actifs.",
      ],

      image:
        "/images/services/development-focus.webp",

      imageAlt: [
        "Illustrative sustainable property and infrastructure development.",
        "Illustration du développement immobilier et des infrastructures durables.",
      ],

      relatedRoute: "developmentFocus",
    },

    {
      id: "market-access",

      title: [
        "Improving Access to Markets",
        "Améliorer l'accès aux marchés",
      ],

      headline: [
        "Connecting Enterprises. Expanding Opportunity.",
        "Relier les entreprises. Élargir les opportunités.",
      ],

      description: [
        "We seek to connect businesses and underserved communities with commercial infrastructure, customers, digital platforms, logistics, regional trade and strategic networks.",
        "Nous cherchons à connecter les entreprises et les communautés insuffisamment desservies aux infrastructures commerciales, aux clients, aux plateformes numériques, à la logistique, au commerce régional et aux réseaux stratégiques.",
      ],

      intendedImpact: [
        "Greater market participation, improved business reach, stronger trade links and expanded commercial opportunities.",
        "Une participation accrue aux marchés, une portée commerciale élargie, des relations commerciales renforcées et davantage d'opportunités commerciales.",
      ],

      image:
        "/images/home/emerging-markets.webp",

      imageAlt: [
        "Illustrative African commercial markets and economic participation.",
        "Illustration des marchés commerciaux africains et de la participation économique.",
      ],

      relatedRoute: "africaOpportunity",
    },

    {
      id: "sustainable-development",

      title: [
        "Advancing Sustainable Development",
        "Promouvoir le développement durable",
      ],

      headline: [
        "Embedding Responsibility into Long-Term Value Creation.",
        "Intégrer la responsabilité dans la création de valeur à long terme.",
      ],

      description: [
        "We integrate relevant environmental, social and governance considerations into investment assessment, risk management, development and asset management.",
        "Nous intégrons les considérations environnementales, sociales et de gouvernance pertinentes dans l'évaluation des investissements, la gestion des risques, le développement et la gestion d'actifs.",
      ],

      intendedImpact: [
        "More responsible resource use, greater resilience, improved environmental and social outcomes, and sustainable long-term value.",
        "Une utilisation plus responsable des ressources, une résilience accrue, de meilleurs résultats environnementaux et sociaux et une valeur durable à long terme.",
      ],

      image:
        "/images/home/sustainable-value.webp",

      imageAlt: [
        "Illustrative sustainable infrastructure and responsible development.",
        "Illustration d'infrastructures durables et de développement responsable.",
      ],

      relatedRoute: "responsibleInvestment",
    },
  ];

/* =========================================================
   EIGHT SDG-ALIGNED INVESTMENT PRIORITIES
   ========================================================= */

interface ImpactPriority {
  id: string;
  title: Bilingual;
  description: Bilingual;
}

export const SDG_IMPACT_PRIORITIES:
  readonly ImpactPriority[] = [
    {
      id: "sustainable-cities",

      title: [
        "Inclusive & Sustainable Cities",
        "Villes inclusives et durables",
      ],

      description: [
        "Housing, infrastructure, urban development and resilient communities.",
        "Logement, infrastructures, développement urbain et communautés résilientes.",
      ],
    },

    {
      id: "clean-energy",

      title: [
        "Clean Energy & Climate Action",
        "Énergie propre et action climatique",
      ],

      description: [
        "Renewable energy, energy efficiency, climate resilience and resource solutions.",
        "Énergies renouvelables, efficacité énergétique, résilience climatique et solutions de gestion des ressources.",
      ],
    },

    {
      id: "food-agriculture",

      title: [
        "Food, Agriculture & Rural Economies",
        "Alimentation, agriculture et économies rurales",
      ],

      description: [
        "Productive agriculture, food systems, livelihoods and sustainable value chains.",
        "Agriculture productive, systèmes alimentaires, moyens de subsistance et chaînes de valeur durables.",
      ],
    },

    {
      id: "health-wellbeing",

      title: [
        "Health & Wellbeing",
        "Santé et bien-être",
      ],

      description: [
        "Healthcare infrastructure, essential services and health innovation.",
        "Infrastructures sanitaires, services essentiels et innovation en santé.",
      ],
    },

    {
      id: "education-human-capital",

      title: [
        "Education & Human Capital",
        "Éducation et capital humain",
      ],

      description: [
        "Education, skills development, technology and entrepreneurship.",
        "Éducation, développement des compétences, technologie et entrepreneuriat.",
      ],
    },

    {
      id: "digital-inclusion",

      title: [
        "Digital & Technological Inclusion",
        "Inclusion numérique et technologique",
      ],

      description: [
        "Digital infrastructure, innovation, connectivity and productivity-enhancing solutions.",
        "Infrastructures numériques, innovation, connectivité et solutions améliorant la productivité.",
      ],
    },

    {
      id: "enterprise-employment",

      title: [
        "Enterprise, Employment & Economic Opportunity",
        "Entreprises, emploi et opportunités économiques",
      ],

      description: [
        "Businesses and initiatives that create jobs, strengthen supply chains and expand productive capacity.",
        "Entreprises et initiatives créant des emplois, renforçant les chaînes d'approvisionnement et accroissant les capacités productives.",
      ],
    },

    {
      id: "responsible-production",

      title: [
        "Responsible Production & Resource Use",
        "Production responsable et utilisation des ressources",
      ],

      description: [
        "Resource efficiency, circular economy solutions and environmentally responsible development.",
        "Efficacité des ressources, solutions d'économie circulaire et développement respectueux de l'environnement.",
      ],
    },
  ];

/* =========================================================
   BILINGUAL PAGE BUILDER
   ========================================================= */

export function buildImpactContent(
  routeId: ImpactRouteId,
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

  const pathwaysSource =
    "OUR PATHWAYS TO IMPACT.docx";

  const homepageSource =
    "FIN HOME PAGE CONTENT update.docx";

  const focusSource =
    "FIN  OUR FOCUS.docx";

  const valueSource =
    "OUR APPROACH TO VALUE CREATION.docx";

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

  function card(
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
    sourceReferences: string[],
    heroImage: ContentImage,
    keywords: readonly Bilingual[]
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
        keywords: translate(keywords),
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

      searchTerms: translate(keywords),

      searchable: true,
      aiAccessible: true,

      sourceReferences,
    };
  }

  function partnershipCTA(): ContentSection {
    return {
      id: "impact-partnerships",

      title: t(
        "Investing with Purpose. Building with Vision. Creating Lasting Value.",
        "Investir avec détermination. Construire avec vision. Créer une valeur durable."
      ),

      paragraphs: [
        t(
          "We welcome collaboration with investors, entrepreneurs, businesses, institutions and strategic partners seeking commercially viable opportunities that can contribute to sustainable development.",
          "Nous encourageons la collaboration avec les investisseurs, entrepreneurs, entreprises, institutions et partenaires stratégiques recherchant des opportunités commercialement viables pouvant contribuer au développement durable."
        ),
      ],

      layout: "cta",
      theme: "dark",

      cta: {
        primary: {
          routeId: "partnerships",

          label: t(
            "Partner With Us",
            "Devenez notre partenaire"
          ),
        },

        secondary: {
          routeId: "submitOpportunity",

          label: t(
            "Submit an Opportunity",
            "Soumettre une opportunité"
          ),
        },
      },
    };
  }

  function impactNotice(): ContentSection {
    return {
      id: "intended-impact",

      title: t(
        "Our Intended Impact",
        "Notre impact attendu"
      ),

      paragraphs: [
        t(
          "The pathways and priorities described on this website represent intended outcomes and investment objectives. They are not statements of verified impact already achieved. Actual outcomes depend on the nature, implementation and performance of each investment.",
          "Les parcours et priorités décrits sur ce site représentent des résultats attendus et des objectifs d'investissement. Ils ne constituent pas des déclarations d'impact déjà réalisé et vérifié. Les résultats effectifs dépendent de la nature, de la mise en œuvre et de la performance de chaque investissement."
        ),
      ],

      layout: "text",
      theme: "soft",
      showInSectionNavigation: false,
    };
  }

  function pathwaysOverview() {
    return IMPACT_PATHWAYS.map(
      (pathway, index) => ({
        id: pathway.id,

        value: String(index + 1)
          .padStart(2, "0"),

        title: local(pathway.title),

        description: local(pathway.headline),
      })
    );
  }

  function priorityCards() {
    return SDG_IMPACT_PRIORITIES.map(
      (priority, index) => ({
        id: priority.id,

        value: String(index + 1)
          .padStart(2, "0"),

        title: local(priority.title),

        description:
          local(priority.description),
      })
    );
  }

  function impactImage(): ContentImage {
    return image(
      "/images/home/impact-investing.webp",

      [
        "Illustrative productive investment and community development.",
        "Illustration de l'investissement productif et du développement communautaire.",
      ]
    );
  }

  function sustainableImage(): ContentImage {
    return image(
      "/images/home/sustainable-value.webp",

      [
        "Illustrative sustainable development and resilient infrastructure.",
        "Illustration du développement durable et des infrastructures résilientes.",
      ]
    );
  }

  /* =======================================================
     PAGE 01 — IMPACT OVERVIEW
     ======================================================= */

  if (routeId === "impact") {
    const sections: ContentSection[] = [
      {
        id: "impact-overview",

        title: t(
          "Ideas That Move Capital. Capital That Creates Value. Impact That Endures.",
          "Des idées qui mobilisent le capital. Un capital qui crée de la valeur. Un impact qui perdure."
        ),

        paragraphs: translate([
          [
            "At ELF–PROSPECTA–SAS, we deploy responsible capital, innovation and strategic partnerships to strengthen enterprises, unlock productive assets and expand economic opportunity.",
            "Chez ELF–PROSPECTA–SAS, nous mobilisons le capital responsable, l'innovation et les partenariats stratégiques pour renforcer les entreprises, valoriser les actifs productifs et élargir les opportunités économiques.",
          ],
          [
            "Through five interconnected pathways and eight investment priorities, we pursue commercially viable opportunities that advance inclusive growth, market access and sustainable development.",
            "À travers cinq parcours interconnectés et huit priorités d'investissement, nous recherchons des opportunités commercialement viables favorisant la croissance inclusive, l'accès aux marchés et le développement durable.",
          ],
        ]),

        layout: "text",
        theme: "light",
      },

      {
        id: "amplifying-impact",

        title: t(
          "How We Amplify Our Impact to Do More Good",
          "Comment nous amplifions notre impact pour contribuer davantage au bien commun"
        ),

        paragraphs: translate([
          [
            "We believe capital can do more than finance businesses and assets. It can unlock opportunities, strengthen enterprises and improve lives.",
            "Nous croyons que le capital peut faire plus que financer des entreprises et des actifs. Il peut libérer des opportunités, renforcer les entreprises et améliorer les conditions de vie.",
          ],
          [
            "By combining responsible investment with strategic partnerships, enterprise development and purposeful innovation, we seek to drive inclusive growth and build resilient economies.",
            "En associant l'investissement responsable aux partenariats stratégiques, au développement des entreprises et à une innovation porteuse de sens, nous cherchons à favoriser la croissance inclusive et à construire des économies résilientes.",
          ],
          [
            "We connect commercial discipline with social progress and environmental responsibility to create lasting economic, social and environmental value.",
            "Nous relions la discipline commerciale au progrès social et à la responsabilité environnementale afin de créer une valeur économique, sociale et environnementale durable.",
          ],
        ]),

        image: sustainableImage(),

        layout: "split",
        theme: "soft",
      },

      {
        id: "five-impact-pathways",

        title: t(
          "Our Five Pathways to Impact",
          "Nos cinq parcours vers l'impact"
        ),

        items: pathwaysOverview(),

        layout: "cards",
        theme: "light",

        cta: readMore("impactPathways"),
      },

      {
        id: "sdg-impact-priorities",

        title: t(
          "Our SDG Impact Priorities",
          "Nos priorités d'impact liées aux ODD"
        ),

        introduction: t(
          "We seek opportunities across eight thematic investment priorities.",
          "Nous recherchons des opportunités dans huit domaines d'investissement prioritaires."
        ),

        items: priorityCards(),

        layout: "cards",
        theme: "soft",

        cta: readMore("sdgPriorities"),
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
          card(
            "economic-opportunity",
            ["Economic Opportunity", "Opportunités économiques"],
            [
              "Jobs, enterprise growth, productive assets and stronger markets.",
              "Emplois, croissance des entreprises, actifs productifs et marchés renforcés.",
            ]
          ),

          card(
            "inclusive-growth",
            ["Inclusive Growth", "Croissance inclusive"],
            [
              "Greater access to housing, finance, technology, energy and economic participation.",
              "Un meilleur accès au logement, à la finance, à la technologie, à l'énergie et à la participation économique.",
            ]
          ),

          card(
            "resilient-communities",
            ["Resilient Communities", "Communautés résilientes"],
            [
              "Infrastructure, sustainable development and enterprises capable of adapting to change.",
              "Infrastructures, développement durable et entreprises capables de s'adapter aux changements.",
            ]
          ),

          card(
            "sustainable-development",
            ["Sustainable Development", "Développement durable"],
            [
              "Responsible resource use, energy efficiency, environmental stewardship and long-term asset value.",
              "Utilisation responsable des ressources, efficacité énergétique, gestion environnementale et valeur durable des actifs.",
            ]
          ),
        ],

        layout: "cards",
        theme: "dark",

        cta: readMore("valueAndImpact"),
      },

      impactNotice(),

      partnershipCTA(),
    ];

    return createPage(
      t(
        "Impact & Sustainability",
        "Impact et durabilité"
      ),

      t(
        "Discover how ELF–PROSPECTA–SAS seeks to connect responsible investment, inclusive growth, productive assets and sustainable development.",
        "Découvrez comment ELF–PROSPECTA–SAS cherche à relier investissement responsable, croissance inclusive, actifs productifs et développement durable."
      ),

      t(
        "Investing with Purpose",
        "Investir avec détermination"
      ),

      sections,

      [
        "impactPathways",
        "sdgPriorities",
        "valueAndImpact",
        "responsibleInvestment",
        "valueCreation",
        "partnerships",
      ],

      [
        pathwaysSource,
        homepageSource,
        focusSource,
      ],

      impactImage(),

      [
        ["Impact investing Africa", "Investissement à impact en Afrique"],
        ["Sustainable development", "Développement durable"],
        ["Responsible investment", "Investissement responsable"],
        ["Inclusive economic growth", "Croissance économique inclusive"],
        ["SDG investment priorities", "Priorités d'investissement liées aux ODD"],
      ]
    );
  }

  /* =======================================================
     PAGE 02 — OUR PATHWAYS TO IMPACT
     ======================================================= */

  if (routeId === "impactPathways") {
    const sections: ContentSection[] = [
      {
        id: "pathways-overview",

        title: t(
          "How We Translate Responsible Investment into Lasting Value",
          "Comment nous transformons l'investissement responsable en valeur durable"
        ),

        paragraphs: [
          t(
            "Our five interconnected pathways provide a framework for unlocking economic opportunities, strengthening enterprises, transforming productive assets, improving market access and advancing sustainable development.",
            "Nos cinq parcours interconnectés fournissent un cadre permettant de libérer les opportunités économiques, renforcer les entreprises, transformer les actifs productifs, améliorer l'accès aux marchés et promouvoir le développement durable."
          ),
        ],

        layout: "text",
        theme: "light",
      },

      ...IMPACT_PATHWAYS.map(
        (pathway, index): ContentSection => ({
          id: pathway.id,

          eyebrow: `${t(
            "Impact Pathway",
            "Parcours d'impact"
          )} ${String(index + 1).padStart(2, "0")}`,

          title: local(pathway.title),

          introduction: local(
            pathway.headline
          ),

          paragraphs: [
            local(pathway.description),

            `${t(
              "Intended impact",
              "Impact attendu"
            )}: ${local(pathway.intendedImpact)}`,
          ],

          image: image(
            pathway.image,
            pathway.imageAlt
          ),

          layout: "split",

          theme:
            index % 2 === 0
              ? "light"
              : "soft",

          cta: readMore(
            pathway.relatedRoute
          ),
        })
      ),

      {
        id: "foundation-of-impact",

        title: t(
          "Responsible Capital & Strategic Partnerships",
          "Capital responsable et partenariats stratégiques"
        ),

        paragraphs: [
          t(
            "Responsible capital and strategic partnerships form the foundation of our approach, enabling us to mobilize resources, collaborate with stakeholders and direct investment towards productive opportunities.",
            "Le capital responsable et les partenariats stratégiques constituent le fondement de notre approche, nous permettant de mobiliser des ressources, de collaborer avec les parties prenantes et d'orienter les investissements vers des opportunités productives."
          ),
        ],

        items: [
          card(
            "responsible-capital",
            ["Responsible Capital", "Capital responsable"],
            [
              "Directing investment toward commercially viable and productive opportunities.",
              "Orienter les investissements vers des opportunités commercialement viables et productives.",
            ]
          ),

          card(
            "strategic-partnerships",
            ["Strategic Partnerships", "Partenariats stratégiques"],
            [
              "Connecting complementary resources, expertise and stakeholder capabilities.",
              "Relier les ressources complémentaires, l'expertise et les capacités des parties prenantes.",
            ]
          ),
        ],

        layout: "cards",
        theme: "dark",
      },

      {
        id: "pathways-working-together",

        title: t(
          "How the Five Pathways to Impact Work Together",
          "Comment les cinq parcours vers l'impact fonctionnent ensemble"
        ),

        paragraphs: translate([
          [
            "These pathways reinforce one another rather than operate in isolation.",
            "Ces parcours se renforcent mutuellement plutôt que de fonctionner de manière isolée.",
          ],
          [
            "Productive assets can provide the infrastructure businesses need to grow. Stronger enterprises can create jobs and expand market participation.",
            "Les actifs productifs peuvent fournir les infrastructures nécessaires à la croissance des entreprises. Des entreprises plus solides peuvent créer des emplois et élargir la participation aux marchés.",
          ],
          [
            "Improved market access can increase productivity and commercial opportunity, while inclusive growth can strengthen communities and support more resilient economies.",
            "Un meilleur accès aux marchés peut accroître la productivité et les opportunités commerciales, tandis que la croissance inclusive peut renforcer les communautés et soutenir des économies plus résilientes.",
          ],
        ]),

        layout: "text",
        theme: "light",
      },

      {
        id: "sustainability-across-pathways",

        title: t(
          "Sustainability Across Every Pathway",
          "La durabilité dans chaque parcours"
        ),

        paragraphs: translate([
          [
            "Sustainable development is the overarching consideration across the four complementary pathways of inclusive growth, stronger enterprises, productive assets and market access.",
            "Le développement durable constitue la considération transversale des quatre parcours complémentaires que sont la croissance inclusive, le renforcement des entreprises, les actifs productifs et l'accès aux marchés.",
          ],
          [
            "Environmental, social and governance factors, responsible resource use, resilience and long-term value creation inform investment assessment, decision-making, implementation and performance evaluation.",
            "Les facteurs environnementaux, sociaux et de gouvernance, l'utilisation responsable des ressources, la résilience et la création de valeur à long terme orientent l'évaluation des investissements, la prise de décision, la mise en œuvre et l'évaluation des performances.",
          ],
        ]),

        layout: "text",
        theme: "soft",

        cta: readMore(
          "responsibleInvestment"
        ),
      },

      {
        id: "pathways-and-priorities",

        title: t(
          "Connecting Pathways with Investment Priorities",
          "Relier les parcours aux priorités d'investissement"
        ),

        paragraphs: [
          t(
            "Our eight investment priorities provide the sectoral and thematic areas through which the five pathways may be advanced.",
            "Nos huit priorités d'investissement définissent les domaines sectoriels et thématiques à travers lesquels les cinq parcours peuvent progresser."
          ),
        ],

        items: priorityCards(),

        layout: "cards",
        theme: "light",

        cta: readMore("sdgPriorities"),
      },

      impactNotice(),

      partnershipCTA(),
    ];

    return createPage(
      t(
        "Our Pathways to Impact",
        "Nos parcours vers l'impact"
      ),

      t(
        "Explore five interconnected pathways through which ELF–PROSPECTA–SAS seeks to advance inclusive growth, stronger enterprises, productive assets, market access and sustainable development.",
        "Découvrez cinq parcours interconnectés à travers lesquels ELF–PROSPECTA–SAS cherche à promouvoir la croissance inclusive, des entreprises plus solides, les actifs productifs, l'accès aux marchés et le développement durable."
      ),

      t(
        "Five Pathways. One Integrated Approach.",
        "Cinq parcours. Une approche intégrée."
      ),

      sections,

      [
        "impact",
        "sdgPriorities",
        "valueAndImpact",
        "enterpriseGrowth",
        "responsibleInvestment",
      ],

      [pathwaysSource],

      impactImage(),

      [
        ["Pathways to impact", "Parcours vers l'impact"],
        ["Inclusive growth", "Croissance inclusive"],
        ["Private-sector development", "Développement du secteur privé"],
        ["Productive assets", "Actifs productifs"],
        ["Market access", "Accès aux marchés"],
        ["Sustainable development", "Développement durable"],
      ]
    );
  }

  /* =======================================================
     PAGE 03 — SDG INVESTMENT PRIORITIES
     ======================================================= */

  if (routeId === "sdgPriorities") {
    const sections: ContentSection[] = [
      {
        id: "sdg-overview",

        title: t(
          "Leveraging Capital for the Sustainable Development Goals",
          "Mobiliser les capitaux pour les objectifs de développement durable"
        ),

        paragraphs: translate([
          [
            "We seek commercially viable investment opportunities that contribute to sustainable development and long-term value creation.",
            "Nous recherchons des opportunités d'investissement commercialement viables contribuant au développement durable et à la création de valeur à long terme.",
          ],
          [
            "Our focus spans businesses, real estate, infrastructure, entrepreneurs, strategic assets and development opportunities where commercial performance can be aligned with the objectives of the United Nations Sustainable Development Goals.",
            "Nos priorités couvrent les entreprises, l'immobilier, les infrastructures, les entrepreneurs, les actifs stratégiques et les opportunités de développement où la performance commerciale peut être alignée sur les objectifs de développement durable des Nations Unies.",
          ],
        ]),

        layout: "text",
        theme: "light",
      },

      {
        id: "eight-sdg-priorities",

        title: t(
          "Our Eight SDG Impact Priorities",
          "Nos huit priorités d'impact liées aux ODD"
        ),

        introduction: t(
          "These eight company-defined investment themes identify areas in which we seek to contribute to sustainable development.",
          "Ces huit thèmes d'investissement définis par l'entreprise identifient les domaines dans lesquels nous cherchons à contribuer au développement durable."
        ),

        items: priorityCards(),

        layout: "cards",
        theme: "soft",
      },

      {
        id: "investment-and-sdg-alignment",

        title: t(
          "Connecting Commercial Performance with Sustainable Development",
          "Relier la performance commerciale au développement durable"
        ),

        paragraphs: translate([
          [
            "We believe productive investment can contribute to stronger enterprises, sustainable assets, resilient infrastructure and expanded economic opportunity.",
            "Nous croyons que l'investissement productif peut contribuer à des entreprises renforcées, des actifs durables, des infrastructures résilientes et des opportunités économiques élargies.",
          ],
          [
            "Our investment priorities are considered alongside commercial viability, governance, risk, resilience and long-term value-creation potential.",
            "Nos priorités d'investissement sont examinées parallèlement à la viabilité commerciale, à la gouvernance, aux risques, à la résilience et au potentiel de création de valeur à long terme.",
          ],
        ]),

        image: sustainableImage(),

        layout: "split",
        theme: "light",

        cta: readMore("investmentCriteria"),
      },

      {
        id: "capital-with-purpose",

        title: t(
          "Our Guiding Principle",
          "Notre principe directeur"
        ),

        paragraphs: [
          t(
            "We believe capital should do more than finance activity. It should help build productive economies, expand opportunity, strengthen resilience and create value that lasts.",
            "Nous croyons que le capital doit faire plus que financer des activités. Il doit contribuer à construire des économies productives, élargir les opportunités, renforcer la résilience et créer une valeur qui perdure."
          ),
        ],

        layout: "text",
        theme: "dark",

        cta: readMore("impactPathways"),
      },

      {
        id: "responsible-sdg-engagement",

        title: t(
          "Responsible and Disciplined Engagement",
          "Engagement responsable et rigoureux"
        ),

        paragraphs: [
          t(
            "Alignment with sustainable development objectives does not replace commercial assessment, due diligence, risk management or appropriate governance. Our approach seeks to connect these considerations throughout relevant investment decisions.",
            "L'alignement sur les objectifs de développement durable ne remplace pas l'évaluation commerciale, la diligence raisonnable, la gestion des risques ou une gouvernance appropriée. Notre approche vise à relier ces considérations tout au long des décisions d'investissement pertinentes."
          ),
        ],

        layout: "text",
        theme: "light",

        cta: readMore(
          "responsibleInvestment"
        ),
      },

      impactNotice(),

      partnershipCTA(),
    ];

    return createPage(
      t(
        "Our SDG Investment Priorities",
        "Nos priorités d'investissement liées aux ODD"
      ),

      t(
        "Explore eight investment priorities connecting productive capital with inclusive growth, sustainable development and long-term economic, social and environmental value.",
        "Découvrez huit priorités d'investissement reliant le capital productif à la croissance inclusive, au développement durable et à la valeur économique, sociale et environnementale à long terme."
      ),

      t(
        "Investing Across Priorities. Amplifying Impact.",
        "Investir dans les priorités. Amplifier l'impact."
      ),

      sections,

      [
        "impact",
        "impactPathways",
        "valueAndImpact",
        "focus",
        "sectors",
        "responsibleInvestment",
      ],

      [
        homepageSource,
        pathwaysSource,
        focusSource,
      ],

      sustainableImage(),

      [
        ["SDG investment Africa", "Investissement ODD Afrique"],
        ["Sustainable Development Goals", "Objectifs de développement durable"],
        ["Sustainable cities", "Villes durables"],
        ["Clean energy", "Énergie propre"],
        ["Digital inclusion", "Inclusion numérique"],
        ["Responsible production", "Production responsable"],
      ]
    );
  }

  /* =======================================================
     PAGE 04 — HOW VALUE BECOMES IMPACT
     ======================================================= */

  const sections: ContentSection[] = [
    {
      id: "value-becomes-impact",

      title: t(
        "From Capital to Capability. From Performance to Value. From Value to Impact.",
        "Du capital aux capacités. De la performance à la valeur. De la valeur à l'impact."
      ),

      paragraphs: translate([
        [
          "We believe capital creates its greatest value when it is combined with strategy, capability, productive assets, market access, strong governance, partnerships and disciplined execution.",
          "Nous croyons que le capital crée sa plus grande valeur lorsqu'il est associé à la stratégie, aux capacités, aux actifs productifs, à l'accès aux marchés, à une gouvernance solide, aux partenariats et à une exécution rigoureuse.",
        ],
        [
          "Our role is to help move opportunities from potential to performance, from performance to value and from value to lasting impact.",
          "Notre rôle est de contribuer à faire passer les opportunités du potentiel à la performance, de la performance à la valeur et de la valeur à un impact durable.",
        ],
      ]),

      layout: "text",
      theme: "light",
    },

    {
      id: "from-capital-to-impact",

      title: t(
        "From Capital to Impact",
        "Du capital à l'impact"
      ),

      items: [
        card(
          "capital",
          ["Capital", "Capital"],
          [
            "Provides the resources required to act.",
            "Fournit les ressources nécessaires pour agir.",
          ],
          "01"
        ),

        card(
          "capability",
          ["Capability", "Capacités"],
          [
            "Turns strategy into productive execution.",
            "Transforme la stratégie en exécution productive.",
          ],
          "02"
        ),

        card(
          "productive-assets",
          ["Productive Assets", "Actifs productifs"],
          [
            "Create productive capacity and support commercial activity.",
            "Créent des capacités productives et soutiennent les activités commerciales.",
          ],
          "03"
        ),

        card(
          "performance",
          ["Performance", "Performance"],
          [
            "Demonstrates whether growth strengthens the investment.",
            "Démontre si la croissance renforce l'investissement.",
          ],
          "04"
        ),

        card(
          "value",
          ["Value", "Valeur"],
          [
            "Captures the economic benefits of stronger enterprises and assets.",
            "Concrétise les bénéfices économiques d'entreprises et d'actifs renforcés.",
          ],
          "05"
        ),

        card(
          "impact",
          ["Impact", "Impact"],
          [
            "Extends productive benefits beyond the investment itself.",
            "Étend les bénéfices productifs au-delà de l'investissement lui-même.",
          ],
          "06"
        ),
      ],

      layout: "cards",
      theme: "soft",

      cta: readMore("valueCreation"),
    },

    {
      id: "beyond-the-balance-sheet",

      title: t(
        "The Strongest Investments Create Value Beyond the Balance Sheet",
        "Les investissements les plus solides créent de la valeur au-delà du bilan"
      ),

      paragraphs: [
        t(
          "When capital becomes more productive, its benefits can extend beyond the investment itself. Successful investments can contribute to wider economic and social outcomes.",
          "Lorsque le capital devient plus productif, ses bénéfices peuvent s'étendre au-delà de l'investissement lui-même. Les investissements réussis peuvent contribuer à des résultats économiques et sociaux plus larges."
        ),
      ],

      items: [
        card(
          "jobs-livelihoods",
          ["Jobs & Livelihoods", "Emplois et moyens de subsistance"],
          [
            "Expanding productive employment and livelihood opportunities.",
            "Élargir les opportunités d'emploi productif et de subsistance.",
          ]
        ),

        card(
          "stronger-enterprises",
          ["Stronger Enterprises", "Entreprises renforcées"],
          [
            "Strengthening business capabilities and long-term competitiveness.",
            "Renforcer les capacités des entreprises et leur compétitivité à long terme.",
          ]
        ),

        card(
          "infrastructure",
          ["Productive Infrastructure", "Infrastructures productives"],
          [
            "Supporting the assets and systems that enable economic activity.",
            "Soutenir les actifs et systèmes permettant l'activité économique.",
          ]
        ),

        card(
          "innovation",
          ["Innovation & Productivity", "Innovation et productivité"],
          [
            "Enabling better solutions and more productive use of resources.",
            "Favoriser de meilleures solutions et une utilisation plus productive des ressources.",
          ]
        ),

        card(
          "supply-chains",
          ["Local Supply Chains", "Chaînes d'approvisionnement locales"],
          [
            "Strengthening commercial connections and local enterprise opportunities.",
            "Renforcer les relations commerciales et les opportunités des entreprises locales.",
          ]
        ),

        card(
          "communities",
          ["Better Communities", "Communautés renforcées"],
          [
            "Contributing to improved services and productive economic environments.",
            "Contribuer à l'amélioration des services et des environnements économiques productifs.",
          ]
        ),

        card(
          "resilient-economies",
          ["More Resilient Economies", "Économies plus résilientes"],
          [
            "Supporting sustainable economic capacity and adaptability.",
            "Soutenir les capacités économiques durables et l'adaptabilité.",
          ]
        ),
      ],

      layout: "cards",
      theme: "light",
    },

    {
      id: "impact-in-action",

      title: t(
        "Putting Value Creation into Action",
        "Mettre en œuvre la création de valeur"
      ),

      paragraphs: [
        t(
          "Our value-creation approach is embedded across the investment lifecycle, from opportunity identification and assessment to structuring, investment, engagement, measurement and optimization.",
          "Notre approche de création de valeur est intégrée tout au long du cycle d'investissement, de l'identification et de l'évaluation des opportunités à la structuration, l'investissement, l'accompagnement, la mesure et l'optimisation."
        ),
      ],

      bullets: translate([
        [
          "Identify opportunities addressing genuine economic needs.",
          "Identifier les opportunités répondant à de véritables besoins économiques.",
        ],
        [
          "Assess financial fundamentals, governance, ESG, resilience and impact potential.",
          "Évaluer les fondamentaux financiers, la gouvernance, les critères ESG, la résilience et le potentiel d'impact.",
        ],
        [
          "Structure investment and partnership arrangements around clear objectives.",
          "Structurer les accords d'investissement et de partenariat autour d'objectifs clairs.",
        ],
        [
          "Engage with relevant strategic, operational and technical capabilities.",
          "Mobiliser les capacités stratégiques, opérationnelles et techniques pertinentes.",
        ],
        [
          "Monitor appropriate performance and impact outcomes.",
          "Suivre les résultats de performance et d'impact appropriés.",
        ],
      ]),

      layout: "text",
      theme: "soft",

      cta: readMore("valueCreation"),
    },

    {
      id: "measuring-impact",

      title: t(
        "Measuring What Creates Value",
        "Mesurer ce qui crée de la valeur"
      ),

      paragraphs: [
        t(
          "We consider relevant financial, operational, strategic, governance, ESG and impact outcomes against defined objectives. Appropriate measures depend on the nature and materiality of the investment.",
          "Nous considérons les résultats financiers, opérationnels, stratégiques, de gouvernance, ESG et d'impact pertinents par rapport aux objectifs définis. Les mesures appropriées dépendent de la nature et de l'importance de l'investissement."
        ),
      ],

      items: [
        {
          id: "financial-performance",
          title: t(
            "Financial Performance",
            "Performance financière"
          ),
        },

        {
          id: "operational-performance",
          title: t(
            "Operational Performance",
            "Performance opérationnelle"
          ),
        },

        {
          id: "strategic-progress",
          title: t(
            "Strategic Progress",
            "Progrès stratégique"
          ),
        },

        {
          id: "governance",
          title: t(
            "Governance",
            "Gouvernance"
          ),
        },

        {
          id: "esg",
          title: t(
            "ESG Considerations",
            "Considérations ESG"
          ),
        },

        {
          id: "impact-outcomes",
          title: t(
            "Impact Outcomes",
            "Résultats d'impact"
          ),
        },
      ],

      layout: "cards",
      theme: "light",
    },

    {
      id: "financial-value-and-impact",

      title: t(
        "Financial Value and Productive Impact Can Reinforce Each Other",
        "La valeur financière et l'impact productif peuvent se renforcer mutuellement"
      ),

      paragraphs: [
        t(
          "We consider impact as part of the broader value-creation equation where it is relevant to the investment. Our ambition is to connect commercially credible opportunities with productive and sustainable economic outcomes.",
          "Nous considérons l'impact comme une composante de l'équation globale de création de valeur lorsqu'il est pertinent pour l'investissement. Notre ambition est de relier les opportunités commercialement crédibles à des résultats économiques productifs et durables."
        ),
      ],

      image: impactImage(),

      layout: "split",
      theme: "soft",

      cta: readMore("impactPathways"),
    },

    impactNotice(),

    partnershipCTA(),
  ];

  return createPage(
    t(
      "How Value Becomes Impact",
      "Comment la valeur devient impact"
    ),

    t(
      "Discover how productive capital, stronger enterprises, sustainable assets and disciplined investment performance can contribute to lasting economic and social impact.",
      "Découvrez comment le capital productif, les entreprises renforcées, les actifs durables et la performance rigoureuse des investissements peuvent contribuer à un impact économique et social durable."
    ),

    t(
      "From Performance to Lasting Impact",
      "De la performance à l'impact durable"
    ),

    sections,

    [
      "impact",
      "impactPathways",
      "sdgPriorities",
      "valueCreation",
      "investmentLens",
      "responsibleInvestment",
      "enterpriseGrowth",
    ],

    [
      valueSource,
      pathwaysSource,
    ],

    impactImage(),

    [
      ["Value creation and impact", "Création de valeur et impact"],
      ["Productive capital", "Capital productif"],
      ["Impact measurement", "Mesure de l'impact"],
      ["Investment performance", "Performance des investissements"],
      ["Economic development", "Développement économique"],
      ["Sustainable value", "Valeur durable"],
    ]
  );
}
