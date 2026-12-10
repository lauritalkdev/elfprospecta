
import type { Locale } from "@/config/locales";

import type { RouteId } from "@/config/routes";

import type {
  PageContent,
  ContentSection,
  ContentImage,
} from "@/types/content";

import { MEDIA_FOLDERS } from "@/config/media";

import { SITE_CONFIG } from "@/config/site";

import { HOME_HERO_SLIDES } from "./home-hero";

/* =========================================================
   ELF-PROSPECTA-SAS
   Permanent bilingual homepage content

   Source:
   FIN HOME PAGE CONTENT update.docx
   ========================================================= */

export function buildHomeContent(
  locale: Locale
): PageContent {
  const t = (
    en: string,
    fr: string
  ): string => locale === "en" ? en : fr;

  function image(
    filename: string,
    en: string,
    fr: string
  ): ContentImage {
    return {
      src: `${MEDIA_FOLDERS.home}/${filename}`,
      alt: t(en, fr),
      aspect: "landscape",
      position: "center",
    };
  }

  function readMore(routeId: RouteId) {
    return {
      primary: {
        label: t(
          "Read More",
          "En savoir plus"
        ),
        routeId,
      },
    };
  }

  const sections: ContentSection[] = [

    /* =====================================================
       01 — Our Strengths
       ===================================================== */

    {
      id: "our-strengths",

      eyebrow: t(
        "Our Strengths",
        "Nos atouts"
      ),

      title: t(
        "African Roots. International Reach. Sustainable Ambition.",
        "Des racines africaines. Une portée internationale. Une ambition durable."
      ),

      paragraphs: [
        t(
          "Rooted in Africa and guided by global standards, ELF–PROSPECTA combines local market insight, global perspectives, strategic expertise, and a long-term commitment to sustainable value creation.",
          "Ancrée en Afrique et guidée par des normes internationales, ELF–PROSPECTA associe connaissance des marchés locaux, perspectives mondiales, expertise stratégique et engagement à long terme en faveur de la création de valeur durable."
        ),

        t(
          "Our platform connects investors, businesses, institutions, entrepreneurs, and development partners to opportunities across emerging markets, bridging capital, knowledge, innovation, and strategic partnerships.",
          "Notre plateforme met en relation les investisseurs, les entreprises, les institutions, les entrepreneurs et les partenaires du développement avec les opportunités des marchés émergents, en reliant les capitaux, les connaissances, l'innovation et les partenariats stratégiques."
        ),

        t(
          "Our strength lies in building and sustaining trusted relationships through a diverse and high-caliber network.",
          "Notre force réside dans la création et le maintien de relations de confiance grâce à un réseau diversifié et de haut niveau."
        ),
      ],

      bullets: [
        t(
          "Local Knowledge, Global Perspective",
          "Connaissance locale, perspective mondiale"
        ),

        t(
          "Strategic Insight and Market Intelligence",
          "Expertise stratégique et intelligence économique"
        ),

        t(
          "Strong Execution and Practical Solutions",
          "Exécution efficace et solutions pratiques"
        ),

        t(
          "Innovation and Entrepreneurial Thinking",
          "Innovation et esprit entrepreneurial"
        ),

        t(
          "Responsible Investment and Sound Governance",
          "Investissement responsable et bonne gouvernance"
        ),

        t(
          "Trusted, Long-Term Partnerships",
          "Partenariats de confiance à long terme"
        ),

        t(
          "Integrated Investment and Advisory Capabilities",
          "Capacités intégrées d'investissement et de conseil"
        ),
      ],

      image: image(
        "our-strengths.webp",
        "Illustrative African commercial district representing local expertise and international opportunity.",
        "Illustration d'un quartier commercial africain représentant l'expertise locale et les opportunités internationales."
      ),

      layout: "split",

      theme: "light",

      cta: readMore("strengths"),
    },

    /* =====================================================
       02 — Asset and Portfolio Management
       ===================================================== */

    {
      id: "asset-portfolio-management",

      eyebrow: t(
        "Investment & Asset Management",
        "Investissement et gestion d'actifs"
      ),

      title: t(
        "You Focus on What Matters Most.",
        "Concentrez-vous sur ce qui compte le plus."
      ),

      introduction: t(
        "We'll help keep your investments and assets working towards the future you're building.",
        "Nous vous aidons à orienter vos investissements et vos actifs vers l'avenir que vous construisez."
      ),

      paragraphs: [
        t(
          "Building a secure and prosperous future requires more than owning assets. It requires strategic direction, disciplined management, informed decisions, and a long-term perspective.",
          "Construire un avenir sûr et prospère exige plus que la détention d'actifs. Cela nécessite une orientation stratégique, une gestion rigoureuse, des décisions éclairées et une vision à long terme."
        ),

        t(
          "We help keep your capital, properties, enterprises, and productive assets aligned with your goals and positioned for sustainable growth.",
          "Nous vous aidons à aligner vos capitaux, vos biens immobiliers, vos entreprises et vos actifs productifs sur vos objectifs afin de favoriser une croissance durable."
        ),

        t(
          "We seek to preserve value, unlock potential, improve performance, and turn today's resources into tomorrow's opportunities.",
          "Nous cherchons à préserver la valeur, à libérer le potentiel, à améliorer les performances et à transformer les ressources d'aujourd'hui en opportunités de demain."
        ),
      ],

      image: image(
        "asset-management.webp",
        "Illustrative portfolio management professionals reviewing investment assets.",
        "Illustration de professionnels de la gestion de portefeuille examinant des actifs d'investissement."
      ),

      layout: "split",

      theme: "soft",

      cta: readMore("assetManagement"),
    },

    /* =====================================================
       03 — Investment Partnerships
       ===================================================== */

    {
      id: "investment-partnerships",

      eyebrow: t(
        "Strategic Partnerships",
        "Partenariats stratégiques"
      ),

      title: t(
        "Every Partnership Is Designed Around Opportunity, Purpose, and Impact.",
        "Chaque partenariat est conçu autour de l'opportunité, de la finalité et de l'impact."
      ),

      paragraphs: [
        t(
          "Every project, market, and asset presents different opportunities and challenges. We design flexible, purpose-built investment and development structures around the specific objectives of our partners.",
          "Chaque projet, marché et actif présente des opportunités et des défis différents. Nous concevons des structures flexibles d'investissement et de développement adaptées aux objectifs spécifiques de nos partenaires."
        ),

        t(
          "Going beyond conventional special-purpose vehicle structures, we bring together investment structuring, project development, technical expertise, and portfolio management to connect capital with carefully identified opportunities across African markets.",
          "Au-delà des structures conventionnelles de véhicules d'investissement dédiés, nous associons structuration des investissements, développement de projets, expertise technique et gestion de portefeuille afin de relier les capitaux à des opportunités soigneusement identifiées sur les marchés africains."
        ),

        t(
          "Our approach is designed to unlock scale, improve transparency, manage complexity, and create sustainable assets and long-term value.",
          "Notre approche vise à favoriser le changement d'échelle, à améliorer la transparence, à gérer la complexité et à créer des actifs durables ainsi qu'une valeur à long terme."
        ),
      ],

      image: image(
        "strategic-partnerships.webp",
        "Illustrative strategic partners reviewing a development proposal.",
        "Illustration de partenaires stratégiques examinant une proposition de développement."
      ),

      layout: "split",

      theme: "light",

      cta: readMore("partnerships"),
    },

    /* =====================================================
       04 — Sustainability
       ===================================================== */

    {
      id: "enduring-value",

      eyebrow: t(
        "Building Value That Endures",
        "Construire une valeur durable"
      ),

      title: t(
        "Sustainability as a Driver of Long-Term Value",
        "La durabilité comme moteur de valeur à long terme"
      ),

      paragraphs: [
        t(
          "Sustainability is embedded in how we evaluate opportunities, allocate capital, develop assets, and build enterprises.",
          "La durabilité est intégrée à notre manière d'évaluer les opportunités, d'allouer les capitaux, de développer des actifs et de construire des entreprises."
        ),

        t(
          "We focus on investments where responsible practices can strengthen asset quality, enhance resilience, manage long-term risks, improve competitiveness, and support sustainable growth.",
          "Nous privilégions les investissements pour lesquels des pratiques responsables peuvent renforcer la qualité des actifs, améliorer la résilience, gérer les risques à long terme, accroître la compétitivité et soutenir une croissance durable."
        ),

        t(
          "Through disciplined investment, accountable governance, sustainable business practices, and strategic partnerships, we seek durable financial value alongside measurable economic, social, and environmental outcomes.",
          "Grâce à des investissements rigoureux, une gouvernance responsable, des pratiques commerciales durables et des partenariats stratégiques, nous recherchons une valeur financière durable associée à des résultats économiques, sociaux et environnementaux mesurables."
        ),
      ],

      image: image(
        "sustainable-value.webp",
        "Illustrative sustainable assets integrating modern infrastructure and environmental responsibility.",
        "Illustration d'actifs durables intégrant des infrastructures modernes et la responsabilité environnementale."
      ),

      layout: "split",

      theme: "dark",

      cta: {
        title: t(
          "Invest Responsibly. Build Resilience. Create Enduring Value.",
          "Investir de manière responsable. Renforcer la résilience. Créer une valeur durable."
        ),

        ...readMore("responsibleInvestment"),
      },
    },

    /* =====================================================
       05 — Experience and Execution
       ===================================================== */

    {
      id: "integrated-execution",

      eyebrow: t(
        "Experience. Local Insight. Integrated Execution.",
        "Expérience. Connaissance locale. Exécution intégrée."
      ),

      title: t(
        "Turning Market Intelligence into Investable Value.",
        "Transformer l'intelligence économique en valeur d'investissement."
      ),

      paragraphs: [
        t(
          "We seek high-potential opportunities in underserved and growing markets, supported by local insight, multidisciplinary expertise, strategic partnerships, and hands-on execution.",
          "Nous recherchons des opportunités à fort potentiel sur les marchés insuffisamment desservis et en croissance, en nous appuyant sur une connaissance locale, une expertise multidisciplinaire, des partenariats stratégiques et une exécution concrète."
        ),

        t(
          "Our integrated model combines opportunity origination, rigorous assessment, investment structuring, project execution, asset development, and active portfolio management.",
          "Notre modèle intégré associe identification des opportunités, évaluation rigoureuse, structuration des investissements, exécution de projets, développement d'actifs et gestion active de portefeuille."
        ),

        t(
          "We seek to help investors navigate complex markets, manage development risks, deploy capital with discipline, and build durable value over the investment lifecycle.",
          "Nous cherchons à aider les investisseurs à évoluer sur des marchés complexes, à gérer les risques de développement, à déployer leurs capitaux avec discipline et à construire une valeur durable tout au long du cycle d'investissement."
        ),
      ],

      items: [
        {
          id: "differentiated-access",

          title: t(
            "Differentiated Access",
            "Accès différencié"
          ),
        },

        {
          id: "disciplined-capital",

          title: t(
            "Disciplined Capital",
            "Gestion rigoureuse du capital"
          ),
        },

        {
          id: "stronger-execution",

          title: t(
            "Stronger Execution",
            "Exécution renforcée"
          ),
        },

        {
          id: "enduring-value",

          title: t(
            "Enduring Value",
            "Valeur durable"
          ),
        },
      ],

      layout: "cards",

      theme: "light",

      cta: readMore("valueCreation"),
    },

    /* =====================================================
       06 — Impact Investing
       ===================================================== */

    {
      id: "impact-investing",

      eyebrow: t(
        "Impact Investing & SDG Value Creation",
        "Investissement à impact et création de valeur liée aux ODD"
      ),

      title: t(
        "Where Capital Meets Purpose—and Purpose Creates Value.",
        "Quand le capital rencontre une finalité qui crée de la valeur."
      ),

      paragraphs: [
        t(
          "At ELF–PROSPECTA, impact is not an add-on to investing. It is embedded in how we think, allocate capital, build ventures, and create value.",
          "Chez ELF–PROSPECTA, l'impact n'est pas un complément à l'investissement. Il est intégré à notre réflexion, à l'allocation des capitaux, au développement des entreprises et à la création de valeur."
        ),

        t(
          "We invest in opportunities where financial performance and measurable economic, social, and environmental value can grow together.",
          "Nous investissons dans des opportunités où les performances financières et la valeur économique, sociale et environnementale mesurable peuvent progresser ensemble."
        ),

        t(
          "According to the Global Impact Investing Network (GIIN), impact investing involves investments made with the intention of generating positive, measurable social and environmental impact alongside financial returns.",
          "Selon le Global Impact Investing Network (GIIN), l'investissement à impact consiste à réaliser des investissements avec l'intention de générer un impact social et environnemental positif et mesurable, parallèlement à un rendement financier."
        ),
      ],

      bullets: [
        t(
          "Address critical social and environmental challenges.",
          "Répondre aux défis sociaux et environnementaux majeurs."
        ),

        t(
          "Drive sustainable economic growth.",
          "Stimuler une croissance économique durable."
        ),

        t(
          "Create measurable impact.",
          "Créer un impact mesurable."
        ),

        t(
          "Accelerate innovation and productivity.",
          "Accélérer l'innovation et la productivité."
        ),

        t(
          "Expand inclusive economic opportunity.",
          "Élargir les opportunités économiques inclusives."
        ),
      ],

      image: image(
        "impact-investing.webp",
        "Illustrative community development and productive enterprise activity.",
        "Illustration du développement communautaire et d'activités entrepreneuriales productives."
      ),

      layout: "split",

      theme: "soft",

      cta: readMore("impact"),
    },

    /* =====================================================
       07 — SDG Impact Priorities
       ===================================================== */

    {
      id: "sdg-priorities",

      eyebrow: t(
        "Our Focus",
        "Nos priorités"
      ),

      title: t(
        "Aligning Capital for the SDGs",
        "Aligner les capitaux sur les ODD"
      ),

      introduction: t(
        "Investing for Financial Value. Advancing Sustainable Development.",
        "Investir pour créer de la valeur financière. Promouvoir le développement durable."
      ),

      paragraphs: [
        t(
          "We seek to align capital with opportunities that generate sustainable financial returns alongside meaningful social, economic, and environmental outcomes.",
          "Nous cherchons à orienter les capitaux vers des opportunités générant des rendements financiers durables ainsi que des résultats sociaux, économiques et environnementaux significatifs."
        ),
      ],

      items: [
        {
          id: "sustainable-cities",

          icon: "building-2",

          title: t(
            "Inclusive & Sustainable Cities",
            "Villes inclusives et durables"
          ),

          description: t(
            "Housing, infrastructure, urban development, and resilient communities.",
            "Logement, infrastructures, développement urbain et communautés résilientes."
          ),
        },

        {
          id: "clean-energy",

          icon: "zap",

          title: t(
            "Clean Energy & Climate Action",
            "Énergie propre et action climatique"
          ),

          description: t(
            "Renewable energy, energy efficiency, climate resilience, and resource solutions.",
            "Énergies renouvelables, efficacité énergétique, résilience climatique et solutions de gestion des ressources."
          ),
        },

        {
          id: "agriculture",

          icon: "wheat",

          title: t(
            "Food, Agriculture & Rural Economies",
            "Alimentation, agriculture et économies rurales"
          ),

          description: t(
            "Productive agriculture, food systems, livelihoods, and sustainable value chains.",
            "Agriculture productive, systèmes alimentaires, moyens de subsistance et chaînes de valeur durables."
          ),
        },

        {
          id: "health",

          icon: "heart-pulse",

          title: t(
            "Health & Wellbeing",
            "Santé et bien-être"
          ),

          description: t(
            "Healthcare infrastructure, essential services, and health innovation.",
            "Infrastructures sanitaires, services essentiels et innovation en matière de santé."
          ),
        },

        {
          id: "education",

          icon: "graduation-cap",

          title: t(
            "Education & Human Capital",
            "Éducation et capital humain"
          ),

          description: t(
            "Education, skills development, technology, and entrepreneurship.",
            "Éducation, développement des compétences, technologie et entrepreneuriat."
          ),
        },

        {
          id: "digital-inclusion",

          icon: "monitor",

          title: t(
            "Digital & Technological Inclusion",
            "Inclusion numérique et technologique"
          ),

          description: t(
            "Digital infrastructure, innovation, connectivity, and productivity-enhancing solutions.",
            "Infrastructures numériques, innovation, connectivité et solutions d'amélioration de la productivité."
          ),
        },

        {
          id: "enterprise",

          icon: "briefcase-business",

          title: t(
            "Enterprise, Employment & Economic Opportunity",
            "Entreprise, emploi et opportunités économiques"
          ),

          description: t(
            "Initiatives that create jobs, strengthen supply chains, and expand productive capacity.",
            "Initiatives créant des emplois, renforçant les chaînes d'approvisionnement et développant les capacités productives."
          ),
        },

        {
          id: "responsible-production",

          icon: "recycle",

          title: t(
            "Responsible Production & Resource Use",
            "Production et utilisation responsables des ressources"
          ),

          description: t(
            "Resource efficiency, circular economy solutions, and environmentally responsible development.",
            "Utilisation efficace des ressources, solutions d'économie circulaire et développement respectueux de l'environnement."
          ),
        },
      ],

      layout: "grid",

      theme: "light",

      cta: readMore("sdgPriorities"),
    },

    /* =====================================================
       08 — Digital Africa
       ===================================================== */

    {
      id: "digital-africa",

      eyebrow: "PROSPECTA–ITIED",

      title: t(
        "Unlocking Africa’s Digital Future",
        "Libérer le potentiel numérique de l'Afrique"
      ),

      introduction: t(
        "Empowering Talent. Accelerating Innovation. Expanding Opportunity.",
        "Valoriser les talents. Accélérer l'innovation. Élargir les opportunités."
      ),

      paragraphs: [
        t(
          "Africa's young and increasingly digital-first workforce presents significant opportunities for innovation, entrepreneurship, and participation in the global economy.",
          "La population active africaine, jeune et de plus en plus tournée vers le numérique, offre d'importantes opportunités d'innovation, d'entrepreneuriat et de participation à l'économie mondiale."
        ),

        t(
          "Through the PROSPECTA Institute for Technology, Innovation and Enterprise Development (PROSPECTA–ITIED), we promote technology development, digital transformation, innovation, applied research, entrepreneurship, and practical skills advancement.",
          "À travers le PROSPECTA Institute for Technology, Innovation and Enterprise Development (PROSPECTA–ITIED), nous promouvons le développement technologique, la transformation numérique, l'innovation, la recherche appliquée, l'entrepreneuriat et le développement des compétences pratiques."
        ),

        t(
          "Our ambition is to connect people, ideas, institutions, businesses, and technology to help address real economic and social challenges.",
          "Notre ambition est de relier les personnes, les idées, les institutions, les entreprises et la technologie afin de contribuer à la résolution de défis économiques et sociaux concrets."
        ),
      ],

      bullets: [
        t(
          "Develop relevant digital and entrepreneurial capabilities.",
          "Développer des compétences numériques et entrepreneuriales pertinentes."
        ),

        t(
          "Transform innovative ideas into practical solutions.",
          "Transformer les idées innovantes en solutions pratiques."
        ),

        t(
          "Support SME technology adoption and competitiveness.",
          "Soutenir l'adoption technologique et la compétitivité des PME."
        ),

        t(
          "Translate research into commercial and social impact.",
          "Transformer la recherche en impact commercial et social."
        ),

        t(
          "Expand access to markets, networks, and strategic opportunities.",
          "Élargir l'accès aux marchés, aux réseaux et aux opportunités stratégiques."
        ),
      ],

      image: image(
        "digital-africa.webp",
        "Illustrative African technology innovators in a digital learning and enterprise development environment.",
        "Illustration d'innovateurs africains dans un environnement de formation numérique et de développement entrepreneurial."
      ),

      layout: "split",

      theme: "dark",

      cta: readMore("technology"),
    },

    /* =====================================================
       09 — Emerging Markets
       ===================================================== */

    {
      id: "emerging-markets",

      eyebrow: t(
        "The Opportunity Is Now",
        "L'opportunité est maintenant"
      ),

      title: t(
        "Unlocking the Potential of Emerging Markets",
        "Libérer le potentiel des marchés émergents"
      ),

      paragraphs: [
        t(
          "Urbanization, demographic growth, innovation, and rising demand are creating new markets and opportunities for long-term investment.",
          "L'urbanisation, la croissance démographique, l'innovation et l'augmentation de la demande créent de nouveaux marchés et des opportunités d'investissement à long terme."
        ),

        t(
          "We look beyond conventional opportunities to identify underserved markets, emerging sectors, and strategic assets where capital, innovation, and market development can unlock lasting value.",
          "Nous allons au-delà des opportunités conventionnelles pour identifier les marchés insuffisamment desservis, les secteurs émergents et les actifs stratégiques où les capitaux, l'innovation et le développement des marchés peuvent créer une valeur durable."
        ),

        t(
          "We connect capital, ideas, enterprises, and opportunities to help build resilient businesses, thriving communities, and sustainable markets.",
          "Nous relions les capitaux, les idées, les entreprises et les opportunités afin de contribuer à la construction d'entreprises résilientes, de communautés prospères et de marchés durables."
        ),
      ],

      image: image(
        "emerging-markets.webp",
        "Illustrative emerging African market with commercial activity and developing infrastructure.",
        "Illustration d'un marché africain émergent avec des activités commerciales et des infrastructures en développement."
      ),

      layout: "split",

      theme: "light",

      cta: readMore("africaOpportunity"),
    },

    /* =====================================================
       10 — Enterprise Development
       ===================================================== */

    {
      id: "enterprise-growth",

      eyebrow: t(
        "Small Business Growth",
        "Croissance des petites entreprises"
      ),

      title: t(
        "Empowering Enterprises. Expanding Opportunity. Strengthening Communities.",
        "Renforcer les entreprises. Élargir les opportunités. Consolider les communautés."
      ),

      paragraphs: [
        t(
          "Small and growing businesses are engines of job creation, innovation, local value chains, and inclusive economic development.",
          "Les petites entreprises et les entreprises en croissance sont des moteurs de création d'emplois, d'innovation, de chaînes de valeur locales et de développement économique inclusif."
        ),

        t(
          "Many remain constrained by limited access to markets, capital, infrastructure, networks, and strategic support.",
          "Beaucoup restent confrontées à un accès limité aux marchés, aux capitaux, aux infrastructures, aux réseaux et à l'accompagnement stratégique."
        ),

        t(
          "Through investment, real estate development, enterprise support, and strategic collaboration, we seek to create environments where businesses can start, scale, and thrive.",
          "Grâce à l'investissement, au développement immobilier, au soutien aux entreprises et à la collaboration stratégique, nous cherchons à créer des environnements permettant aux entreprises de démarrer, de se développer et de prospérer."
        ),
      ],

      image: image(
        "enterprise-growth.webp",
        "Illustrative African small business owners and skilled employees in a productive workplace.",
        "Illustration de dirigeants de petites entreprises africaines et de salariés qualifiés dans un environnement productif."
      ),

      layout: "split",

      theme: "soft",

      cta: readMore("enterpriseGrowth"),
    },

    /* =====================================================
       11 — Real Estate and Hospitality
       ===================================================== */

    {
      id: "productive-destinations",

      eyebrow: t(
        "Real Estate & Hospitality",
        "Immobilier et hôtellerie"
      ),

      title: t(
        "Creating Destinations. Building Productive Assets. Delivering Lasting Value.",
        "Créer des destinations. Développer des actifs productifs. Générer une valeur durable."
      ),

      introduction: t(
        "Transforming opportunities into places that attract, perform, and endure.",
        "Transformer les opportunités en lieux attractifs, performants et durables."
      ),

      paragraphs: [
        t(
          "At ELF–PROSPECTA, we do more than develop property. We create destinations, business environments, hospitality experiences, and infrastructure designed to stimulate economic activity and enrich everyday life.",
          "Chez ELF–PROSPECTA, nous faisons plus que développer des biens immobiliers. Nous créons des destinations, des environnements d'affaires, des expériences hôtelières et des infrastructures conçues pour stimuler l'activité économique et enrichir la vie quotidienne."
        ),

        t(
          "Across commercial real estate, tourism, hospitality, mixed-use development, and supporting infrastructure, we seek solutions aligned with the needs of consumers, businesses, communities, investors, and strategic partners.",
          "Dans l'immobilier commercial, le tourisme, l'hôtellerie, les projets à usage mixte et les infrastructures connexes, nous recherchons des solutions adaptées aux besoins des consommateurs, des entreprises, des communautés, des investisseurs et des partenaires stratégiques."
        ),

        t(
          "Our ambition is to create places that people want to visit, businesses want to occupy, investors want to support, and communities want to see thrive.",
          "Notre ambition est de créer des lieux que les personnes souhaitent visiter, que les entreprises souhaitent occuper, que les investisseurs souhaitent soutenir et que les communautés souhaitent voir prospérer."
        ),
      ],

      image: image(
        "productive-destinations.webp",
        "Illustrative modern mixed-use commercial and hospitality destination.",
        "Illustration d'une destination commerciale et hôtelière moderne à usage mixte."
      ),

      layout: "split",

      theme: "light",

      cta: {
        title: t(
          "Creating Places People Choose. Building Assets People Value.",
          "Créer des lieux que les personnes choisissent. Construire des actifs qu'elles valorisent."
        ),

        ...readMore("developmentFocus"),
      },
    },

    /* =====================================================
       12 — Flagship Project
       ===================================================== */

    {
      id: "prospecta-capitol",

      eyebrow: t(
        "Our Flagship Development",
        "Notre projet phare"
      ),

      title: "Prospecta-Capitol Plaza & Resort",

      introduction: t(
        "A proposed mixed-use commercial destination in Buea.",
        "Un projet de destination commerciale à usage mixte à Buea."
      ),

      paragraphs: [
        t(
          "A landmark development designed to bring business, hospitality, lifestyle, and investment opportunities together in one dynamic destination.",
          "Un projet emblématique conçu pour réunir les affaires, l'hôtellerie, les loisirs et les opportunités d'investissement au sein d'une destination dynamique."
        ),

        t(
          "Where Vision Meets Opportunity. Where Business Meets Lifestyle.",
          "Quand la vision rencontre l'opportunité. Quand les affaires rencontrent l'art de vivre."
        ),
      ],

      image: {
        src: `${MEDIA_FOLDERS.prospectaCapitol}/project-concept.webp`,

        alt: t(
          "Illustrative architectural concept of a proposed mixed-use development.",
          "Concept architectural illustratif d'un projet de développement à usage mixte."
        ),

        caption: t(
          "Concept illustration — not a confirmed final architectural design.",
          "Illustration conceptuelle — ne constitue pas un projet architectural définitif confirmé."
        ),

        aspect: "landscape",
      },

      galleryDirectory:
        MEDIA_FOLDERS.prospectaCapitolGallery,

      layout: "custom",

      theme: "dark",

      cta: {
        primary: {
          label: t(
            "Discover the Project",
            "Découvrir le projet"
          ),

          routeId: "prospectaCapitol",
        },
      },
    },

    /* =====================================================
       13 — Private Sector Growth
       ===================================================== */

    {
      id: "private-sector-growth",

      eyebrow: t(
        "Productive Investment",
        "Investissement productif"
      ),

      title: t(
        "Accelerating Private-Sector-Led Growth",
        "Accélérer la croissance portée par le secteur privé"
      ),

      introduction: t(
        "Through Ventures Shaping Tomorrow’s Sustainable Economy",
        "À travers des entreprises qui façonnent l'économie durable de demain"
      ),

      paragraphs: [
        t(
          "ELF–PROSPECTA–SAS focuses on inclusive and sustainable cities, housing, tourism and hospitality, infrastructure, enterprises, technology, and urban development.",
          "ELF–PROSPECTA–SAS privilégie les villes inclusives et durables, le logement, le tourisme et l'hôtellerie, les infrastructures, les entreprises, la technologie et le développement urbain."
        ),

        t(
          "We combine capital, expertise, partnerships, and market intelligence to turn high-potential opportunities into productive ventures, stronger businesses, quality jobs, and lasting value.",
          "Nous associons capitaux, expertise, partenariats et intelligence économique pour transformer les opportunités à fort potentiel en entreprises productives, en activités renforcées, en emplois de qualité et en valeur durable."
        ),
      ],

      layout: "text",

      theme: "soft",

      cta: readMore("focus"),
    },

    /* =====================================================
       14 — Three Impact Pathways
       ===================================================== */

    {
      id: "impact-pathways",

      eyebrow: t(
        "Our Three Impact Pathways",
        "Nos trois voies d'impact"
      ),

      title: t(
        "Transforming Communities Through Three Pillars of Growth",
        "Transformer les communautés grâce à trois piliers de croissance"
      ),

      introduction: t(
        "One Purpose. Lasting Impact.",
        "Une seule finalité. Un impact durable."
      ),

      paragraphs: [
        t(
          "Lasting prosperity means expanding who can create, access, and benefit from wealth. Our approach is built on three interconnected forces.",
          "Une prospérité durable implique d'élargir le nombre de personnes pouvant créer des richesses, y accéder et en bénéficier. Notre approche repose sur trois forces interconnectées."
        ),
      ],

      items: [
        {
          id: "impact-investment",

          icon: "sprout",

          title: t(
            "Impact Investing",
            "Investissement à impact"
          ),

          description: t(
            "We seek opportunities that generate financial returns alongside measurable social and environmental impact.",
            "Nous recherchons des opportunités générant des rendements financiers ainsi qu'un impact social et environnemental mesurable."
          ),
        },

        {
          id: "inclusive-entrepreneurship",

          icon: "rocket",

          title: t(
            "Inclusive Entrepreneurship",
            "Entrepreneuriat inclusif"
          ),

          description: t(
            "We equip entrepreneurs with knowledge, networks, markets, technology, and strategic support to build viable businesses and create jobs.",
            "Nous accompagnons les entrepreneurs avec des connaissances, des réseaux, des marchés, des technologies et un soutien stratégique afin de construire des entreprises viables et de créer des emplois."
          ),
        },

        {
          id: "inclusive-business",

          icon: "handshake",

          title: t(
            "Inclusive Business",
            "Entreprise inclusive"
          ),

          description: t(
            "We promote business models that include underserved populations as customers, suppliers, distributors, employees, entrepreneurs, and partners.",
            "Nous promouvons des modèles économiques intégrant les populations insuffisamment desservies en tant que clients, fournisseurs, distributeurs, employés, entrepreneurs et partenaires."
          ),
        },
      ],

      layout: "cards",

      theme: "light",

      cta: readMore("impactPathways"),
    },

    /* =====================================================
       15 — Final Partnership Invitation
       ===================================================== */

    {
      id: "build-what-comes-next",

      eyebrow: t(
        "Let's Shape the Future Together",
        "Façonnons l'avenir ensemble"
      ),

      title: t(
        "Explore Opportunities. Build Partnerships. Create Lasting Value.",
        "Explorer les opportunités. Construire des partenariats. Créer une valeur durable."
      ),

      paragraphs: [
        t(
          "Whether you are seeking an investment opportunity, developing a strategic initiative, scaling an enterprise, or looking for a trusted partner in Africa, ELF–PROSPECTA is ready to help turn potential into progress.",
          "Que vous recherchiez une opportunité d'investissement, développiez une initiative stratégique, souhaitiez faire croître une entreprise ou recherchiez un partenaire de confiance en Afrique, ELF–PROSPECTA est prêt à contribuer à transformer le potentiel en progrès."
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
    },
  ];

  /* =======================================================
     Main homepage content
     ======================================================= */

  return {
    routeId: "home",

    locale,

    status: "published",

    template: "home",

    title: t(
      "Welcome to ELF–PROSPECTA–SAS",
      "Bienvenue chez ELF–PROSPECTA–SAS"
    ),

    description:
      SITE_CONFIG.description[locale],

    seo: {
      title: t(
        "Investment Holding, Asset Management & Strategic Advisory",
        "Holding d'investissement, gestion d'actifs et conseil stratégique"
      ),

      description: t(
        "Discover ELF–PROSPECTA–SAS, an investment, asset management and strategic advisory company focused on sustainable assets, enterprise development and opportunities in Cameroon and Africa.",
        "Découvrez ELF–PROSPECTA–SAS, une société d'investissement, de gestion d'actifs et de conseil stratégique axée sur les actifs durables, le développement des entreprises et les opportunités au Cameroun et en Afrique."
      ),

      keywords: locale === "en"
        ? [
            "ELF PROSPECTA SAS",
            "Investment holding Cameroon",
            "Asset management Africa",
            "Strategic advisory Cameroon",
            "Investment opportunities Africa",
            "Impact investing",
            "Sustainable development",
            "Prospecta Capitol Plaza and Resort",
            "Enterprise development",
          ]
        : [
            "ELF PROSPECTA SAS",
            "Holding d'investissement Cameroun",
            "Gestion d'actifs Afrique",
            "Conseil stratégique Cameroun",
            "Opportunités d'investissement Afrique",
            "Investissement à impact",
            "Développement durable",
            "Prospecta Capitol Plaza et Resort",
            "Développement des entreprises",
          ],

      socialImage: {
        src: SITE_CONFIG.brand.socialShare,

        alt: SITE_CONFIG.name,
      },

      indexable: true,
    },

    hero: {
      title: SITE_CONFIG.tagline[locale],

      eyebrow: t(
        "Social Investment & Asset Portfolio Managers | Advisors",
        "Investissement social, gestion de portefeuilles d'actifs et conseil"
      ),

      image: {
        src: HOME_HERO_SLIDES[0].image,

        alt: HOME_HERO_SLIDES[0]
          .imageAlt[locale],
      },
    },

    sections,

    relatedPages: [
      "about",
      "whatWeDo",
      "investment",
      "focus",
      "partnerships",
      "investorRelations",
    ],

    searchTerms: HOME_HERO_SLIDES.map(
      (slide) => slide.headline[locale]
    ),

    searchable: true,

    aiAccessible: true,

    sourceReferences: [
      "FIN HOME PAGE CONTENT update.docx",
    ],
  };
}
