
import type {
    Locale,
    LocalizedText,
  } from "@/config/locales";
  
  import type { RouteId } from "@/config/routes";
  
  import type {
    PageContent,
    ContentSection,
    ContentImage,
  } from "@/types/content";
  
  /* =========================================================
     ELF-PROSPECTA-SAS
     Bilingual investment content and frameworks
     ========================================================= */
  
  export type InvestmentRouteId =
    | "investment"
    | "investmentPhilosophy"
    | "investmentLens"
    | "investmentCriteria"
    | "valueCreation"
    | "responsibleInvestment";
  
  type Bilingual = readonly [string, string];
  
  interface FrameworkItem {
    id: string;
    title: LocalizedText;
    description: LocalizedText;
    question?: LocalizedText;
  }
  
  function bilingual(
    en: string,
    fr: string
  ): LocalizedText {
    return { en, fr };
  }
  
  function frameworkItem(
    id: string,
    title: Bilingual,
    description: Bilingual,
    question?: Bilingual
  ): FrameworkItem {
    return {
      id,
      title: bilingual(...title),
      description: bilingual(...description),
      ...(question
        ? { question: bilingual(...question) }
        : {}),
    };
  }
  
  /* =========================================================
     EIGHT INVESTMENT LENS DIMENSIONS
     Source: OUR INVESTMENT LENS.docx
     ========================================================= */
  
  export const INVESTMENT_LENS_DIMENSIONS = [
    frameworkItem(
      "problem-solution",
      ["Problem & Solution", "Problème et solution"],
      [
        "We assess the significance of the problem, relevance of the solution, customer and beneficiary needs, differentiation, scalability and commercial viability.",
        "Nous évaluons l'importance du problème, la pertinence de la solution, les besoins des clients et bénéficiaires, la différenciation, le potentiel de croissance et la viabilité commerciale.",
      ],
      [
        "What problem are we solving, for whom, and why is the solution worth backing?",
        "Quel problème résolvons-nous, pour qui, et pourquoi cette solution mérite-t-elle un investissement ?",
      ]
    ),
  
    frameworkItem(
      "financial-attractiveness",
      ["Financial Attractiveness", "Attractivité financière"],
      [
        "We examine revenue quality, profitability, cash-generation potential, capital efficiency, valuation, capital requirements and sustainable return potential.",
        "Nous examinons la qualité des revenus, la rentabilité, le potentiel de génération de trésorerie, l'efficacité du capital, la valorisation, les besoins en capitaux et le potentiel de rendement durable.",
      ],
      [
        "Can a meaningful solution become a financially sustainable and investable enterprise?",
        "Une solution pertinente peut-elle devenir une entreprise financièrement viable et attractive pour les investisseurs ?",
      ]
    ),
  
    frameworkItem(
      "market-opportunity",
      ["Market Opportunity", "Opportunité de marché"],
      [
        "We consider market size, demand fundamentals, customer dynamics, competitive positioning, barriers to entry and long-term structural trends.",
        "Nous considérons la taille du marché, les fondamentaux de la demande, la dynamique des clients, le positionnement concurrentiel, les barrières à l'entrée et les tendances structurelles à long terme.",
      ],
      [
        "Is the need substantial enough to support a durable market?",
        "Le besoin est-il suffisamment important pour soutenir un marché durable ?",
      ]
    ),
  
    frameworkItem(
      "risk-resilience",
      ["Risk & Resilience", "Risques et résilience"],
      [
        "We evaluate operational, financial, regulatory, market, geopolitical, supply-chain and other material risks, together with adaptability and downside resilience.",
        "Nous évaluons les risques opérationnels, financiers, réglementaires, commerciaux, géopolitiques, liés aux chaînes d'approvisionnement et autres risques significatifs, ainsi que la capacité d'adaptation et de résistance aux situations défavorables.",
      ],
      [
        "Can the business remain relevant and resilient under less favorable conditions?",
        "L'entreprise peut-elle rester pertinente et résiliente dans des conditions moins favorables ?",
      ]
    ),
  
    frameworkItem(
      "governance-esg",
      ["Governance & ESG", "Gouvernance et ESG"],
      [
        "We assess leadership, governance, accountability, transparency, controls, stakeholder considerations and material environmental and social factors.",
        "Nous évaluons le leadership, la gouvernance, la responsabilité, la transparence, les contrôles, les enjeux des parties prenantes et les facteurs environnementaux et sociaux significatifs.",
      ],
      [
        "Are the people, systems and principles in place to build an enduring enterprise?",
        "Les personnes, systèmes et principes nécessaires à la construction d'une entreprise durable sont-ils en place ?",
      ]
    ),
  
    frameworkItem(
      "development-potential",
      ["Development Potential", "Potentiel de développement"],
      [
        "We identify opportunities for operational improvement, market expansion, technology adoption, professionalization, product development and strategic repositioning.",
        "Nous identifions les possibilités d'amélioration opérationnelle, d'expansion commerciale, d'adoption technologique, de professionnalisation, de développement de produits et de repositionnement stratégique.",
      ],
      [
        "What is the credible pathway from today's business to tomorrow's stronger enterprise?",
        "Quelle trajectoire crédible permettra de transformer l'entreprise actuelle en une entreprise plus solide demain ?",
      ]
    ),
  
    frameworkItem(
      "value-creation",
      ["Value Creation", "Création de valeur"],
      [
        "We identify opportunities to improve capital allocation, operational efficiency, market access, governance, technology, partnerships and responsible scaling.",
        "Nous identifions les possibilités d'amélioration de l'allocation du capital, de l'efficacité opérationnelle, de l'accès aux marchés, de la gouvernance, de la technologie, des partenariats et de la croissance responsable.",
      ],
      [
        "What can we actively improve, and how can that improvement create lasting value?",
        "Que pouvons-nous améliorer concrètement et comment cette amélioration peut-elle créer une valeur durable ?",
      ]
    ),
  
    frameworkItem(
      "impact",
      ["Impact", "Impact"],
      [
        "We consider employment, enterprise development, productivity, innovation, essential services, local value creation, institutional strengthening and resilience.",
        "Nous considérons l'emploi, le développement des entreprises, la productivité, l'innovation, les services essentiels, la création de valeur locale, le renforcement institutionnel et la résilience.",
      ],
      [
        "What lasting economic, social or environmental value can this investment help create?",
        "Quelle valeur économique, sociale ou environnementale durable cet investissement peut-il contribuer à créer ?",
      ]
    ),
  ] as const;
  
  /* =========================================================
     ELEVEN-ELEMENT VALUE-CREATION PATHWAY
     Source: OUR APPROACH TO VALUE CREATION.docx
     ========================================================= */
  
  export const VALUE_CREATION_PATHWAY = [
    frameworkItem(
      "problem",
      ["Problem", "Problème"],
      ["Identifies the need.", "Identifie le besoin."]
    ),
    frameworkItem(
      "solution",
      ["Solution", "Solution"],
      ["Addresses the need.", "Répond au besoin."]
    ),
    frameworkItem(
      "capital",
      ["Capital", "Capital"],
      ["Provides the resources.", "Fournit les ressources."]
    ),
    frameworkItem(
      "strategy",
      ["Strategy", "Stratégie"],
      ["Provides direction.", "Donne une orientation."]
    ),
    frameworkItem(
      "capability",
      ["Capability", "Capacité"],
      ["Enables execution.", "Permet l'exécution."]
    ),
    frameworkItem(
      "assets",
      ["Assets", "Actifs"],
      ["Create productive capacity.", "Créent une capacité productive."]
    ),
    frameworkItem(
      "markets",
      ["Markets", "Marchés"],
      ["Provide commercial reach.", "Élargissent la portée commerciale."]
    ),
    frameworkItem(
      "growth",
      ["Growth", "Croissance"],
      ["Expands potential.", "Élargit le potentiel."]
    ),
    frameworkItem(
      "performance",
      ["Performance", "Performance"],
      ["Demonstrates the model.", "Démontre la pertinence du modèle."]
    ),
    frameworkItem(
      "value",
      ["Value", "Valeur"],
      ["Captures the economic result.", "Concrétise le résultat économique."]
    ),
    frameworkItem(
      "impact",
      ["Impact", "Impact"],
      ["Extends the benefit.", "Élargit les bénéfices."]
    ),
  ] as const;
  
  /* =========================================================
     SEVEN INVESTMENT LIFECYCLE STAGES
     ========================================================= */
  
  export const INVESTMENT_LIFECYCLE = [
    frameworkItem(
      "identify",
      ["Identify", "Identifier"],
      [
        "Identify businesses, assets, markets and investment themes where genuine needs, credible economics and meaningful potential intersect.",
        "Identifier les entreprises, actifs, marchés et thèmes d'investissement associant des besoins réels, des fondamentaux économiques crédibles et un potentiel significatif.",
      ]
    ),
    frameworkItem(
      "assess",
      ["Assess", "Évaluer"],
      [
        "Evaluate financial fundamentals, market opportunity, governance, ESG, risk, management capability and impact potential.",
        "Évaluer les fondamentaux financiers, les opportunités de marché, la gouvernance, les critères ESG, les risques, les capacités de gestion et le potentiel d'impact.",
      ]
    ),
    frameworkItem(
      "structure",
      ["Structure", "Structurer"],
      [
        "Develop appropriate investment, financing, partnership and joint-venture structures aligned with objectives and risk.",
        "Développer des structures adaptées d'investissement, de financement, de partenariat et de coentreprise, alignées sur les objectifs et les risques.",
      ]
    ),
    frameworkItem(
      "invest",
      ["Invest", "Investir"],
      [
        "Commit capital subject to approved objectives, responsibilities, governance arrangements and performance expectations.",
        "Engager les capitaux sous réserve des objectifs approuvés, des responsabilités, des modalités de gouvernance et des attentes de performance.",
      ]
    ),
    frameworkItem(
      "engage",
      ["Engage", "Accompagner"],
      [
        "Where appropriate, contribute strategic, operational, financial, governance, technical and partnership capabilities.",
        "Lorsque cela est pertinent, apporter des capacités stratégiques, opérationnelles, financières, techniques, de gouvernance et de partenariat.",
      ]
    ),
    frameworkItem(
      "measure",
      ["Measure", "Mesurer"],
      [
        "Monitor relevant financial, operational, strategic, governance, ESG and impact outcomes against defined objectives.",
        "Suivre les résultats financiers, opérationnels, stratégiques, de gouvernance, ESG et d'impact pertinents par rapport aux objectifs définis.",
      ]
    ),
    frameworkItem(
      "optimize",
      ["Optimize", "Optimiser"],
      [
        "Seek to improve performance, scale successful investments, recycle capital or pursue appropriate exits.",
        "Chercher à améliorer la performance, développer les investissements réussis, réallouer les capitaux ou envisager des sorties appropriées.",
      ]
    ),
  ] as const;
  
  /* =========================================================
     SEVEN INVESTMENT CRITERIA
     Source: FIN  OUR FOCUS.docx
     ========================================================= */
  
  export const INVESTMENT_CRITERIA = [
    frameworkItem(
      "commercial-viability",
      ["Commercial Viability", "Viabilité commerciale"],
      [
        "Credible demand, sound economics and sustainable financial potential.",
        "Une demande crédible, des fondamentaux économiques solides et un potentiel financier durable.",
      ]
    ),
    frameworkItem(
      "growth-potential",
      ["Growth Potential", "Potentiel de croissance"],
      [
        "Capacity to expand markets, revenues, assets or enterprise value.",
        "Capacité à développer les marchés, les revenus, les actifs ou la valeur de l'entreprise.",
      ]
    ),
    frameworkItem(
      "resilience",
      ["Resilience", "Résilience"],
      [
        "Realistic assumptions, understood risks and adaptability to changing conditions.",
        "Hypothèses réalistes, risques compris et capacité d'adaptation aux changements.",
      ]
    ),
    frameworkItem(
      "strong-governance",
      ["Strong Governance", "Gouvernance solide"],
      [
        "Capable leadership, accountability, transparency and effective controls.",
        "Leadership compétent, responsabilité, transparence et contrôles efficaces.",
      ]
    ),
    frameworkItem(
      "productive-value",
      ["Productive Value", "Valeur productive"],
      [
        "Ability to strengthen enterprises, assets, infrastructure, technology, jobs or supply chains.",
        "Capacité à renforcer les entreprises, les actifs, les infrastructures, la technologie, l'emploi ou les chaînes d'approvisionnement.",
      ]
    ),
    frameworkItem(
      "sustainability-impact",
      ["Sustainability & Impact", "Durabilité et impact"],
      [
        "Potential to generate enduring economic, social and environmental value.",
        "Potentiel de création de valeur économique, sociale et environnementale durable.",
      ]
    ),
    frameworkItem(
      "partnership-readiness",
      ["Partnership Readiness", "Disposition au partenariat"],
      [
        "Openness to collaboration, professionalization and shared value creation.",
        "Ouverture à la collaboration, à la professionnalisation et à la création de valeur partagée.",
      ]
    ),
  ] as const;
  
  /* =========================================================
     SIX CORE INVESTMENT TESTS
     ========================================================= */
  
  export const CORE_INVESTMENT_TESTS = [
    frameworkItem(
      "commercial-fundamentals",
      ["Commercial Fundamentals", "Fondamentaux commerciaux"],
      [
        "Is there a sound economic case, credible demand and sustainable financial potential?",
        "Existe-t-il une justification économique solide, une demande crédible et un potentiel financier durable ?",
      ]
    ),
    frameworkItem(
      "market-growth",
      ["Market & Growth", "Marché et croissance"],
      [
        "Is the market attractive, and can the opportunity scale, expand or become more valuable?",
        "Le marché est-il attractif et l'opportunité peut-elle se développer, s'étendre ou gagner en valeur ?",
      ]
    ),
    frameworkItem(
      "management-governance",
      ["Management & Governance", "Gestion et gouvernance"],
      [
        "Are leadership, governance, operations and financial discipline capable of supporting growth?",
        "Le leadership, la gouvernance, les opérations et la discipline financière permettent-ils de soutenir la croissance ?",
      ]
    ),
    frameworkItem(
      "capital-value",
      ["Capital & Value Creation", "Capital et création de valeur"],
      [
        "Are capital requirements, funding structures, use of funds and potential value creation clearly understood?",
        "Les besoins en capitaux, les structures de financement, l'utilisation des fonds et le potentiel de création de valeur sont-ils clairement compris ?",
      ]
    ),
    frameworkItem(
      "resilience-sustainability",
      ["Resilience & Sustainability", "Résilience et durabilité"],
      [
        "Can the opportunity remain competitive, adapt to uncertainty and create long-term value?",
        "L'opportunité peut-elle rester compétitive, s'adapter à l'incertitude et créer une valeur à long terme ?",
      ]
    ),
    frameworkItem(
      "value-realization",
      ["Value Realization", "Réalisation de la valeur"],
      [
        "Is there a credible pathway to realize the value created and generate sustainable investor outcomes?",
        "Existe-t-il une trajectoire crédible permettant de réaliser la valeur créée et de générer des résultats durables pour les investisseurs ?",
      ]
    ),
  ] as const;
  
  /* =========================================================
     RESPONSIBLE INVESTMENT PRINCIPLES
     ========================================================= */
  
  export const RESPONSIBLE_INVESTMENT_POLICY = {
    version: "1.0",
    effectiveDate: "2027-01-01",
    owner: bilingual(
      "Executive Council / Investment Committee",
      "Conseil exécutif / Comité d'investissement"
    ),
    reviewCycle: bilingual(
      "At least annually, or when material changes occur.",
      "Au moins une fois par an ou lors de changements significatifs."
    ),
    documentPath:
      "/documents/responsible-investment-policy.pdf",
  } as const;
  
  export const RESPONSIBLE_INVESTMENT_PRINCIPLES = [
    frameworkItem(
      "financial-discipline",
      ["Financial Discipline", "Discipline financière"],
      [
        "Credible commercial fundamentals and risk-adjusted financial potential, supported by valuation, due diligence and investment discipline.",
        "Des fondamentaux commerciaux crédibles et un potentiel financier ajusté au risque, soutenus par la valorisation, la diligence raisonnable et la discipline d'investissement.",
      ]
    ),
    frameworkItem(
      "risk-resilience",
      ["Risk & Resilience", "Risques et résilience"],
      [
        "Identification and management of material financial, market, operational, regulatory, environmental, social, governance, technological and emerging risks.",
        "Identification et gestion des risques financiers, commerciaux, opérationnels, réglementaires, environnementaux, sociaux, de gouvernance, technologiques et émergents significatifs.",
      ]
    ),
    frameworkItem(
      "sustainability",
      ["Sustainability", "Durabilité"],
      [
        "Consideration of resource efficiency, energy use, environmental impacts, climate resilience and long-term asset quality.",
        "Prise en compte de l'efficacité des ressources, de l'utilisation de l'énergie, des impacts environnementaux, de la résilience climatique et de la qualité durable des actifs.",
      ]
    ),
    frameworkItem(
      "responsible-governance",
      ["Responsible Governance", "Gouvernance responsable"],
      [
        "Ethical conduct, accountability, transparency, appropriate controls, regulatory compliance and management of conflicts of interest.",
        "Conduite éthique, responsabilité, transparence, contrôles appropriés, conformité réglementaire et gestion des conflits d'intérêts.",
      ]
    ),
    frameworkItem(
      "inclusive-opportunity",
      ["Inclusive Economic Opportunity", "Opportunités économiques inclusives"],
      [
        "Where consistent with the investment thesis, support for enterprise growth, jobs, housing, infrastructure, market access and economic inclusion.",
        "Lorsque cela correspond à la thèse d'investissement, soutien à la croissance des entreprises, à l'emploi, au logement, aux infrastructures, à l'accès aux marchés et à l'inclusion économique.",
      ]
    ),
    frameworkItem(
      "measurable-outcomes",
      ["Measurable Outcomes", "Résultats mesurables"],
      [
        "Appropriate indicators to assess progress where impact or development outcomes form part of the investment thesis.",
        "Des indicateurs appropriés pour évaluer les progrès lorsque les résultats d'impact ou de développement font partie de la thèse d'investissement.",
      ]
    ),
    frameworkItem(
      "partnership-stewardship",
      ["Partnership & Stewardship", "Partenariat et gestion responsable"],
      [
        "Constructive engagement with management teams, investors, institutions, developers, communities and strategic partners.",
        "Dialogue constructif avec les équipes dirigeantes, les investisseurs, les institutions, les promoteurs, les communautés et les partenaires stratégiques.",
      ]
    ),
  ] as const;
  
  /* Seven potential investment approaches */
  
  export const INVESTMENT_APPROACHES = [
    frameworkItem(
      "impact-investing",
      ["Impact Investing", "Investissement à impact"],
      [
        "Seeking measurable social or environmental outcomes alongside financial returns.",
        "Rechercher des résultats sociaux ou environnementaux mesurables parallèlement aux rendements financiers.",
      ]
    ),
    frameworkItem(
      "sustainable-investing",
      ["Sustainable Investing", "Investissement durable"],
      [
        "Pursuing long-term economic value while managing material environmental and social risks.",
        "Rechercher une valeur économique à long terme tout en gérant les risques environnementaux et sociaux significatifs.",
      ]
    ),
    frameworkItem(
      "esg-integrated",
      ["ESG-Integrated Investing", "Investissement intégrant les critères ESG"],
      [
        "Considering material ESG factors alongside conventional investment analysis.",
        "Prendre en compte les facteurs ESG significatifs parallèlement à l'analyse traditionnelle des investissements.",
      ]
    ),
    frameworkItem(
      "thematic-investing",
      ["Thematic Investing", "Investissement thématique"],
      [
        "Exploring structural themes such as sustainable real estate, clean energy, digital transformation, infrastructure, healthcare and agriculture.",
        "Explorer des thèmes structurels tels que l'immobilier durable, l'énergie propre, la transformation numérique, les infrastructures, la santé et l'agriculture.",
      ]
    ),
    frameworkItem(
      "patient-capital",
      ["Patient Capital", "Capital patient"],
      [
        "Providing or facilitating longer-term capital where development, scaling or transformation requires time.",
        "Fournir ou faciliter des capitaux à long terme lorsque le développement, le changement d'échelle ou la transformation nécessite du temps.",
      ]
    ),
    frameworkItem(
      "sdg-aligned",
      ["SDG-Aligned Investing", "Investissement aligné sur les ODD"],
      [
        "Using the United Nations Sustainable Development Goals, where relevant, as a reference for development outcomes.",
        "Utiliser, lorsque cela est pertinent, les objectifs de développement durable des Nations Unies comme référence pour les résultats de développement.",
      ]
    ),
    frameworkItem(
      "co-investment",
      ["Partnerships, Co-Investment & Joint Ventures", "Partenariats, co-investissement et coentreprises"],
      [
        "Combining capital, expertise, technology, networks and market capabilities with aligned partners.",
        "Associer capitaux, expertise, technologie, réseaux et capacités commerciales avec des partenaires partageant les mêmes objectifs.",
      ]
    ),
  ] as const;
  
  /* =========================================================
     BILINGUAL PAGE BUILDER
     ========================================================= */
  
  export function buildInvestmentContent(
    routeId: InvestmentRouteId,
    locale: Locale
  ): PageContent {
    const t = (en: string, fr: string) =>
      locale === "en" ? en : fr;
  
    const translate = (
      entries: readonly Bilingual[]
    ): string[] =>
      entries.map(([en, fr]) => t(en, fr));
  
    const cards = (
      entries: readonly FrameworkItem[],
      numbered = false
    ) =>
      entries.map((item, index) => ({
        id: item.id,
        title: item.title[locale],
        description: item.description[locale],
  
        ...(numbered
          ? {
              value: String(index + 1)
                .padStart(2, "0"),
            }
          : {}),
  
        ...(item.question
          ? {
              paragraphs: [
                `${t("Key question", "Question clé")}: ${item.question[locale]}`,
              ],
            }
          : {}),
      }));
  
    function image(
      src: string,
      en: string,
      fr: string
    ): ContentImage {
      return {
        src,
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
          routeId: destination,
          label: t("Discover More", "En savoir plus"),
        },
      };
    }
  
    function opportunityCTA(): ContentSection {
      return {
        id: "investment-conversation",
  
        title: t(
          "Bring Us the Opportunity. Let's Explore Its Potential.",
          "Présentez-nous votre opportunité. Explorons son potentiel."
        ),
  
        paragraphs: [
          t(
            "We welcome conversations with investors, entrepreneurs, project sponsors, developers, asset owners, institutions and strategic partners.",
            "Nous encourageons les échanges avec les investisseurs, entrepreneurs, porteurs de projets, promoteurs, propriétaires d'actifs, institutions et partenaires stratégiques."
          ),
  
          t(
            "All potential investments remain subject to assessment, due diligence, appropriate approvals and applicable requirements. Returns and funding are not guaranteed.",
            "Tout investissement potentiel reste soumis à une évaluation, à une diligence raisonnable, aux approbations appropriées et aux exigences applicables. Les rendements et les financements ne sont pas garantis."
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
  
    function createPage(
      title: string,
      description: string,
      eyebrow: string,
      sections: ContentSection[],
      relatedPages: RouteId[],
      sourceReferences: string[],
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
  
        sourceReferences,
      };
    }
  
    const lensSource =
      "OUR INVESTMENT LENS.docx";
  
    const valueSource =
      "OUR APPROACH TO VALUE CREATION.docx";
  
    const focusSource =
      "FIN  OUR FOCUS.docx";
  
    const policySource =
      "DOWNLOAD RESPONSIBLE INVESTMENT POLICY.docx";
  
    /* =======================================================
       PAGE 01 — INVESTMENT OVERVIEW
       ======================================================= */
  
    if (routeId === "investment") {
      const sections: ContentSection[] = [
        {
          id: "investment-overview",
  
          title: t(
            "Investing with Perspective. Creating with Purpose.",
            "Investir avec perspective. Créer avec détermination."
          ),
  
          paragraphs: translate([
            [
              "We believe compelling investments begin with genuine problems, credible solutions, viable markets and the potential to create enduring value.",
              "Nous croyons que les investissements pertinents commencent par des problèmes réels, des solutions crédibles, des marchés viables et un potentiel de création de valeur durable.",
            ],
            [
              "We seek to connect capital, strategic insight, productive assets, market access, governance, partnerships and disciplined execution.",
              "Nous cherchons à relier les capitaux, l'expertise stratégique, les actifs productifs, l'accès aux marchés, la gouvernance, les partenariats et une exécution rigoureuse.",
            ],
          ]),
  
          layout: "text",
          theme: "light",
        },
  
        {
          id: "explore-investment-framework",
  
          title: t(
            "Our Investment Framework",
            "Notre cadre d'investissement"
          ),
  
          items: [
            {
              id: "philosophy",
  
              title: t(
                "Investment Philosophy",
                "Philosophie d'investissement"
              ),
  
              description: t(
                "The principles that guide how we identify and pursue opportunities.",
                "Les principes qui orientent l'identification et la sélection des opportunités."
              ),
  
              link: {
                routeId: "investmentPhilosophy",
                label: t("Explore", "Découvrir"),
              },
            },
            {
              id: "lens",
  
              title: t(
                "Our Investment Lens",
                "Notre grille d'analyse des investissements"
              ),
  
              description: t(
                "Eight dimensions. One integrated perspective.",
                "Huit dimensions. Une perspective intégrée."
              ),
  
              link: {
                routeId: "investmentLens",
                label: t("Explore", "Découvrir"),
              },
            },
            {
              id: "criteria",
  
              title: t(
                "Investment Criteria",
                "Critères d'investissement"
              ),
  
              description: t(
                "The commercial, strategic and governance fundamentals we seek.",
                "Les fondamentaux commerciaux, stratégiques et de gouvernance que nous recherchons."
              ),
  
              link: {
                routeId: "investmentCriteria",
                label: t("Explore", "Découvrir"),
              },
            },
            {
              id: "value-creation",
  
              title: t(
                "Value Creation",
                "Création de valeur"
              ),
  
              description: t(
                "From capital to capability, performance, value and impact.",
                "Du capital aux capacités, à la performance, à la valeur et à l'impact."
              ),
  
              link: {
                routeId: "valueCreation",
                label: t("Explore", "Découvrir"),
              },
            },
            {
              id: "responsible-investment",
  
              title: t(
                "Responsible Investment",
                "Investissement responsable"
              ),
  
              description: t(
                "Integrating financial discipline, risk, governance and sustainability.",
                "Intégrer discipline financière, risques, gouvernance et durabilité."
              ),
  
              link: {
                routeId: "responsibleInvestment",
                label: t("Explore", "Découvrir"),
              },
            },
          ],
  
          layout: "cards",
          theme: "soft",
        },
  
        {
          id: "investment-lifecycle",
  
          title: t(
            "Our Investment Lifecycle",
            "Notre cycle d'investissement"
          ),
  
          items: cards(
            INVESTMENT_LIFECYCLE,
            true
          ),
  
          layout: "cards",
          theme: "light",
        },
  
        opportunityCTA(),
      ];
  
      return createPage(
        t("Investment Strategy", "Stratégie d'investissement"),
  
        t(
          "Discover the integrated investment philosophy, evaluation framework and value-creation approach of ELF–PROSPECTA–SAS.",
          "Découvrez la philosophie intégrée d'investissement, le cadre d'évaluation et l'approche de création de valeur d'ELF–PROSPECTA–SAS."
        ),
  
        t(
          "Capital. Capability. Lasting Value.",
          "Capital. Capacités. Valeur durable."
        ),
  
        sections,
  
        [
          "investmentPhilosophy",
          "investmentLens",
          "investmentCriteria",
          "valueCreation",
          "responsibleInvestment",
        ],
  
        [
          lensSource,
          valueSource,
          focusSource,
        ],
  
        image(
          "/images/services/investment-holding.webp",
          "Illustrative investment and productive assets.",
          "Illustration d'investissements et d'actifs productifs."
        )
      );
    }
  
    /* =======================================================
       PAGE 02 — INVESTMENT PHILOSOPHY
       ======================================================= */
  
    if (routeId === "investmentPhilosophy") {
      const sections: ContentSection[] = [
        {
          id: "investment-thinking",
  
          title: t(
            "We Don't Simply Invest in What Exists. We Invest in What It Can Become.",
            "Nous n'investissons pas seulement dans ce qui existe, mais dans ce que cela peut devenir."
          ),
  
          paragraphs: translate([
            [
              "We look beyond immediate financial attractiveness to understand the underlying problem, the quality of the solution, market opportunity, development potential and resilience.",
              "Nous regardons au-delà de l'attractivité financière immédiate pour comprendre le problème sous-jacent, la qualité de la solution, les opportunités de marché, le potentiel de développement et la résilience.",
            ],
            [
              "We believe capital becomes more productive when combined with strategy, expertise, assets, market access, strong governance and disciplined execution.",
              "Nous croyons que le capital devient plus productif lorsqu'il est associé à la stratégie, à l'expertise, aux actifs, à l'accès aux marchés, à une gouvernance solide et à une exécution rigoureuse.",
            ],
            [
              "Our objective is to pursue long-term financial value while considering relevant economic, social and environmental outcomes.",
              "Notre objectif est de rechercher une valeur financière à long terme tout en considérant les résultats économiques, sociaux et environnementaux pertinents.",
            ],
          ]),
  
          layout: "text",
          theme: "light",
        },
  
        {
          id: "investment-approaches",
  
          title: t(
            "Our Potential Investment Approaches",
            "Nos approches d'investissement possibles"
          ),
  
          introduction: t(
            "Depending on the opportunity, we may employ one or more complementary investment approaches.",
            "Selon l'opportunité, nous pouvons recourir à une ou plusieurs approches d'investissement complémentaires."
          ),
  
          items: cards(
            INVESTMENT_APPROACHES
          ),
  
          layout: "cards",
          theme: "soft",
        },
  
        {
          id: "productive-capital",
  
          title: t(
            "Capital with Purpose",
            "Le capital au service d'une finalité"
          ),
  
          paragraphs: [
            t(
              "We seek to connect investment with execution, opportunity with purpose, performance with discipline and value creation with long-term impact.",
              "Nous cherchons à relier l'investissement à l'exécution, les opportunités à une finalité, la performance à la discipline et la création de valeur à un impact durable."
            ),
          ],
  
          layout: "text",
          theme: "dark",
  
          cta: readMore("investmentLens"),
        },
  
        opportunityCTA(),
      ];
  
      return createPage(
        t(
          "Our Investment Philosophy",
          "Notre philosophie d'investissement"
        ),
  
        t(
          "Explore our long-term, opportunity-driven and disciplined approach to investment and sustainable value creation.",
          "Découvrez notre approche à long terme, fondée sur les opportunités et la discipline, en matière d'investissement et de création de valeur durable."
        ),
  
        t("Invest with Purpose", "Investir avec détermination"),
  
        sections,
  
        [
          "investment",
          "investmentLens",
          "responsibleInvestment",
          "valueCreation",
        ],
  
        [
          lensSource,
          valueSource,
          focusSource,
          policySource,
        ],
  
        image(
          "/images/home/sustainable-value.webp",
          "Illustrative sustainable infrastructure.",
          "Illustration d'infrastructures durables."
        )
      );
    }
  
    /* =======================================================
       PAGE 03 — INVESTMENT LENS
       ======================================================= */
  
    if (routeId === "investmentLens") {
      const sections: ContentSection[] = [
        {
          id: "beyond-the-opportunity",
  
          title: t(
            "We Look Beyond the Opportunity.",
            "Nous regardons au-delà de l'opportunité."
          ),
  
          paragraphs: translate([
            [
              "We examine the problem, the solution and what it can become.",
              "Nous examinons le problème, la solution et ce qu'elle peut devenir.",
            ],
            [
              "We assess whether an opportunity addresses a genuine need, has a scalable business model, can withstand uncertainty and can be strengthened through capital, expertise, partnerships and disciplined execution.",
              "Nous évaluons si une opportunité répond à un besoin réel, possède un modèle économique évolutif, peut résister à l'incertitude et être renforcée grâce aux capitaux, à l'expertise, aux partenariats et à une exécution rigoureuse.",
            ],
          ]),
  
          layout: "text",
          theme: "light",
        },
  
        {
          id: "investment-impact-perspective",
  
          title: t(
            "Our Impact & Investment Perspective",
            "Notre perspective d'impact et d'investissement"
          ),
  
          bullets: translate([
            [
              "What problem is being addressed?",
              "Quel problème est traité ?",
            ],
            [
              "Who needs and benefits from the solution?",
              "Qui a besoin de la solution et qui en bénéficie ?",
            ],
            [
              "Is the solution relevant, scalable and commercially viable?",
              "La solution est-elle pertinente, évolutive et commercialement viable ?",
            ],
            [
              "Can the business generate sustainable financial performance?",
              "L'entreprise peut-elle générer une performance financière durable ?",
            ],
            [
              "What risks could undermine its success or impact?",
              "Quels risques pourraient compromettre sa réussite ou son impact ?",
            ],
            [
              "What can the right capital and capabilities help it become?",
              "Que peut-elle devenir grâce aux capitaux et aux capacités appropriés ?",
            ],
            [
              "What lasting economic, social or environmental value can it create?",
              "Quelle valeur économique, sociale ou environnementale durable peut-elle créer ?",
            ],
          ]),
  
          layout: "text",
          theme: "soft",
        },
  
        {
          id: "eight-dimensions",
  
          title: t(
            "Eight Dimensions. One Integrated Perspective.",
            "Huit dimensions. Une perspective intégrée."
          ),
  
          items: cards(
            INVESTMENT_LENS_DIMENSIONS,
            true
          ),
  
          layout: "cards",
          theme: "light",
        },
  
        {
          id: "integrated-decision",
  
          title: t(
            "One Lens. Eight Dimensions. One Integrated Decision.",
            "Une grille d'analyse. Huit dimensions. Une décision intégrée."
          ),
  
          paragraphs: translate([
            [
              "We do not evaluate investment factors in isolation. A strong solution may operate in a market that is too small. A high-growth market may lack governance or resilience.",
              "Nous n'évaluons pas les facteurs d'investissement isolément. Une solution solide peut évoluer sur un marché trop limité. Un marché à forte croissance peut manquer de gouvernance ou de résilience.",
            ],
            [
              "An attractive business may have limited development potential. A financially promising opportunity may create little lasting value if it cannot scale.",
              "Une entreprise attractive peut présenter un potentiel de développement limité. Une opportunité financièrement prometteuse peut créer peu de valeur durable si elle ne peut pas se développer.",
            ],
          ]),
  
          bullets: translate([
            [
              "A real problem and credible solution",
              "Un problème réel et une solution crédible",
            ],
            [
              "A viable market and sound economics",
              "Un marché viable et des fondamentaux économiques solides",
            ],
            [
              "Understood and manageable risks",
              "Des risques compris et maîtrisables",
            ],
            [
              "Governance supporting responsible growth",
              "Une gouvernance favorisant une croissance responsable",
            ],
            [
              "Capital and capabilities that can create value",
              "Des capitaux et des capacités susceptibles de créer de la valeur",
            ],
            [
              "Positive impact capable of enduring and scaling",
              "Un impact positif capable de durer et de s'étendre",
            ],
          ]),
  
          layout: "text",
          theme: "dark",
  
          cta: readMore("investmentCriteria"),
        },
  
        opportunityCTA(),
      ];
  
      return createPage(
        t(
          "Our Investment Lens",
          "Notre grille d'analyse des investissements"
        ),
  
        t(
          "Discover the eight dimensions through which ELF–PROSPECTA–SAS evaluates potential investment opportunities.",
          "Découvrez les huit dimensions selon lesquelles ELF–PROSPECTA–SAS évalue les opportunités d'investissement potentielles."
        ),
  
        t(
          "Problem. Solution. Value. Impact.",
          "Problème. Solution. Valeur. Impact."
        ),
  
        sections,
  
        [
          "investment",
          "investmentCriteria",
          "investmentPhilosophy",
          "valueCreation",
          "responsibleInvestment",
        ],
  
        [lensSource],
  
        image(
          "/images/services/strategic-advisory.webp",
          "Illustrative strategic project assessment.",
          "Illustration d'une évaluation stratégique de projet."
        )
      );
    }
  
    /* =======================================================
       PAGE 04 — INVESTMENT CRITERIA
       ======================================================= */
  
    if (routeId === "investmentCriteria") {
      const sections: ContentSection[] = [
        {
          id: "opportunities-we-seek",
  
          title: t(
            "We Look for Opportunities That Can Grow, Endure and Create Value.",
            "Nous recherchons des opportunités capables de croître, de durer et de créer de la valeur."
          ),
  
          paragraphs: [
            t(
              "We pursue opportunities with sound economics, growth potential, responsible governance, resilience and long-term value-creation potential. We look beyond their present position to understand what capital, capabilities and partnerships could unlock.",
              "Nous recherchons des opportunités présentant des fondamentaux économiques solides, un potentiel de croissance, une gouvernance responsable, une résilience et un potentiel de création de valeur à long terme. Nous examinons ce que les capitaux, les capacités et les partenariats pourraient permettre de réaliser."
            ),
          ],
  
          layout: "text",
          theme: "light",
        },
  
        {
          id: "what-we-look-for",
  
          title: t(
            "What We Look For",
            "Ce que nous recherchons"
          ),
  
          items: cards(
            INVESTMENT_CRITERIA,
            true
          ),
  
          layout: "cards",
          theme: "soft",
        },
  
        {
          id: "core-investment-test",
  
          title: t(
            "Our Core Investment Test",
            "Notre évaluation fondamentale des investissements"
          ),
  
          introduction: t(
            "Six practical questions guide our assessment.",
            "Six questions pratiques orientent notre évaluation."
          ),
  
          items: cards(
            CORE_INVESTMENT_TESTS,
            true
          ),
  
          layout: "cards",
          theme: "light",
        },
  
        {
          id: "opportunity-types",
  
          title: t(
            "Opportunities We Consider",
            "Les opportunités que nous examinons"
          ),
  
          bullets: translate([
            [
              "Businesses & SMEs — growth-oriented enterprises with market traction and capable leadership.",
              "Entreprises et PME — entreprises orientées vers la croissance, disposant d'une présence sur le marché et d'un leadership compétent.",
            ],
            [
              "Real Estate & Development — development, income-generating, value-add and strategic property opportunities.",
              "Immobilier et développement — projets immobiliers, actifs générateurs de revenus et opportunités de valorisation.",
            ],
            [
              "Infrastructure & Strategic Assets — transport, logistics, energy, utilities, digital and industrial assets.",
              "Infrastructures et actifs stratégiques — transport, logistique, énergie, services publics, numérique et actifs industriels.",
            ],
            [
              "Sustainable Projects — opportunities where commercial performance, sustainability and resilience can reinforce one another.",
              "Projets durables — opportunités où la performance commerciale, la durabilité et la résilience peuvent se renforcer mutuellement.",
            ],
            [
              "Joint Ventures & Co-Investments — combining complementary capital, expertise, technology, assets and market access.",
              "Coentreprises et co-investissements — associer capitaux, expertise, technologie, actifs et accès aux marchés complémentaires.",
            ],
          ]),
  
          layout: "text",
          theme: "soft",
  
          cta: readMore("focus"),
        },
  
        opportunityCTA(),
      ];
  
      return createPage(
        t(
          "Our Investment Criteria",
          "Nos critères d'investissement"
        ),
  
        t(
          "Understand the commercial, strategic, financial and sustainability criteria used to assess potential opportunities.",
          "Comprenez les critères commerciaux, stratégiques, financiers et de durabilité utilisés pour évaluer les opportunités potentielles."
        ),
  
        t(
          "Commercially Viable. Growth-Oriented. Risk-Aware.",
          "Viabilité commerciale. Croissance. Maîtrise des risques."
        ),
  
        sections,
  
        [
          "investment",
          "investmentLens",
          "opportunityPipeline",
          "submitOpportunity",
          "responsibleInvestment",
        ],
  
        [focusSource],
  
        image(
          "/images/home/emerging-markets.webp",
          "Illustrative emerging commercial market.",
          "Illustration d'un marché commercial émergent."
        )
      );
    }
  
    /* =======================================================
       PAGE 05 — VALUE CREATION
       ======================================================= */
  
    if (routeId === "valueCreation") {
      const sections: ContentSection[] = [
        {
          id: "productive-capital",
  
          title: t(
            "We Don't Simply Provide Capital. We Seek to Make Capital More Productive.",
            "Nous ne fournissons pas simplement du capital. Nous cherchons à le rendre plus productif."
          ),
  
          paragraphs: [
            t(
              "We believe capital creates its greatest value when combined with strategy, capability, productive assets, market access, strong governance, partnerships and disciplined execution.",
              "Nous croyons que le capital crée sa plus grande valeur lorsqu'il est associé à la stratégie, aux capacités, aux actifs productifs, à l'accès aux marchés, à une gouvernance solide, aux partenariats et à une exécution rigoureuse."
            ),
          ],
  
          layout: "text",
          theme: "light",
        },
  
        {
          id: "value-creation-pathway",
  
          title: t(
            "Our Value-Creation Pathway",
            "Notre parcours de création de valeur"
          ),
  
          items: cards(
            VALUE_CREATION_PATHWAY,
            true
          ),
  
          layout: "cards",
          theme: "soft",
        },
  
        {
          id: "value-creation-levers",
  
          title: t(
            "How We Seek to Create Value",
            "Comment nous cherchons à créer de la valeur"
          ),
  
          items: cards([
            frameworkItem(
              "problem-to-solution",
              ["Problem to Solution", "Du problème à la solution"],
              [
                "Identify real needs, credible demand and relevant, differentiated, commercially viable and scalable solutions.",
                "Identifier les besoins réels, la demande crédible et les solutions pertinentes, différenciées, commercialement viables et évolutives.",
              ]
            ),
            frameworkItem(
              "capital-to-strategy",
              ["Capital to Strategy", "Du capital à la stratégie"],
              [
                "Connect funding and capital allocation with clear objectives and a credible value-creation plan.",
                "Relier le financement et l'allocation du capital à des objectifs clairs et à un plan crédible de création de valeur.",
              ]
            ),
            frameworkItem(
              "strategy-to-capability",
              ["Strategy to Capability", "De la stratégie aux capacités"],
              [
                "Strengthen governance, financial discipline, talent, operations, technology, expertise and partnerships where appropriate.",
                "Renforcer la gouvernance, la discipline financière, les talents, les opérations, la technologie, l'expertise et les partenariats lorsque cela est pertinent.",
              ]
            ),
            frameworkItem(
              "capability-to-assets",
              ["Capability to Assets", "Des capacités aux actifs"],
              [
                "Unlock underutilized assets, improve productivity and develop productive capacity.",
                "Valoriser les actifs sous-utilisés, améliorer la productivité et développer les capacités productives.",
              ]
            ),
            frameworkItem(
              "assets-to-markets",
              ["Assets to Markets", "Des actifs aux marchés"],
              [
                "Improve market access, distribution, customer relationships, commercial positioning and geographic reach.",
                "Améliorer l'accès aux marchés, la distribution, les relations clients, le positionnement commercial et la portée géographique.",
              ]
            ),
            frameworkItem(
              "markets-to-growth",
              ["Markets to Growth", "Des marchés à la croissance"],
              [
                "Pursue commercially credible, operationally supportable and financially sustainable expansion.",
                "Rechercher une expansion commercialement crédible, opérationnellement réalisable et financièrement durable.",
              ]
            ),
            frameworkItem(
              "growth-to-performance",
              ["Growth to Performance", "De la croissance à la performance"],
              [
                "Monitor revenue, margins, cash flow, productivity, capital efficiency, market position and resilience.",
                "Suivre les revenus, les marges, les flux de trésorerie, la productivité, l'efficacité du capital, le positionnement et la résilience.",
              ]
            ),
            frameworkItem(
              "performance-to-value",
              ["Performance to Value", "De la performance à la valeur"],
              [
                "Seek stronger earnings, cash generation, asset quality, operational efficiency and sustainable competitive advantages.",
                "Rechercher une amélioration des bénéfices, de la génération de trésorerie, de la qualité des actifs, de l'efficacité opérationnelle et des avantages concurrentiels durables.",
              ]
            ),
            frameworkItem(
              "value-to-impact",
              ["Value to Impact", "De la valeur à l'impact"],
              [
                "Where relevant, extend productive investment benefits to employment, enterprises, infrastructure, innovation and resilient communities.",
                "Lorsque cela est pertinent, étendre les bénéfices de l'investissement productif à l'emploi, aux entreprises, aux infrastructures, à l'innovation et aux communautés résilientes.",
              ]
            ),
          ], true),
  
          layout: "cards",
          theme: "light",
        },
  
        {
          id: "value-creation-in-action",
  
          title: t(
            "How We Put Value Creation into Action",
            "Comment nous mettons en œuvre la création de valeur"
          ),
  
          items: cards(
            INVESTMENT_LIFECYCLE,
            true
          ),
  
          layout: "cards",
          theme: "soft",
        },
  
        {
          id: "capital-partners",
  
          title: t(
            "Value Creation with the Right Capital Partners",
            "Créer de la valeur avec les partenaires financiers appropriés"
          ),
  
          items: cards([
            frameworkItem(
              "private-investors",
              ["Private Investors", "Investisseurs privés"],
              [
                "Potential participation in disciplined investments with active value creation and a long-term perspective.",
                "Participation potentielle à des investissements rigoureux, orientés vers la création active de valeur et une perspective à long terme.",
              ]
            ),
            frameworkItem(
              "institutional-investors",
              ["Institutional Investors", "Investisseurs institutionnels"],
              [
                "Structured opportunities supported by governance, risk management and performance monitoring.",
                "Opportunités structurées soutenues par la gouvernance, la gestion des risques et le suivi des performances.",
              ]
            ),
            frameworkItem(
              "impact-investors",
              ["Impact Investors", "Investisseurs à impact"],
              [
                "Opportunities where financial performance and measurable societal outcomes can reinforce one another.",
                "Opportunités où la performance financière et les résultats sociétaux mesurables peuvent se renforcer mutuellement.",
              ]
            ),
            frameworkItem(
              "strategic-investors",
              ["Strategic Investors", "Investisseurs stratégiques"],
              [
                "Capital complemented by expertise, technology, markets, networks or operating capabilities.",
                "Capitaux complétés par l'expertise, la technologie, les marchés, les réseaux ou les capacités opérationnelles.",
              ]
            ),
            frameworkItem(
              "family-offices",
              ["Family Offices", "Bureaux de gestion de patrimoine familial"],
              [
                "Potential opportunities aligned with long-term ownership, capital preservation and intergenerational value creation.",
                "Opportunités potentielles alignées sur la détention à long terme, la préservation du capital et la création de valeur intergénérationnelle.",
              ]
            ),
            frameworkItem(
              "development-capital",
              ["Development-Oriented Capital Providers", "Fournisseurs de capitaux orientés vers le développement"],
              [
                "Connecting capital with productive enterprises, infrastructure, housing, innovation and employment.",
                "Relier les capitaux aux entreprises productives, aux infrastructures, au logement, à l'innovation et à l'emploi.",
              ]
            ),
            frameworkItem(
              "corporate-partners",
              ["Corporate Partners", "Entreprises partenaires"],
              [
                "Partnerships involving markets, assets, capabilities, technologies, supply chains and distribution channels.",
                "Partenariats portant sur les marchés, les actifs, les capacités, les technologies, les chaînes d'approvisionnement et les canaux de distribution.",
              ]
            ),
            frameworkItem(
              "qualified-partners",
              ["Other Qualified Investment Partners", "Autres partenaires d'investissement qualifiés"],
              [
                "Potential co-investment and collaboration involving complementary capital, expertise and capabilities.",
                "Possibilités de co-investissement et de collaboration associant des capitaux, expertises et capacités complémentaires.",
              ]
            ),
          ]),
  
          layout: "cards",
          theme: "light",
        },
  
        {
          id: "value-creation-principle",
  
          title: t(
            "Capital Is More Powerful When Connected to What Makes It Productive.",
            "Le capital est plus puissant lorsqu'il est associé à ce qui le rend productif."
          ),
  
          paragraphs: [
            t(
              "We do not simply ask whether an opportunity is attractive today. We ask what it could become—and what it will take to get there.",
              "Nous ne nous demandons pas seulement si une opportunité est attractive aujourd'hui. Nous nous demandons ce qu'elle pourrait devenir et ce qu'il faudra pour y parvenir."
            ),
          ],
  
          layout: "text",
          theme: "dark",
  
          cta: readMore("partnerships"),
        },
  
        opportunityCTA(),
      ];
  
      return createPage(
        t(
          "Our Approach to Value Creation",
          "Notre approche de la création de valeur"
        ),
  
        t(
          "Discover how ELF–PROSPECTA–SAS seeks to connect capital, capability, productive assets, markets, performance and lasting impact.",
          "Découvrez comment ELF–PROSPECTA–SAS cherche à relier capitaux, capacités, actifs productifs, marchés, performance et impact durable."
        ),
  
        t(
          "From Capital to Capability. From Performance to Value.",
          "Du capital aux capacités. De la performance à la valeur."
        ),
  
        sections,
  
        [
          "investment",
          "investmentLens",
          "investmentCriteria",
          "assetManagement",
          "impactPathways",
        ],
  
        [valueSource],
  
        image(
          "/images/home/productive-destinations.webp",
          "Illustrative productive commercial assets.",
          "Illustration d'actifs commerciaux productifs."
        )
      );
    }
  
    /* =======================================================
       PAGE 06 — RESPONSIBLE INVESTMENT
       ======================================================= */
  
    const sections: ContentSection[] = [
      {
        id: "responsible-investment-commitment",
  
        title: t(
          "We Invest with Purpose, Act with Discipline and Build for Enduring Value.",
          "Nous investissons avec détermination, agissons avec discipline et construisons une valeur durable."
        ),
  
        paragraphs: translate([
          [
            "Our responsible investment approach seeks to integrate financial, environmental, social, governance, risk, sustainability and stakeholder considerations into relevant investment decisions.",
            "Notre approche de l'investissement responsable vise à intégrer les considérations financières, environnementales, sociales, de gouvernance, de risques, de durabilité et des parties prenantes dans les décisions d'investissement pertinentes.",
          ],
          [
            "Responsible investment considerations complement financial analysis rather than replace it.",
            "Les considérations relatives à l'investissement responsable complètent l'analyse financière sans s'y substituer.",
          ],
        ]),
  
        layout: "text",
        theme: "light",
      },
  
      {
        id: "responsible-investment-principles",
  
        title: t(
          "Seven Responsible Investment Principles",
          "Sept principes d'investissement responsable"
        ),
  
        items: cards(
          RESPONSIBLE_INVESTMENT_PRINCIPLES,
          true
        ),
  
        layout: "cards",
        theme: "soft",
      },
  
      {
        id: "esg-integration",
  
        title: t(
          "Environmental, Social & Governance Integration",
          "Intégration environnementale, sociale et de gouvernance"
        ),
  
        items: [
          {
            id: "environmental",
  
            title: t(
              "Environmental Considerations",
              "Considérations environnementales"
            ),
  
            paragraphs: translate([
              [
                "Resource and energy efficiency, climate-related risks and environmental compliance.",
                "Efficacité des ressources et de l'énergie, risques climatiques et conformité environnementale.",
              ],
              [
                "Pollution, waste management, sustainable land use, biodiversity and environmental liabilities.",
                "Pollution, gestion des déchets, utilisation durable des terres, biodiversité et passifs environnementaux.",
              ],
            ]),
          },
          {
            id: "social",
  
            title: t(
              "Social Considerations",
              "Considérations sociales"
            ),
  
            paragraphs: translate([
              [
                "Employment, livelihoods, worker health and safety, human rights, diversity and inclusion.",
                "Emploi, moyens de subsistance, santé et sécurité des travailleurs, droits humains, diversité et inclusion.",
              ],
              [
                "Community impacts, stakeholder relationships, essential services, housing and social resilience.",
                "Impacts communautaires, relations avec les parties prenantes, services essentiels, logement et résilience sociale.",
              ],
            ]),
          },
          {
            id: "governance",
  
            title: t(
              "Governance Considerations",
              "Considérations de gouvernance"
            ),
  
            paragraphs: translate([
              [
                "Leadership, oversight, ethical conduct, transparency, compliance and anti-corruption controls.",
                "Leadership, supervision, conduite éthique, transparence, conformité et contrôles anticorruption.",
              ],
              [
                "Conflicts of interest, financial reporting, risk management and stakeholder accountability.",
                "Conflits d'intérêts, information financière, gestion des risques et responsabilité envers les parties prenantes.",
              ],
            ]),
          },
        ],
  
        layout: "cards",
        theme: "light",
      },
  
      {
        id: "due-diligence",
  
        title: t(
          "Due Diligence and Investment Decision-Making",
          "Diligence raisonnable et prise de décision d'investissement"
        ),
  
        paragraphs: [
          t(
            "The policy provides for due diligence proportionate to the size, complexity, risk, sector and potential impact of an opportunity.",
            "La politique prévoit une diligence raisonnable proportionnée à la taille, à la complexité, aux risques, au secteur et à l'impact potentiel d'une opportunité."
          ),
        ],
  
        bullets: translate([
          [
            "Commercial due diligence",
            "Diligence raisonnable commerciale",
          ],
          [
            "Legal and regulatory due diligence",
            "Diligence raisonnable juridique et réglementaire",
          ],
          [
            "Financial due diligence",
            "Diligence raisonnable financière",
          ],
          [
            "ESG due diligence",
            "Diligence raisonnable ESG",
          ],
          [
            "Management and governance review",
            "Évaluation de la gestion et de la gouvernance",
          ],
          [
            "Asset and technical review",
            "Évaluation des actifs et analyse technique",
          ],
        ]),
  
        layout: "text",
        theme: "soft",
      },
  
      {
        id: "exclusions-enhanced-review",
  
        title: t(
          "Exclusions & Heightened Due Diligence",
          "Exclusions et diligence raisonnable renforcée"
        ),
  
        paragraphs: [
          t(
            "Subject to applicable law and investment mandates, the policy provides for exclusion or enhanced review of opportunities involving unacceptable risks.",
            "Sous réserve du droit applicable et des mandats d'investissement, la politique prévoit l'exclusion ou l'examen renforcé des opportunités présentant des risques inacceptables."
          ),
        ],
  
        bullets: translate([
          ["Illegal activities", "Activités illégales"],
          [
            "Fraud, corruption or serious financial misconduct",
            "Fraude, corruption ou faute financière grave",
          ],
          [
            "Significant regulatory violations",
            "Violations réglementaires importantes",
          ],
          [
            "Material unresolved environmental liabilities",
            "Passifs environnementaux significatifs non résolus",
          ],
          [
            "Serious human-rights concerns",
            "Préoccupations graves relatives aux droits humains",
          ],
          [
            "Unacceptable health or safety risks",
            "Risques inacceptables pour la santé ou la sécurité",
          ],
          [
            "Material conflicts of interest that cannot be appropriately managed",
            "Conflits d'intérêts significatifs ne pouvant être gérés de manière appropriée",
          ],
          [
            "Other activities inconsistent with the company's principles, as determined by the competent governance body",
            "Autres activités incompatibles avec les principes de l'entreprise, selon l'organe de gouvernance compétent",
          ],
        ]),
  
        layout: "text",
        theme: "light",
      },
  
      {
        id: "ownership-measurement",
  
        title: t(
          "Active Ownership, Stewardship & Measurement",
          "Actionnariat actif, gestion responsable et mesure"
        ),
  
        paragraphs: translate([
          [
            "Where sufficient influence exists, active engagement may support governance, risk management, operational performance, resource efficiency and responsible business practices.",
            "Lorsqu'une influence suffisante existe, l'engagement actif peut soutenir la gouvernance, la gestion des risques, la performance opérationnelle, l'efficacité des ressources et les pratiques commerciales responsables.",
          ],
          [
            "Where impact forms part of an investment thesis, appropriate indicators may include employment, enterprise growth, productive assets, housing delivery, access to services, energy efficiency and capital mobilized.",
            "Lorsque l'impact fait partie d'une thèse d'investissement, les indicateurs appropriés peuvent inclure l'emploi, la croissance des entreprises, les actifs productifs, les logements livrés, l'accès aux services, l'efficacité énergétique et les capitaux mobilisés.",
          ],
          [
            "Indicators should be selected according to the nature and materiality of the investment. Material concerns should be escalated through established governance channels.",
            "Les indicateurs doivent être sélectionnés selon la nature et l'importance de l'investissement. Les préoccupations significatives doivent être signalées par les canaux de gouvernance établis.",
          ],
        ]),
  
        layout: "text",
        theme: "soft",
      },
  
      {
        id: "responsible-policy",
  
        title: t(
          "Responsible Investment Policy",
          "Politique d'investissement responsable"
        ),
  
        paragraphs: [
          t(
            "The supplied Responsible Investment Policy establishes the intended framework for disciplined capital deployment, governance, stewardship and sustainability.",
            "La politique d'investissement responsable établit le cadre prévu pour le déploiement rigoureux des capitaux, la gouvernance, la gestion responsable et la durabilité."
          ),
  
          t(
            "The policy specifies January 1, 2027 as its effective date.",
            "La politique fixe sa date d'entrée en vigueur au 1er janvier 2027."
          ),
        ],
  
        items: [
          {
            id: "version",
            title: t("Version", "Version"),
            value:
              RESPONSIBLE_INVESTMENT_POLICY.version,
          },
          {
            id: "effective-date",
            title: t("Effective Date", "Date d'entrée en vigueur"),
            description: t(
              "January 1, 2027",
              "1er janvier 2027"
            ),
          },
          {
            id: "policy-owner",
            title: t("Policy Owner", "Responsable de la politique"),
            description:
              RESPONSIBLE_INVESTMENT_POLICY.owner[locale],
          },
          {
            id: "review-cycle",
            title: t("Review Cycle", "Cycle de révision"),
            description:
              RESPONSIBLE_INVESTMENT_POLICY.reviewCycle[locale],
          },
        ],
  
        layout: "cards",
        theme: "light",
  
        cta: readMore("governancePolicies"),
      },
  
      {
        id: "responsible-investment-promise",
  
        title: t(
          "Purpose with Capital. Growth with Sustainability. Performance with Impact.",
          "Finalité et capital. Croissance et durabilité. Performance et impact."
        ),
  
        paragraphs: [
          t(
            "Our ambition is to pursue investments founded on sound commercial principles while contributing, where appropriate, to stronger enterprises, productive assets, resilient communities and shared economic opportunity.",
            "Notre ambition est de rechercher des investissements reposant sur des principes commerciaux solides tout en contribuant, lorsque cela est pertinent, à des entreprises renforcées, des actifs productifs, des communautés résilientes et des opportunités économiques partagées."
          ),
        ],
  
        layout: "text",
        theme: "dark",
  
        cta: readMore("governance"),
      },
    ];
  
    return createPage(
      t(
        "Responsible Investment",
        "Investissement responsable"
      ),
  
      t(
        "Explore the responsible investment principles, ESG considerations, risk awareness, due diligence and stewardship framework of ELF–PROSPECTA–SAS.",
        "Découvrez les principes d'investissement responsable, les considérations ESG, la prise en compte des risques, la diligence raisonnable et le cadre de gestion responsable d'ELF–PROSPECTA–SAS."
      ),
  
      t(
        "Purpose. Discipline. Responsibility.",
        "Finalité. Discipline. Responsabilité."
      ),
  
      sections,
  
      [
        "investment",
        "investmentPhilosophy",
        "investmentLens",
        "governance",
        "governancePolicies",
        "riskManagement",
      ],
  
      [policySource],
  
      image(
        "/images/home/impact-investing.webp",
        "Illustrative productive investment and community development.",
        "Illustration d'investissements productifs et de développement communautaire."
      )
    );
  }
  