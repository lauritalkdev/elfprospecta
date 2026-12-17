
import type { Locale } from "@/config/locales";
import type { RouteId } from "@/config/routes";

import type {
  PageContent,
  ContentSection,
} from "@/types/content";

/* =========================================================
   ELF-PROSPECTA-SAS
   Partnerships, stakeholders, opportunities and contact
   ========================================================= */

export type PartnershipRouteId =
  | "partnerships"
  | "whoWeServe"
  | "submitOpportunity"
  | "contact";

type Bilingual = readonly [string, string];

type CardDefinition = readonly [
  string,
  Bilingual,
  Bilingual
];

const PARTNERSHIP_ADVANTAGES:
  readonly CardDefinition[] = [
    [
      "opportunity",
      ["Opportunity with Perspective", "Des opportunités avec une vision"],
      [
        "Looking beyond what exists to identify what businesses, assets, projects and markets can become.",
        "Aller au-delà de l'existant pour identifier ce que les entreprises, actifs, projets et marchés peuvent devenir.",
      ],
    ],
    [
      "capital",
      ["Capital with Purpose", "Un capital porteur de sens"],
      [
        "Connecting capital to productive opportunities, stronger enterprises and sustainable assets.",
        "Relier le capital aux opportunités productives, aux entreprises renforcées et aux actifs durables.",
      ],
    ],
    [
      "discipline",
      ["Investment Discipline", "Discipline d'investissement"],
      [
        "Combining commercial analysis, due diligence, risk assessment, structuring and performance oversight.",
        "Associer analyse commerciale, diligence raisonnable, évaluation des risques, structuration et suivi des performances.",
      ],
    ],
    [
      "execution",
      ["Execution Capability", "Capacité d'exécution"],
      [
        "Connecting opportunity with development, asset management, advisory and operational expertise.",
        "Relier les opportunités à l'expertise en développement, gestion d'actifs, conseil et exploitation.",
      ],
    ],
    [
      "partnership",
      ["Partnership Advantage", "Avantage du partenariat"],
      [
        "Combining complementary capabilities, technology, networks, capital and market access.",
        "Associer capacités complémentaires, technologie, réseaux, capitaux et accès aux marchés.",
      ],
    ],
    [
      "value",
      ["Enduring Value", "Valeur durable"],
      [
        "Considering commercial performance, governance, resilience, sustainability and stakeholder interests.",
        "Prendre en compte la performance commerciale, la gouvernance, la résilience, la durabilité et les intérêts des parties prenantes.",
      ],
    ],
  ];

const PARTNERSHIP_TYPES:
  readonly CardDefinition[] = [
    [
      "co-investment",
      ["Co-Investment", "Co-investissement"],
      [
        "Invest alongside aligned partners in selected opportunities.",
        "Investir aux côtés de partenaires partageant les mêmes objectifs dans des opportunités sélectionnées.",
      ],
    ],
    [
      "joint-ventures",
      ["Joint Ventures", "Coentreprises"],
      [
        "Combine capital, assets and capabilities around shared objectives.",
        "Associer capitaux, actifs et capacités autour d'objectifs communs.",
      ],
    ],
    [
      "development-partnerships",
      ["Development Partnerships", "Partenariats de développement"],
      [
        "Transform land, projects and assets into productive developments.",
        "Transformer le foncier, les projets et les actifs en développements productifs.",
      ],
    ],
    [
      "strategic-investments",
      ["Strategic Investments", "Investissements stratégiques"],
      [
        "Support promising enterprises and commercially credible ventures.",
        "Soutenir les entreprises prometteuses et les projets commercialement crédibles.",
      ],
    ],
    [
      "structured-capital",
      ["Structured Capital", "Capital structuré"],
      [
        "Explore appropriate investment and financing structures.",
        "Explorer des structures d'investissement et de financement appropriées.",
      ],
    ],
    [
      "strategic-alliances",
      ["Strategic Alliances", "Alliances stratégiques"],
      [
        "Combine expertise, technology, networks and access to markets.",
        "Associer expertise, technologie, réseaux et accès aux marchés.",
      ],
    ],
  ];

const STAKEHOLDERS:
  readonly CardDefinition[] = [
    [
      "investors",
      ["Investors & Capital Providers", "Investisseurs et fournisseurs de capitaux"],
      [
        "Seeking commercially credible opportunities, responsible capital deployment and sustainable value creation.",
        "Rechercher des opportunités commercialement crédibles, un déploiement responsable du capital et une création de valeur durable.",
      ],
    ],
    [
      "entrepreneurs",
      ["Entrepreneurs & SMEs", "Entrepreneurs et PME"],
      [
        "Seeking capital, strategic support, stronger capabilities, market access and pathways to growth.",
        "Rechercher des capitaux, un soutien stratégique, des capacités renforcées, un accès aux marchés et des perspectives de croissance.",
      ],
    ],
    [
      "individuals-families",
      ["Individuals & Families", "Particuliers et familles"],
      [
        "Seeking to preserve, develop and responsibly deploy assets and wealth.",
        "Chercher à préserver, développer et mobiliser leurs actifs et leur patrimoine de manière responsable.",
      ],
    ],
    [
      "institutions",
      ["Institutions & Organizations", "Institutions et organisations"],
      [
        "Seeking strategic collaboration, investment solutions and development expertise.",
        "Rechercher une collaboration stratégique, des solutions d'investissement et une expertise en développement.",
      ],
    ],
    [
      "property-owners",
      ["Property Owners, Developers & Asset Holders", "Propriétaires, promoteurs et détenteurs d'actifs"],
      [
        "Seeking to unlock, improve, reposition or develop the value of productive assets.",
        "Chercher à libérer, améliorer, repositionner ou développer la valeur des actifs productifs.",
      ],
    ],
    [
      "communities",
      ["Communities & Underserved Markets", "Communautés et marchés insuffisamment desservis"],
      [
        "Seeking greater access to infrastructure, enterprise development and inclusive economic participation.",
        "Rechercher un meilleur accès aux infrastructures, au développement des entreprises et à la participation économique inclusive.",
      ],
    ],
  ];

export function buildPartnershipContent(
  routeId: PartnershipRouteId,
  locale: Locale
): PageContent {
  const t = (en: string, fr: string): string =>
    locale === "en" ? en : fr;

  const local = (value: Bilingual): string =>
    t(...value);

  const translate = (
    values: readonly Bilingual[]
  ): string[] => values.map(local);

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

  function steps(values: readonly Bilingual[]) {
    return values.map((title, index) => ({
      id: `step-${index + 1}`,
      title: local(title),
      value: String(index + 1).padStart(2, "0"),
    }));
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

  function createPage(
    title: Bilingual,
    description: Bilingual,
    eyebrow: Bilingual,
    sections: ContentSection[],
    relatedPages: RouteId[],
    sourceReferences: string[],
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
          src: "/images/home/strategic-partnerships.webp",

          alt: t(
            "Illustrative professional collaboration and strategic partnership.",
            "Illustration de la collaboration professionnelle et du partenariat stratégique."
          ),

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

  function partnershipCTA(): ContentSection {
    return {
      id: "partner-with-us",

      title: t(
        "Bring Us Capital. Bring Us Capability. Bring Us Opportunity.",
        "Apportez-nous du capital, des capacités et des opportunités."
      ),

      paragraphs: [
        t(
          "Whether you bring investment capital, an enterprise, an asset, a development project, expertise, technology or market access, let's explore what we can build together.",
          "Que vous apportiez des capitaux, une entreprise, un actif, un projet de développement, de l'expertise, de la technologie ou un accès aux marchés, explorons ce que nous pouvons construire ensemble."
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
    };
  }

  /* =======================================================
     PAGE 01 — WHY PARTNER WITH US
     ======================================================= */

  if (routeId === "partnerships") {
    const sections: ContentSection[] = [
      textSection(
        "partnership-overview",
        [
          "We See Opportunity Differently. We Partner to Create Value.",
          "Nous voyons les opportunités autrement. Nous collaborons pour créer de la valeur.",
        ],
        [
          [
            "ELF–PROSPECTA–SAS brings together capital, insight, expertise, assets, technology and strategic networks to identify opportunities, unlock potential and build productive assets and stronger enterprises.",
            "ELF–PROSPECTA–SAS rassemble capitaux, connaissances, expertise, actifs, technologies et réseaux stratégiques pour identifier les opportunités, libérer le potentiel et construire des actifs productifs et des entreprises renforcées.",
          ],
          [
            "Our objective is to bring the right resources and capabilities together around opportunities capable of creating enduring value.",
            "Notre objectif est de réunir les ressources et capacités appropriées autour d'opportunités capables de créer une valeur durable.",
          ],
        ]
      ),

      {
        id: "what-we-bring",
        title: t("What We Bring", "Ce que nous apportons"),

        items: cards(PARTNERSHIP_ADVANTAGES),

        layout: "cards",
        theme: "soft",
      },

      {
        id: "partnership-equation",

        title: t(
          "Our Partnership Equation",
          "Notre équation de partenariat"
        ),

        items: steps([
          ["Opportunity", "Opportunité"],
          ["Capital", "Capital"],
          ["Capability", "Capacités"],
          ["Partnership", "Partenariat"],
          ["Execution", "Exécution"],
          ["Enduring Value", "Valeur durable"],
        ]),

        paragraphs: [
          t(
            "We don't simply invest in opportunities. We seek to unlock what they can become.",
            "Nous n'investissons pas simplement dans des opportunités. Nous cherchons à libérer leur potentiel."
          ),
        ],

        layout: "cards",
        theme: "dark",
      },

      {
        id: "partnership-proposition",

        title: t(
          "Our Partnership Proposition",
          "Notre proposition de partenariat"
        ),

        items: cards([
          [
            "investors",
            ["For Investors", "Pour les investisseurs"],
            [
              "Access opportunities where capital meets commercial potential and disciplined value creation.",
              "Accéder à des opportunités où le capital rencontre le potentiel commercial et une création de valeur rigoureuse.",
            ],
          ],
          [
            "businesses",
            ["For Entrepreneurs & Businesses", "Pour les entrepreneurs et entreprises"],
            [
              "Explore strategic expertise, networks, markets and growth partnerships.",
              "Explorer l'expertise stratégique, les réseaux, les marchés et les partenariats de croissance.",
            ],
          ],
          [
            "developers",
            ["For Developers & Project Sponsors", "Pour les promoteurs et porteurs de projets"],
            [
              "Combine development expertise, capital and execution capability around productive ventures.",
              "Associer expertise en développement, capitaux et capacité d'exécution autour de projets productifs.",
            ],
          ],
          [
            "institutions",
            ["For Institutions & Strategic Partners", "Pour les institutions et partenaires stratégiques"],
            [
              "Bring together complementary capabilities and resources to unlock larger opportunities.",
              "Réunir des capacités et ressources complémentaires pour libérer des opportunités plus importantes.",
            ],
          ],
        ]),

        layout: "cards",
        theme: "light",

        cta: readMore("whoWeServe"),
      },

      {
        id: "ways-to-partner",

        title: t("Ways to Partner", "Modes de partenariat"),

        items: cards(PARTNERSHIP_TYPES, true),

        layout: "cards",
        theme: "soft",
      },

      {
        id: "what-we-look-for",

        title: t(
          "What We Look For",
          "Ce que nous recherchons"
        ),

        introduction: t(
          "Credible economics, identifiable markets, capable partners and clear pathways to value creation.",
          "Des fondamentaux économiques crédibles, des marchés identifiables, des partenaires compétents et des trajectoires claires de création de valeur."
        ),

        bullets: translate([
          ["Commercial viability", "Viabilité commerciale"],
          ["Financial potential", "Potentiel financier"],
          ["Risk", "Risques"],
          ["Governance", "Gouvernance"],
          ["Sustainability", "Durabilité"],
          ["Resilience", "Résilience"],
          ["Strategic fit", "Adéquation stratégique"],
        ]),

        layout: "text",
        theme: "light",

        cta: readMore("investmentCriteria"),
      },

      {
        id: "partnership-value-creation",

        title: t(
          "From Opportunity to Impact",
          "De l'opportunité à l'impact"
        ),

        items: steps([
          ["Opportunity", "Opportunité"],
          ["Capital", "Capital"],
          ["Capability", "Capacités"],
          ["Development", "Développement"],
          ["Performance", "Performance"],
          ["Value", "Valeur"],
          ["Impact", "Impact"],
        ]),

        layout: "cards",
        theme: "soft",

        cta: readMore("valueCreation"),
      },

      partnershipCTA(),
    ];

    return createPage(
      ["Why Partner With Us?", "Pourquoi devenir notre partenaire ?"],

      [
        "Discover how ELF–PROSPECTA–SAS connects capital, opportunity, multidisciplinary expertise and strategic partnerships to create enduring value.",
        "Découvrez comment ELF–PROSPECTA–SAS associe capitaux, opportunités, expertise multidisciplinaire et partenariats stratégiques pour créer une valeur durable.",
      ],

      [
        "Where Insight Meets Opportunity",
        "Quand la connaissance rencontre l'opportunité",
      ],

      sections,

      [
        "whoWeServe",
        "submitOpportunity",
        "investmentCriteria",
        "valueCreation",
        "contact",
      ],

      [
        "Why Partner With Us.docx",
        "CONTENT FOR QUICK LINKS.docx",
      ],

      [
        ["Strategic partnerships Africa", "Partenariats stratégiques Afrique"],
        ["Co-investment Cameroon", "Co-investissement Cameroun"],
        ["Joint ventures", "Coentreprises"],
        ["Development partnerships", "Partenariats de développement"],
      ]
    );
  }

  /* =======================================================
     PAGE 02 — WHO WE SERVE
     ======================================================= */

  if (routeId === "whoWeServe") {
    const sections: ContentSection[] = [
      textSection(
        "who-we-serve-overview",
        [
          "Connecting Capital, Capability and Opportunity Across Markets",
          "Relier capital, capacités et opportunités à travers les marchés",
        ],
        [
          [
            "We seek to serve a diverse range of clients, partners, investors, enterprises, families, institutions and communities across industries and sectors.",
            "Nous cherchons à servir une diversité de clients, partenaires, investisseurs, entreprises, familles, institutions et communautés dans différents secteurs.",
          ],
          [
            "Sustainable development requires different forms of capital, expertise, collaboration and opportunity to work together.",
            "Le développement durable exige que différentes formes de capital, d'expertise, de collaboration et d'opportunités fonctionnent ensemble.",
          ],
        ]
      ),

      {
        id: "our-stakeholders",

        title: t(
          "Who We Seek to Serve",
          "Qui nous cherchons à servir"
        ),

        items: cards(STAKEHOLDERS),

        layout: "cards",
        theme: "soft",
      },

      {
        id: "two-dimensions-of-value",

        title: t(
          "One Partnership. Two Dimensions of Value.",
          "Un partenariat. Deux dimensions de valeur."
        ),

        items: cards([
          [
            "financial-value",
            ["Financial Value", "Valeur financière"],
            [
              "Sustainable financial value, stronger enterprises and productive assets.",
              "Valeur financière durable, entreprises renforcées et actifs productifs.",
            ],
          ],
          [
            "development-impact",
            ["Social & Developmental Impact", "Impact social et développemental"],
            [
              "Expanding opportunity, strengthening communities and supporting inclusive development.",
              "Élargir les opportunités, renforcer les communautés et soutenir le développement inclusif.",
            ],
          ],
        ]),

        layout: "cards",
        theme: "dark",
      },

      {
        id: "shared-ambition",

        title: t(
          "Different Resources. Shared Ambition. One Path to Value.",
          "Des ressources différentes. Une ambition partagée. Une voie vers la valeur."
        ),

        items: steps([
          ["Capital", "Capital"],
          ["Opportunity", "Opportunité"],
          ["Capability", "Capacités"],
          ["Partnership", "Partenariat"],
          ["Execution", "Exécution"],
          ["Value", "Valeur"],
          ["Impact", "Impact"],
        ]),

        layout: "cards",
        theme: "light",
      },

      {
        id: "we-serve-those-who-seek",

        title: t(
          "We Serve Those Who Seek To",
          "Nous servons ceux qui souhaitent"
        ),

        items: cards([
          [
            "invest",
            ["Invest with Purpose", "Investir avec détermination"],
            ["Deploy capital productively and responsibly.", "Déployer le capital de manière productive et responsable."],
          ],
          [
            "build",
            ["Build & Develop", "Construire et développer"],
            ["Transform ideas, land, assets and projects into productive ventures.", "Transformer les idées, terrains, actifs et projets en activités productives."],
          ],
          [
            "grow",
            ["Grow & Scale", "Croître et changer d'échelle"],
            ["Strengthen businesses, capabilities and market access.", "Renforcer les entreprises, les capacités et l'accès aux marchés."],
          ],
          [
            "collaborate",
            ["Partner & Collaborate", "S'associer et collaborer"],
            ["Combine complementary resources and expertise.", "Associer des ressources et expertises complémentaires."],
          ],
          [
            "unlock",
            ["Unlock Value", "Libérer la valeur"],
            ["Develop the potential of underutilized assets and overlooked opportunities.", "Développer le potentiel des actifs sous-utilisés et des opportunités négligées."],
          ],
        ]),

        layout: "cards",
        theme: "soft",
      },

      {
        id: "our-promise",

        title: t(
          "Our Promise to Clients & Partners",
          "Notre engagement envers les clients et partenaires"
        ),

        introduction: t(
          "From Understanding the Opportunity to Delivering the Outcome.",
          "De la compréhension de l'opportunité à la réalisation du résultat."
        ),

        items: steps([
          ["Trust", "Confiance"],
          ["Expertise", "Expertise"],
          ["Collaboration", "Collaboration"],
          ["Execution", "Exécution"],
          ["Performance", "Performance"],
          ["Long-Term Value", "Valeur à long terme"],
        ]),

        bullets: translate([
          ["Commercially sound solutions", "Solutions économiquement solides"],
          ["Strategic relevance", "Pertinence stratégique"],
          ["Practical execution", "Exécution pratique"],
          ["Responsible and sustainable development", "Développement responsable et durable"],
          ["Potential for measurable and lasting value", "Potentiel de valeur mesurable et durable"],
        ]),

        layout: "cards",
        theme: "light",
      },

      textSection(
        "one-platform",
        [
          "One Platform. Many Possibilities.",
          "Une plateforme. De nombreuses possibilités.",
        ],
        [
          [
            "Invest. Develop. Acquire. Sell. Lease. Manage. Grow. Build. Transform.",
            "Investir. Développer. Acquérir. Vendre. Louer. Gérer. Croître. Construire. Transformer.",
          ],
          [
            "Your human and financial capital has a voice. Let the voice be heard.",
            "Votre capital humain et financier a une voix. Faites-la entendre.",
          ],
        ],
        "dark"
      ),
    ];

    return createPage(
      ["Who We Serve", "Qui nous servons"],

      [
        "Explore the investors, entrepreneurs, families, institutions, asset owners and communities ELF–PROSPECTA–SAS seeks to serve.",
        "Découvrez les investisseurs, entrepreneurs, familles, institutions, propriétaires d'actifs et communautés qu'ELF–PROSPECTA–SAS cherche à servir.",
      ],

      ["Connecting People and Opportunity", "Relier les personnes et les opportunités"],

      sections,

      [
        "partnerships",
        "enterpriseGrowth",
        "assetManagement",
        "impact",
        "submitOpportunity",
        "contact",
      ],

      ["FIN WHO WE SERVE  CONTENT.docx"],

      [
        ["Who we serve", "Qui nous servons"],
        ["Investors and entrepreneurs", "Investisseurs et entrepreneurs"],
        ["Enterprise partnerships", "Partenariats d'entreprise"],
        ["Asset owners", "Propriétaires d'actifs"],
      ]
    );
  }

  /* =======================================================
     PAGE 03 — SUBMIT AN OPPORTUNITY
     ======================================================= */

  if (routeId === "submitOpportunity") {
    const sections: ContentSection[] = [
      textSection(
        "opportunity-introduction",
        [
          "Bring Us an Opportunity. Let's Explore What It Can Become.",
          "Présentez-nous une opportunité. Explorons son potentiel.",
        ],
        [
          [
            "We welcome initial enquiries from entrepreneurs, businesses, developers, asset owners, project sponsors, investors and strategic partners.",
            "Nous encourageons les premières prises de contact des entrepreneurs, entreprises, promoteurs, propriétaires d'actifs, porteurs de projets, investisseurs et partenaires stratégiques.",
          ],
          [
            "Tell us about your opportunity, its commercial potential, current stage and the support or collaboration you are seeking.",
            "Présentez-nous votre opportunité, son potentiel commercial, son stade actuel et le soutien ou la collaboration que vous recherchez.",
          ],
        ]
      ),

      {
        id: "opportunities-we-consider",

        title: t(
          "What You Can Bring to Us",
          "Ce que vous pouvez nous présenter"
        ),

        items: cards([
          [
            "business",
            ["Business & Enterprise", "Entreprise"],
            ["Start-ups, SMEs and established enterprises with credible growth opportunities.", "Start-up, PME et entreprises établies présentant des opportunités crédibles de croissance."],
          ],
          [
            "property",
            ["Real Estate & Productive Assets", "Immobilier et actifs productifs"],
            ["Land, property and assets with development or repositioning potential.", "Foncier, immobilier et actifs présentant un potentiel de développement ou de repositionnement."],
          ],
          [
            "projects",
            ["Development Projects", "Projets de développement"],
            ["Commercial, infrastructure and other productive development opportunities.", "Opportunités de développement commercial, d'infrastructure et autres projets productifs."],
          ],
          [
            "technology",
            ["Technology & Innovation", "Technologie et innovation"],
            ["Scalable solutions addressing genuine market needs.", "Solutions évolutives répondant à de véritables besoins du marché."],
          ],
          [
            "investment",
            ["Investment & Co-Investment", "Investissement et co-investissement"],
            ["Potential strategic investment and co-investment arrangements.", "Accords potentiels d'investissement stratégique et de co-investissement."],
          ],
          [
            "partnership",
            ["Strategic Collaboration", "Collaboration stratégique"],
            ["Complementary expertise, resources, technology and market access.", "Expertise, ressources, technologie et accès aux marchés complémentaires."],
          ],
        ]),

        layout: "cards",
        theme: "soft",
      },

      {
        id: "opportunity-review",

        title: t(
          "How an Initial Enquiry Is Considered",
          "Comment une demande initiale est examinée"
        ),

        items: steps([
          ["Submit Initial Information", "Soumettre les informations initiales"],
          ["Consider Strategic Fit", "Examiner l'adéquation stratégique"],
          ["Explore Further Engagement", "Explorer un engagement complémentaire"],
          ["Assess & Structure Where Appropriate", "Évaluer et structurer lorsque cela est approprié"],
        ]),

        paragraphs: [
          t(
            "Submission does not guarantee a response, investment approval, financing or a partnership agreement. Further engagement depends on the nature and suitability of the opportunity.",
            "La soumission ne garantit ni réponse, ni approbation d'investissement, ni financement, ni accord de partenariat. Tout engagement supplémentaire dépend de la nature et de la pertinence de l'opportunité."
          ),
        ],

        layout: "cards",
        theme: "light",

        cta: readMore(
          "opportunityPipeline",
          ["Explore Our Opportunity Pipeline", "Explorer notre portefeuille d'opportunités"]
        ),
      },

      textSection(
        "information-guidance",
        [
          "Preparing Your Initial Enquiry",
          "Préparer votre demande initiale",
        ],
        [
          [
            "Provide a concise, non-confidential description of your business or project, its target market, current stage, location and the type of collaboration you seek.",
            "Fournissez une description concise et non confidentielle de votre entreprise ou projet, de son marché cible, de son stade actuel, de sa localisation et du type de collaboration recherché.",
          ],
          [
            "Do not include passwords, banking credentials, identification documents or confidential financial records in the initial enquiry.",
            "N'incluez pas de mots de passe, de coordonnées bancaires sensibles, de pièces d'identité ou de documents financiers confidentiels dans la demande initiale.",
          ],
        ],
        "dark"
      ),
    ];

    return createPage(
      ["Submit an Opportunity", "Soumettre une opportunité"],

      [
        "Introduce your business, asset, development project or strategic investment opportunity to ELF–PROSPECTA–SAS.",
        "Présentez votre entreprise, actif, projet de développement ou opportunité d'investissement stratégique à ELF–PROSPECTA–SAS.",
      ],

      ["From Opportunity to Investable Value", "De l'opportunité à la valeur investissable"],

      sections,

      [
        "partnerships",
        "whoWeServe",
        "investmentCriteria",
        "opportunityPipeline",
        "contact",
      ],

      [
        "Why Partner With Us.docx",
        "OUR OPPORTUNITY PIPELINE.docx",
        "ACTION PLAN.docx",
      ],

      [
        ["Submit investment opportunity", "Soumettre une opportunité d'investissement"],
        ["Business growth partnerships", "Partenariats de croissance"],
        ["Development project enquiry", "Demande de projet de développement"],
      ]
    );
  }

  /* =======================================================
     PAGE 04 — CONTACT US
     ======================================================= */

  const sections: ContentSection[] = [
    textSection(
      "contact-overview",
      [
        "Let's Start a Meaningful Conversation.",
        "Engageons une conversation constructive.",
      ],
      [
        [
          "Connect with ELF–PROSPECTA–SAS to discuss investment opportunities, strategic partnerships, enterprise growth, asset management, development projects and corporate information.",
          "Contactez ELF–PROSPECTA–SAS pour discuter des opportunités d'investissement, partenariats stratégiques, croissance des entreprises, gestion d'actifs, projets de développement et informations institutionnelles.",
        ],
      ]
    ),

    {
      id: "contact-topics",

      title: t(
        "How Can We Help?",
        "Comment pouvons-nous vous aider ?"
      ),

      items: cards([
        [
          "investment",
          ["Investment Enquiries", "Demandes d'investissement"],
          ["Discuss investment themes and potential engagement.", "Discuter des thèmes d'investissement et des possibilités d'engagement."],
        ],
        [
          "partnership",
          ["Strategic Partnerships", "Partenariats stratégiques"],
          ["Explore opportunities for collaboration.", "Explorer des opportunités de collaboration."],
        ],
        [
          "business",
          ["Business & Enterprise Growth", "Croissance des entreprises"],
          ["Discuss enterprise capabilities and development opportunities.", "Discuter des capacités entrepreneuriales et des opportunités de développement."],
        ],
        [
          "assets",
          ["Assets & Development Projects", "Actifs et projets de développement"],
          ["Discuss property, productive assets and development projects.", "Discuter de l'immobilier, des actifs productifs et des projets de développement."],
        ],
        [
          "corporate",
          ["Corporate & Governance Information", "Informations institutionnelles et gouvernance"],
          ["Request appropriate corporate information and resources.", "Demander des informations et ressources institutionnelles appropriées."],
        ],
        [
          "general",
          ["General Enquiries", "Demandes générales"],
          ["Contact us about other relevant matters.", "Nous contacter pour d'autres questions pertinentes."],
        ],
      ]),

      layout: "cards",
      theme: "soft",
    },

    {
      id: "dedicated-opportunities",

      title: t(
        "Have a Specific Investment Opportunity?",
        "Vous avez une opportunité d'investissement spécifique ?"
      ),

      paragraphs: [
        t(
          "Use our dedicated opportunity submission form to introduce your business, asset or development project.",
          "Utilisez notre formulaire dédié pour présenter votre entreprise, actif ou projet de développement."
        ),
      ],

      layout: "cta",
      theme: "dark",

      cta: readMore(
        "submitOpportunity",
        ["Submit an Opportunity", "Soumettre une opportunité"]
      ),
    },
  ];

  return createPage(
    ["Contact Us", "Contactez-nous"],

    [
      "Connect with ELF–PROSPECTA–SAS in Buea, Cameroon, for corporate information, strategic partnerships and investment-related enquiries.",
      "Contactez ELF–PROSPECTA–SAS à Buea, au Cameroun, pour des informations institutionnelles, partenariats stratégiques et demandes liées aux investissements.",
    ],

    ["Let's Connect", "Entrons en contact"],

    sections,

    [
      "partnerships",
      "whoWeServe",
      "submitOpportunity",
      "resources",
      "investorRelations",
    ],

    [
      "FIN WHO WE SERVE  CONTENT.docx",
      "Why Partner With Us.docx",
    ],

    [
      ["Contact ELF PROSPECTA SAS", "Contacter ELF PROSPECTA SAS"],
      ["Investment enquiries Cameroon", "Demandes d'investissement Cameroun"],
      ["Business partnerships Buea", "Partenariats commerciaux Buea"],
    ]
  );
}
