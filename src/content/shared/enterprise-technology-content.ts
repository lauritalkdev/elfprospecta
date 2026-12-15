
import type { Locale } from "@/config/locales";
import type { RouteId } from "@/config/routes";

import type {
  PageContent,
  ContentSection,
  ContentImage,
} from "@/types/content";

/* =========================================================
   ELF-PROSPECTA-SAS
   Technology, Innovation & Enterprise Growth

   Primary sources:
   - FIN HOME PAGE CONTENT update.docx
   - Investment Insights.docx
   - FIN  OUR FOCUS.docx
   - OUR APPROACH TO VALUE CREATION.docx
   ========================================================= */

export type EnterpriseTechnologyRouteId =
  | "technology"
  | "enterpriseGrowth";

type Bilingual = readonly [string, string];

export function buildEnterpriseTechnologyContent(
  routeId: EnterpriseTechnologyRouteId,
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

      ...(value
        ? { value }
        : {}),
    };
  }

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
    seoTitle: string,
    eyebrow: string,
    sections: ContentSection[],
    relatedPages: RouteId[],
    heroImage: ContentImage,
    keywords: readonly Bilingual[],
    sourceReferences: string[]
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
        keywords: translate(keywords),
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

  /* =======================================================
     PAGE 01 — TECHNOLOGY & INNOVATION
     ======================================================= */

  if (routeId === "technology") {
    const sections: ContentSection[] = [

      /* Unlocking Africa's digital future */

      {
        id: "digital-future",

        eyebrow: t(
          "Unlocking Africa's Digital Future",
          "Libérer l'avenir numérique de l'Afrique"
        ),

        title: t(
          "Empowering Talent. Accelerating Innovation. Expanding Opportunity.",
          "Développer les talents. Accélérer l'innovation. Élargir les opportunités."
        ),

        paragraphs: translate([
          [
            "Africa's young and increasingly digital-first population presents significant potential to participate in the global digital economy.",
            "La population africaine, jeune et de plus en plus tournée vers le numérique, présente un potentiel important de participation à l'économie numérique mondiale.",
          ],
          [
            "As connectivity expands and digital technologies transform how people learn, work, trade, create and build businesses, geography can become less of a barrier to economic participation.",
            "À mesure que la connectivité se développe et que les technologies numériques transforment l'apprentissage, le travail, les échanges, la création et l'entrepreneuriat, la géographie peut devenir un obstacle moins important à la participation économique.",
          ],
          [
            "At ELF–PROSPECTA–SAS, we believe Africa's future prosperity will be driven by its ability to convert talent into enterprise, ideas into innovation, technology into productivity and connectivity into opportunity.",
            "Chez ELF–PROSPECTA–SAS, nous croyons que la prospérité future de l'Afrique dépendra de sa capacité à transformer les talents en entreprises, les idées en innovations, la technologie en productivité et la connectivité en opportunités.",
          ],
        ]),

        layout: "text",
        theme: "light",
      },

      /* Digital transformation equation */

      {
        id: "digital-transformation-equation",

        title: t(
          "Unlocking Potential Requires More Than Connectivity",
          "Libérer le potentiel nécessite plus que la connectivité"
        ),

        items: [
          card(
            "talent",
            ["Talent", "Talents"],
            [
              "Relevant skills, knowledge and entrepreneurial capabilities.",
              "Compétences pertinentes, connaissances et capacités entrepreneuriales.",
            ]
          ),

          card(
            "technology",
            ["Technology", "Technologie"],
            [
              "Practical tools and solutions that improve productivity and access.",
              "Outils et solutions pratiques améliorant la productivité et l'accès.",
            ]
          ),

          card(
            "capital",
            ["Capital", "Capital"],
            [
              "Resources to support commercially credible opportunities.",
              "Ressources permettant de soutenir des opportunités commercialement crédibles.",
            ]
          ),

          card(
            "infrastructure",
            ["Infrastructure", "Infrastructures"],
            [
              "The productive and digital foundations required for participation.",
              "Les fondements productifs et numériques nécessaires à la participation.",
            ]
          ),

          card(
            "market-access",
            ["Market Access", "Accès aux marchés"],
            [
              "Connections to customers, commercial networks and new markets.",
              "Connexions aux clients, aux réseaux commerciaux et aux nouveaux marchés.",
            ]
          ),

          card(
            "enterprise-capability",
            ["Enterprise Capability", "Capacités entrepreneuriales"],
            [
              "The ability to develop, manage and scale sustainable businesses.",
              "La capacité à développer, gérer et faire croître des entreprises durables.",
            ]
          ),
        ],

        layout: "cards",
        theme: "soft",
      },

      /* PROSPECTA-ITIED */

      {
        id: "prospecta-itied",

        eyebrow: "PROSPECTA–ITIED",

        title: t(
          "PROSPECTA Institute for Technology, Innovation and Enterprise Development",
          "Institut PROSPECTA pour la technologie, l'innovation et le développement des entreprises"
        ),

        paragraphs: translate([
          [
            "Through the PROSPECTA Institute for Technology, Innovation and Enterprise Development, our objective is to promote technology development, digital transformation, innovation, applied research, entrepreneurship, enterprise development and practical skills advancement.",
            "À travers l'Institut PROSPECTA pour la technologie, l'innovation et le développement des entreprises, notre objectif est de promouvoir le développement technologique, la transformation numérique, l'innovation, la recherche appliquée, l'entrepreneuriat, le développement des entreprises et le renforcement des compétences pratiques.",
          ],
          [
            "We seek to connect people, ideas, institutions, businesses and technology to create solutions that address real economic and social challenges.",
            "Nous cherchons à mettre en relation les personnes, les idées, les institutions, les entreprises et la technologie afin de créer des solutions répondant à de véritables défis économiques et sociaux.",
          ],
          [
            "Our ambition is to help African enterprises and innovators participate more effectively in local, regional and global markets.",
            "Notre ambition est d'aider les entreprises et innovateurs africains à participer plus efficacement aux marchés locaux, régionaux et mondiaux.",
          ],
        ]),

        layout: "text",
        theme: "light",
      },

      /* Institute focus areas */

      {
        id: "itied-focus-areas",

        title: t(
          "Our Technology and Innovation Focus Areas",
          "Nos domaines prioritaires en technologie et innovation"
        ),

        items: [
          card(
            "technology-development",
            ["Technology Development", "Développement technologique"],
            [
              "Promoting practical technologies that address genuine needs and strengthen productive capabilities.",
              "Promouvoir des technologies pratiques répondant à des besoins réels et renforçant les capacités productives.",
            ]
          ),

          card(
            "digital-transformation",
            ["Digital Transformation", "Transformation numérique"],
            [
              "Supporting the adoption of digital solutions that improve access, efficiency and competitiveness.",
              "Soutenir l'adoption de solutions numériques améliorant l'accès, l'efficacité et la compétitivité.",
            ]
          ),

          card(
            "applied-research",
            ["Applied Research", "Recherche appliquée"],
            [
              "Connecting research and knowledge with practical economic and social applications.",
              "Relier la recherche et les connaissances à des applications économiques et sociales pratiques.",
            ]
          ),

          card(
            "innovation",
            ["Innovation", "Innovation"],
            [
              "Encouraging the development of relevant solutions to economic and social challenges.",
              "Encourager le développement de solutions pertinentes aux défis économiques et sociaux.",
            ]
          ),

          card(
            "entrepreneurship",
            ["Entrepreneurship", "Entrepreneuriat"],
            [
              "Supporting the capabilities and connections needed to transform ideas into viable businesses.",
              "Soutenir les capacités et les relations nécessaires pour transformer les idées en entreprises viables.",
            ]
          ),

          card(
            "enterprise-development",
            ["Enterprise Development", "Développement des entreprises"],
            [
              "Strengthening business capabilities, competitiveness and opportunities for responsible growth.",
              "Renforcer les capacités des entreprises, leur compétitivité et leurs opportunités de croissance responsable.",
            ]
          ),

          card(
            "skills-advancement",
            ["Practical Skills Advancement", "Renforcement des compétences pratiques"],
            [
              "Promoting relevant digital and entrepreneurial capabilities.",
              "Promouvoir des compétences numériques et entrepreneuriales pertinentes.",
            ]
          ),
        ],

        layout: "cards",
        theme: "soft",
      },

      /* Digital ecosystem */

      {
        id: "digital-africa-ecosystem",

        title: t(
          "Building the Capabilities for a Digital Africa",
          "Développer les capacités pour une Afrique numérique"
        ),

        introduction: t(
          "Our ambition is to help create an ecosystem where:",
          "Notre ambition est de contribuer à créer un écosystème dans lequel :"
        ),

        bullets: translate([
          [
            "Young people gain relevant digital and entrepreneurial capabilities.",
            "Les jeunes acquièrent des compétences numériques et entrepreneuriales pertinentes.",
          ],
          [
            "Innovators transform ideas into practical solutions.",
            "Les innovateurs transforment les idées en solutions pratiques.",
          ],
          [
            "SMEs adopt technology and become more competitive.",
            "Les PME adoptent les technologies et deviennent plus compétitives.",
          ],
          [
            "Research translates into commercial and social impact.",
            "La recherche se traduit par un impact commercial et social.",
          ],
          [
            "Businesses access new markets, networks and strategic opportunities.",
            "Les entreprises accèdent à de nouveaux marchés, réseaux et opportunités stratégiques.",
          ],
          [
            "Technology becomes a platform for inclusive and sustainable prosperity.",
            "La technologie devient une plateforme de prospérité inclusive et durable.",
          ],
        ]),

        image: image(
          "/images/home/digital-africa.webp",
          [
            "Illustrative African technology and innovation environment.",
            "Illustration d'un environnement africain de technologie et d'innovation.",
          ]
        ),

        layout: "split",
        theme: "light",
      },

      /* Technology opportunity areas */

      {
        id: "digital-investment-opportunities",

        title: t(
          "Technology as an Investment Opportunity",
          "La technologie comme opportunité d'investissement"
        ),

        paragraphs: [
          t(
            "We seek commercially credible technology opportunities that address real needs, improve productivity, expand economic participation and create scalable businesses.",
            "Nous recherchons des opportunités technologiques commercialement crédibles qui répondent à des besoins réels, améliorent la productivité, élargissent la participation économique et créent des entreprises évolutives."
          ),
        ],

        items: [
          card(
            "digital-services",
            ["Digital Services", "Services numériques"],
            [
              "Solutions that improve access to products and essential services.",
              "Solutions améliorant l'accès aux produits et aux services essentiels.",
            ]
          ),

          card(
            "financial-technology",
            ["Fintech & Financial Inclusion", "Fintech et inclusion financière"],
            [
              "Solutions expanding access to financial services and economic participation.",
              "Solutions élargissant l'accès aux services financiers et à la participation économique.",
            ]
          ),

          card(
            "e-commerce",
            ["E-Commerce", "Commerce électronique"],
            [
              "Digital channels connecting businesses, customers and markets.",
              "Canaux numériques reliant les entreprises, les clients et les marchés.",
            ]
          ),

          card(
            "digital-infrastructure",
            ["Digital Infrastructure", "Infrastructures numériques"],
            [
              "Connectivity and infrastructure supporting productive digital activity.",
              "Connectivité et infrastructures soutenant les activités numériques productives.",
            ]
          ),

          card(
            "enterprise-technology",
            ["Enterprise Technology", "Technologies d'entreprise"],
            [
              "Tools supporting business operations, management and productivity.",
              "Outils soutenant les opérations, la gestion et la productivité des entreprises.",
            ]
          ),

          card(
            "data-enabled-services",
            ["Data-Enabled Services", "Services fondés sur les données"],
            [
              "Solutions using data to support better decisions and service delivery.",
              "Solutions utilisant les données pour améliorer les décisions et la prestation de services.",
            ]
          ),
        ],

        layout: "cards",
        theme: "soft",

        cta: readMore("sectors"),
      },

      /* Innovation progression */

      {
        id: "innovation-to-opportunity",

        title: t(
          "From Ideas to Global Opportunity",
          "Des idées aux opportunités mondiales"
        ),

        items: [
          card(
            "ideas-to-solutions",
            ["From Ideas to Solutions", "Des idées aux solutions"],
            [
              "Transform relevant ideas into practical solutions that address genuine needs.",
              "Transformer les idées pertinentes en solutions pratiques répondant à des besoins réels.",
            ],
            "01"
          ),

          card(
            "startups-to-enterprises",
            ["From Startups to Scalable Enterprises", "Des start-up aux entreprises évolutives"],
            [
              "Develop the capabilities required to build commercially sustainable enterprises.",
              "Développer les capacités nécessaires à la création d'entreprises commercialement durables.",
            ],
            "02"
          ),

          card(
            "local-to-global",
            ["From Local Innovation to Global Opportunity", "De l'innovation locale aux opportunités mondiales"],
            [
              "Connect innovators and enterprises with broader markets and strategic partnerships.",
              "Mettre les innovateurs et les entreprises en relation avec des marchés plus larges et des partenariats stratégiques.",
            ],
            "03"
          ),
        ],

        layout: "cards",
        theme: "dark",
      },

      /* Technology and enterprise */

      {
        id: "technology-enterprise-growth",

        title: t(
          "Technology That Makes Enterprises Stronger",
          "Une technologie qui renforce les entreprises"
        ),

        paragraphs: translate([
          [
            "Technology becomes more valuable when it is connected to productive enterprises, capable management, real market demand and disciplined execution.",
            "La technologie devient plus précieuse lorsqu'elle est associée à des entreprises productives, une gestion compétente, une demande réelle et une exécution rigoureuse.",
          ],
          [
            "Our approach connects digital transformation with enterprise development, strategic capital, market access and sustainable value creation.",
            "Notre approche relie la transformation numérique au développement des entreprises, aux capitaux stratégiques, à l'accès aux marchés et à la création de valeur durable.",
          ],
        ]),

        image: image(
          "/images/home/enterprise-growth.webp",
          [
            "Illustrative African enterprise development and productive business activity.",
            "Illustration du développement des entreprises africaines et des activités commerciales productives.",
          ]
        ),

        layout: "split",
        theme: "light",

        cta: readMore("enterpriseGrowth"),
      },

      /* Long-term ambition */

      {
        id: "africa-technology-ambition",

        title: t(
          "Africa as a Creator, Owner and Global Participant",
          "L'Afrique comme créatrice, propriétaire et actrice mondiale"
        ),

        paragraphs: translate([
          [
            "Our ambition is a future where Africa is not merely a consumer of technology, but a creator, owner, developer and global participant in the digital economy.",
            "Notre ambition est un avenir où l'Afrique n'est pas simplement consommatrice de technologies, mais également créatrice, propriétaire, développeuse et actrice mondiale de l'économie numérique.",
          ],
          [
            "We seek to help build the knowledge, capabilities, partnerships and enterprise ecosystems needed to unlock Africa's potential and expand prosperity.",
            "Nous cherchons à contribuer au développement des connaissances, capacités, partenariats et écosystèmes entrepreneuriaux nécessaires pour libérer le potentiel de l'Afrique et élargir la prospérité.",
          ],
        ]),

        layout: "text",
        theme: "soft",

        cta: readMore("africaOpportunity"),
      },

      /* Closing CTA */

      {
        id: "shape-digital-future",

        title: t(
          "Let's Shape the Future Together. The Opportunity Is Now.",
          "Façonnons ensemble l'avenir. L'opportunité est maintenant."
        ),

        paragraphs: [
          t(
            "We welcome conversations with innovators, entrepreneurs, technology partners, businesses, institutions and investors interested in commercially viable solutions and productive digital transformation.",
            "Nous encourageons les échanges avec les innovateurs, entrepreneurs, partenaires technologiques, entreprises, institutions et investisseurs intéressés par les solutions commercialement viables et la transformation numérique productive."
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
      },
    ];

    return createPage(
      t(
        "Technology, Innovation & Digital Transformation",
        "Technologie, innovation et transformation numérique"
      ),

      t(
        "Discover how ELF–PROSPECTA–SAS seeks to advance technology, innovation, enterprise development and Africa's participation in the digital economy through PROSPECTA–ITIED.",
        "Découvrez comment ELF–PROSPECTA–SAS cherche à promouvoir la technologie, l'innovation, le développement des entreprises et la participation de l'Afrique à l'économie numérique à travers PROSPECTA–ITIED."
      ),

      t(
        "Technology & Innovation in Africa — PROSPECTA–ITIED",
        "Technologie et innovation en Afrique — PROSPECTA–ITIED"
      ),

      t(
        "Unlocking Africa's Digital Future",
        "Libérer l'avenir numérique de l'Afrique"
      ),

      sections,

      [
        "africaOpportunity",
        "enterpriseGrowth",
        "sectors",
        "investmentLens",
        "valueCreation",
        "partnerships",
        "submitOpportunity",
      ],

      image(
        "/images/home/digital-africa.webp",
        [
          "Illustrative African digital technology and innovation centre.",
          "Illustration d'un centre africain de technologie numérique et d'innovation.",
        ]
      ),

      [
        ["PROSPECTA ITIED", "PROSPECTA ITIED"],
        ["Technology innovation Africa", "Innovation technologique Afrique"],
        ["Digital transformation Cameroon", "Transformation numérique Cameroun"],
        ["African digital economy", "Économie numérique africaine"],
        ["Applied research", "Recherche appliquée"],
        ["Technology investment Africa", "Investissement technologique Afrique"],
        ["Digital entrepreneurship", "Entrepreneuriat numérique"],
        ["Enterprise development", "Développement des entreprises"],
      ],

      [
        "FIN HOME PAGE CONTENT update.docx",
        "Investment Insights.docx",
        "FIN  OUR FOCUS.docx",
        "AFRICA WHERE OPPORTUNITY MEETS TRANSFORMATION.docx",
      ]
    );
  }

  /* =======================================================
     PAGE 02 — ENTERPRISE GROWTH
     ======================================================= */

  const sections: ContentSection[] = [

    /* Enterprise development overview */

    {
      id: "enterprise-growth-overview",

      eyebrow: t(
        "Small Business Growth Is Central to Our Mission",
        "La croissance des petites entreprises est au cœur de notre mission"
      ),

      title: t(
        "Empowering Enterprises. Expanding Opportunity. Strengthening Communities.",
        "Renforcer les entreprises. Élargir les opportunités. Renforcer les communautés."
      ),

      paragraphs: translate([
        [
          "Small and growing businesses are engines of job creation, innovation, local value chains and inclusive economic development.",
          "Les petites entreprises et les entreprises en croissance sont des moteurs de création d'emplois, d'innovation, de chaînes de valeur locales et de développement économique inclusif.",
        ],
        [
          "Yet many remain constrained by limited access to markets, capital, infrastructure, networks and strategic support.",
          "Cependant, beaucoup restent confrontées à un accès limité aux marchés, aux capitaux, aux infrastructures, aux réseaux et au soutien stratégique.",
        ],
        [
          "At ELF–PROSPECTA–SAS, we seek to bridge these gaps by developing destinations, enabling enterprise and creating enduring asset value.",
          "Chez ELF–PROSPECTA–SAS, nous cherchons à combler ces lacunes en développant des destinations, en soutenant les entreprises et en créant une valeur durable des actifs.",
        ],
      ]),

      layout: "text",
      theme: "light",
    },

    /* Why enterprises matter */

    {
      id: "why-enterprises-matter",

      title: t(
        "Enterprise Growth Is Central to Economic Development",
        "La croissance des entreprises est essentielle au développement économique"
      ),

      items: [
        card(
          "employment",
          ["Employment", "Emploi"],
          [
            "Creating productive jobs and livelihoods.",
            "Créer des emplois et des moyens de subsistance productifs.",
          ]
        ),

        card(
          "innovation",
          ["Innovation", "Innovation"],
          [
            "Developing new products, services and practical solutions.",
            "Développer de nouveaux produits, services et solutions pratiques.",
          ]
        ),

        card(
          "local-value-chains",
          ["Local Value Chains", "Chaînes de valeur locales"],
          [
            "Strengthening production, suppliers and commercial networks.",
            "Renforcer la production, les fournisseurs et les réseaux commerciaux.",
          ]
        ),

        card(
          "household-income",
          ["Household Income", "Revenus des ménages"],
          [
            "Expanding productive economic opportunities.",
            "Élargir les opportunités économiques productives.",
          ]
        ),

        card(
          "community-resilience",
          ["Community Resilience", "Résilience des communautés"],
          [
            "Supporting stronger local economies and livelihoods.",
            "Soutenir des économies locales et des moyens de subsistance plus solides.",
          ]
        ),

        card(
          "inclusive-growth",
          ["Inclusive Economic Growth", "Croissance économique inclusive"],
          [
            "Expanding participation in markets and productive economic activity.",
            "Élargir la participation aux marchés et aux activités économiques productives.",
          ]
        ),
      ],

      layout: "cards",
      theme: "soft",
    },

    /* Enterprise constraints */

    {
      id: "enterprise-growth-constraints",

      title: t(
        "Understanding the Barriers to Enterprise Growth",
        "Comprendre les obstacles à la croissance des entreprises"
      ),

      paragraphs: [
        t(
          "A promising business is not automatically an investable business. Enterprises may require more than funding to unlock their potential.",
          "Une entreprise prometteuse n'est pas automatiquement attractive pour l'investissement. Les entreprises peuvent avoir besoin de bien plus que de financements pour libérer leur potentiel."
        ),
      ],

      bullets: translate([
        [
          "Limited access to capital.",
          "Accès limité aux capitaux.",
        ],
        [
          "Inadequate commercial space.",
          "Insuffisance des espaces commerciaux.",
        ],
        [
          "Weak infrastructure.",
          "Infrastructures insuffisantes.",
        ],
        [
          "Limited digital capabilities.",
          "Capacités numériques limitées.",
        ],
        [
          "Restricted market access.",
          "Accès restreint aux marchés.",
        ],
        [
          "Insufficient management systems.",
          "Systèmes de gestion insuffisants.",
        ],
        [
          "Gaps in governance and reporting.",
          "Lacunes en matière de gouvernance et de reporting.",
        ],
        [
          "Limited access to strategic partnerships.",
          "Accès limité aux partenariats stratégiques.",
        ],
      ]),

      layout: "text",
      theme: "light",
    },

    /* Integrated growth approach */

    {
      id: "capital-capability-markets",

      title: t(
        "Capital + Capability + Market Access",
        "Capital + Capacités + Accès aux marchés"
      ),

      introduction: t(
        "Capital can accelerate growth, but capital alone rarely resolves every constraint facing an enterprise.",
        "Le capital peut accélérer la croissance, mais il résout rarement à lui seul toutes les contraintes auxquelles une entreprise est confrontée."
      ),

      items: [
        card(
          "capital",
          ["Capital", "Capital"],
          [
            "Appropriate investment and financing structures aligned with credible growth objectives.",
            "Structures d'investissement et de financement appropriées, alignées sur des objectifs de croissance crédibles.",
          ],
          "01"
        ),

        card(
          "capability",
          ["Capability", "Capacités"],
          [
            "Management, technology, governance, financial discipline, operational systems and strategic expertise.",
            "Gestion, technologie, gouvernance, discipline financière, systèmes opérationnels et expertise stratégique.",
          ],
          "02"
        ),

        card(
          "market-access",
          ["Market Access", "Accès aux marchés"],
          [
            "Distribution, commercial opportunities, strategic networks, partnerships and access to new customers.",
            "Distribution, opportunités commerciales, réseaux stratégiques, partenariats et accès à de nouveaux clients.",
          ],
          "03"
        ),
      ],

      paragraphs: [
        t(
          "The combination of capital, capability and market access can unlock opportunities that conventional financing alone may not achieve.",
          "La combinaison du capital, des capacités et de l'accès aux marchés peut libérer des opportunités que le financement conventionnel seul ne permet pas nécessairement de réaliser."
        ),
      ],

      layout: "cards",
      theme: "dark",

      cta: readMore("valueCreation"),
    },

    /* Building investable enterprises */

    {
      id: "building-investable-enterprises",

      title: t(
        "Building Investable Enterprises",
        "Développer des entreprises attractives pour l'investissement"
      ),

      paragraphs: [
        t(
          "In many cases, significant value can be created not simply by providing capital, but by helping build the enterprise that capital can successfully scale.",
          "Dans de nombreux cas, une valeur importante peut être créée non seulement en fournissant des capitaux, mais aussi en contribuant au développement de l'entreprise que ces capitaux pourront faire croître."
        ),
      ],

      items: [
        card(
          "governance",
          ["Governance", "Gouvernance"],
          [
            "Strengthening accountability, oversight and responsible decision-making.",
            "Renforcer la responsabilité, la supervision et la prise de décision responsable.",
          ]
        ),

        card(
          "financial-management",
          ["Financial Management", "Gestion financière"],
          [
            "Improving financial discipline and understanding of business performance.",
            "Améliorer la discipline financière et la compréhension des performances de l'entreprise.",
          ]
        ),

        card(
          "operational-systems",
          ["Operational Systems", "Systèmes opérationnels"],
          [
            "Developing effective systems and processes supporting execution.",
            "Développer des systèmes et processus efficaces soutenant l'exécution.",
          ]
        ),

        card(
          "leadership",
          ["Leadership", "Leadership"],
          [
            "Strengthening management and organizational capabilities.",
            "Renforcer les capacités de gestion et d'organisation.",
          ]
        ),

        card(
          "reporting",
          ["Reporting", "Reporting"],
          [
            "Supporting appropriate information, reporting and performance measurement.",
            "Soutenir l'information, le reporting et la mesure des performances appropriés.",
          ]
        ),

        card(
          "market-positioning",
          ["Market Positioning", "Positionnement commercial"],
          [
            "Improving commercial relevance and competitive positioning.",
            "Améliorer la pertinence commerciale et le positionnement concurrentiel.",
          ]
        ),

        card(
          "technology",
          ["Technology", "Technologie"],
          [
            "Considering appropriate digital and productivity-enhancing solutions.",
            "Envisager des solutions numériques appropriées améliorant la productivité.",
          ]
        ),

        card(
          "risk-management",
          ["Risk Management", "Gestion des risques"],
          [
            "Understanding material risks and strengthening resilience.",
            "Comprendre les risques significatifs et renforcer la résilience.",
          ]
        ),

        card(
          "strategic-planning",
          ["Strategic Planning", "Planification stratégique"],
          [
            "Developing credible priorities and pathways for sustainable growth.",
            "Développer des priorités et des trajectoires crédibles pour une croissance durable.",
          ]
        ),
      ],

      layout: "cards",
      theme: "soft",

      cta: readMore("strategicAdvisory"),
    },

    /* Enterprises considered */

    {
      id: "enterprises-we-consider",

      title: t(
        "The Enterprises and Opportunities We Consider",
        "Les entreprises et opportunités que nous examinons"
      ),

      items: [
        card(
          "high-potential-businesses",
          ["High-Potential Businesses", "Entreprises à fort potentiel"],
          [
            "Businesses with sound fundamentals, credible demand, capable leadership and sustainable growth potential.",
            "Entreprises présentant des fondamentaux solides, une demande crédible, un leadership compétent et un potentiel de croissance durable.",
          ]
        ),

        card(
          "startups",
          ["Start-Ups & Emerging Ventures", "Start-up et entreprises émergentes"],
          [
            "Innovative ventures with credible solutions and the potential to develop commercially viable business models.",
            "Entreprises innovantes proposant des solutions crédibles et capables de développer des modèles économiques commercialement viables.",
          ]
        ),

        card(
          "growth-stage-smes",
          ["Growth-Stage SMEs", "PME en phase de croissance"],
          [
            "Enterprises with opportunities to expand productive capacity, reach new markets or strengthen competitiveness.",
            "Entreprises ayant la possibilité d'accroître leurs capacités productives, d'accéder à de nouveaux marchés ou de renforcer leur compétitivité.",
          ]
        ),

        card(
          "established-enterprises",
          ["Established Enterprises", "Entreprises établies"],
          [
            "Businesses with potential for operational improvement, strategic repositioning, expansion or investment readiness.",
            "Entreprises présentant un potentiel d'amélioration opérationnelle, de repositionnement stratégique, d'expansion ou de préparation à l'investissement.",
          ]
        ),

        card(
          "impact-enterprises",
          ["Purpose-Driven Enterprises", "Entreprises à finalité sociale ou environnementale"],
          [
            "Commercially credible businesses with potential to contribute to inclusive growth, sustainability and improved livelihoods.",
            "Entreprises commercialement crédibles susceptibles de contribuer à la croissance inclusive, à la durabilité et à l'amélioration des conditions de vie.",
          ]
        ),

        card(
          "strategic-ventures",
          ["Strategic Ventures & Partnerships", "Entreprises et partenariats stratégiques"],
          [
            "Opportunities combining complementary capital, technology, assets, expertise and market access.",
            "Opportunités associant capitaux, technologies, actifs, expertise et accès aux marchés complémentaires.",
          ]
        ),
      ],

      layout: "cards",
      theme: "light",

      cta: readMore("investmentCriteria"),
    },

    /* Productive growth */

    {
      id: "productive-enterprise-growth",

      title: t(
        "Growth with Purpose. Performance with Discipline.",
        "Une croissance avec une finalité. Une performance avec discipline."
      ),

      paragraphs: translate([
        [
          "We focus on growth that is commercially credible, operationally supportable and financially sustainable.",
          "Nous privilégions une croissance commercialement crédible, opérationnellement réalisable et financièrement durable.",
        ],
        [
          "The objective is not growth at any cost. It is productive growth that strengthens the enterprise.",
          "L'objectif n'est pas la croissance à tout prix, mais une croissance productive qui renforce l'entreprise.",
        ],
      ]),

      bullets: translate([
        [
          "Expanding productive capacity.",
          "Accroître les capacités productives.",
        ],
        [
          "Entering new markets.",
          "Accéder à de nouveaux marchés.",
        ],
        [
          "Launching new products or services.",
          "Lancer de nouveaux produits ou services.",
        ],
        [
          "Strengthening distribution.",
          "Renforcer la distribution.",
        ],
        [
          "Improving operational efficiency.",
          "Améliorer l'efficacité opérationnelle.",
        ],
        [
          "Scaling a proven business model.",
          "Développer un modèle économique éprouvé.",
        ],
        [
          "Building strategic market positions.",
          "Construire des positions stratégiques sur les marchés.",
        ],
      ]),

      image: image(
        "/images/home/enterprise-growth.webp",
        [
          "Illustrative African entrepreneurs and productive business operations.",
          "Illustration d'entrepreneurs africains et d'activités commerciales productives.",
        ]
      ),

      layout: "split",
      theme: "soft",
    },

    /* Performance */

    {
      id: "enterprise-performance",

      title: t(
        "Measuring What Matters",
        "Mesurer ce qui compte"
      ),

      introduction: t(
        "Growth matters when it produces stronger performance. We consider the indicators that help determine whether an enterprise is becoming stronger, more efficient and more resilient.",
        "La croissance compte lorsqu'elle améliore la performance. Nous considérons les indicateurs permettant de déterminer si une entreprise devient plus solide, plus efficace et plus résiliente."
      ),

      items: [
        {
          id: "revenue",

          title: t(
            "Revenue",
            "Chiffre d'affaires"
          ),
        },

        {
          id: "margins",

          title: t(
            "Margins",
            "Marges"
          ),
        },

        {
          id: "cash-flow",

          title: t(
            "Cash Flow",
            "Flux de trésorerie"
          ),
        },

        {
          id: "productivity",

          title: t(
            "Productivity",
            "Productivité"
          ),
        },

        {
          id: "capital-efficiency",

          title: t(
            "Capital Efficiency",
            "Efficacité du capital"
          ),
        },

        {
          id: "market-position",

          title: t(
            "Market Position",
            "Position sur le marché"
          ),
        },

        {
          id: "resilience",

          title: t(
            "Resilience",
            "Résilience"
          ),
        },
      ],

      paragraphs: [
        t(
          "Relevant performance measures can help identify where additional capital, strategic intervention or adaptation may unlock further value.",
          "Des mesures de performance pertinentes peuvent aider à identifier les domaines où des capitaux supplémentaires, une intervention stratégique ou une adaptation pourraient créer davantage de valeur."
        ),
      ],

      layout: "cards",
      theme: "light",
    },

    /* Productive commercial environments */

    {
      id: "productive-business-environments",

      title: t(
        "Creating Environments Where Businesses Can Thrive",
        "Créer des environnements où les entreprises peuvent prospérer"
      ),

      paragraphs: translate([
        [
          "Through our integrated approach to investment, real estate, enterprise development and strategic collaboration, we seek to create environments where businesses can start, scale and thrive.",
          "Grâce à notre approche intégrée de l'investissement, de l'immobilier, du développement des entreprises et de la collaboration stratégique, nous cherchons à créer des environnements où les entreprises peuvent démarrer, se développer et prospérer.",
        ],
        [
          "The proposed Prospecta-Capitol Plaza & Resort reflects this approach by connecting commercial spaces, hospitality, services and economic activity within an integrated development platform.",
          "Le projet envisagé Prospecta-Capitol Plaza & Resort reflète cette approche en reliant espaces commerciaux, hôtellerie, services et activité économique au sein d'une plateforme de développement intégrée.",
        ],
      ]),

      image: {
        src:
          "/images/projects/prospecta-capitol/project-concept.webp",

        alt: t(
          "Illustrative concept of the proposed Prospecta-Capitol mixed-use development.",
          "Concept illustratif du projet à usage mixte Prospecta-Capitol."
        ),

        caption: t(
          "Concept illustration only. Not a confirmed final architectural design.",
          "Illustration conceptuelle uniquement. Ne constitue pas un projet architectural définitif confirmé."
        ),

        aspect: "landscape",

        position: "center",
      },

      layout: "split",
      theme: "soft",

      cta: readMore("prospectaCapitol"),
    },

    /* Enterprise technology */

    {
      id: "enterprise-digital-transformation",

      title: t(
        "Technology as an Enabler of Enterprise Growth",
        "La technologie comme moteur de croissance des entreprises"
      ),

      paragraphs: [
        t(
          "Digital capabilities can help enterprises improve operations, expand market access, enhance service delivery and become more competitive.",
          "Les capacités numériques peuvent aider les entreprises à améliorer leurs opérations, élargir leur accès aux marchés, améliorer leurs services et devenir plus compétitives."
        ),

        t(
          "Through our technology and innovation focus, including PROSPECTA–ITIED, we seek to connect digital transformation with practical skills, enterprise development and productive opportunities.",
          "Grâce à nos priorités en matière de technologie et d'innovation, notamment PROSPECTA–ITIED, nous cherchons à relier la transformation numérique aux compétences pratiques, au développement des entreprises et aux opportunités productives."
        ),
      ],

      image: image(
        "/images/home/digital-africa.webp",
        [
          "Illustrative digital technologies supporting African enterprise growth.",
          "Illustration de technologies numériques soutenant la croissance des entreprises africaines.",
        ]
      ),

      layout: "split",
      theme: "light",

      cta: readMore("technology"),
    },

    /* Shared prosperity */

    {
      id: "enterprise-shared-prosperity",

      title: t(
        "Empowering Small Businesses. Creating Jobs. Building Stronger Markets.",
        "Renforcer les petites entreprises. Créer des emplois. Construire des marchés plus solides."
      ),

      paragraphs: [
        t(
          "We believe that when enterprises grow, opportunities expand, communities prosper and economies become more resilient.",
          "Nous croyons que lorsque les entreprises se développent, les opportunités s'élargissent, les communautés prospèrent et les économies deviennent plus résilientes."
        ),
      ],

      items: [
        {
          id: "empower-enterprise",

          value: "01",

          title: t(
            "Empower Enterprise",
            "Renforcer les entreprises"
          ),
        },

        {
          id: "expand-markets",

          value: "02",

          title: t(
            "Expand Markets",
            "Élargir les marchés"
          ),
        },

        {
          id: "strengthen-communities",

          value: "03",

          title: t(
            "Strengthen Communities",
            "Renforcer les communautés"
          ),
        },

        {
          id: "create-value",

          value: "04",

          title: t(
            "Create Lasting Value",
            "Créer une valeur durable"
          ),
        },
      ],

      layout: "cards",
      theme: "dark",

      cta: readMore("impactPathways"),
    },

    /* Final CTA */

    {
      id: "grow-with-prospecta",

      title: t(
        "Let's Explore What Your Enterprise Can Become.",
        "Explorons ensemble ce que votre entreprise peut devenir."
      ),

      paragraphs: translate([
        [
          "We welcome conversations with entrepreneurs, business owners, innovators, institutions and strategic partners pursuing commercially credible opportunities for enterprise development and sustainable growth.",
          "Nous encourageons les échanges avec les entrepreneurs, chefs d'entreprise, innovateurs, institutions et partenaires stratégiques poursuivant des opportunités commercialement crédibles de développement des entreprises et de croissance durable.",
        ],
        [
          "Potential investment and partnership arrangements remain subject to assessment, due diligence, appropriate approvals and applicable requirements.",
          "Les éventuels accords d'investissement et de partenariat restent soumis à une évaluation, à une diligence raisonnable, aux approbations appropriées et aux exigences applicables.",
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

  return createPage(
    t(
      "Enterprise Growth & Development",
      "Croissance et développement des entreprises"
    ),

    t(
      "Discover how ELF–PROSPECTA–SAS seeks to connect businesses and entrepreneurs with capital, capabilities, technology, infrastructure, strategic partnerships and market opportunities.",
      "Découvrez comment ELF–PROSPECTA–SAS cherche à relier les entreprises et les entrepreneurs aux capitaux, capacités, technologies, infrastructures, partenariats stratégiques et opportunités de marché."
    ),

    t(
      "Enterprise Growth & SME Development in Africa",
      "Croissance des entreprises et développement des PME en Afrique"
    ),

    t(
      "Empowering Enterprises. Expanding Opportunity.",
      "Renforcer les entreprises. Élargir les opportunités."
    ),

    sections,

    [
      "technology",
      "africaOpportunity",
      "investmentCriteria",
      "valueCreation",
      "strategicAdvisory",
      "prospectaCapitol",
      "partnerships",
      "submitOpportunity",
    ],

    image(
      "/images/home/enterprise-growth.webp",

      [
        "Illustrative African enterprises and skilled professionals.",
        "Illustration d'entreprises africaines et de professionnels qualifiés.",
      ]
    ),

    [
      ["SME development Africa", "Développement des PME en Afrique"],
      ["Enterprise growth Cameroon", "Croissance des entreprises au Cameroun"],
      ["African entrepreneurship", "Entrepreneuriat africain"],
      ["Business investment Africa", "Investissement dans les entreprises africaines"],
      ["Investment readiness", "Préparation à l'investissement"],
      ["Strategic business partnerships", "Partenariats commerciaux stratégiques"],
      ["Enterprise development", "Développement des entreprises"],
      ["Market access Africa", "Accès aux marchés africains"],
    ],

    [
      "FIN HOME PAGE CONTENT update.docx",
      "Investment Insights.docx",
      "FIN  OUR FOCUS.docx",
      "OUR APPROACH TO VALUE CREATION.docx",
    ]
  );
}
