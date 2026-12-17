
import type { Locale } from "@/config/locales";
import type { RouteId } from "@/config/routes";

import type {
  PageContent,
  ContentSection,
} from "@/types/content";

/* =========================================================
   ELF-PROSPECTA-SAS
   Investor Relations and Investor FAQs

   Primary sources:
   - Investor Relations.docx
   - INVESTOR FAQs.docx
   ========================================================= */

export type InvestorRouteId =
  | "investorRelations"
  | "investorFaqs";

type Bilingual = readonly [string, string];

type CardDefinition = readonly [
  string,
  Bilingual,
  Bilingual
];

interface InvestorFAQ {
  number: number;
  question: Bilingual;
  answer: Bilingual;
}

interface FAQGroup {
  id: string;
  title: Bilingual;
  questions: readonly InvestorFAQ[];
}

/* =========================================================
   FIVE INVESTOR COMMITMENTS
   ========================================================= */

const INVESTOR_COMMITMENTS: readonly CardDefinition[] = [
  [
    "clear-perspectives",
    [
      "Clear Investment Perspectives",
      "Perspectives d'investissement claires",
    ],
    [
      "A transparent understanding of our investment philosophy, strategies, priorities and areas of opportunity.",
      "Une compréhension transparente de notre philosophie, de nos stratégies, de nos priorités et de nos domaines d'investissement.",
    ],
  ],
  [
    "responsible-stewardship",
    ["Responsible Stewardship", "Gestion responsable"],
    [
      "Disciplined management of capital, assets and investment structures, supported by appropriate governance and accountability.",
      "Gestion rigoureuse des capitaux, actifs et structures d'investissement, soutenue par une gouvernance et une responsabilité appropriées.",
    ],
  ],
  [
    "informed-engagement",
    ["Informed Engagement", "Dialogue éclairé"],
    [
      "Constructive and appropriately timed communication throughout the relevant investment lifecycle.",
      "Communication constructive et opportune tout au long du cycle d'investissement concerné.",
    ],
  ],
  [
    "performance-reporting",
    ["Performance & Reporting", "Performance et reporting"],
    [
      "Relevant information on investment performance, material developments, risks and outcomes, subject to applicable requirements.",
      "Informations pertinentes sur la performance des investissements, les évolutions importantes, les risques et les résultats, sous réserve des exigences applicables.",
    ],
  ],
  [
    "long-term-alignment",
    ["Long-Term Alignment", "Alignement à long terme"],
    [
      "A focus on sustainable value creation and enduring investment relationships rather than isolated short-term transactions.",
      "Une priorité accordée à la création de valeur durable et aux relations d'investissement pérennes plutôt qu'aux transactions ponctuelles à court terme.",
    ],
  ],
];

/* =========================================================
   FIVE INVESTOR ENGAGEMENT STAGES
   ========================================================= */

const INVESTOR_ENGAGEMENT: readonly CardDefinition[] = [
  [
    "understand",
    ["Understand", "Comprendre"],
    [
      "Understand investor objectives, areas of interest, risk considerations and investment horizon.",
      "Comprendre les objectifs, domaines d'intérêt, considérations de risque et horizon d'investissement.",
    ],
  ],
  [
    "align",
    ["Align", "Aligner"],
    [
      "Explore opportunities, structures and partnerships that may align investor interests with the opportunity.",
      "Explorer les opportunités, structures et partenariats susceptibles d'aligner les intérêts des investisseurs sur l'opportunité.",
    ],
  ],
  [
    "invest",
    ["Invest", "Investir"],
    [
      "Where an investment proceeds, deploy capital within agreed investment and governance arrangements.",
      "Lorsqu'un investissement se concrétise, déployer le capital conformément aux accords d'investissement et de gouvernance.",
    ],
  ],
  [
    "engage",
    ["Engage", "Collaborer"],
    [
      "Maintain appropriate communication, governance and monitoring throughout the investment lifecycle.",
      "Maintenir une communication, une gouvernance et un suivi appropriés tout au long du cycle d'investissement.",
    ],
  ],
  [
    "report",
    ["Report", "Rendre compte"],
    [
      "Communicate relevant performance, material developments, risks and outcomes under applicable reporting arrangements.",
      "Communiquer les performances, évolutions importantes, risques et résultats pertinents conformément aux modalités de reporting applicables.",
    ],
  ],
];

/* =========================================================
   POSSIBLE INVESTMENT STRUCTURES
   ========================================================= */

const INVESTMENT_STRUCTURES: readonly CardDefinition[] = [
  [
    "limited-partnerships",
    [
      "Limited Partnerships (LPs)",
      "Structures de type Limited Partnership (LP)",
    ],
    [
      "Investment arrangements through which eligible limited partners may participate under the management of a designated general partner or investment manager, subject to the applicable legal framework.",
      "Structures permettant à des investisseurs éligibles de participer en qualité de commanditaires, sous la gestion d'un associé commandité ou d'un gestionnaire d'investissement désigné, sous réserve du cadre juridique applicable.",
    ],
  ],
  [
    "special-purpose-vehicles",
    [
      "Special Purpose Vehicles (SPVs)",
      "Véhicules à vocation spécifique (SPV)",
    ],
    [
      "Dedicated entities that may be established around specific projects, assets or investments, with defined ownership, governance and risk allocation.",
      "Entités dédiées pouvant être constituées autour de projets, actifs ou investissements spécifiques, avec une propriété, une gouvernance et une répartition des risques définies.",
    ],
  ],
  [
    "segregated-investment-vehicles",
    [
      "Segregated Investment Vehicles (SIVs)",
      "Véhicules d'investissement distincts (SIV)",
    ],
    [
      "Purpose-built arrangements for pooling or deploying capital into defined investment themes, assets or opportunities, where appropriate.",
      "Structures dédiées permettant de regrouper ou de déployer des capitaux dans des thèmes, actifs ou opportunités d'investissement définis, lorsque cela est approprié.",
    ],
  ],
  [
    "joint-ventures",
    [
      "Joint Ventures & Co-Investment",
      "Coentreprises et co-investissement",
    ],
    [
      "Arrangements through which aligned investors and strategic partners may jointly participate in selected opportunities.",
      "Structures permettant à des investisseurs et partenaires stratégiques partageant les mêmes objectifs de participer conjointement à des opportunités sélectionnées.",
    ],
  ],
  [
    "project-based-structures",
    [
      "Project & Asset-Based Structures",
      "Structures fondées sur des projets et des actifs",
    ],
    [
      "Investment arrangements designed around specific real estate, infrastructure, enterprises or other productive assets.",
      "Structures d'investissement conçues autour de projets immobiliers, d'infrastructures, d'entreprises ou d'autres actifs productifs.",
    ],
  ],
];

/* =========================================================
   COMPLETE INVESTOR FAQ COLLECTION
   26 questions from the original client document.
   ========================================================= */

export const INVESTOR_FAQ_GROUPS: readonly FAQGroup[] = [
  {
    id: "about-elf-prospecta",

    title: [
      "About ELF–PROSPECTA–SAS",
      "À propos d'ELF–PROSPECTA–SAS",
    ],

    questions: [
      {
        number: 1,

        question: [
          "Who is ELF–PROSPECTA–SAS?",
          "Qui est ELF–PROSPECTA–SAS ?",
        ],

        answer: [
          "ELF–PROSPECTA–SAS is an investment holding, asset management and strategic advisory company focused on identifying opportunities, managing strategic assets, strengthening enterprises and creating sustainable long-term value.",
          "ELF–PROSPECTA–SAS est une société holding d'investissement, de gestion d'actifs et de conseil stratégique axée sur l'identification des opportunités, la gestion des actifs stratégiques, le renforcement des entreprises et la création de valeur durable à long terme.",
        ],
      },
      {
        number: 2,

        question: [
          "What is your investment philosophy?",
          "Quelle est votre philosophie d'investissement ?",
        ],

        answer: [
          "We invest with purpose, discipline and a long-term perspective. We consider the problem being addressed, market demand, commercial viability, scalability, value-creation potential and the relationship between financial performance and productive impact.",
          "Nous investissons avec détermination, rigueur et une perspective à long terme. Nous examinons le problème traité, la demande du marché, la viabilité commerciale, le potentiel de croissance, la création de valeur et la relation entre performance financière et impact productif.",
        ],
      },
      {
        number: 3,

        question: [
          "What types of opportunities do you pursue?",
          "Quels types d'opportunités recherchez-vous ?",
        ],

        answer: [
          "Potential opportunities include real estate, housing, infrastructure, hospitality, tourism, energy, agriculture, natural assets, technology, industrial and commercial enterprises, healthcare, education, strategic holdings and sustainable development initiatives.",
          "Les opportunités potentielles comprennent l'immobilier, le logement, les infrastructures, l'hôtellerie, le tourisme, l'énergie, l'agriculture, les actifs naturels, la technologie, les entreprises industrielles et commerciales, la santé, l'éducation, les participations stratégiques et les initiatives de développement durable.",
        ],
      },
      {
        number: 4,

        question: [
          "What investment approaches do you use?",
          "Quelles approches d'investissement utilisez-vous ?",
        ],

        answer: [
          "Depending on the opportunity, we may consider direct investment, active ownership, asset management, co-investment, joint ventures, strategic partnerships, thematic investment, impact-oriented investment and project-based structures. The structure follows the opportunity.",
          "Selon l'opportunité, nous pouvons envisager l'investissement direct, la gestion active des participations, la gestion d'actifs, le co-investissement, les coentreprises, les partenariats stratégiques, l'investissement thématique, l'investissement à impact et les structures fondées sur des projets. La structure dépend de l'opportunité.",
        ],
      },
    ],
  },

  {
    id: "investment-opportunities",

    title: [
      "Investment Opportunities",
      "Opportunités d'investissement",
    ],

    questions: [
      {
        number: 5,

        question: [
          "What makes an opportunity attractive to ELF–PROSPECTA–SAS?",
          "Qu'est-ce qui rend une opportunité attractive pour ELF–PROSPECTA–SAS ?",
        ],

        answer: [
          "We consider identifiable demand, credible solutions, commercial viability, market fundamentals, capable management, competitive positioning, understood risks, governance, scalability and clear pathways to sustainable financial and economic value.",
          "Nous examinons la demande identifiable, les solutions crédibles, la viabilité commerciale, les fondamentaux du marché, la compétence de la direction, le positionnement concurrentiel, les risques compris, la gouvernance, le potentiel de croissance et les trajectoires claires vers une valeur financière et économique durable.",
        ],
      },
      {
        number: 6,

        question: [
          "How do you evaluate investment opportunities?",
          "Comment évaluez-vous les opportunités d'investissement ?",
        ],

        answer: [
          "Our investment lens considers the problem, solution, market, financials, enterprise or asset quality, management, risk, governance and ESG, development potential, value creation and impact. We assess opportunities holistically rather than relying on one financial metric.",
          "Notre grille d'analyse examine le problème, la solution, le marché, les finances, la qualité de l'entreprise ou de l'actif, la direction, les risques, la gouvernance et les critères ESG, le potentiel de développement, la création de valeur et l'impact. Nous évaluons les opportunités globalement plutôt que de nous appuyer sur un seul indicateur financier.",
        ],
      },
      {
        number: 7,

        question: [
          "Do you focus only on financial returns?",
          "Vous concentrez-vous uniquement sur les rendements financiers ?",
        ],

        answer: [
          "Financial performance is fundamental. We also consider material factors such as resilience, governance, sustainability, productive capacity, economic contribution and stakeholder outcomes. Our objective is sustainable value where financial performance and productive impact can reinforce each other.",
          "La performance financière est fondamentale. Nous considérons également les facteurs significatifs tels que la résilience, la gouvernance, la durabilité, les capacités productives, la contribution économique et les résultats pour les parties prenantes. Notre objectif est une valeur durable où performance financière et impact productif peuvent se renforcer mutuellement.",
        ],
      },
      {
        number: 8,

        question: [
          "How do you create value after investing?",
          "Comment créez-vous de la valeur après avoir investi ?",
        ],

        answer: [
          "Where appropriate, we may contribute strategic direction, operational expertise, governance strengthening, financial discipline, asset development, market access, partnerships and technology. Our approach follows an eight-stage pathway: Identify, Assess, Structure, Invest, Engage, Measure, Optimize and Realize.",
          "Lorsque cela est approprié, nous pouvons apporter une orientation stratégique, une expertise opérationnelle, un renforcement de la gouvernance, une discipline financière, le développement d'actifs, l'accès aux marchés, des partenariats et des technologies. Notre approche suit huit étapes : identifier, évaluer, structurer, investir, accompagner, mesurer, optimiser et réaliser.",
        ],
      },
    ],
  },

  {
    id: "investment-structures",

    title: [
      "Investment Structures",
      "Structures d'investissement",
    ],

    questions: [
      {
        number: 9,

        question: [
          "What investment structures may be used?",
          "Quelles structures d'investissement peuvent être utilisées ?",
        ],

        answer: [
          "Possible structures include direct investments, holding companies, special purpose vehicles, limited partnerships, funds or investment vehicles, joint ventures, co-investment arrangements, project-based structures and strategic partnerships. The appropriate structure depends on the opportunity, governance needs, capital requirements, risks and applicable law.",
          "Les structures possibles comprennent les investissements directs, sociétés holdings, véhicules à vocation spécifique, structures de type limited partnership, fonds ou véhicules d'investissement, coentreprises, dispositifs de co-investissement, structures fondées sur des projets et partenariats stratégiques. La structure appropriée dépend de l'opportunité, des besoins de gouvernance, des besoins en capitaux, des risques et du droit applicable.",
        ],
      },
      {
        number: 10,

        question: [
          "Can investors participate as Limited Partners?",
          "Les investisseurs peuvent-ils participer en tant que Limited Partners ?",
        ],

        answer: [
          "Where an appropriate limited partnership or comparable investment vehicle is established, eligible investors may participate subject to governing agreements, offering terms, eligibility requirements and applicable law. Participation is specific to each opportunity and structure.",
          "Lorsqu'une structure de type limited partnership ou un véhicule comparable est constitué, les investisseurs éligibles peuvent participer sous réserve des accords constitutifs, conditions de l'offre, critères d'éligibilité et lois applicables. La participation dépend de chaque opportunité et structure.",
        ],
      },
      {
        number: 11,

        question: [
          "Do you invest directly or through partnerships?",
          "Investissez-vous directement ou par le biais de partenariats ?",
        ],

        answer: [
          "Both approaches may be considered. We may invest directly, through subsidiaries or investment vehicles, or alongside co-investors, operators, developers and other capital providers. The approach depends on strategic objectives, capital needs, risk allocation and governance.",
          "Les deux approches peuvent être envisagées. Nous pouvons investir directement, par des filiales ou véhicules d'investissement, ou aux côtés de co-investisseurs, opérateurs, promoteurs et autres fournisseurs de capitaux. L'approche dépend des objectifs stratégiques, des besoins en capitaux, de la répartition des risques et de la gouvernance.",
        ],
      },
      {
        number: 12,

        question: [
          "Can investors co-invest alongside ELF–PROSPECTA–SAS?",
          "Les investisseurs peuvent-ils co-investir aux côtés d'ELF–PROSPECTA–SAS ?",
        ],

        answer: [
          "Where appropriate, we may consider co-investment arrangements with investors and strategic partners whose capital, expertise, assets, technology, networks or market access strengthen an opportunity. Such arrangements remain subject to assessment, approvals and applicable requirements.",
          "Lorsque cela est approprié, nous pouvons envisager des accords de co-investissement avec des investisseurs et partenaires stratégiques dont les capitaux, l'expertise, les actifs, la technologie, les réseaux ou l'accès aux marchés renforcent une opportunité. Ces accords restent soumis à une évaluation, aux approbations et aux exigences applicables.",
        ],
      },
    ],
  },

  {
    id: "governance-and-risk",

    title: [
      "Governance, Risk & Responsible Investment",
      "Gouvernance, risques et investissement responsable",
    ],

    questions: [
      {
        number: 13,

        question: [
          "How do you manage investment risk?",
          "Comment gérez-vous les risques d'investissement ?",
        ],

        answer: [
          "We seek to identify, assess, price, mitigate, monitor and manage material risks throughout the investment lifecycle. These may include financial, market, operational, regulatory, governance, technology, ESG, geopolitical, reputational and execution risks. Risk cannot be eliminated entirely.",
          "Nous cherchons à identifier, évaluer, chiffrer, atténuer, surveiller et gérer les risques significatifs tout au long du cycle d'investissement. Ceux-ci peuvent inclure des risques financiers, commerciaux, opérationnels, réglementaires, de gouvernance, technologiques, ESG, géopolitiques, de réputation et d'exécution. Les risques ne peuvent être totalement éliminés.",
        ],
      },
      {
        number: 14,

        question: [
          "How important is governance to investment decisions?",
          "Quelle est l'importance de la gouvernance dans les décisions d'investissement ?",
        ],

        answer: [
          "Governance is fundamental to sustainable value creation. We consider leadership quality, accountability, transparency, decision-making, internal controls, compliance, ethical conduct and alignment of interests.",
          "La gouvernance est fondamentale pour la création de valeur durable. Nous considérons la qualité du leadership, la responsabilité, la transparence, la prise de décision, les contrôles internes, la conformité, la conduite éthique et l'alignement des intérêts.",
        ],
      },
      {
        number: 15,

        question: [
          "How do you incorporate ESG and responsible investment?",
          "Comment intégrez-vous les critères ESG et l'investissement responsable ?",
        ],

        answer: [
          "Relevant environmental, social and governance considerations are incorporated alongside financial and commercial analysis, according to the nature and materiality of each opportunity. ESG helps inform our understanding of risk, resilience, opportunity and long-term value.",
          "Les considérations environnementales, sociales et de gouvernance pertinentes sont intégrées à l'analyse financière et commerciale selon la nature et l'importance de chaque opportunité. Les critères ESG contribuent à notre compréhension des risques, de la résilience, des opportunités et de la valeur à long terme.",
        ],
      },
      {
        number: 16,

        question: [
          "How do you protect investor interests?",
          "Comment protégez-vous les intérêts des investisseurs ?",
        ],

        answer: [
          "Appropriate protections may include due diligence, governance arrangements, contractual safeguards, risk controls, reporting and information rights, oversight and performance monitoring. Specific protections depend on the investment structure, governing documents, investor status and applicable jurisdiction.",
          "Les protections appropriées peuvent inclure la diligence raisonnable, les dispositifs de gouvernance, les garanties contractuelles, les contrôles des risques, les droits à l'information, la supervision et le suivi des performances. Les protections spécifiques dépendent de la structure d'investissement, des documents contractuels, du statut de l'investisseur et de la juridiction applicable.",
        ],
      },
      {
        number: 17,

        question: [
          "Does ELF–PROSPECTA–SAS guarantee investment returns?",
          "ELF–PROSPECTA–SAS garantit-elle les rendements des investissements ?",
        ],

        answer: [
          "No. Investments involve risk, including the possible loss of invested capital. This website provides no guarantee of returns. Any specific contractual protections would depend on a legally binding agreement. Our objective is to pursue sustainable risk-adjusted outcomes through disciplined investment and responsible stewardship.",
          "Non. Les investissements comportent des risques, notamment la perte possible du capital investi. Ce site ne fournit aucune garantie de rendement. Toute protection contractuelle spécifique dépendrait d'un accord juridiquement contraignant. Notre objectif est de rechercher des résultats durables ajustés au risque grâce à un investissement rigoureux et une gestion responsable.",
        ],
      },
    ],
  },

  {
    id: "investor-engagement",

    title: [
      "Investor & Strategic Partner Engagement",
      "Relations avec les investisseurs et partenaires stratégiques",
    ],

    questions: [
      {
        number: 18,

        question: [
          "Who can invest or partner with ELF–PROSPECTA–SAS?",
          "Qui peut investir ou collaborer avec ELF–PROSPECTA–SAS ?",
        ],

        answer: [
          "Depending on the opportunity and applicable requirements, we may engage with private investors, family offices, institutions, businesses, entrepreneurs, strategic partners, developers, operators, project sponsors, asset owners and other eligible capital providers.",
          "Selon l'opportunité et les exigences applicables, nous pouvons collaborer avec des investisseurs privés, family offices, institutions, entreprises, entrepreneurs, partenaires stratégiques, promoteurs, opérateurs, porteurs de projets, propriétaires d'actifs et autres fournisseurs de capitaux éligibles.",
        ],
      },
      {
        number: 19,

        question: [
          "Can businesses, entrepreneurs or project owners present opportunities?",
          "Les entreprises, entrepreneurs ou porteurs de projets peuvent-ils présenter des opportunités ?",
        ],

        answer: [
          "Yes. We welcome credible opportunities supported by an identifiable market need, a compelling proposition, capable management, commercial potential, supporting information and a realistic implementation plan. Submission does not guarantee investment or financing.",
          "Oui. Nous encourageons les opportunités crédibles reposant sur un besoin de marché identifiable, une proposition convaincante, une direction compétente, un potentiel commercial, des informations justificatives et un plan de mise en œuvre réaliste. La soumission ne garantit ni investissement ni financement.",
        ],
      },
      {
        number: 20,

        question: [
          "What do you look for in an investment partner?",
          "Que recherchez-vous chez un partenaire d'investissement ?",
        ],

        answer: [
          "We value integrity, strategic alignment, competence, transparency, execution capability, accountability, long-term commitment and responsible value creation.",
          "Nous valorisons l'intégrité, l'alignement stratégique, la compétence, la transparence, la capacité d'exécution, la responsabilité, l'engagement à long terme et la création de valeur responsable.",
        ],
      },
      {
        number: 21,

        question: [
          "How can I invest or explore a partnership?",
          "Comment puis-je investir ou explorer un partenariat ?",
        ],

        answer: [
          "Use our Contact or Submit an Opportunity page to initiate a discussion. Provide a concise description of your objectives, opportunity, market, capital requirements and potential contribution. Further engagement remains subject to appropriate assessment, eligibility and applicable requirements.",
          "Utilisez notre page Contact ou Soumettre une opportunité pour engager une discussion. Fournissez une description concise de vos objectifs, de l'opportunité, du marché, des besoins en capitaux et de votre contribution potentielle. Tout engagement complémentaire reste soumis à une évaluation appropriée, à l'éligibilité et aux exigences applicables.",
        ],
      },
    ],
  },

  {
    id: "investor-eligibility",

    title: [
      "Investor Eligibility & Suitability",
      "Éligibilité et adéquation des investisseurs",
    ],

    questions: [
      {
        number: 22,

        question: [
          "Who is eligible to invest with ELF–PROSPECTA–SAS?",
          "Qui est éligible pour investir avec ELF–PROSPECTA–SAS ?",
        ],

        answer: [
          "Eligibility depends on the opportunity, investment structure, investor profile, jurisdiction and applicable legal and regulatory requirements. Potential participants may include eligible individuals, family offices, institutions, professional investors, funds, corporate partners and qualified co-investors. Eligibility does not automatically establish suitability.",
          "L'éligibilité dépend de l'opportunité, de la structure d'investissement, du profil de l'investisseur, de la juridiction et des exigences légales et réglementaires applicables. Les participants potentiels peuvent inclure des particuliers éligibles, family offices, institutions, investisseurs professionnels, fonds, partenaires commerciaux et co-investisseurs qualifiés. L'éligibilité n'établit pas automatiquement l'adéquation.",
        ],
      },
      {
        number: 23,

        question: [
          "How do you determine investor eligibility?",
          "Comment déterminez-vous l'éligibilité des investisseurs ?",
        ],

        answer: [
          "Relevant considerations may include legal eligibility, investor classification, jurisdiction, identity, beneficial ownership, source and legitimacy of funds, compliance information, minimum investment requirements where applicable and the terms of the relevant investment structure.",
          "Les considérations pertinentes peuvent inclure l'éligibilité juridique, la classification de l'investisseur, la juridiction, l'identité, les bénéficiaires effectifs, l'origine et la légitimité des fonds, les informations de conformité, les seuils d'investissement éventuellement applicables et les conditions de la structure concernée.",
        ],
      },
      {
        number: 24,

        question: [
          "What does investment suitability mean?",
          "Que signifie l'adéquation d'un investissement ?",
        ],

        answer: [
          "Suitability concerns whether an investment is appropriate for an investor's circumstances, objectives and ability to bear risk. Relevant considerations may include investment horizon, financial capacity, liquidity needs, risk tolerance, experience, understanding, return objectives and portfolio concentration. An attractive opportunity may not be suitable for every investor.",
          "L'adéquation concerne la pertinence d'un investissement au regard de la situation, des objectifs et de la capacité de l'investisseur à supporter les risques. Les considérations pertinentes peuvent inclure l'horizon d'investissement, la capacité financière, les besoins de liquidité, la tolérance au risque, l'expérience, la compréhension, les objectifs de rendement et la concentration du portefeuille. Une opportunité attractive peut ne pas convenir à tous les investisseurs.",
        ],
      },
    ],
  },

  {
    id: "before-investing",

    title: [
      "Before You Invest",
      "Avant d'investir",
    ],

    questions: [
      {
        number: 25,

        question: [
          "What information should investors expect?",
          "Quelles informations les investisseurs doivent-ils attendre ?",
        ],

        answer: [
          "Depending on the opportunity, investors may receive information about the investment thesis, market, structure, eligibility, capital requirements, use of funds, financial considerations, risks, governance, value-creation strategy, performance expectations and relevant ESG or impact considerations. Investors should review the governing documents and obtain independent professional, legal, tax and financial advice where appropriate.",
          "Selon l'opportunité, les investisseurs peuvent recevoir des informations sur la thèse d'investissement, le marché, la structure, l'éligibilité, les besoins en capitaux, l'utilisation des fonds, les considérations financières, les risques, la gouvernance, la stratégie de création de valeur, les attentes de performance et les considérations ESG ou d'impact pertinentes. Les investisseurs doivent examiner les documents contractuels et obtenir, lorsque cela est approprié, des conseils professionnels, juridiques, fiscaux et financiers indépendants.",
        ],
      },
    ],
  },

  {
    id: "why-elf-prospecta",

    title: [
      "Why ELF–PROSPECTA–SAS?",
      "Pourquoi ELF–PROSPECTA–SAS ?",
    ],

    questions: [
      {
        number: 26,

        question: [
          "What distinguishes ELF–PROSPECTA–SAS?",
          "Qu'est-ce qui distingue ELF–PROSPECTA–SAS ?",
        ],

        answer: [
          "We seek to make capital more productive by combining it with insight, capabilities, assets, markets, governance, partnerships and execution. We look beyond the immediate characteristics of an opportunity to understand what it could become through better strategy, stronger capabilities, appropriate capital and effective execution.",
          "Nous cherchons à rendre le capital plus productif en l'associant aux connaissances, capacités, actifs, marchés, gouvernance, partenariats et exécution. Nous allons au-delà des caractéristiques immédiates d'une opportunité pour comprendre ce qu'elle pourrait devenir grâce à une meilleure stratégie, des capacités renforcées, des capitaux appropriés et une exécution efficace.",
        ],
      },
    ],
  },
];

/* =========================================================
   BILINGUAL PAGE BUILDER
   ========================================================= */

export function buildInvestorContent(
  routeId: InvestorRouteId,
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

  function readMore(destination: RouteId) {
    return {
      primary: {
        routeId: destination,
        label: t("Discover More", "En savoir plus"),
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
    keywords: readonly Bilingual[],
    searchTerms?: string[]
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
          src: "/images/home/asset-management.webp",

          alt: t(
            "Illustrative professional investment and asset management environment.",
            "Illustration d'un environnement professionnel d'investissement et de gestion d'actifs."
          ),

          aspect: "landscape",
          position: "center",
        },
      },

      sections,
      relatedPages,
      sourceReferences,

      searchTerms:
        searchTerms ?? translate(keywords),

      searchable: true,
      aiAccessible: true,
    };
  }

  function investmentNotice(): ContentSection {
    return {
      id: "important-investment-information",

      title: t(
        "Important Investment Information",
        "Informations importantes sur les investissements"
      ),

      paragraphs: translate([
        [
          "This website is provided for informational purposes only. It does not constitute an offer of securities, investment advice or a commitment to accept or deploy capital.",
          "Ce site est fourni à titre informatif uniquement. Il ne constitue ni une offre de titres, ni un conseil en investissement, ni un engagement d'accepter ou de déployer des capitaux.",
        ],
        [
          "Potential investments remain subject to assessment, due diligence, investor eligibility, applicable legal and regulatory requirements, appropriate approvals and definitive agreements.",
          "Les investissements potentiels restent soumis à une évaluation, à la diligence raisonnable, à l'éligibilité des investisseurs, aux exigences légales et réglementaires applicables, aux approbations appropriées et aux accords définitifs.",
        ],
        [
          "Investment returns are not guaranteed by this website. Investors should independently assess relevant opportunities and seek professional advice where appropriate.",
          "Les rendements des investissements ne sont pas garantis par ce site. Les investisseurs doivent évaluer les opportunités de manière indépendante et solliciter des conseils professionnels lorsque cela est approprié.",
        ],
      ]),

      layout: "text",
      theme: "soft",

      cta: readMore("investmentDisclaimer"),
    };
  }

  function investorCTA(): ContentSection {
    return {
      id: "engage-with-investor-relations",

      title: t(
        "Let's Explore Opportunities Together.",
        "Explorons ensemble les opportunités."
      ),

      paragraphs: [
        t(
          "Whether you bring investment capital, an enterprise, a development project, a strategic asset or a potential partnership, we welcome an initial conversation about commercially credible and responsible opportunities.",
          "Que vous apportiez des capitaux, une entreprise, un projet de développement, un actif stratégique ou un partenariat potentiel, nous encourageons une première discussion sur des opportunités commercialement crédibles et responsables."
        ),
      ],

      layout: "cta",
      theme: "dark",

      cta: {
        primary: {
          routeId: "contact",

          label: t(
            "Contact Investor Relations",
            "Contacter les relations investisseurs"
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

  /* =======================================================
     PAGE 01 — INVESTOR RELATIONS
     ======================================================= */

  if (routeId === "investorRelations") {
    const sections: ContentSection[] = [
      textSection(
        "investor-relations-overview",
        [
          "Building Trust. Aligning Interests. Creating Long-Term Value.",
          "Construire la confiance. Aligner les intérêts. Créer une valeur à long terme.",
        ],
        [
          [
            "At ELF–PROSPECTA–SAS, we believe strong investor relationships are built on trust, transparency, accountability and shared value creation.",
            "Chez ELF–PROSPECTA–SAS, nous croyons que des relations solides avec les investisseurs reposent sur la confiance, la transparence, la responsabilité et la création de valeur partagée.",
          ],
          [
            "Our approach is grounded in clear communication and long-term alignment between investor interests, investment strategy and value-creation objectives.",
            "Notre approche repose sur une communication claire et un alignement à long terme entre les intérêts des investisseurs, la stratégie d'investissement et les objectifs de création de valeur.",
          ],
        ]
      ),

      {
        id: "investor-perspectives",

        title: t(
          "Understanding Our Investment Approach",
          "Comprendre notre approche d'investissement"
        ),

        items: cards([
          [
            "strategy",
            ["Strategy & Investment Approach", "Stratégie et approche d'investissement"],
            [
              "How we identify, evaluate and pursue opportunities.",
              "Comment nous identifions, évaluons et poursuivons les opportunités.",
            ],
          ],
          [
            "opportunity",
            ["Opportunities & Value Creation", "Opportunités et création de valeur"],
            [
              "Where we see potential and how we seek to create sustainable value.",
              "Où nous identifions le potentiel et comment nous cherchons à créer une valeur durable.",
            ],
          ],
          [
            "governance",
            ["Governance & Risk", "Gouvernance et risques"],
            [
              "The frameworks supporting responsible investment decisions.",
              "Les cadres soutenant les décisions d'investissement responsables.",
            ],
          ],
          [
            "performance",
            ["Performance & Accountability", "Performance et responsabilité"],
            [
              "Disciplined execution, transparent communication and responsible stewardship.",
              "Exécution rigoureuse, communication transparente et gestion responsable.",
            ],
          ],
          [
            "impact",
            ["Impact & Sustainability", "Impact et durabilité"],
            [
              "Connecting productive investment with economic development and resilience.",
              "Relier l'investissement productif au développement économique et à la résilience.",
            ],
          ],
        ]),

        layout: "cards",
        theme: "soft",

        cta: readMore("investment"),
      },

      {
        id: "building-investor-partnerships",

        title: t(
          "Building the Right Partnerships",
          "Construire les bons partenariats"
        ),

        paragraphs: [
          t(
            "Successful investing requires more than capital. We seek long-term relationships founded on aligned interests, responsible stewardship and enduring value creation.",
            "Un investissement réussi nécessite plus que des capitaux. Nous recherchons des relations à long terme fondées sur des intérêts alignés, une gestion responsable et une création de valeur durable."
          ),
        ],

        bullets: translate([
          ["Capital expectations", "Attentes en matière de capital"],
          ["Investment objectives", "Objectifs d'investissement"],
          ["Investment horizon", "Horizon d'investissement"],
          ["Risk perspectives", "Perspectives de risque"],
          ["Value-creation objectives", "Objectifs de création de valeur"],
        ]),

        layout: "text",
        theme: "light",

        cta: readMore("partnerships"),
      },

      {
        id: "investor-commitments",

        title: t(
          "Our Five Investor Commitments",
          "Nos cinq engagements envers les investisseurs"
        ),

        items: cards(
          INVESTOR_COMMITMENTS,
          true
        ),

        layout: "cards",
        theme: "dark",
      },

      {
        id: "investor-engagement-framework",

        title: t(
          "How We Engage with Investors",
          "Comment nous collaborons avec les investisseurs"
        ),

        items: cards(
          INVESTOR_ENGAGEMENT,
          true
        ),

        layout: "cards",
        theme: "light",
      },

      {
        id: "potential-investment-structures",

        eyebrow: t(
          "Flexible Structures. Aligned Interests.",
          "Structures flexibles. Intérêts alignés."
        ),

        title: t(
          "Investment Structures",
          "Structures d'investissement"
        ),

        introduction: t(
          "Depending on the opportunity, investor requirements and applicable frameworks, we may consider the following structures.",
          "Selon l'opportunité, les exigences des investisseurs et les cadres applicables, nous pouvons envisager les structures suivantes."
        ),

        items: cards(
          INVESTMENT_STRUCTURES,
          true
        ),

        paragraphs: [
          t(
            "These are potential investment arrangements. Their inclusion does not indicate that a particular vehicle has been established, authorized or opened for investment.",
            "Il s'agit de structures d'investissement potentielles. Leur inclusion n'indique pas qu'un véhicule particulier a été constitué, autorisé ou ouvert à l'investissement."
          ),
        ],

        layout: "cards",
        theme: "soft",
      },

      {
        id: "what-investors-can-expect",

        title: t(
          "What Investors Can Expect from Us",
          "Ce que les investisseurs peuvent attendre de nous"
        ),

        items: [
          {
            id: "investment-strategy",
            title: t("Investment Strategy", "Stratégie d'investissement"),
            description: t(
              "Where and why we invest.",
              "Où et pourquoi nous investissons."
            ),
            link: {
              routeId: "investment",
              label: t("Explore Strategy", "Découvrir la stratégie"),
            },
          },
          {
            id: "investment-criteria",
            title: t("Investment Criteria", "Critères d'investissement"),
            description: t(
              "How opportunities are identified and assessed.",
              "Comment les opportunités sont identifiées et évaluées."
            ),
            link: {
              routeId: "investmentCriteria",
              label: t("Explore Criteria", "Découvrir les critères"),
            },
          },
          {
            id: "governance",
            title: t("Governance", "Gouvernance"),
            description: t(
              "Oversight of decisions, capital and assets.",
              "Supervision des décisions, des capitaux et des actifs."
            ),
            link: {
              routeId: "governance",
              label: t("Explore Governance", "Découvrir la gouvernance"),
            },
          },
          {
            id: "risk-management",
            title: t("Risk Management", "Gestion des risques"),
            description: t(
              "Understanding and managing material risks.",
              "Comprendre et gérer les risques significatifs."
            ),
            link: {
              routeId: "riskManagement",
              label: t("Explore Risk Framework", "Découvrir le cadre de gestion des risques"),
            },
          },
          {
            id: "responsible-investment",
            title: t("Responsible Investment", "Investissement responsable"),
            description: t(
              "Integrating relevant ESG and sustainability considerations.",
              "Intégrer les considérations ESG et de durabilité pertinentes."
            ),
            link: {
              routeId: "responsibleInvestment",
              label: t("Explore Approach", "Découvrir l'approche"),
            },
          },
          {
            id: "value-creation",
            title: t("Value Creation", "Création de valeur"),
            description: t(
              "Strengthening enterprises, assets and performance.",
              "Renforcer les entreprises, les actifs et les performances."
            ),
            link: {
              routeId: "valueCreation",
              label: t("Explore Value Creation", "Découvrir la création de valeur"),
            },
          },
          {
            id: "measurement",
            title: t("Measurement & Reporting", "Mesure et reporting"),
            description: t(
              "Monitoring relevant financial, operational and impact outcomes.",
              "Suivre les résultats financiers, opérationnels et d'impact pertinents."
            ),
            link: {
              routeId: "valueAndImpact",
              label: t("Explore Outcomes", "Découvrir les résultats attendus"),
            },
          },
        ],

        layout: "cards",
        theme: "light",
      },

      {
        id: "investor-information-reporting",

        title: t(
          "Investor Information & Reporting",
          "Information et reporting aux investisseurs"
        ),

        introduction: t(
          "Depending on the investment and agreed reporting arrangements, relevant investor communications may include:",
          "Selon l'investissement et les modalités de reporting convenues, les communications pertinentes peuvent inclure :"
        ),

        items: cards([
          [
            "performance",
            ["Investment Performance", "Performance des investissements"],
            ["Relevant investment and performance updates.", "Informations pertinentes sur les investissements et leurs performances."],
          ],
          [
            "financial",
            ["Financial Information", "Informations financières"],
            ["Appropriate financial information and developments.", "Informations et évolutions financières appropriées."],
          ],
          [
            "portfolio",
            ["Portfolio & Asset Updates", "Actualités des portefeuilles et actifs"],
            ["Relevant enterprise, asset and portfolio developments.", "Évolutions pertinentes des entreprises, actifs et portefeuilles."],
          ],
          [
            "material-risks",
            ["Material Developments & Risks", "Évolutions et risques significatifs"],
            ["Significant changes and material risk information.", "Changements importants et informations sur les risques significatifs."],
          ],
          [
            "governance",
            ["Governance & Oversight", "Gouvernance et supervision"],
            ["Relevant governance and oversight information.", "Informations pertinentes sur la gouvernance et la supervision."],
          ],
          [
            "esg-impact",
            ["ESG & Impact Indicators", "Indicateurs ESG et d'impact"],
            ["Relevant sustainability and impact information.", "Informations pertinentes sur la durabilité et l'impact."],
          ],
          [
            "strategy",
            ["Strategic & Operational Developments", "Évolutions stratégiques et opérationnelles"],
            ["Updates concerning relevant strategic and operational activities.", "Informations concernant les activités stratégiques et opérationnelles pertinentes."],
          ],
          [
            "distributions",
            ["Distributions & Realizations", "Distributions et réalisations"],
            ["Relevant distribution or realization information, where applicable.", "Informations pertinentes sur les distributions ou réalisations, le cas échéant."],
          ],
        ]),

        paragraphs: [
          t(
            "Reporting arrangements depend on the nature of each investment, its governing documents and applicable requirements. Commercially sensitive and confidential information must be appropriately protected.",
            "Les modalités de reporting dépendent de la nature de chaque investissement, de ses documents contractuels et des exigences applicables. Les informations commercialement sensibles et confidentielles doivent être protégées de manière appropriée."
          ),
        ],

        layout: "cards",
        theme: "soft",
      },

      {
        id: "potential-capital-partners",

        title: t(
          "Who We Seek to Partner With",
          "Avec qui nous souhaitons collaborer"
        ),

        bullets: translate([
          ["Private investors", "Investisseurs privés"],
          ["Institutional investors", "Investisseurs institutionnels"],
          ["Impact investors", "Investisseurs à impact"],
          ["Strategic investors", "Investisseurs stratégiques"],
          ["Family offices", "Family offices"],
          ["Development-oriented capital providers", "Fournisseurs de capitaux orientés vers le développement"],
          ["Corporate partners", "Partenaires commerciaux"],
          ["Other qualified investment partners", "Autres partenaires d'investissement qualifiés"],
        ]),

        paragraphs: [
          t(
            "Potential relationships remain subject to investor eligibility, suitability, the nature of the opportunity and applicable requirements.",
            "Les relations potentielles restent soumises à l'éligibilité et à l'adéquation des investisseurs, à la nature de l'opportunité et aux exigences applicables."
          ),
        ],

        layout: "text",
        theme: "light",

        cta: readMore("whoWeServe"),
      },

      {
        id: "prepare-investor-enquiry",

        title: t(
          "Preparing for an Investor Conversation",
          "Préparer un échange avec les investisseurs"
        ),

        bullets: translate([
          ["Investment interests", "Intérêts d'investissement"],
          ["Preferred sectors", "Secteurs privilégiés"],
          ["Geographical focus", "Zone géographique privilégiée"],
          ["Investment horizon", "Horizon d'investissement"],
          ["Partnership objectives", "Objectifs de partenariat"],
        ]),

        paragraphs: [
          t(
            "An initial enquiry should contain only appropriate non-confidential information. Sensitive identity and financial documentation should not be submitted through the general website form.",
            "Une demande initiale doit uniquement contenir des informations non confidentielles appropriées. Les documents d'identité et financiers sensibles ne doivent pas être transmis par le formulaire général du site."
          ),
        ],

        layout: "text",
        theme: "soft",
      },

      {
        id: "investor-faqs",

        title: t(
          "Clarity Before Commitment. Confidence Through Transparency.",
          "Clarté avant l'engagement. Confiance grâce à la transparence."
        ),

        paragraphs: [
          t(
            "Explore answers to 26 frequently asked questions about our investment philosophy, opportunities, governance, investment structures, investor eligibility and strategic partnerships.",
            "Découvrez les réponses à 26 questions fréquemment posées sur notre philosophie d'investissement, nos opportunités, la gouvernance, les structures d'investissement, l'éligibilité des investisseurs et les partenariats stratégiques."
          ),
        ],

        layout: "text",
        theme: "light",

        cta: {
          primary: {
            routeId: "investorFaqs",

            label: t(
              "Read Investor FAQs",
              "Consulter la FAQ investisseurs"
            ),
          },

          secondary: {
            routeId: "resources",

            label: t(
              "Explore Corporate Resources",
              "Découvrir les ressources institutionnelles"
            ),
          },
        },
      },

      investmentNotice(),

      investorCTA(),
    ];

    return createPage(
      ["Investor Relations", "Relations investisseurs"],

      [
        "Explore the investor engagement framework, investment structures, reporting principles and responsible capital stewardship of ELF–PROSPECTA–SAS.",
        "Découvrez le cadre de relations investisseurs, les structures d'investissement, les principes de reporting et la gestion responsable du capital d'ELF–PROSPECTA–SAS.",
      ],

      [
        "Trust. Transparency. Long-Term Alignment.",
        "Confiance. Transparence. Alignement à long terme.",
      ],

      sections,

      [
        "investorFaqs",
        "investment",
        "investmentCriteria",
        "governance",
        "riskManagement",
        "responsibleInvestment",
        "resources",
        "partnerships",
        "contact",
      ],

      ["Investor Relations.docx"],

      [
        ["Investor relations Cameroon", "Relations investisseurs Cameroun"],
        ["Investment partnerships Africa", "Partenariats d'investissement Afrique"],
        ["Investment structures", "Structures d'investissement"],
        ["Responsible capital stewardship", "Gestion responsable du capital"],
        ["Investor reporting", "Reporting investisseurs"],
      ]
    );
  }

  /* =======================================================
     PAGE 02 — INVESTOR FREQUENTLY ASKED QUESTIONS
     ======================================================= */

  const faqSections: ContentSection[] =
    INVESTOR_FAQ_GROUPS.map(
      (group, index): ContentSection => ({
        id: group.id,

        title: local(group.title),

        items: group.questions.map(
          (faq) => ({
            id: `faq-${faq.number}`,

            title:
              `${faq.number}. ${local(faq.question)}`,

            description: local(faq.answer),
          })
        ),

        layout: "cards",

        theme:
          index % 2 === 0
            ? "light"
            : "soft",
      })
    );

  const sections: ContentSection[] = [
    textSection(
      "investor-faq-overview",
      [
        "Investing Begins with Understanding",
        "Investir commence par comprendre",
      ],
      [
        [
          "These frequently asked questions are designed to help investors, entrepreneurs, strategic partners, asset owners and project sponsors understand our investment philosophy, opportunity focus and engagement process.",
          "Ces questions fréquemment posées sont destinées à aider les investisseurs, entrepreneurs, partenaires stratégiques, propriétaires d'actifs et porteurs de projets à comprendre notre philosophie d'investissement, nos opportunités et notre processus d'engagement.",
        ],
        [
          "Our objective is to identify meaningful opportunities, deploy capital with discipline, strengthen productive assets and enterprises, and create sustainable value.",
          "Notre objectif est d'identifier des opportunités pertinentes, de déployer le capital avec rigueur, de renforcer les actifs productifs et les entreprises, et de créer une valeur durable.",
        ],
      ]
    ),

    ...faqSections,

    {
      id: "our-investment-promise",

      title: t(
        "Our Investment Promise",
        "Notre engagement en matière d'investissement"
      ),

      paragraphs: [
        t(
          "Not every opportunity requires more capital. Sometimes the constraint lies elsewhere. We seek to understand what is holding value back and what combination of resources and strategic action could unlock it.",
          "Toutes les opportunités ne nécessitent pas davantage de capitaux. Parfois, la contrainte se situe ailleurs. Nous cherchons à comprendre ce qui freine la création de valeur et quelle combinaison de ressources et d'actions stratégiques pourrait la libérer."
        ),
      ],

      bullets: translate([
        ["Better strategy", "Une meilleure stratégie"],
        ["Stronger governance", "Une gouvernance renforcée"],
        ["Improved execution", "Une meilleure exécution"],
        ["Greater market access", "Un meilleur accès aux marchés"],
        ["Stronger partnerships", "Des partenariats renforcés"],
        ["Better use of existing assets", "Une meilleure utilisation des actifs existants"],
        ["Appropriate technology and capabilities", "Des technologies et capacités appropriées"],
        ["The right capital at the right time", "Le capital approprié au moment opportun"],
      ]),

      layout: "text",
      theme: "dark",

      cta: readMore("valueCreation"),
    },

    {
      id: "further-investor-resources",

      title: t(
        "Explore Further Investor Resources",
        "Découvrir d'autres ressources pour les investisseurs"
      ),

      items: [
        {
          id: "investment",
          title: t("Investment Strategy", "Stratégie d'investissement"),
          link: {
            routeId: "investment",
            label: t("Explore Strategy", "Découvrir la stratégie"),
          },
        },
        {
          id: "opportunity-pipeline",
          title: t("Opportunity Pipeline", "Portefeuille d'opportunités"),
          link: {
            routeId: "opportunityPipeline",
            label: t("Explore Opportunities", "Découvrir les opportunités"),
          },
        },
        {
          id: "corporate-resources",
          title: t("Corporate Documents", "Documents institutionnels"),
          link: {
            routeId: "resources",
            label: t("Resource Centre", "Centre de ressources"),
          },
        },
        {
          id: "partnerships",
          title: t("Strategic Partnerships", "Partenariats stratégiques"),
          link: {
            routeId: "partnerships",
            label: t("Partner With Us", "Devenez notre partenaire"),
          },
        },
      ],

      layout: "cards",
      theme: "light",
    },

    investmentNotice(),

    investorCTA(),
  ];

  return createPage(
    [
      "Investor Frequently Asked Questions",
      "Questions fréquentes des investisseurs",
    ],

    [
      "Find answers to 26 frequently asked questions about ELF–PROSPECTA–SAS, investment opportunities, structures, risk, eligibility and investor engagement.",
      "Découvrez les réponses à 26 questions fréquemment posées sur ELF–PROSPECTA–SAS, les opportunités et structures d'investissement, les risques, l'éligibilité et les relations investisseurs.",
    ],

    [
      "Clarity Before Commitment",
      "Clarté avant l'engagement",
    ],

    sections,

    [
      "investorRelations",
      "investment",
      "investmentLens",
      "investmentCriteria",
      "opportunityPipeline",
      "governance",
      "riskManagement",
      "resources",
      "partnerships",
      "contact",
    ],

    ["INVESTOR FAQs.docx"],

    [
      ["Investor FAQs", "FAQ investisseurs"],
      ["Investment eligibility", "Éligibilité des investisseurs"],
      ["Investment suitability", "Adéquation des investissements"],
      ["Investment risk and returns", "Risques et rendements des investissements"],
      ["Co-investment Africa", "Co-investissement Afrique"],
      ["Investor information", "Informations investisseurs"],
    ],

    INVESTOR_FAQ_GROUPS.flatMap(
      (group) =>
        group.questions.map(
          (faq) => local(faq.question)
        )
    )
  );
}