
import type { Locale } from "@/config/locales";

import type { RouteId } from "@/config/routes";

import type {
  PageContent,
  ContentSection,
  ContentImage,
} from "@/types/content";

/* =========================================================
   ELF-PROSPECTA-SAS
   Chairman, leadership and management team

   Sources:
   - A Message from the Executive Chairman.docx
   - ABOUT US.docx
   ========================================================= */

export type LeadershipRouteId =
  | "chairmansMessage"
  | "leadership"
  | "team";

export function buildLeadershipContent(
  routeId: LeadershipRouteId,
  locale: Locale
): PageContent {
  const t = (
    en: string,
    fr: string
  ): string => locale === "en" ? en : fr;

  function portrait(
    filename: string,
    name: string
  ): ContentImage {
    return {
      src: `/images/team/${filename}`,
      alt: name,
      aspect: "square",
      position: "center top",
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

      template: "leadership",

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

      sourceReferences:
        routeId === "chairmansMessage"
          ? [
              "A Message from the Executive Chairman.docx",
              "ABOUT US.docx",
            ]
          : ["ABOUT US.docx"],
    };
  }

  /* =======================================================
     PAGE 01 — CHAIRMAN'S MESSAGE
     ======================================================= */

  if (routeId === "chairmansMessage") {
    const sections: ContentSection[] = [
      {
        id: "chairmans-address",

        eyebrow: t(
          "A Message from the Chairman",
          "Un message du président"
        ),

        title: t(
          "Building with Vision. Investing with Purpose. Creating What Endures.",
          "Construire avec vision. Investir avec détermination. Créer ce qui dure."
        ),

        paragraphs: [
          t(
            "Welcome to ELF-PROSPECTA-SAS.",
            "Bienvenue chez ELF-PROSPECTA-SAS."
          ),

          t(
            "Thank you for taking the time to learn about our vision, our values, and our aspirations.",
            "Merci de prendre le temps de découvrir notre vision, nos valeurs et nos aspirations."
          ),

          t(
            "At ELF-PROSPECTA-SAS, we believe that every great enterprise begins with a vision of what is possible—and that vision becomes meaningful only when transformed into disciplined action, productive assets, stronger enterprises and opportunities that improve lives.",
            "Chez ELF-PROSPECTA-SAS, nous croyons que toute grande entreprise commence par une vision de ce qui est possible, et que cette vision ne prend tout son sens que lorsqu'elle se transforme en actions rigoureuses, en actifs productifs, en entreprises renforcées et en opportunités qui améliorent les conditions de vie."
          ),

          t(
            "Africa stands at a defining moment. Our cities are growing, businesses are evolving, technology is opening new markets, infrastructure needs are expanding, and a new generation of entrepreneurs is creating solutions for tomorrow. We see not only the challenges, but the extraordinary opportunities within them.",
            "L'Afrique se trouve à un moment décisif de son histoire. Nos villes grandissent, les entreprises évoluent, la technologie ouvre de nouveaux marchés, les besoins en infrastructures augmentent et une nouvelle génération d'entrepreneurs crée les solutions de demain. Nous voyons non seulement les défis, mais aussi les opportunités extraordinaires qu'ils recèlent."
          ),

          t(
            "At ELF-PROSPECTA-SAS, we see these changes not simply as trends, but as a call to action.",
            "Chez ELF-PROSPECTA-SAS, nous considérons ces changements non comme de simples tendances, mais comme un appel à l'action."
          ),

          t(
            "Our ambition is to participate meaningfully in this transformation by connecting capital with opportunity, ideas with execution, and ambition with lasting value.",
            "Notre ambition est de participer pleinement à cette transformation en reliant les capitaux aux opportunités, les idées à leur réalisation et l'ambition à la création de valeur durable."
          ),

          t(
            "We are building ELF-PROSPECTA-SAS as more than an investment and development enterprise. We aspire to build a trusted platform for capital, enterprise, innovation, partnerships and sustainable development—one capable of bringing together investors, entrepreneurs, landowners, businesses, institutions, communities and strategic partners around opportunities that matter.",
            "Nous construisons ELF-PROSPECTA-SAS comme bien plus qu'une entreprise d'investissement et de développement. Nous aspirons à créer une plateforme de confiance pour les capitaux, l'entreprise, l'innovation, les partenariats et le développement durable, capable de réunir investisseurs, entrepreneurs, propriétaires fonciers, entreprises, institutions, communautés et partenaires stratégiques autour d'opportunités significatives."
          ),

          t(
            "We believe that capital should be productive, partnerships should be purposeful, and growth should be responsible. We therefore approach opportunities with curiosity and entrepreneurial conviction, but also with discipline, governance and a long-term perspective.",
            "Nous croyons que le capital doit être productif, que les partenariats doivent avoir une finalité et que la croissance doit être responsable. Nous abordons donc les opportunités avec curiosité et conviction entrepreneuriale, mais aussi avec discipline, gouvernance et une vision à long terme."
          ),

          t(
            "Our focus is not simply on what an opportunity is today. We ask what it can become.",
            "Nous ne nous concentrons pas uniquement sur ce qu'est une opportunité aujourd'hui. Nous nous demandons ce qu'elle peut devenir."
          ),
        ],

        bullets: [
          t(
            "Can underutilized land become a productive development?",
            "Un terrain sous-utilisé peut-il devenir un projet de développement productif ?"
          ),

          t(
            "Can a promising enterprise become a stronger and more investable business?",
            "Une entreprise prometteuse peut-elle devenir une entreprise plus solide et plus attractive pour les investisseurs ?"
          ),

          t(
            "Can capital unlock infrastructure, technology, housing or essential services?",
            "Les capitaux peuvent-ils favoriser le développement des infrastructures, de la technologie, du logement ou des services essentiels ?"
          ),

          t(
            "Can partnerships create opportunities that none of us could achieve alone?",
            "Les partenariats peuvent-ils créer des opportunités qu'aucun de nous ne pourrait réaliser seul ?"
          ),

          t(
            "Can investment generate both attractive returns and broader economic value?",
            "L'investissement peut-il générer à la fois des rendements attractifs et une valeur économique plus large ?"
          ),
        ],

        layout: "text",
        theme: "light",
      },

      {
        id: "building-the-future",

        paragraphs: [
          t(
            "These questions shape how we think, invest, develop and engage.",
            "Ces questions façonnent notre manière de réfléchir, d'investir, de développer et de collaborer."
          ),

          t(
            "We welcome investors seeking disciplined opportunities, partners seeking meaningful collaboration, entrepreneurs seeking strategic capital and capability, institutions seeking credible platforms, and communities seeking responsible development.",
            "Nous accueillons les investisseurs à la recherche d'opportunités rigoureusement évaluées, les partenaires souhaitant une collaboration significative, les entrepreneurs recherchant des capitaux stratégiques et des compétences, les institutions recherchant des plateformes crédibles et les communautés aspirant à un développement responsable."
          ),

          t(
            "Our journey is guided by a simple conviction:",
            "Notre parcours est guidé par une conviction simple :"
          ),

          t(
            "The future is not merely something to anticipate. It is something we can help build.",
            "L'avenir n'est pas simplement quelque chose à anticiper. C'est quelque chose que nous pouvons contribuer à construire."
          ),

          t(
            "We intend to build with integrity, courage, discipline and imagination—creating productive assets, strengthening enterprises, mobilizing partnerships and contributing to a more resilient and prosperous economic future.",
            "Nous entendons construire avec intégrité, courage, discipline et imagination, en créant des actifs productifs, en renforçant les entreprises, en mobilisant des partenariats et en contribuant à un avenir économique plus résilient et prospère."
          ),

          t(
            "The opportunity is significant. The responsibility is greater. The possibilities are only beginning.",
            "L'opportunité est considérable. La responsabilité est encore plus grande. Les possibilités ne font que commencer."
          ),

          t(
            "Thank you for your confidence in ELF-PROSPECTA-SAS. We look forward to building the future together.",
            "Merci pour votre confiance en ELF-PROSPECTA-SAS. Nous nous réjouissons de construire l'avenir ensemble."
          ),

          t(
            "With sincere appreciation,",
            "Avec toute ma reconnaissance,"
          ),
        ],

        layout: "text",
        theme: "soft",
      },

      {
        id: "chairmans-signature",

        title: "Mr. Endeley Ndemba Mbella",

        introduction: t(
          "Chairman, ELF-PROSPECTA-SAS",
          "Président, ELF-PROSPECTA-SAS"
        ),

        paragraphs: [
          t(
            "Investing with perspective. Creating with purpose.",
            "Investir avec perspective. Créer avec détermination."
          ),
        ],

        layout: "text",
        theme: "dark",

        cta: {
          primary: {
            label: t(
              "Meet Our Team",
              "Rencontrer notre équipe"
            ),
            routeId: "team",
          },

          secondary: {
            label: t(
              "Explore Our Leadership",
              "Découvrir notre leadership"
            ),
            routeId: "leadership",
          },
        },
      },
    ];

    return createPage(
      t(
        "Chairman's Message",
        "Message du président"
      ),

      t(
        "Read the message from Endeley Ndemba Mbella, Chairman of ELF-PROSPECTA-SAS, on investment, opportunity, responsible growth and Africa's economic future.",
        "Découvrez le message d'Endeley Ndemba Mbella, président d'ELF-PROSPECTA-SAS, sur l'investissement, les opportunités, la croissance responsable et l'avenir économique de l'Afrique."
      ),

      t(
        "From the Executive Chairman",
        "Du président exécutif"
      ),

      sections,

      [
        "about",
        "ourStory",
        "leadership",
        "team",
        "missionVisionValues",
      ],

      portrait(
        "endeley-ndemba-mbella.webp",
        "Endeley Ndemba Mbella"
      )
    );
  }

  /* =======================================================
     PAGE 02 — LEADERSHIP & MANAGEMENT
     ======================================================= */

  if (routeId === "leadership") {
    const sections: ContentSection[] = [
      {
        id: "leadership-approach",

        title: t(
          "Visionary Leadership. Entrepreneurial Execution. Institutional Discipline.",
          "Leadership visionnaire. Exécution entrepreneuriale. Discipline institutionnelle."
        ),

        paragraphs: [
          t(
            "At ELF-PROSPECTA-SAS, our leadership model connects ownership, governance, strategic leadership and operational management, creating a clear pathway from vision to strategy, execution, performance and sustainable value.",
            "Chez ELF-PROSPECTA-SAS, notre modèle de leadership relie l'actionnariat, la gouvernance, la direction stratégique et la gestion opérationnelle, établissant un chemin clair de la vision à la stratégie, à l'exécution, à la performance et à la création de valeur durable."
          ),
        ],

        layout: "text",
        theme: "light",
      },

      {
        id: "governance-hierarchy",

        eyebrow: t(
          "Institutional Structure",
          "Structure institutionnelle"
        ),

        title: t(
          "Governance & Management Hierarchy",
          "Hiérarchie de gouvernance et de gestion"
        ),

        items: [
          {
            id: "shareholders",
            value: "01",

            title: t(
              "General Meeting of Shareholders",
              "Assemblée générale des actionnaires"
            ),

            description: t(
              "Provides ownership direction, oversight and approval of major corporate, strategic, financial and structural decisions.",
              "Assure l'orientation actionnariale, la supervision et l'approbation des principales décisions institutionnelles, stratégiques, financières et structurelles."
            ),
          },

          {
            id: "board-of-advisors",
            value: "02",

            title: t(
              "Board of Advisors",
              "Conseil consultatif"
            ),

            description: t(
              "Provides strategic oversight, reviews major matters and supports governance, risk management and organizational performance.",
              "Assure la supervision stratégique, examine les questions majeures et soutient la gouvernance, la gestion des risques et la performance organisationnelle."
            ),
          },

          {
            id: "chairman",
            value: "03",

            title: t(
              "Chairman",
              "Président"
            ),

            description: t(
              "Provides executive leadership, translates corporate vision into strategy and coordinates strategic execution.",
              "Assure la direction exécutive, traduit la vision de l'entreprise en stratégie et coordonne l'exécution stratégique."
            ),
          },

          {
            id: "company-managers",
            value: "04",

            title: t(
              "Company Managers",
              "Responsables de l'entreprise"
            ),

            description: t(
              "Implement approved plans, manage resources and personnel, coordinate operations and deliver measurable performance.",
              "Mettent en œuvre les plans approuvés, gèrent les ressources et le personnel, coordonnent les opérations et assurent des performances mesurables."
            ),
          },

          {
            id: "operating-units",
            value: "05",

            title: t(
              "Operating Units",
              "Unités opérationnelles"
            ),

            description: t(
              "Apply specialized expertise and operational capabilities to execute projects, deliver services and create value.",
              "Mobilisent leurs expertises spécialisées et leurs capacités opérationnelles pour exécuter les projets, fournir les services et créer de la valeur."
            ),
          },
        ],

        layout: "cards",
        theme: "soft",
      },

      {
        id: "leadership-value-chain",

        title: t(
          "From Vision to Sustainable Value",
          "De la vision à la valeur durable"
        ),

        items: [
          {
            id: "vision",
            value: "01",
            title: t("Vision", "Vision"),
          },
          {
            id: "strategy",
            value: "02",
            title: t("Strategy", "Stratégie"),
          },
          {
            id: "execution",
            value: "03",
            title: t("Execution", "Exécution"),
          },
          {
            id: "performance",
            value: "04",
            title: t("Performance", "Performance"),
          },
          {
            id: "sustainable-value",
            value: "05",
            title: t(
              "Sustainable Value",
              "Valeur durable"
            ),
          },
        ],

        layout: "cards",
        theme: "light",
      },

      {
        id: "institutional-discipline",

        title: t(
          "Responsible Leadership and Accountable Execution",
          "Leadership responsable et exécution transparente"
        ),

        paragraphs: [
          t(
            "Our governance framework establishes clear lines of authority, accountability, oversight and ethical responsibility, supporting disciplined growth while protecting the legitimate interests of shareholders, investors, clients, partners, employees, communities and other stakeholders.",
            "Notre cadre de gouvernance établit des lignes claires d'autorité, de responsabilité, de supervision et d'éthique, favorisant une croissance rigoureuse tout en protégeant les intérêts légitimes des actionnaires, investisseurs, clients, partenaires, employés, communautés et autres parties prenantes."
          ),
        ],

        layout: "cta",
        theme: "dark",

        cta: {
          primary: {
            label: t(
              "Meet Our Team",
              "Rencontrer notre équipe"
            ),

            routeId: "team",
          },

          secondary: {
            label: t(
              "Corporate Governance",
              "Gouvernance d'entreprise"
            ),

            routeId: "governance",
          },
        },
      },
    ];

    return createPage(
      t(
        "Leadership & Management",
        "Leadership et gestion"
      ),

      t(
        "Discover the leadership model, management hierarchy and institutional approach guiding strategy, execution and sustainable value creation at ELF-PROSPECTA-SAS.",
        "Découvrez le modèle de leadership, la hiérarchie de gestion et l'approche institutionnelle qui guident la stratégie, l'exécution et la création de valeur durable chez ELF-PROSPECTA-SAS."
      ),

      t(
        "Vision. Strategy. Execution.",
        "Vision. Stratégie. Exécution."
      ),

      sections,

      [
        "about",
        "chairmansMessage",
        "team",
        "governance",
        "missionVisionValues",
      ]
    );
  }

  /* =======================================================
     PAGE 03 — MEET THE TEAM
     ======================================================= */

  function profile(
    id: string,
    name: string,
    role: string,
    introduction: string,
    paragraphs: string[],
    expertise: string[],
    filename: string,
    index: number
  ): ContentSection {
    return {
      id,
      title: name,
      eyebrow: role,
      introduction,
      paragraphs,
      bullets: expertise,

      image: portrait(
        filename,
        name
      ),

      layout: "split",

      theme:
        index % 2 === 0
          ? "light"
          : "soft",
    };
  }

  const sections: ContentSection[] = [
    {
      id: "team-overview",

      title: t(
        "Diverse Expertise. Integrated Thinking. One Shared Vision.",
        "Une expertise diversifiée. Une réflexion intégrée. Une vision commune."
      ),

      paragraphs: [
        t(
          "Behind ELF–PROSPECTA–SAS is a multidisciplinary team bringing together diverse experience, perspectives and capabilities to identify opportunities, navigate complexity and deliver results.",
          "Derrière ELF–PROSPECTA–SAS se trouve une équipe multidisciplinaire réunissant des expériences, des perspectives et des compétences variées pour identifier les opportunités, gérer la complexité et obtenir des résultats."
        ),

        t(
          "Our team brings together more than 100 years of combined experience across private equity, investment banking, real estate transactions, asset management, project management, financial management and accounting, strategic planning, enterprise development, entrepreneurship and advisory services.",
          "Notre équipe réunit plus de 100 années d'expérience cumulée dans le capital-investissement, la banque d'investissement, les transactions immobilières, la gestion d'actifs, la gestion de projets, la gestion financière et la comptabilité, la planification stratégique, le développement des entreprises, l'entrepreneuriat et les services de conseil."
        ),

        t(
          "This integrated expertise enables us to anticipate challenges, manage risk, strengthen decision-making and translate strategic insight into disciplined execution and lasting value.",
          "Cette expertise intégrée nous permet d'anticiper les défis, de gérer les risques, de renforcer la prise de décision et de traduire les orientations stratégiques en exécution rigoureuse et en valeur durable."
        ),
      ],

      layout: "text",
      theme: "light",
      showInSectionNavigation: false,
    },

    /* =====================================================
       01 — ENDELEY NDEMBA MBELLA
       ===================================================== */

    profile(
      "endeley-ndemba-mbella",

      "Endeley Ndemba Mbella",

      t(
        "Founder & Chairman",
        "Fondateur et président"
      ),

      t(
        "Vision. Execution. Enterprise. Enduring Value.",
        "Vision. Exécution. Entreprise. Valeur durable."
      ),

      [
        t(
          "Endeley is the Founder and Chairman of ELF–PROSPECTA, bringing more than 25 years of entrepreneurial and professional experience across company leadership, project management, contracting, land development, civil works, real estate transactions, asset management and strategic business development.",
          "Endeley est le fondateur et président d'ELF–PROSPECTA. Il possède plus de 25 années d'expérience entrepreneuriale et professionnelle dans la direction d'entreprise, la gestion de projets, les contrats, l'aménagement foncier, le génie civil, les transactions immobilières, la gestion d'actifs et le développement stratégique des affaires."
        ),

        t(
          "As former Managing Director of Prospecta Company Ltd, he developed extensive experience in company administration, asset development and business development, laying the foundations for the ELF–PROSPECTA platform.",
          "Ancien directeur général de Prospecta Company Ltd, il a acquis une vaste expérience en administration d'entreprise, développement d'actifs et développement commercial, jetant les bases de la plateforme ELF–PROSPECTA."
        ),

        t(
          "He also serves as Chairman of BRESHCOOP-BOD and Board Member of FARMER-NETWORK, supporting real estate development, rural empowerment and sustainable agriculture. He remains engaged in inclusive-development initiatives and mentors emerging entrepreneurs and leaders.",
          "Il exerce également les fonctions de président de BRESHCOOP-BOD et de membre du conseil de FARMER-NETWORK, soutenant le développement immobilier, l'autonomisation rurale et l'agriculture durable. Il reste engagé dans des initiatives de développement inclusif et accompagne les entrepreneurs et dirigeants émergents."
        ),

        t(
          "Education: Bachelor's Degree in Sociology and Management, University of Buea, Cameroon.",
          "Formation : licence en sociologie et management, Université de Buea, Cameroun."
        ),

        t(
          "His leadership philosophy: See the opportunity. Build the capability. Execute with discipline. Create enduring value.",
          "Sa philosophie de leadership : voir l'opportunité, développer les capacités, agir avec discipline et créer une valeur durable."
        ),

        t(
          "His vision is to position ELF–PROSPECTA as a trusted African platform for unlocking opportunities, building sustainable assets and creating lasting value.",
          "Sa vision est de positionner ELF–PROSPECTA comme une plateforme africaine de confiance pour libérer les opportunités, développer des actifs durables et créer une valeur pérenne."
        ),
      ],

      [
        t(
          "Investment & Business Development",
          "Investissement et développement commercial"
        ),

        t(
          "Real Estate & Project Development",
          "Immobilier et développement de projets"
        ),

        t(
          "Asset & Portfolio Management",
          "Gestion d'actifs et de portefeuilles"
        ),

        t(
          "Operational Execution & Strategic Partnerships",
          "Exécution opérationnelle et partenariats stratégiques"
        ),

        t(
          "Sustainable and Impact-Oriented Initiatives",
          "Initiatives durables et orientées vers l'impact"
        ),
      ],

      "endeley-ndemba-mbella.webp",

      0
    ),

    /* =====================================================
       02 — KUM HYCIENTH
       ===================================================== */

    profile(
      "kum-hycienth",

      "Kum Hycienth",

      t(
        "Financial Advisor",
        "Conseiller financier"
      ),

      t(
        "Financial Insight. Strategic Discipline. Sustainable Growth.",
        "Expertise financière. Discipline stratégique. Croissance durable."
      ),

      [
        t(
          "Hycienth is an experienced finance professional with more than 20 years of expertise in accounting, auditing, financial analysis and investment management. At ELF–PROSPECTA, he advises on investment, risk management and sustainable growth.",
          "Hycienth est un professionnel expérimenté de la finance, possédant plus de 20 années d'expertise en comptabilité, audit, analyse financière et gestion des investissements. Chez ELF–PROSPECTA, il conseille en matière d'investissement, de gestion des risques et de croissance durable."
        ),

        t(
          "He previously served as Finance Director at Kenko Foundation, Assistant Lecturer at the Catholic University Institute of Buea, and Freelance Financial Writer.",
          "Il a précédemment occupé les fonctions de directeur financier à Kenko Foundation, d'enseignant assistant au Catholic University Institute of Buea et de rédacteur financier indépendant."
        ),

        t(
          "Education: Post-Graduate Certificate in Business Administration, University of Wales; M.Sc. in Accounting and Finance, Umeå University; B.Sc. in Accounting, University of Buea.",
          "Formation : certificat de troisième cycle en administration des affaires, Université du pays de Galles ; master en comptabilité et finance, Université d'Umeå ; licence en comptabilité, Université de Buea."
        ),

        t(
          "He brings analytical rigor, financial discipline and responsible stewardship to the firm's investment and growth ambitions.",
          "Il apporte rigueur analytique, discipline financière et gestion responsable aux ambitions d'investissement et de croissance de l'entreprise."
        ),
      ],

      [
        t(
          "Financial management, forecasting and investment analysis",
          "Gestion financière, prévisions et analyse des investissements"
        ),

        t(
          "Financial controls, risk mitigation and compliance systems",
          "Contrôles financiers, atténuation des risques et systèmes de conformité"
        ),

        t(
          "Data analysis and technology: Microsoft Office, SPSS, EViews and STATA",
          "Analyse de données et technologie : Microsoft Office, SPSS, EViews et STATA"
        ),
      ],

      "kum-hycienth.webp",

      1
    ),

    /* =====================================================
       03 — MARLENE VICTOR
       ===================================================== */

    profile(
      "marlene-victor",

      "Marlene Victor",

      t(
        "Founding Partner & Human Resources Advisor",
        "Associée fondatrice et conseillère en ressources humaines"
      ),

      t(
        "People. Capability. Culture. Growth.",
        "Talents. Compétences. Culture. Croissance."
      ),

      [
        t(
          "Marlene brings more than 20 years of experience in human resources and administration, specializing in talent development, organizational systems, workforce planning and aligning people with strategic objectives.",
          "Marlene possède plus de 20 années d'expérience en ressources humaines et administration, spécialisée dans le développement des talents, les systèmes organisationnels, la planification des effectifs et l'alignement des équipes sur les objectifs stratégiques."
        ),

        t(
          "She previously served in administrative and human resources roles at the National Epidemiology Center, Sight savers International and Buea Transporters Credit Union.",
          "Elle a précédemment occupé des fonctions administratives et de ressources humaines au National Epidemiology Center, à Sight savers International et à Buea Transporters Credit Union."
        ),

        t(
          "Her experience includes improving HR operations, organizational efficiency, commercial performance and sustainable growth through people-focused leadership.",
          "Son expérience comprend l'amélioration des opérations de ressources humaines, de l'efficacité organisationnelle, de la performance commerciale et de la croissance durable grâce à un leadership centré sur les personnes."
        ),

        t(
          "Education: LL.B. (Licence en Droit), University of Yaoundé.",
          "Formation : licence en droit, Université de Yaoundé."
        ),

        t(
          "Her leadership philosophy: strong enterprises are built by developing strong people.",
          "Sa philosophie de leadership : les entreprises solides se construisent en développant des personnes compétentes."
        ),
      ],

      [
        t(
          "Talent development, retention and empowerment",
          "Développement, fidélisation et autonomisation des talents"
        ),

        t(
          "Organizational development and strategic alignment",
          "Développement organisationnel et alignement stratégique"
        ),

        t(
          "Building engaged, accountable and high-performing teams",
          "Construction d'équipes engagées, responsables et performantes"
        ),
      ],

      "marlene-victor.webp",

      2
    ),

    /* =====================================================
       04 — CHARLES EFOKOA
       ===================================================== */

    profile(
      "charles-efokoa",

      "Charles Efokoa",

      t(
        "Founding Partner & Public Relations Advisor",
        "Associé fondateur et conseiller en relations publiques"
      ),

      t(
        "Communication. Reputation. Influence.",
        "Communication. Réputation. Influence."
      ),

      [
        t(
          "Charles brings more than 15 years of experience in public relations, brand management, stakeholder engagement and institutional positioning. As Founding Partner and advisor, he contributes to strengthening the firm's public profile and stakeholder relationships.",
          "Charles possède plus de 15 années d'expérience en relations publiques, gestion de marque, engagement des parties prenantes et positionnement institutionnel. En tant qu'associé fondateur et conseiller, il contribue à renforcer la visibilité de l'entreprise et ses relations avec les parties prenantes."
        ),

        t(
          "His professional experience includes serving as Public Relations Officer at Makuna International, Assistant Manager at Botafogo Football Club and Board Member of BRESHCOOP-BOD.",
          "Son expérience professionnelle comprend les fonctions de responsable des relations publiques à Makuna International, de responsable adjoint à Botafogo Football Club et de membre du conseil de BRESHCOOP-BOD."
        ),

        t(
          "Education: Certificate in Marketing.",
          "Formation : certificat en marketing."
        ),

        t(
          "With media acumen and a creative, results-oriented approach, he helps position ELF–PROSPECTA for greater visibility, credibility and influence. He transforms relationships into lasting value.",
          "Grâce à sa maîtrise des médias et à une approche créative orientée vers les résultats, il contribue à renforcer la visibilité, la crédibilité et l'influence d'ELF–PROSPECTA. Il transforme les relations en valeur durable."
        ),
      ],

      [
        t(
          "Stakeholder engagement across markets and communities",
          "Engagement des parties prenantes sur les marchés et dans les communautés"
        ),

        t(
          "Public relations, communication and brand management",
          "Relations publiques, communication et gestion de marque"
        ),

        t(
          "Market insight and real estate understanding",
          "Connaissance des marchés et du secteur immobilier"
        ),
      ],

      "charles-efokoa.webp",

      3
    ),

    /* =====================================================
       05 — ANDREAS EKEMA
       ===================================================== */

    profile(
      "andreas-ekema",

      "Andreas Ekema",

      t(
        "Strategic Planning & Risk Management Advisor",
        "Conseiller en planification stratégique et gestion des risques"
      ),

      t(
        "Strategy. Risk. Resilience.",
        "Stratégie. Risques. Résilience."
      ),

      [
        t(
          "Andreas is a seasoned professional with more than 15 years of experience in strategic planning, risk management, compliance and organizational support. At ELF–PROSPECTA, he supports informed decision-making, risk mitigation, regulatory compliance and operational resilience.",
          "Andreas est un professionnel expérimenté possédant plus de 15 années d'expérience en planification stratégique, gestion des risques, conformité et soutien organisationnel. Chez ELF–PROSPECTA, il soutient la prise de décision éclairée, l'atténuation des risques, la conformité réglementaire et la résilience opérationnelle."
        ),

        t(
          "He previously served as Business Development Assistant and Manager at Unique Auto Ltd and as Founder and CEO of the Lean on Me Foundation.",
          "Il a précédemment occupé les fonctions d'assistant puis de responsable du développement commercial chez Unique Auto Ltd, ainsi que de fondateur et directeur général de la Lean on Me Foundation."
        ),

        t(
          "Education: B.Sc. and M.Sc. in Management, University of Buea.",
          "Formation : licence et master en management, Université de Buea."
        ),

        t(
          "Andreas helps translate uncertainty into preparedness, strengthening strategic discipline, managing risk and supporting resilient and sustainable growth.",
          "Andreas contribue à transformer l'incertitude en préparation, en renforçant la discipline stratégique, en gérant les risques et en soutenant une croissance résiliente et durable."
        ),
      ],

      [
        t(
          "Strategic risk identification and mitigation",
          "Identification et atténuation des risques stratégiques"
        ),

        t(
          "Financial and legal compliance, reporting, annual accounts and tax obligations",
          "Conformité financière et juridique, rapports, comptes annuels et obligations fiscales"
        ),

        t(
          "Environmental, health, safety and regulatory compliance",
          "Conformité environnementale, sanitaire, sécuritaire et réglementaire"
        ),
      ],

      "andreas-ekema.webp",

      4
    ),

    /* =====================================================
       06 — SUSAN AKO
       ===================================================== */

    profile(
      "susan-ako",

      "Susan Ako",

      t(
        "Inclusive Development Advisor",
        "Conseillère en développement inclusif"
      ),

      t(
        "Advancing Inclusive Growth. Supporting Effective Delivery.",
        "Promouvoir la croissance inclusive. Soutenir une mise en œuvre efficace."
      ),

      [
        t(
          "Susan Ako is an experienced development professional with more than 20 years of expertise in gender, inclusion, diversity, community engagement and organizational support.",
          "Susan Ako est une professionnelle expérimentée du développement, possédant plus de 20 années d'expertise en genre, inclusion, diversité, engagement communautaire et soutien organisationnel."
        ),

        t(
          "At ELF–PROSPECTA, she helps integrate social-development perspectives into initiatives designed to promote inclusive growth, strengthen community outcomes and create sustainable value.",
          "Chez ELF–PROSPECTA, elle contribue à intégrer les perspectives de développement social dans les initiatives visant à promouvoir une croissance inclusive, à améliorer les résultats communautaires et à créer une valeur durable."
        ),

        t(
          "Her professional value lies in connecting development priorities with practical coordination, stakeholder engagement, administrative efficiency and implementation support.",
          "Sa valeur professionnelle réside dans sa capacité à relier les priorités de développement à la coordination pratique, à l'engagement des parties prenantes, à l'efficacité administrative et au soutien à la mise en œuvre."
        ),

        t(
          "Before joining ELF–PROSPECTA, she served as Community Liaison Officer with the World Food Programme and Administrative Assistant at Euro Oil Ltd.",
          "Avant de rejoindre ELF–PROSPECTA, elle a exercé les fonctions d'agente de liaison communautaire auprès du Programme alimentaire mondial et d'assistante administrative chez Euro Oil Ltd."
        ),

        t(
          "Education: B.Sc. in Gender and Women's Studies and M.Sc. in Development Studies.",
          "Formation : licence en études de genre et des femmes et master en études du développement."
        ),

        t(
          "Susan combines development insight, community sensitivity and organizational reliability to support commercially sound, socially responsive and inclusive growth initiatives.",
          "Susan associe expertise en développement, sensibilité communautaire et fiabilité organisationnelle pour soutenir des initiatives de croissance commercialement viables, socialement responsables et inclusives."
        ),
      ],

      [
        t(
          "Inclusive and community development",
          "Développement inclusif et communautaire"
        ),

        t(
          "Gender equity and social inclusion",
          "Équité de genre et inclusion sociale"
        ),

        t(
          "Stakeholder and community engagement",
          "Engagement des parties prenantes et des communautés"
        ),

        t(
          "Program and organizational support",
          "Soutien aux programmes et aux organisations"
        ),

        t(
          "Information and records management",
          "Gestion de l'information et des documents"
        ),
      ],

      "susan-ako.webp",

      5
    ),

    /* =====================================================
       07 — CLIFFORD NKWETEYIM
       ===================================================== */

    profile(
      "clifford-nkweteyim",

      "Clifford Nkweteyim, FCCA",

      t(
        "Strategic Planning, Operations & Compliance Advisor",
        "Conseiller en planification stratégique, opérations et conformité"
      ),

      t(
        "Strategy. Execution. Integrity.",
        "Stratégie. Exécution. Intégrité."
      ),

      [
        t(
          "Clifford Nkweteyim, FCCA, is a Certified Chartered Accountant and Project Manager with more than 20 years of experience spanning finance, operations, project management and regulatory compliance, particularly within financial services.",
          "Clifford Nkweteyim, FCCA, est un expert-comptable certifié et chef de projet possédant plus de 20 années d'expérience en finance, opérations, gestion de projets et conformité réglementaire, notamment dans les services financiers."
        ),

        t(
          "As an Advisor at ELF–PROSPECTA, he helps strengthen operational performance, financial discipline, risk management and regulatory integrity.",
          "En tant que conseiller chez ELF–PROSPECTA, il contribue à renforcer la performance opérationnelle, la discipline financière, la gestion des risques et l'intégrité réglementaire."
        ),

        t(
          "He combines financial expertise, strategic thinking, operational discipline and governance insight to support the continued growth and institutional resilience of ELF–PROSPECTA.",
          "Il associe expertise financière, réflexion stratégique, discipline opérationnelle et connaissance de la gouvernance pour soutenir la croissance continue et la résilience institutionnelle d'ELF–PROSPECTA."
        ),

        t(
          "His focus is turning strategy into disciplined execution while strengthening the systems, controls and capabilities that enable sustainable growth.",
          "Son objectif est de transformer la stratégie en exécution rigoureuse tout en renforçant les systèmes, les contrôles et les capacités qui permettent une croissance durable."
        ),
      ],

      [
        t(
          "Strategic leadership and organizational transformation",
          "Leadership stratégique et transformation organisationnelle"
        ),

        t(
          "Project management, scope, time and budget",
          "Gestion de projets, périmètre, délais et budget"
        ),

        t(
          "Financial analysis and risk management",
          "Analyse financière et gestion des risques"
        ),

        t(
          "Compliance and financial crime prevention",
          "Conformité et prévention de la criminalité financière"
        ),

        t(
          "Leadership, mentoring and team development",
          "Leadership, mentorat et développement des équipes"
        ),

        t(
          "Policy and process optimization",
          "Optimisation des politiques et des processus"
        ),
      ],

      "clifford-nkweteyim.webp",

      6
    ),

    /* =====================================================
       TEAM CLOSING SECTION
       ===================================================== */

    {
      id: "shared-vision",

      title: t(
        "One Shared Vision",
        "Une vision commune"
      ),

      paragraphs: [
        t(
          "Our multidisciplinary team brings together diverse capabilities, perspectives and experience in support of disciplined execution, responsible stewardship and lasting value creation.",
          "Notre équipe multidisciplinaire réunit des compétences, des perspectives et des expériences diverses au service d'une exécution rigoureuse, d'une gestion responsable et de la création de valeur durable."
        ),
      ],

      layout: "cta",
      theme: "dark",
      showInSectionNavigation: false,

      cta: {
        primary: {
          label: t(
            "Explore Our Leadership",
            "Découvrir notre leadership"
          ),

          routeId: "leadership",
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
      "Meet the Team",
      "Découvrez notre équipe"
    ),

    t(
      "Meet the founder, management and multidisciplinary advisory team behind ELF–PROSPECTA–SAS, bringing together expertise in investment, finance, enterprise development, governance and strategic execution.",
      "Découvrez le fondateur, la direction et l'équipe consultative multidisciplinaire d'ELF–PROSPECTA–SAS, réunissant des expertises en investissement, finance, développement des entreprises, gouvernance et exécution stratégique."
    ),

    t(
      "The People Behind Our Vision",
      "Les personnes derrière notre vision"
    ),

    sections,

    [
      "about",
      "chairmansMessage",
      "leadership",
      "strengths",
      "missionVisionValues",
    ]
  );
}
