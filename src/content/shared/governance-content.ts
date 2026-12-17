
import type { Locale } from "@/config/locales";
import type { RouteId } from "@/config/routes";

import type {
  PageContent,
  ContentSection,
  ContentImage,
} from "@/types/content";

/* =========================================================
   ELF-PROSPECTA-SAS
   Corporate governance, policies, risk and business ethics
   ========================================================= */

export type GovernanceRouteId =
  | "governance"
  | "governancePolicies"
  | "riskManagement"
  | "businessEthics";

type Bilingual = readonly [string, string];

type CardDefinition = readonly [
  string,
  Bilingual,
  Bilingual
];

/* =========================================================
   GOVERNANCE ARCHITECTURE
   ========================================================= */

const GOVERNANCE_ARCHITECTURE: readonly CardDefinition[] = [
  [
    "shareholders",
    ["General Meeting of Shareholders", "Assemblée générale des actionnaires"],
    [
      "Ownership, direction and major decisions. Provides shareholder-level direction and oversight on significant corporate, strategic and structural matters.",
      "Propriété, orientation et décisions majeures. Assure l'orientation et la supervision des actionnaires sur les questions institutionnelles, stratégiques et structurelles importantes.",
    ],
  ],
  [
    "executive-council",
    ["Executive Council", "Conseil exécutif"],
    [
      "Strategic oversight, accountability, major decisions, risk awareness and management performance.",
      "Supervision stratégique, responsabilité, décisions majeures, maîtrise des risques et performance de la direction.",
    ],
  ],
  [
    "executive-chairman",
    ["Executive Chairman", "Président exécutif"],
    [
      "Executive leadership that translates corporate strategy into investment, development and operational priorities.",
      "Leadership exécutif traduisant la stratégie de l'entreprise en priorités d'investissement, de développement et d'exploitation.",
    ],
  ],
  [
    "company-management",
    ["Company Management", "Direction de l'entreprise"],
    [
      "Converts strategy into action, manages resources and operations, coordinates activities and drives performance.",
      "Transforme la stratégie en actions, gère les ressources et les opérations, coordonne les activités et favorise la performance.",
    ],
  ],
  [
    "operating-bureaus",
    ["Specialized Operating Bureaus", "Bureaux opérationnels spécialisés"],
    [
      "Specialized execution across real estate development, asset and portfolio management, digital technology, equipment rental, contracting and related activities.",
      "Exécution spécialisée dans le développement immobilier, la gestion d'actifs et de portefeuilles, les technologies numériques, la location de matériel, les travaux et les activités connexes.",
    ],
  ],
];

/* =========================================================
   EIGHT GOVERNANCE PRINCIPLES
   ========================================================= */

const GOVERNANCE_PRINCIPLES: readonly CardDefinition[] = [
  [
    "integrity",
    ["Integrity & Ethical Leadership", "Intégrité et leadership éthique"],
    [
      "Honest, responsible conduct and principled decision-making.",
      "Conduite honnête et responsable, et prise de décision fondée sur des principes.",
    ],
  ],
  [
    "transparency",
    ["Transparency & Accountability", "Transparence et responsabilité"],
    [
      "Clear responsibilities, accurate communication and appropriate oversight.",
      "Responsabilités claires, communication exacte et supervision appropriée.",
    ],
  ],
  [
    "stewardship",
    ["Responsible Stewardship", "Gestion responsable des ressources"],
    [
      "Prudent management of capital, assets and entrusted resources.",
      "Gestion prudente des capitaux, actifs et ressources confiées.",
    ],
  ],
  [
    "risk-resilience",
    ["Risk Management & Resilience", "Gestion des risques et résilience"],
    [
      "Understanding material risks and strengthening institutional resilience.",
      "Comprendre les risques significatifs et renforcer la résilience institutionnelle.",
    ],
  ],
  [
    "compliance",
    ["Legal & Regulatory Compliance", "Conformité légale et réglementaire"],
    [
      "Commitment to applicable laws, regulations and obligations.",
      "Engagement à respecter les lois, réglementations et obligations applicables.",
    ],
  ],
  [
    "stakeholders",
    ["Stakeholder Responsibility", "Responsabilité envers les parties prenantes"],
    [
      "Considering relevant stakeholder interests in business decisions.",
      "Prendre en compte les intérêts pertinents des parties prenantes dans les décisions commerciales.",
    ],
  ],
  [
    "sustainability",
    ["Sustainability & ESG", "Durabilité et ESG"],
    [
      "Integrating relevant environmental, social and governance considerations.",
      "Intégrer les considérations environnementales, sociales et de gouvernance pertinentes.",
    ],
  ],
  [
    "long-term-value",
    ["Performance & Long-Term Value", "Performance et valeur à long terme"],
    [
      "Connecting disciplined execution with enduring value creation.",
      "Relier une exécution rigoureuse à la création de valeur durable.",
    ],
  ],
];

/* =========================================================
   GOVERNANCE AND INVESTMENT BLUEPRINT
   Uses the ELF-PROSPECTA-SAS section of the source.
   Legacy BRESHPAC policies are deliberately excluded.
   ========================================================= */

const POLICY_AREAS: readonly CardDefinition[] = [
  [
    "corporate-governance",
    ["Corporate Governance Framework", "Cadre de gouvernance d'entreprise"],
    [
      "Oversight, accountability, decision-making and institutional responsibility.",
      "Supervision, responsabilité, prise de décision et responsabilité institutionnelle.",
    ],
  ],
  [
    "responsible-investment",
    ["Responsible Investment & Portfolio Management", "Investissement responsable et gestion de portefeuille"],
    [
      "Disciplined investment decisions, capital allocation, portfolio performance and long-term value creation.",
      "Décisions d'investissement rigoureuses, allocation du capital, performance des portefeuilles et création de valeur à long terme.",
    ],
  ],
  [
    "risk-management",
    ["Risk Management", "Gestion des risques"],
    [
      "Identification, assessment, mitigation and monitoring of material risks.",
      "Identification, évaluation, atténuation et suivi des risques significatifs.",
    ],
  ],
  [
    "esg-sustainability",
    ["ESG & Sustainability", "ESG et durabilité"],
    [
      "Integration of environmental, social, governance and sustainability considerations.",
      "Intégration des considérations environnementales, sociales, de gouvernance et de durabilité.",
    ],
  ],
  [
    "asset-lifecycle",
    ["Asset Valuation & Lifecycle Management", "Évaluation et gestion du cycle de vie des actifs"],
    [
      "Protecting and enhancing asset value throughout acquisition, development, operation, repositioning and disposal.",
      "Protéger et améliorer la valeur des actifs tout au long de leur acquisition, développement, exploitation, repositionnement et cession.",
    ],
  ],
  [
    "financial-management",
    ["Financial Management & Compliance", "Gestion financière et conformité"],
    [
      "Financial discipline, regulatory compliance, transparency and responsible resource management.",
      "Discipline financière, conformité réglementaire, transparence et gestion responsable des ressources.",
    ],
  ],
  [
    "business-ethics",
    ["Business Conduct & Ethics", "Conduite des affaires et éthique"],
    [
      "Integrity, professionalism, fairness and responsible business practices.",
      "Intégrité, professionnalisme, équité et pratiques commerciales responsables.",
    ],
  ],
  [
    "health-safety",
    ["Health, Safety & Well-being", "Santé, sécurité et bien-être"],
    [
      "Safe working environments and responsible project and operational practices.",
      "Environnements de travail sûrs et pratiques responsables dans les projets et opérations.",
    ],
  ],
  [
    "stakeholder-engagement",
    ["Stakeholder & Customer Engagement", "Relations avec les parties prenantes et les clients"],
    [
      "Transparent, responsive and constructive stakeholder relationships.",
      "Relations transparentes, réactives et constructives avec les parties prenantes.",
    ],
  ],
  [
    "human-capital",
    ["Human Capital & Diversity", "Capital humain et diversité"],
    [
      "Professional development, inclusion, equal opportunity and accountability.",
      "Développement professionnel, inclusion, égalité des chances et responsabilité.",
    ],
  ],
  [
    "community-responsibility",
    ["Community Engagement & Social Responsibility", "Engagement communautaire et responsabilité sociale"],
    [
      "Seeking positive contributions to communities through relevant projects and investments.",
      "Rechercher des contributions positives aux communautés à travers des projets et investissements pertinents.",
    ],
  ],
  [
    "data-privacy",
    ["Data Privacy & Confidentiality", "Protection des données et confidentialité"],
    [
      "Protecting sensitive information and maintaining appropriate information-security standards.",
      "Protéger les informations sensibles et maintenir des normes appropriées de sécurité de l'information.",
    ],
  ],
  [
    "technology",
    ["Technology & Innovation", "Technologie et innovation"],
    [
      "Responsible adoption of technology to improve productivity, competitiveness and service delivery.",
      "Adoption responsable de la technologie pour améliorer la productivité, la compétitivité et la prestation de services.",
    ],
  ],
  [
    "trade",
    ["Trade & Commercial Practices", "Commerce et pratiques commerciales"],
    [
      "Transparent, responsible and commercially sound trading relationships.",
      "Relations commerciales transparentes, responsables et économiquement solides.",
    ],
  ],
];

/* =========================================================
   RISK MANAGEMENT PRINCIPLES
   ========================================================= */

const RISK_PRINCIPLES: readonly CardDefinition[] = [
  [
    "proactive-identification",
    ["Proactive Risk Identification", "Identification proactive des risques"],
    [
      "Consider risks before significant decisions and throughout the investment and operational lifecycle.",
      "Examiner les risques avant les décisions importantes et tout au long du cycle d'investissement et d'exploitation.",
    ],
  ],
  [
    "proportionality",
    ["Proportionate Risk Management", "Gestion proportionnée des risques"],
    [
      "Match assessment and controls to the materiality, complexity and risk profile of the activity.",
      "Adapter l'évaluation et les contrôles à l'importance, à la complexité et au profil de risque de l'activité.",
    ],
  ],
  [
    "informed-decisions",
    ["Informed Decision-Making", "Prise de décision éclairée"],
    [
      "Integrate risk analysis into strategic, investment, financial and operational decisions.",
      "Intégrer l'analyse des risques aux décisions stratégiques, financières, opérationnelles et d'investissement.",
    ],
  ],
  [
    "accountability",
    ["Accountability", "Responsabilité"],
    [
      "Assign clear responsibilities for risk ownership, mitigation and monitoring.",
      "Attribuer des responsabilités claires pour la gestion, l'atténuation et le suivi des risques.",
    ],
  ],
  [
    "independent-challenge",
    ["Independent Challenge", "Examen indépendant"],
    [
      "Subject material risks and significant decisions to appropriate review and challenge.",
      "Soumettre les risques significatifs et les décisions importantes à un examen critique approprié.",
    ],
  ],
  [
    "documentation",
    ["Transparency & Documentation", "Transparence et documentation"],
    [
      "Maintain appropriate records of material risk assessments, decisions, controls and incidents.",
      "Conserver des documents appropriés sur les évaluations, décisions, contrôles et incidents significatifs.",
    ],
  ],
  [
    "monitoring",
    ["Continuous Monitoring", "Suivi continu"],
    [
      "Monitor material risks and adapt controls as circumstances evolve.",
      "Suivre les risques significatifs et adapter les contrôles à l'évolution des circonstances.",
    ],
  ],
  [
    "resilience",
    ["Resilience", "Résilience"],
    [
      "Support preparedness, continuity, recovery and adaptation.",
      "Soutenir la préparation, la continuité, le rétablissement et l'adaptation.",
    ],
  ],
  [
    "responsible-conduct",
    ["Responsible Conduct", "Conduite responsable"],
    [
      "Integrate ethics, compliance, responsible investment and stakeholder considerations.",
      "Intégrer l'éthique, la conformité, l'investissement responsable et les considérations des parties prenantes.",
    ],
  ],
  [
    "continuous-improvement",
    ["Continuous Improvement", "Amélioration continue"],
    [
      "Use lessons from incidents, near misses and performance to strengthen controls.",
      "Utiliser les enseignements des incidents, quasi-incidents et performances pour renforcer les contrôles.",
    ],
  ],
];

/* =========================================================
   TEN PRINCIPAL RISK CATEGORIES
   ========================================================= */

const RISK_CATEGORIES: readonly CardDefinition[] = [
  [
    "strategic",
    ["Strategic Risk", "Risque stratégique"],
    [
      "Changing markets, competition, business-model evolution and failure to achieve strategic objectives.",
      "Évolution des marchés, concurrence, transformation des modèles économiques et non-réalisation des objectifs stratégiques.",
    ],
  ],
  [
    "investment",
    ["Investment Risk", "Risque d'investissement"],
    [
      "Investment performance, valuation, concentration, liquidity, counterparties, execution and realization.",
      "Performance des investissements, valorisation, concentration, liquidité, contreparties, exécution et réalisation.",
    ],
  ],
  [
    "financial",
    ["Financial Risk", "Risque financier"],
    [
      "Liquidity, credit, interest rates, foreign exchange, funding, cash flow and financial reporting.",
      "Liquidité, crédit, taux d'intérêt, change, financement, trésorerie et reporting financier.",
    ],
  ],
  [
    "operational",
    ["Operational Risk", "Risque opérationnel"],
    [
      "Process failures, human error, equipment failure, contractor performance and business interruption.",
      "Défaillances des processus, erreurs humaines, pannes d'équipement, performance des prestataires et interruption des activités.",
    ],
  ],
  [
    "project-development",
    ["Project & Development Risk", "Risque de projet et de développement"],
    [
      "Land and title issues, permits, construction costs, project schedules, technical quality and safety.",
      "Questions foncières et de propriété, autorisations, coûts de construction, calendriers, qualité technique et sécurité.",
    ],
  ],
  [
    "legal-regulatory",
    ["Legal & Regulatory Risk", "Risque juridique et réglementaire"],
    [
      "Applicable laws, regulations, contractual obligations, licensing and required approvals.",
      "Lois, réglementations, obligations contractuelles, licences et autorisations requises.",
    ],
  ],
  [
    "esg",
    ["ESG & Sustainability Risk", "Risque ESG et de durabilité"],
    [
      "Environmental impacts, climate exposure, resource efficiency, social concerns and governance weaknesses.",
      "Impacts environnementaux, exposition climatique, efficacité des ressources, préoccupations sociales et faiblesses de gouvernance.",
    ],
  ],
  [
    "technology",
    ["Technology & Cybersecurity Risk", "Risque technologique et cybersécurité"],
    [
      "Cyberattacks, unauthorized access, data loss, system failure and third-party technology risks.",
      "Cyberattaques, accès non autorisés, perte de données, défaillances des systèmes et risques technologiques liés aux tiers.",
    ],
  ],
  [
    "reputational",
    ["Reputational Risk", "Risque de réputation"],
    [
      "Misconduct, conflicts of interest, misleading communications, stakeholder disputes and partner conduct.",
      "Fautes professionnelles, conflits d'intérêts, communications trompeuses, différends et conduite des partenaires.",
    ],
  ],
  [
    "people-workplace",
    ["People & Workplace Risk", "Risques liés aux personnes et au travail"],
    [
      "Leadership, organizational capability, employee conduct, health and workplace safety.",
      "Leadership, capacités organisationnelles, conduite des employés, santé et sécurité au travail.",
    ],
  ],
];

/* =========================================================
   EIGHT-STAGE RISK MANAGEMENT LIFECYCLE
   ========================================================= */

const RISK_LIFECYCLE: readonly CardDefinition[] = [
  [
    "identify",
    ["Identify", "Identifier"],
    ["Recognize emerging and existing risks.", "Reconnaître les risques émergents et existants."],
  ],
  [
    "assess",
    ["Assess", "Évaluer"],
    ["Understand likelihood and potential consequences.", "Comprendre la probabilité et les conséquences potentielles."],
  ],
  [
    "prioritize",
    ["Prioritize", "Prioriser"],
    ["Focus attention on material exposures.", "Concentrer l'attention sur les expositions significatives."],
  ],
  [
    "mitigate",
    ["Mitigate", "Atténuer"],
    ["Establish proportionate responses and controls.", "Établir des réponses et des contrôles proportionnés."],
  ],
  [
    "monitor",
    ["Monitor", "Surveiller"],
    ["Track risks, controls and relevant indicators.", "Suivre les risques, les contrôles et les indicateurs pertinents."],
  ],
  [
    "escalate",
    ["Escalate", "Faire remonter"],
    ["Refer significant issues to the appropriate authority.", "Soumettre les questions importantes à l'autorité appropriée."],
  ],
  [
    "report",
    ["Report", "Rendre compte"],
    ["Communicate material risks and required actions.", "Communiquer les risques significatifs et les actions requises."],
  ],
  [
    "review",
    ["Review & Learn", "Réexaminer et apprendre"],
    ["Review outcomes and strengthen the framework.", "Examiner les résultats et renforcer le cadre."],
  ],
];

/* =========================================================
   SEVEN CORE ETHICAL PRINCIPLES
   ========================================================= */

const ETHICAL_PRINCIPLES: readonly CardDefinition[] = [
  [
    "integrity",
    ["Integrity", "Intégrité"],
    ["Act honestly, transparently, fairly and consistently.", "Agir avec honnêteté, transparence, équité et cohérence."],
  ],
  [
    "accountability",
    ["Accountability", "Responsabilité"],
    ["Take responsibility for decisions, actions, commitments and results.", "Assumer la responsabilité des décisions, actions, engagements et résultats."],
  ],
  [
    "respect",
    ["Respect", "Respect"],
    ["Treat stakeholders with dignity, fairness and professionalism.", "Traiter les parties prenantes avec dignité, équité et professionnalisme."],
  ],
  [
    "transparency",
    ["Transparency", "Transparence"],
    ["Communicate accurately and avoid misleading information.", "Communiquer avec exactitude et éviter les informations trompeuses."],
  ],
  [
    "stewardship",
    ["Stewardship", "Gestion responsable"],
    ["Protect company assets, information, reputation and stakeholder interests.", "Protéger les actifs, les informations, la réputation et les intérêts des parties prenantes."],
  ],
  [
    "responsibility",
    ["Responsibility", "Sens des responsabilités"],
    ["Consider the broader consequences of business decisions.", "Considérer les conséquences plus larges des décisions commerciales."],
  ],
  [
    "excellence",
    ["Excellence", "Excellence"],
    ["Pursue professional competence, diligence and continuous improvement.", "Rechercher la compétence professionnelle, la diligence et l'amélioration continue."],
  ],
];

/* =========================================================
   BILINGUAL CONTENT BUILDER
   ========================================================= */

export function buildGovernanceContent(
  routeId: GovernanceRouteId,
  locale: Locale
): PageContent {
  const t = (en: string, fr: string): string =>
    locale === "en" ? en : fr;

  const local = (text: Bilingual): string =>
    t(...text);

  const translate = (
    entries: readonly Bilingual[]
  ): string[] => entries.map(local);

  const governanceSource =
    "CORPORATE GOVERNANCE.docx";

  const policiesSource =
    "FIN Governance  Policies.docx";

  const riskSource =
    "DOWNLOAD  RISK MANAGEMENT FRAMEWORK.docx";

  const ethicsSource =
    "DOWNLOAD CODE OF BUSINESS CONDUCT & ETHICS.docx";

  function cards(
    entries: readonly CardDefinition[],
    numbered = false
  ) {
    return entries.map(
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

  function steps(entries: readonly Bilingual[]) {
    return entries.map((title, index) => ({
      id: `step-${index + 1}`,
      title: local(title),
      value: String(index + 1).padStart(2, "0"),
    }));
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

  function governanceImage(): ContentImage {
    return image(
      "/images/home/strategic-partnerships.webp",
      [
        "Illustrative professional collaboration and institutional decision-making.",
        "Illustration de la collaboration professionnelle et de la prise de décision institutionnelle.",
      ]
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
        image: governanceImage(),
      },

      sections,
      relatedPages,
      sourceReferences,

      searchTerms: translate(keywords),
      searchable: true,
      aiAccessible: true,
    };
  }

  function resourceCTA(): ContentSection {
    return {
      id: "governance-resources",

      title: t(
        "Explore Our Governance Resources",
        "Découvrez nos ressources de gouvernance"
      ),

      paragraphs: [
        t(
          "Explore our governance framework, responsible investment approach, risk management and business ethics.",
          "Découvrez notre cadre de gouvernance, notre approche de l'investissement responsable, notre gestion des risques et notre éthique des affaires."
        ),
      ],

      layout: "cta",
      theme: "dark",

      cta: {
        primary: {
          routeId: "resources",
          label: t("Resource Centre", "Centre de ressources"),
        },

        secondary: {
          routeId: "contact",
          label: t("Contact Us", "Contactez-nous"),
        },
      },
    };
  }

  /* =======================================================
     PAGE 01 — CORPORATE GOVERNANCE
     ======================================================= */

  if (routeId === "governance") {
    const sections: ContentSection[] = [
      textSection(
        "governance-overview",
        [
          "Responsible Governance. Disciplined Capital. Resilient Growth. Sustainable Value.",
          "Gouvernance responsable. Capital rigoureux. Croissance résiliente. Valeur durable.",
        ],
        [
          [
            "At ELF–PROSPECTA–SAS, governance is the discipline through which we set direction, make sound decisions, steward resources, manage risk and create lasting value.",
            "Chez ELF–PROSPECTA–SAS, la gouvernance est la discipline par laquelle nous définissons nos orientations, prenons des décisions éclairées, gérons les ressources et les risques et créons une valeur durable.",
          ],
          [
            "Our Corporate Governance Framework connects ownership, oversight, leadership, management and execution across investment, development, asset management and operational activities.",
            "Notre cadre de gouvernance relie la propriété, la supervision, le leadership, la gestion et l'exécution des activités d'investissement, de développement, de gestion d'actifs et d'exploitation.",
          ],
        ]
      ),

      {
        id: "governance-philosophy",

        title: t(
          "Our Governance Philosophy",
          "Notre philosophie de gouvernance"
        ),

        introduction: t(
          "Principled Decisions. Responsible Growth. Long-Term Value.",
          "Décisions fondées sur des principes. Croissance responsable. Valeur à long terme."
        ),

        items: cards([
          [
            "responsible-growth",
            ["Responsible Growth", "Croissance responsable"],
            ["Growth should be pursued responsibly.", "La croissance doit être poursuivie de manière responsable."],
          ],
          [
            "prudent-capital",
            ["Prudent Capital Management", "Gestion prudente du capital"],
            ["Capital should be managed prudently.", "Le capital doit être géré avec prudence."],
          ],
          [
            "risk-awareness",
            ["Risk Awareness", "Conscience des risques"],
            ["Risks should be understood and actively managed.", "Les risques doivent être compris et gérés activement."],
          ],
          [
            "enduring-value",
            ["Enduring Value", "Valeur durable"],
            ["Value should be built for the long term.", "La valeur doit être construite dans une perspective de long terme."],
          ],
        ]),

        layout: "cards",
        theme: "soft",
      },

      {
        id: "governance-architecture",

        title: t(
          "Our Governance Architecture",
          "Notre architecture de gouvernance"
        ),

        introduction: t(
          "Clear Roles. Accountable Leadership. Disciplined Execution.",
          "Rôles clairs. Leadership responsable. Exécution rigoureuse."
        ),

        items: cards(
          GOVERNANCE_ARCHITECTURE,
          true
        ),

        paragraphs: [
          t(
            "Governance sets direction. Leadership drives execution. Accountability connects the two.",
            "La gouvernance définit les orientations. Le leadership favorise l'exécution. La responsabilité relie les deux."
          ),
        ],

        layout: "cards",
        theme: "light",

        cta: readMore("leadership"),
      },

      {
        id: "governance-principles",

        title: t(
          "Our Governance Principles",
          "Nos principes de gouvernance"
        ),

        items: cards(GOVERNANCE_PRINCIPLES),

        layout: "cards",
        theme: "dark",
      },

      {
        id: "governance-in-action",

        title: t(
          "Governance in Action",
          "La gouvernance en action"
        ),

        introduction: t(
          "Turning Principles into Practice.",
          "Transformer les principes en pratiques."
        ),

        items: cards([
          [
            "ethics-compliance",
            ["Ethics & Compliance", "Éthique et conformité"],
            ["Standards for integrity, conflicts of interest, confidentiality and responsible conduct.", "Normes d'intégrité, de gestion des conflits d'intérêts, de confidentialité et de conduite responsable."],
          ],
          [
            "investment",
            ["Responsible Investment", "Investissement responsable"],
            ["Financial viability, governance, ESG, risk and long-term value.", "Viabilité financière, gouvernance, ESG, risques et valeur à long terme."],
          ],
          [
            "risk",
            ["Risk Management", "Gestion des risques"],
            ["Structured assessment and monitoring of material risks.", "Évaluation structurée et suivi des risques significatifs."],
          ],
          [
            "finance",
            ["Financial Stewardship", "Gestion financière responsable"],
            ["Budgeting, internal controls, reporting, audit and asset protection.", "Budgétisation, contrôles internes, reporting, audit et protection des actifs."],
          ],
          [
            "assets",
            ["Asset & Portfolio Governance", "Gouvernance des actifs et portefeuilles"],
            ["Responsible asset management across the asset lifecycle.", "Gestion responsable des actifs tout au long de leur cycle de vie."],
          ],
          [
            "technology",
            ["Data, Technology & Innovation", "Données, technologie et innovation"],
            ["Responsible use of technology and protection of sensitive information.", "Utilisation responsable de la technologie et protection des informations sensibles."],
          ],
          [
            "people",
            ["People & Workplace Responsibility", "Responsabilité humaine et professionnelle"],
            ["Professional development, inclusion, safety and accountability.", "Développement professionnel, inclusion, sécurité et responsabilité."],
          ],
          [
            "stakeholders",
            ["Stakeholder Engagement", "Engagement des parties prenantes"],
            ["Constructive engagement with relevant stakeholders.", "Dialogue constructif avec les parties prenantes concernées."],
          ],
          [
            "esg",
            ["Sustainability & ESG", "Durabilité et ESG"],
            ["Relevant environmental, social and governance considerations.", "Considérations environnementales, sociales et de gouvernance pertinentes."],
          ],
        ]),

        layout: "cards",
        theme: "soft",

        cta: readMore("governancePolicies"),
      },

      {
        id: "accountability-risk-performance",

        title: t(
          "Accountability, Risk & Performance",
          "Responsabilité, risques et performance"
        ),

        introduction: t(
          "Authority with Accountability. Decisions with Discipline.",
          "Autorité et responsabilité. Décisions rigoureuses."
        ),

        bullets: translate([
          ["Major decisions receive appropriate oversight.", "Les décisions majeures font l'objet d'une supervision appropriée."],
          ["Material risks have clear accountability.", "Les risques significatifs sont associés à des responsabilités claires."],
          ["Significant resources are allocated with sound rationale.", "Les ressources importantes sont allouées sur une base rationnelle."],
          ["Relevant investments undergo appropriate due diligence.", "Les investissements pertinents font l'objet d'une diligence raisonnable appropriée."],
          ["Performance is monitored and material issues are escalated.", "La performance est suivie et les questions significatives sont transmises aux autorités compétentes."],
        ]),

        paragraphs: [
          t(
            "Appropriate reporting, performance measures, risk indicators and management controls are intended to support continuous improvement.",
            "Un reporting approprié, des mesures de performance, des indicateurs de risque et des contrôles de gestion visent à soutenir l'amélioration continue."
          ),
        ],

        layout: "text",
        theme: "light",

        cta: readMore("riskManagement"),
      },

      {
        id: "leadership-value-creation",

        title: t(
          "Leadership & Value Creation",
          "Leadership et création de valeur"
        ),

        items: steps([
          ["Vision", "Vision"],
          ["Strategy", "Stratégie"],
          ["Capital", "Capital"],
          ["Execution", "Exécution"],
          ["Performance", "Performance"],
          ["Value", "Valeur"],
        ]),

        paragraphs: [
          t(
            "Our objective is to connect strategy to execution, capital to discipline, investment to risk management and growth to responsibility.",
            "Notre objectif est de relier la stratégie à l'exécution, le capital à la discipline, l'investissement à la gestion des risques et la croissance à la responsabilité."
          ),
        ],

        layout: "cards",
        theme: "soft",
      },

      {
        id: "continuous-improvement",

        title: t(
          "Our Continuous Improvement Cycle",
          "Notre cycle d'amélioration continue"
        ),

        items: steps([
          ["Think", "Réfléchir"],
          ["Decide", "Décider"],
          ["Mobilize", "Mobiliser"],
          ["Execute", "Exécuter"],
          ["Measure", "Mesurer"],
          ["Learn", "Apprendre"],
          ["Improve", "Améliorer"],
        ]),

        layout: "cards",
        theme: "light",
      },

      textSection(
        "leadership-commitment",
        [
          "Building an Institution Designed to Endure",
          "Construire une institution conçue pour durer",
        ],
        [
          [
            "We are committed to building strong leadership, professional capability, strategic partnerships and institutional systems that support sustainable growth.",
            "Nous nous engageons à développer un leadership solide, des compétences professionnelles, des partenariats stratégiques et des systèmes institutionnels favorisant une croissance durable.",
          ],
          [
            "Our ambition is to build an institution powered by people, systems and disciplined execution, rather than one dependent on a single individual.",
            "Notre ambition est de construire une institution portée par les personnes, les systèmes et une exécution rigoureuse, plutôt que dépendante d'un seul individu.",
          ],
        ],
        "soft"
      ),

      resourceCTA(),
    ];

    return createPage(
      ["Our Corporate Governance", "Notre gouvernance d'entreprise"],

      [
        "Discover the governance architecture, leadership principles and accountability framework of ELF–PROSPECTA–SAS.",
        "Découvrez l'architecture de gouvernance, les principes de leadership et le cadre de responsabilité d'ELF–PROSPECTA–SAS.",
      ],

      [
        "Responsible Governance. Sustainable Value.",
        "Gouvernance responsable. Valeur durable.",
      ],

      sections,

      [
        "governancePolicies",
        "riskManagement",
        "businessEthics",
        "leadership",
        "responsibleInvestment",
        "valueCreation",
      ],

      [governanceSource],

      [
        ["Corporate governance Cameroon", "Gouvernance d'entreprise Cameroun"],
        ["Institutional governance", "Gouvernance institutionnelle"],
        ["Responsible capital", "Capital responsable"],
        ["Executive Council", "Conseil exécutif"],
        ["Governance framework", "Cadre de gouvernance"],
      ]
    );
  }

  /* =======================================================
     PAGE 02 — GOVERNANCE AND POLICIES
     ======================================================= */

  if (routeId === "governancePolicies") {
    const policyDestinations:
      Partial<Record<string, RouteId>> = {
        "corporate-governance": "governance",
        "responsible-investment": "responsibleInvestment",
        "risk-management": "riskManagement",
        "business-ethics": "businessEthics",
        "esg-sustainability": "impact",
        "asset-lifecycle": "assetManagement",
        "data-privacy": "privacy",
        technology: "technology",
      };

    const sections: ContentSection[] = [
      textSection(
        "governance-blueprint",
        [
          "Governance & Investment Blueprint",
          "Cadre de gouvernance et d'investissement",
        ],
        [
          [
            "Pursuing Growth. Protecting Value. Upholding Integrity.",
            "Poursuivre la croissance. Protéger la valeur. Préserver l'intégrité.",
          ],
          [
            "Strong governance is fundamental to how we invest, manage assets, develop projects and build partnerships.",
            "Une gouvernance solide est fondamentale dans notre manière d'investir, de gérer les actifs, de développer les projets et de construire les partenariats.",
          ],
          [
            "Our framework is designed to promote transparency, accountability, responsible capital allocation, prudent risk management, ethical conduct, sustainability and long-term value creation.",
            "Notre cadre vise à promouvoir la transparence, la responsabilité, l'allocation responsable du capital, la gestion prudente des risques, la conduite éthique, la durabilité et la création de valeur à long terme.",
          ],
        ]
      ),

      {
        id: "policy-architecture",

        title: t(
          "Our Governance & Investment Framework",
          "Notre cadre de gouvernance et d'investissement"
        ),

        introduction: t(
          "Our governance framework addresses the following policy and management areas.",
          "Notre cadre de gouvernance couvre les domaines suivants de politique et de gestion."
        ),

        items: cards(POLICY_AREAS).map((item) => {
          const destination =
            policyDestinations[item.id];

          return {
            ...item,

            ...(destination
              ? {
                  link: {
                    routeId: destination,
                    label: t(
                      "Explore Framework",
                      "Découvrir le cadre"
                    ),
                  },
                }
              : {}),
          };
        }),

        layout: "cards",
        theme: "soft",
      },

      {
        id: "governance-confidence",

        title: t(
          "How We Create Confidence",
          "Comment nous renforçons la confiance"
        ),

        paragraphs: [
          t(
            "Our approach connects governance, investment discipline, risk management, asset stewardship and sustainability to create a stronger foundation for long-term performance.",
            "Notre approche relie gouvernance, discipline d'investissement, gestion des risques, gestion responsable des actifs et durabilité afin de créer une base plus solide pour la performance à long terme."
          ),
        ],

        items: steps([
          ["Govern", "Gouverner"],
          ["Assess", "Évaluer"],
          ["Invest", "Investir"],
          ["Protect", "Protéger"],
          ["Manage", "Gérer"],
          ["Grow", "Développer"],
          ["Create Value", "Créer de la valeur"],
        ]),

        layout: "cards",
        theme: "dark",
      },

      {
        id: "policy-documents",

        title: t(
          "Key Governance Documents",
          "Principaux documents de gouvernance"
        ),

        introduction: t(
          "Explore the principal frameworks supporting responsible investment and ethical business conduct.",
          "Découvrez les principaux cadres soutenant l'investissement responsable et la conduite éthique des affaires."
        ),

        items: [
          {
            id: "code-of-ethics",
            title: t(
              "Code of Business Conduct & Ethics",
              "Code de conduite des affaires et d'éthique"
            ),
            description: t(
              "Principles and standards for responsible professional and commercial conduct.",
              "Principes et normes de conduite professionnelle et commerciale responsable."
            ),
            link: {
              routeId: "businessEthics",
              label: t("Read Overview", "Lire la présentation"),
            },
          },
          {
            id: "responsible-investment-policy",
            title: t(
              "Responsible Investment Policy",
              "Politique d'investissement responsable"
            ),
            description: t(
              "Principles for disciplined capital allocation and responsible investment decisions.",
              "Principes d'allocation rigoureuse du capital et de décisions d'investissement responsables."
            ),
            link: {
              routeId: "responsibleInvestment",
              label: t("Read Overview", "Lire la présentation"),
            },
          },
          {
            id: "risk-management-framework",
            title: t(
              "Risk Management Framework",
              "Cadre de gestion des risques"
            ),
            description: t(
              "A structured approach to identifying, assessing, managing and reporting material risks.",
              "Une approche structurée pour identifier, évaluer, gérer et communiquer les risques significatifs."
            ),
            link: {
              routeId: "riskManagement",
              label: t("Read Overview", "Lire la présentation"),
            },
          },
        ],

        layout: "cards",
        theme: "light",
      },

      textSection(
        "policy-implementation",
        [
          "From Governance Principles to Implementation",
          "Des principes de gouvernance à leur mise en œuvre",
        ],
        [
          [
            "Our governance approach seeks to align management responsibilities, investment decisions, operational controls, stakeholder engagement and performance monitoring.",
            "Notre approche de gouvernance vise à aligner les responsabilités de la direction, les décisions d'investissement, les contrôles opérationnels, l'engagement des parties prenantes et le suivi des performances.",
          ],
          [
            "Governance arrangements and policies should evolve with the company's activities, material risks and applicable requirements.",
            "Les dispositifs et politiques de gouvernance doivent évoluer avec les activités de l'entreprise, les risques significatifs et les exigences applicables.",
          ],
        ],
        "soft"
      ),

      resourceCTA(),
    ];

    return createPage(
      ["Governance & Policies", "Gouvernance et politiques"],

      [
        "Explore the governance, investment, ethics, risk and sustainability framework of ELF–PROSPECTA–SAS.",
        "Découvrez le cadre de gouvernance, d'investissement, d'éthique, de gestion des risques et de durabilité d'ELF–PROSPECTA–SAS.",
      ],

      [
        "Pursuing Growth. Protecting Value.",
        "Poursuivre la croissance. Protéger la valeur.",
      ],

      sections,

      [
        "governance",
        "businessEthics",
        "riskManagement",
        "responsibleInvestment",
        "impact",
        "resources",
      ],

      [
        governanceSource,
        policiesSource,
      ],

      [
        ["Corporate policies", "Politiques d'entreprise"],
        ["Governance and compliance", "Gouvernance et conformité"],
        ["Responsible investment policy", "Politique d'investissement responsable"],
        ["ESG governance", "Gouvernance ESG"],
        ["Corporate ethics", "Éthique d'entreprise"],
      ]
    );
  }

  /* =======================================================
     PAGE 03 — RISK MANAGEMENT
     ======================================================= */

  if (routeId === "riskManagement") {
    const sections: ContentSection[] = [
      textSection(
        "risk-overview",
        [
          "Understanding Risk. Protecting Value.",
          "Comprendre les risques. Protéger la valeur.",
        ],
        [
          [
            "Risk management is an integral part of responsible investment, sound governance and disciplined execution.",
            "La gestion des risques fait partie intégrante de l'investissement responsable, d'une gouvernance solide et d'une exécution rigoureuse.",
          ],
          [
            "We recognize that risk cannot be eliminated. Effective risk management involves understanding uncertainty, making informed decisions, protecting resources and building resilience.",
            "Nous reconnaissons que les risques ne peuvent être éliminés. Une gestion efficace des risques implique de comprendre l'incertitude, de prendre des décisions éclairées, de protéger les ressources et de renforcer la résilience.",
          ],
        ]
      ),

      {
        id: "risk-framework-purpose",

        title: t(
          "Purpose of Our Risk Management Framework",
          "Objectifs de notre cadre de gestion des risques"
        ),

        bullets: translate([
          ["Protect capital, assets, people, information and reputation.", "Protéger le capital, les actifs, les personnes, les informations et la réputation."],
          ["Support informed investment and strategic decisions.", "Soutenir les décisions stratégiques et d'investissement éclairées."],
          ["Identify material risks early and establish appropriate responses.", "Identifier rapidement les risques significatifs et établir des réponses appropriées."],
          ["Strengthen organizational and operational resilience.", "Renforcer la résilience organisationnelle et opérationnelle."],
          ["Support responsible growth and sustainable value creation.", "Soutenir la croissance responsable et la création de valeur durable."],
          ["Promote accountability for risk across the company.", "Promouvoir la responsabilité en matière de risques dans toute l'entreprise."],
          ["Document, monitor, escalate and report material risks.", "Documenter, suivre, faire remonter et communiquer les risques significatifs."],
          ["Integrate risk considerations into business decisions.", "Intégrer les considérations relatives aux risques dans les décisions commerciales."],
        ]),

        layout: "text",
        theme: "soft",
      },

      {
        id: "risk-principles",

        title: t(
          "Our Ten Risk Management Principles",
          "Nos dix principes de gestion des risques"
        ),

        items: cards(RISK_PRINCIPLES, true),

        layout: "cards",
        theme: "light",
      },

      {
        id: "risk-management-lifecycle",

        title: t(
          "Our Risk Management Lifecycle",
          "Notre cycle de gestion des risques"
        ),

        introduction: t(
          "An integrated cycle across investments, assets, projects, operations and strategic initiatives.",
          "Un cycle intégré couvrant les investissements, actifs, projets, opérations et initiatives stratégiques."
        ),

        items: cards(RISK_LIFECYCLE, true),

        layout: "cards",
        theme: "dark",
      },

      {
        id: "risk-assessment",

        title: t(
          "Risk Assessment & Prioritization",
          "Évaluation et hiérarchisation des risques"
        ),

        items: cards([
          [
            "likelihood",
            ["Likelihood", "Probabilité"],
            ["How probable is the risk?", "Quelle est la probabilité du risque ?"],
          ],
          [
            "impact",
            ["Impact", "Impact"],
            ["What are the potential consequences?", "Quelles sont les conséquences potentielles ?"],
          ],
          [
            "velocity",
            ["Velocity", "Vitesse de matérialisation"],
            ["How quickly could consequences materialize?", "À quelle vitesse les conséquences pourraient-elles se matérialiser ?"],
          ],
          [
            "controls",
            ["Control Effectiveness", "Efficacité des contrôles"],
            ["How effectively do existing controls reduce exposure?", "Dans quelle mesure les contrôles existants réduisent-ils l'exposition ?"],
          ],
          [
            "residual-risk",
            ["Residual Risk", "Risque résiduel"],
            ["What risk remains after mitigation?", "Quel risque subsiste après l'atténuation ?"],
          ],
        ]),

        paragraphs: [
          t(
            "Inherent Risk → Controls → Residual Risk → Risk Response. Where appropriate, risk ratings may distinguish low, moderate, high and critical exposures.",
            "Risque inhérent → Contrôles → Risque résiduel → Réponse au risque. Lorsque cela est approprié, les évaluations peuvent distinguer les expositions faibles, modérées, élevées et critiques."
          ),
        ],

        layout: "cards",
        theme: "soft",
      },

      textSection(
        "risk-appetite",
        ["Risk Appetite & Risk Tolerance", "Appétence et tolérance au risque"],
        [
          [
            "Risk-taking should reflect strategic objectives, available resources, investment mandates, liquidity, operational capability, legal obligations and potential value creation.",
            "La prise de risque doit tenir compte des objectifs stratégiques, des ressources disponibles, des mandats d'investissement, de la liquidité, des capacités opérationnelles, des obligations légales et du potentiel de création de valeur.",
          ],
          [
            "Material risks exceeding approved tolerance levels should be escalated to the appropriate authority.",
            "Les risques significatifs dépassant les niveaux de tolérance approuvés doivent être transmis à l'autorité appropriée.",
          ],
        ]
      ),

      {
        id: "risk-categories",

        title: t(
          "Our Principal Risk Categories",
          "Nos principales catégories de risques"
        ),

        items: cards(RISK_CATEGORIES, true),

        layout: "cards",
        theme: "soft",
      },

      {
        id: "risk-governance",

        title: t(
          "Risk Governance & Accountability",
          "Gouvernance des risques et responsabilité"
        ),

        paragraphs: [
          t(
            "Risk ownership and oversight are embedded within the company's governance and management architecture.",
            "La responsabilité et la supervision des risques sont intégrées à l'architecture de gouvernance et de gestion de l'entreprise."
          ),
        ],

        items: cards([
          [
            "shareholders",
            ["General Meeting of Shareholders", "Assemblée générale des actionnaires"],
            ["Oversight on matters reserved for shareholders.", "Supervision des questions réservées aux actionnaires."],
          ],
          [
            "executive-council",
            ["Executive Council", "Conseil exécutif"],
            ["Strategic oversight of material risks, investments and management performance.", "Supervision stratégique des risques significatifs, des investissements et de la performance de la direction."],
          ],
          [
            "chairman",
            ["Executive Chairman", "Président exécutif"],
            ["Leadership on the overall risk posture and strategic decisions.", "Leadership concernant le profil global de risque et les décisions stratégiques."],
          ],
          [
            "managers",
            ["Company Managers", "Direction de l'entreprise"],
            ["Implement controls, manage operational risks and escalate material issues.", "Mettre en œuvre les contrôles, gérer les risques opérationnels et faire remonter les questions significatives."],
          ],
          [
            "bureaus",
            ["Operating Bureaus", "Bureaux opérationnels"],
            ["Identify and manage risks within their areas of responsibility.", "Identifier et gérer les risques dans leurs domaines de responsabilité."],
          ],
          [
            "personnel",
            ["Employees, Professionals & Partners", "Employés, professionnels et partenaires"],
            ["Act responsibly, follow applicable procedures and escalate concerns.", "Agir de manière responsable, respecter les procédures applicables et signaler les préoccupations."],
          ],
        ]),

        layout: "cards",
        theme: "light",

        cta: readMore("governance"),
      },

      {
        id: "due-diligence",

        title: t(
          "Our Due Diligence Framework",
          "Notre cadre de diligence raisonnable"
        ),

        introduction: t(
          "Material investments and projects should undergo proportionate due diligence across relevant areas.",
          "Les investissements et projets significatifs doivent faire l'objet d'une diligence raisonnable proportionnée dans les domaines pertinents."
        ),

        items: cards([
          [
            "commercial",
            ["Commercial", "Commercial"],
            ["Market demand, customers, competition and business viability.", "Demande du marché, clients, concurrence et viabilité commerciale."],
          ],
          [
            "financial",
            ["Financial", "Financier"],
            ["Performance, cash flows, capital requirements and assumptions.", "Performance, flux de trésorerie, besoins en capitaux et hypothèses."],
          ],
          [
            "legal",
            ["Legal", "Juridique"],
            ["Ownership, title, contracts, obligations and regulatory requirements.", "Propriété, titres, contrats, obligations et exigences réglementaires."],
          ],
          [
            "technical",
            ["Technical", "Technique"],
            ["Engineering, infrastructure, equipment and technical feasibility.", "Ingénierie, infrastructures, équipements et faisabilité technique."],
          ],
          [
            "operational",
            ["Operational", "Opérationnel"],
            ["Management, resources, suppliers, processes and execution capacity.", "Gestion, ressources, fournisseurs, processus et capacités d'exécution."],
          ],
          [
            "esg",
            ["ESG", "ESG"],
            ["Environmental, social, governance and sustainability considerations.", "Considérations environnementales, sociales, de gouvernance et de durabilité."],
          ],
          [
            "counterparty",
            ["Counterparty", "Contrepartie"],
            ["Ownership, reputation, financial standing, integrity and strategic alignment.", "Propriété, réputation, situation financière, intégrité et alignement stratégique."],
          ],
        ]),

        layout: "cards",
        theme: "soft",

        cta: readMore("investmentCriteria"),
      },

      {
        id: "risk-responses",

        title: t(
          "Risk Mitigation & Controls",
          "Atténuation des risques et contrôles"
        ),

        items: cards([
          [
            "avoid",
            ["Avoid", "Éviter"],
            ["Do not pursue an unacceptable activity.", "Ne pas poursuivre une activité inacceptable."],
          ],
          [
            "reduce",
            ["Reduce", "Réduire"],
            ["Lower likelihood or impact through controls.", "Réduire la probabilité ou l'impact par des contrôles."],
          ],
          [
            "transfer",
            ["Transfer", "Transférer"],
            ["Allocate appropriate risk through contracts or insurance.", "Attribuer les risques appropriés par contrats ou assurances."],
          ],
          [
            "share",
            ["Share", "Partager"],
            ["Distribute risks through suitable partnerships or structures.", "Répartir les risques par des partenariats ou structures adaptés."],
          ],
          [
            "accept",
            ["Accept", "Accepter"],
            ["Consciously retain risks within approved tolerance.", "Conserver consciemment les risques dans les limites approuvées."],
          ],
          [
            "monitor",
            ["Monitor", "Surveiller"],
            ["Maintain appropriate oversight of retained or evolving risks.", "Maintenir une supervision appropriée des risques conservés ou évolutifs."],
          ],
        ]),

        layout: "cards",
        theme: "light",
      },

      {
        id: "risk-monitoring",

        title: t(
          "Monitoring, Early Warning & Escalation",
          "Suivi, alerte précoce et remontée des risques"
        ),

        bullets: translate([
          ["Significant budget deviations and project delays.", "Écarts budgétaires importants et retards de projets."],
          ["Deteriorating financial performance or liquidity pressure.", "Détérioration des performances financières ou tensions de liquidité."],
          ["Contractual disputes and regulatory developments.", "Litiges contractuels et évolutions réglementaires."],
          ["Material changes in market conditions.", "Évolutions significatives des conditions de marché."],
          ["Control failures, security incidents and ESG concerns.", "Défaillances des contrôles, incidents de sécurité et préoccupations ESG."],
        ]),

        paragraphs: [
          t(
            "Material incidents should be assessed, contained, escalated and documented, with appropriate recovery measures and lessons learned. Risk reporting and registers should support informed decisions.",
            "Les incidents significatifs doivent être évalués, maîtrisés, signalés et documentés, avec des mesures de rétablissement appropriées et des enseignements tirés. Le reporting et les registres des risques doivent soutenir des décisions éclairées."
          ),
        ],

        layout: "text",
        theme: "soft",
      },

      {
        id: "three-lines-of-responsibility",

        title: t(
          "Three Lines of Risk Responsibility",
          "Trois lignes de responsabilité des risques"
        ),

        items: cards([
          [
            "first-line",
            ["Management & Operations", "Direction et opérations"],
            ["Own and manage risks arising from daily activities.", "Assumer et gérer les risques liés aux activités quotidiennes."],
          ],
          [
            "second-line",
            ["Risk, Compliance & Oversight", "Risques, conformité et supervision"],
            ["Provide frameworks, guidance, review and risk monitoring.", "Fournir des cadres, orientations, examens et un suivi des risques."],
          ],
          [
            "third-line",
            ["Independent Assurance", "Assurance indépendante"],
            ["Where established, provide independent review of governance, risk management and controls.", "Lorsqu'elle est établie, fournir un examen indépendant de la gouvernance, de la gestion des risques et des contrôles."],
          ],
        ], true),

        paragraphs: [
          t(
            "These responsibilities may be allocated across existing governance and management functions according to the company's scale and operating model.",
            "Ces responsabilités peuvent être réparties entre les fonctions existantes de gouvernance et de gestion selon la taille et le modèle opérationnel de l'entreprise."
          ),
        ],

        layout: "cards",
        theme: "light",
      },

      textSection(
        "risk-culture",
        ["Risk Culture & Emerging Risks", "Culture du risque et risques émergents"],
        [
          [
            "We seek a culture in which people speak up early, challenge assumptions constructively, understand their responsibilities, protect confidential information and learn from incidents.",
            "Nous recherchons une culture dans laquelle les personnes s'expriment rapidement, remettent en question les hypothèses de manière constructive, comprennent leurs responsabilités, protègent les informations confidentielles et apprennent des incidents.",
          ],
          [
            "Emerging risks may include climate transition, artificial intelligence, cybersecurity, geopolitical shifts, changing regulations, new business models and supply-chain disruption.",
            "Les risques émergents peuvent inclure la transition climatique, l'intelligence artificielle, la cybersécurité, les changements géopolitiques, les évolutions réglementaires, les nouveaux modèles économiques et les perturbations des chaînes d'approvisionnement.",
          ],
        ],
        "soft"
      ),

      {
        id: "risk-and-opportunity",

        title: t(
          "Risk & Opportunity",
          "Risques et opportunités"
        ),

        items: cards([
          [
            "unacceptable-risk",
            ["Unacceptable Risk", "Risque inacceptable"],
            ["Exposure exceeding the company's capacity or tolerance.", "Exposition dépassant les capacités ou la tolérance de l'entreprise."],
          ],
          [
            "manageable-risk",
            ["Manageable Risk", "Risque maîtrisable"],
            ["Risks that can be appropriately controlled or mitigated.", "Risques pouvant être contrôlés ou atténués de manière appropriée."],
          ],
          [
            "strategic-risk",
            ["Strategic Risk", "Risque stratégique"],
            ["Deliberately accepted exposure supported by appropriate controls.", "Exposition délibérément acceptée et encadrée par des contrôles appropriés."],
          ],
          [
            "emerging-opportunity",
            ["Emerging Opportunity", "Opportunité émergente"],
            ["Situations where understanding uncertainty can create an advantage.", "Situations où la compréhension de l'incertitude peut créer un avantage."],
          ],
        ]),

        paragraphs: [
          t(
            "Understand the risk. Assess the opportunity. Protect the downside. Pursue the upside responsibly.",
            "Comprendre le risque. Évaluer l'opportunité. Limiter les pertes potentielles. Rechercher les avantages de manière responsable."
          ),
        ],

        layout: "cards",
        theme: "dark",
      },

      textSection(
        "risk-framework-review",
        ["Review & Continuous Improvement", "Révision et amélioration continue"],
        [
          [
            "The framework should be reviewed periodically and when significant changes occur in strategy, operations, investment structures, regulatory requirements, technology or material risks.",
            "Le cadre doit être réexaminé périodiquement et lors de changements importants dans la stratégie, les opérations, les structures d'investissement, les exigences réglementaires, la technologie ou les risques significatifs.",
          ],
          [
            "Our objective is to keep risk management relevant, proportionate, practical and aligned with the company's evolving activities.",
            "Notre objectif est de maintenir une gestion des risques pertinente, proportionnée, pratique et adaptée à l'évolution des activités de l'entreprise.",
          ],
        ]
      ),

      resourceCTA(),
    ];

    return createPage(
      ["Risk Management Framework", "Cadre de gestion des risques"],

      [
        "Explore how ELF–PROSPECTA–SAS seeks to identify, assess, prioritize, mitigate, monitor and report material investment and operational risks.",
        "Découvrez comment ELF–PROSPECTA–SAS cherche à identifier, évaluer, prioriser, atténuer, suivre et communiquer les risques significatifs liés aux investissements et aux opérations.",
      ],

      ["Protecting Capital. Strengthening Resilience.", "Protéger le capital. Renforcer la résilience."],

      sections,

      [
        "governance",
        "governancePolicies",
        "businessEthics",
        "responsibleInvestment",
        "investmentCriteria",
        "resources",
      ],

      [riskSource],

      [
        ["Risk management framework", "Cadre de gestion des risques"],
        ["Investment risk", "Risque d'investissement"],
        ["Due diligence", "Diligence raisonnable"],
        ["Risk governance", "Gouvernance des risques"],
        ["Operational resilience", "Résilience opérationnelle"],
      ]
    );
  }

  /* =======================================================
     PAGE 04 — BUSINESS CONDUCT AND ETHICS
     ======================================================= */

  const sections: ContentSection[] = [
    textSection(
      "ethics-overview",
      [
        "Integrity. Accountability. Responsibility. Excellence.",
        "Intégrité. Responsabilité. Engagement. Excellence.",
      ],
      [
        [
          "Lasting value is built on more than capital and commercial performance. It depends on trust, integrity, responsible conduct, sound judgment and accountability.",
          "La valeur durable repose sur bien plus que le capital et la performance commerciale. Elle dépend de la confiance, de l'intégrité, de la conduite responsable, du discernement et de la responsabilité.",
        ],
        [
          "Our Code of Business Conduct and Ethics establishes standards for directors, officers, employees, consultants, representatives and other persons acting on behalf of ELF–PROSPECTA–SAS, as applicable.",
          "Notre Code de conduite des affaires et d'éthique établit des normes applicables aux administrateurs, dirigeants, employés, consultants, représentants et autres personnes agissant au nom d'ELF–PROSPECTA–SAS, selon le cas.",
        ],
      ]
    ),

    {
      id: "ethical-principles",

      title: t(
        "Our Seven Core Ethical Principles",
        "Nos sept principes éthiques fondamentaux"
      ),

      items: cards(ETHICAL_PRINCIPLES, true),

      layout: "cards",
      theme: "soft",
    },

    {
      id: "legal-compliance",

      title: t(
        "Compliance with Laws & Regulations",
        "Respect des lois et réglementations"
      ),

      paragraphs: [
        t(
          "We are committed to conducting business in accordance with applicable laws, regulations, contractual obligations and professional standards.",
          "Nous nous engageons à exercer nos activités conformément aux lois, réglementations, obligations contractuelles et normes professionnelles applicables."
        ),
      ],

      bullets: translate([
        ["Do not knowingly violate or circumvent applicable requirements.", "Ne pas enfreindre ou contourner sciemment les exigences applicables."],
        ["Do not facilitate unlawful conduct by others.", "Ne pas faciliter les comportements illégaux d'autrui."],
        ["Do not misrepresent information to regulators or stakeholders.", "Ne pas présenter de manière trompeuse des informations aux autorités ou aux parties prenantes."],
        ["Seek appropriate guidance when requirements are unclear.", "Rechercher des conseils appropriés lorsque les exigences sont incertaines."],
      ]),

      layout: "text",
      theme: "light",
    },

    {
      id: "ethical-investment",

      title: t(
        "Ethical Investment & Capital Allocation",
        "Investissement éthique et allocation du capital"
      ),

      paragraphs: [
        t(
          "Ethical conduct should be embedded throughout the investment lifecycle. Decisions should be supported by appropriate analysis, due diligence, risk assessment and clearly defined objectives.",
          "La conduite éthique doit être intégrée tout au long du cycle d'investissement. Les décisions doivent reposer sur une analyse appropriée, une diligence raisonnable, une évaluation des risques et des objectifs clairement définis."
        ),
      ],

      bullets: translate([
        ["No fraud or deliberate misrepresentation.", "Aucune fraude ni déclaration délibérément trompeuse."],
        ["No material undisclosed conflicts of interest.", "Aucun conflit d'intérêts significatif non déclaré."],
        ["No unlawful activities or improper payments.", "Aucune activité illégale ni paiement inapproprié."],
        ["No deliberate concealment of material risks.", "Aucune dissimulation délibérée de risques significatifs."],
        ["No misuse of confidential information.", "Aucune utilisation abusive des informations confidentielles."],
      ]),

      layout: "text",
      theme: "soft",

      cta: readMore("responsibleInvestment"),
    },

    textSection(
      "conflicts-of-interest",
      ["Conflicts of Interest", "Conflits d'intérêts"],
      [
        [
          "Individuals acting for the company must avoid situations where personal interests conflict, or appear to conflict, with company interests.",
          "Les personnes agissant pour l'entreprise doivent éviter les situations dans lesquelles leurs intérêts personnels entrent, ou semblent entrer, en conflit avec ceux de l'entreprise.",
        ],
        [
          "Actual, potential and perceived conflicts should be disclosed promptly through the appropriate internal channel and managed appropriately.",
          "Les conflits réels, potentiels ou apparents doivent être déclarés rapidement par le canal interne approprié et gérés de manière adéquate.",
        ],
      ]
    ),

    {
      id: "anti-bribery",

      title: t(
        "Anti-Bribery & Anti-Corruption",
        "Lutte contre les pots-de-vin et la corruption"
      ),

      introduction: t(
        "ELF–PROSPECTA–SAS maintains a zero-tolerance approach to bribery and corruption.",
        "ELF–PROSPECTA–SAS adopte une approche de tolérance zéro envers les pots-de-vin et la corruption."
      ),

      bullets: translate([
        ["Bribes and kickbacks are prohibited.", "Les pots-de-vin et commissions occultes sont interdits."],
        ["Improper facilitation payments and undisclosed commissions are prohibited.", "Les paiements de facilitation inappropriés et commissions non déclarées sont interdits."],
        ["Gifts and hospitality must not improperly influence decisions.", "Les cadeaux et invitations ne doivent pas influencer indûment les décisions."],
        ["Intermediaries must not be used to conceal improper payments.", "Les intermédiaires ne doivent pas être utilisés pour dissimuler des paiements inappropriés."],
        ["Business partners and representatives are expected to uphold equivalent ethical standards.", "Les partenaires commerciaux et représentants sont tenus de respecter des normes éthiques équivalentes."],
      ]),

      layout: "text",
      theme: "dark",
    },

    {
      id: "business-conduct-standards",

      title: t(
        "Standards of Responsible Business Conduct",
        "Normes de conduite responsable des affaires"
      ),

      items: cards([
        [
          "gifts-hospitality",
          ["Gifts & Hospitality", "Cadeaux et invitations"],
          ["Business courtesies must be legitimate, reasonable, transparent and free from improper influence.", "Les marques de courtoisie commerciale doivent être légitimes, raisonnables, transparentes et exemptes d'influence indue."],
        ],
        [
          "fair-dealing",
          ["Fair Dealing", "Pratiques commerciales équitables"],
          ["Compete fairly and avoid deception, manipulation and misrepresentation.", "Concurrencer équitablement et éviter la tromperie, la manipulation et les fausses déclarations."],
        ],
        [
          "confidentiality",
          ["Confidentiality & Data Protection", "Confidentialité et protection des données"],
          ["Protect sensitive information and use it only for legitimate and authorized purposes.", "Protéger les informations sensibles et les utiliser uniquement à des fins légitimes et autorisées."],
        ],
        [
          "market-integrity",
          ["Insider Information & Market Integrity", "Informations privilégiées et intégrité des marchés"],
          ["Do not misuse material non-public information, manipulate markets or engage in deceptive practices.", "Ne pas utiliser abusivement les informations privilégiées, manipuler les marchés ou adopter des pratiques trompeuses."],
        ],
        [
          "accurate-records",
          ["Accurate Books, Records & Reporting", "Exactitude des comptes, registres et rapports"],
          ["Maintain accurate, complete and timely financial and operational records.", "Tenir des registres financiers et opérationnels exacts, complets et actualisés."],
        ],
        [
          "company-assets",
          ["Responsible Use of Company Assets", "Utilisation responsable des actifs de l'entreprise"],
          ["Protect financial resources, property, technology, intellectual property and reputation.", "Protéger les ressources financières, les biens, la technologie, la propriété intellectuelle et la réputation."],
        ],
        [
          "workplace",
          ["Respectful & Inclusive Workplace", "Environnement de travail respectueux et inclusif"],
          ["Promote dignity, fairness, equal opportunity and a workplace free from unlawful discrimination or harassment.", "Promouvoir la dignité, l'équité, l'égalité des chances et un environnement sans discrimination illégale ni harcèlement."],
        ],
        [
          "health-safety",
          ["Health, Safety & Well-being", "Santé, sécurité et bien-être"],
          ["Follow applicable safety requirements and report serious hazards and incidents.", "Respecter les exigences de sécurité applicables et signaler les dangers et incidents graves."],
        ],
        [
          "environment",
          ["Environmental & Social Responsibility", "Responsabilité environnementale et sociale"],
          ["Consider relevant environmental, social, community and resource impacts.", "Prendre en compte les impacts environnementaux, sociaux, communautaires et liés aux ressources."],
        ],
        [
          "third-parties",
          ["Responsible Partnerships", "Partenariats responsables"],
          ["Apply proportionate due diligence and appropriate safeguards to third-party relationships.", "Appliquer une diligence raisonnable proportionnée et des garanties appropriées dans les relations avec les tiers."],
        ],
        [
          "public-officials",
          ["Political Activities & Public Officials", "Activités politiques et agents publics"],
          ["Distinguish personal political activities from company responsibilities and uphold ethical public-sector engagement.", "Distinguer les activités politiques personnelles des responsabilités professionnelles et maintenir des relations éthiques avec le secteur public."],
        ],
        [
          "communications",
          ["Responsible Communications", "Communications responsables"],
          ["Ensure public representation is appropriately authorized, accurate and not misleading.", "Veiller à ce que la représentation publique soit dûment autorisée, exacte et non trompeuse."],
        ],
      ]),

      layout: "cards",
      theme: "light",
    },

    {
      id: "responsible-ai",

      title: t(
        "Artificial Intelligence & Digital Technologies",
        "Intelligence artificielle et technologies numériques"
      ),

      paragraphs: [
        t(
          "Technology and artificial intelligence can create significant opportunities, but they must be used responsibly.",
          "La technologie et l'intelligence artificielle peuvent créer des opportunités importantes, mais elles doivent être utilisées de manière responsable."
        ),
      ],

      bullets: translate([
        ["Protect confidential and personal information.", "Protéger les informations confidentielles et personnelles."],
        ["Verify important information generated by AI systems.", "Vérifier les informations importantes générées par les systèmes d'IA."],
        ["Avoid uploading sensitive information into unauthorized tools.", "Éviter de transmettre des informations sensibles à des outils non autorisés."],
        ["Respect intellectual property and data rights.", "Respecter la propriété intellectuelle et les droits relatifs aux données."],
        ["Maintain human accountability for important decisions.", "Maintenir la responsabilité humaine pour les décisions importantes."],
        ["Uphold regulatory, ethical and professional obligations.", "Respecter les obligations réglementaires, éthiques et professionnelles."],
      ]),

      layout: "text",
      theme: "soft",
    },

    {
      id: "speaking-up",

      title: t(
        "Raising Concerns & Speaking Up",
        "Signalement des préoccupations et droit d'alerte"
      ),

      paragraphs: [
        t(
          "Everyone covered by the Code has a responsibility to raise concerns about suspected misconduct through appropriate authorized channels.",
          "Toute personne couverte par le Code a la responsabilité de signaler les soupçons de faute par les canaux autorisés appropriés."
        ),
      ],

      bullets: translate([
        ["Fraud, corruption and financial misconduct.", "Fraude, corruption et fautes financières."],
        ["Conflicts of interest and regulatory violations.", "Conflits d'intérêts et violations réglementaires."],
        ["Harassment and discrimination.", "Harcèlement et discrimination."],
        ["Misuse of confidential information.", "Utilisation abusive d'informations confidentielles."],
        ["Unethical investment practices.", "Pratiques d'investissement contraires à l'éthique."],
        ["Health, safety, environmental and social concerns.", "Préoccupations sanitaires, sécuritaires, environnementales et sociales."],
      ]),

      layout: "text",
      theme: "light",
    },

    textSection(
      "non-retaliation",
      ["Non-Retaliation", "Protection contre les représailles"],
      [
        [
          "ELF–PROSPECTA–SAS prohibits retaliation against individuals who in good faith raise concerns, seek guidance, report suspected misconduct or participate appropriately in investigations.",
          "ELF–PROSPECTA–SAS interdit les représailles contre les personnes qui, de bonne foi, signalent des préoccupations, recherchent des conseils, signalent des fautes présumées ou participent de manière appropriée à des enquêtes.",
        ],
        [
          "Reports should be handled fairly and confidentially where appropriate. Knowingly false or malicious allegations are inconsistent with the Code.",
          "Les signalements doivent être traités équitablement et confidentiellement lorsque cela est approprié. Les accusations sciemment fausses ou malveillantes sont incompatibles avec le Code.",
        ],
      ],
      "soft"
    ),

    textSection(
      "management-responsibility",
      ["Management Responsibility & Compliance", "Responsabilité de la direction et conformité"],
      [
        [
          "Leaders have a heightened responsibility to lead by example, communicate expectations, address concerns, maintain appropriate controls and promote accountability.",
          "Les dirigeants ont une responsabilité accrue de montrer l'exemple, de communiquer les attentes, de traiter les préoccupations, de maintenir des contrôles appropriés et de promouvoir la responsabilité.",
        ],
        [
          "Compliance with the Code is subject to applicable law and contractual arrangements. Violations may result in appropriate corrective or disciplinary measures.",
          "Le respect du Code est soumis aux lois et dispositions contractuelles applicables. Les violations peuvent entraîner des mesures correctives ou disciplinaires appropriées.",
        ],
      ]
    ),

    {
      id: "ethical-commitment",

      title: t(
        "Our Ethical Commitment",
        "Notre engagement éthique"
      ),

      introduction: t(
        "We measure success not only by what we achieve, but also by how we achieve it.",
        "Nous mesurons le succès non seulement par ce que nous réalisons, mais aussi par la manière dont nous le réalisons."
      ),

      items: steps([
        ["Invest with Discipline", "Investir avec rigueur"],
        ["Act with Integrity", "Agir avec intégrité"],
        ["Treat People with Respect", "Traiter les personnes avec respect"],
        ["Protect Entrusted Resources", "Protéger les ressources confiées"],
        ["Create Value Responsibly", "Créer de la valeur de manière responsable"],
        ["Build for the Long Term", "Construire pour le long terme"],
      ]),

      layout: "cards",
      theme: "dark",
    },

    resourceCTA(),
  ];

  return createPage(
    [
      "Business Conduct & Ethics",
      "Conduite des affaires et éthique",
    ],

    [
      "Discover the ethical principles, responsible business standards and professional commitments guiding ELF–PROSPECTA–SAS.",
      "Découvrez les principes éthiques, les normes commerciales responsables et les engagements professionnels guidant ELF–PROSPECTA–SAS.",
    ],

    [
      "Do the Right Thing. Protect Trust. Create Value Responsibly.",
      "Agir correctement. Préserver la confiance. Créer de la valeur de manière responsable.",
    ],

    sections,

    [
      "governance",
      "governancePolicies",
      "riskManagement",
      "responsibleInvestment",
      "impact",
      "resources",
    ],

    [ethicsSource],

    [
      ["Business ethics", "Éthique des affaires"],
      ["Code of business conduct", "Code de conduite des affaires"],
      ["Anti-bribery and corruption", "Lutte contre la corruption"],
      ["Responsible AI", "IA responsable"],
      ["Conflicts of interest", "Conflits d'intérêts"],
      ["Whistleblowing", "Signalement des fautes"],
    ]
  );
}
