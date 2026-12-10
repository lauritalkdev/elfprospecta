
import type { Locale } from "@/config/locales";

import type { RouteId } from "@/config/routes";

import type {
  PageContent,
  ContentSection,
  ContentImage,
} from "@/types/content";

import { MEDIA_FOLDERS } from "@/config/media";

/* =========================================================
   ELF-PROSPECTA-SAS
   Bilingual corporate identity and history

   Primary source: ABOUT US.docx
   ========================================================= */

export type AboutRouteId =
  | "about"
  | "ourStory"
  | "missionVisionValues"
  | "strengths";

export function buildAboutContent(
  routeId: AboutRouteId,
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
      src: `${MEDIA_FOLDERS.about}/${filename}`,
      alt: t(en, fr),
      aspect: "landscape",
      position: "center",
    };
  }

  function readMore(destination: RouteId) {
    return {
      primary: {
        label: t(
          "Read More",
          "En savoir plus"
        ),
        routeId: destination,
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
        title: seoTitle,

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
        "ABOUT US.docx",
      ],
    };
  }

  /* =======================================================
     PAGE 01 — ABOUT US
     ======================================================= */

  if (routeId === "about") {
    const sections: ContentSection[] = [

      /* Who we are */

      {
        id: "who-we-are",

        eyebrow: t(
          "Who We Are",
          "Qui sommes-nous"
        ),

        title: t(
          "Turning Potential into Lasting Value.",
          "Transformer le potentiel en valeur durable."
        ),

        paragraphs: [
          t(
            "ELF–PROSPECTA–SAS is a boutique investment, asset management and advisory platform dedicated to unlocking value across real estate, infrastructure, enterprises, technology, natural resources and sustainable development.",
            "ELF–PROSPECTA–SAS est une plateforme spécialisée dans l'investissement, la gestion d'actifs et le conseil, dédiée à la création de valeur dans l'immobilier, les infrastructures, les entreprises, la technologie, les ressources naturelles et le développement durable."
          ),

          t(
            "We identify promising opportunities and transform them into productive, sustainable and value-generating investments. By combining capital, strategic insight, technical expertise, market intelligence, trusted partnerships and disciplined execution, we help bridge the gap between potential and performance.",
            "Nous identifions des opportunités prometteuses et les transformons en investissements productifs, durables et créateurs de valeur. En associant capitaux, expertise stratégique et technique, intelligence économique, partenariats de confiance et exécution rigoureuse, nous contribuons à combler l'écart entre potentiel et performance."
          ),

          t(
            "Our approach is integrated, entrepreneurial and hands-on. We work alongside our partners and stakeholders to strengthen enterprises, optimise asset performance, advance strategic projects and create meaningful economic and social impact.",
            "Notre approche est intégrée, entrepreneuriale et opérationnelle. Nous travaillons aux côtés de nos partenaires et parties prenantes pour renforcer les entreprises, optimiser la performance des actifs, faire avancer les projets stratégiques et créer un impact économique et social significatif."
          ),
        ],

        layout: "text",

        theme: "light",
      },

      /* Corporate thinking */

      {
        id: "our-way-of-thinking",

        eyebrow: t(
          "Our Philosophy",
          "Notre philosophie"
        ),

        title: t(
          "Our Way of Thinking",
          "Notre manière de penser"
        ),

        paragraphs: [
          t(
            "We believe that enduring value is built when vision meets capital, expertise and disciplined execution.",
            "Nous croyons qu'une valeur durable se construit lorsque la vision rencontre le capital, l'expertise et une exécution rigoureuse."
          ),

          t(
            "We look beyond immediate opportunities to recognise their potential for growth, transformation and long-term impact. Guided by investment discipline, entrepreneurial thinking and a long-term perspective, we turn potential into productive value.",
            "Nous regardons au-delà des opportunités immédiates pour reconnaître leur potentiel de croissance, de transformation et d'impact à long terme. Guidés par la discipline d'investissement, l'esprit entrepreneurial et une vision à long terme, nous transformons le potentiel en valeur productive."
          ),
        ],

        layout: "text",

        theme: "soft",

        cta: readMore("investmentLens"),
      },

      /* Foundation and story */

      {
        id: "our-foundation",

        eyebrow: t(
          "Our Foundation & Story",
          "Nos fondations et notre histoire"
        ),

        title: t(
          "Built on Experience. Renewed with Purpose. Positioned for the Future.",
          "Forts de notre expérience. Renouvelés avec détermination. Tournés vers l'avenir."
        ),

        paragraphs: [
          t(
            "ELF–PROSPECTA–SAS traces its origins to an entrepreneurial vision established in Buea, Cameroon, in 2005.",
            "ELF–PROSPECTA–SAS trouve ses origines dans une vision entrepreneuriale née à Buea, au Cameroun, en 2005."
          ),

          t(
            "Over the years, that journey has evolved through challenges, experience, resilience and renewal into a multidisciplinary platform for investment, asset management and strategic value creation.",
            "Au fil des années, ce parcours a évolué à travers les défis, l'expérience, la résilience et le renouvellement pour devenir une plateforme multidisciplinaire d'investissement, de gestion d'actifs et de création de valeur stratégique."
          ),
        ],

        image: image(
          "our-foundation.webp",
          "Illustrative view of urban and economic development in Cameroon.",
          "Vue illustrative du développement urbain et économique au Cameroun."
        ),

        layout: "split",

        theme: "light",

        cta: readMore("ourStory"),
      },

      /* Business activities */

      {
        id: "what-we-do",

        title: t(
          "What We Do",
          "Nos activités"
        ),

        introduction: t(
          "We connect investment insight with execution to create productive, sustainable value.",
          "Nous associons expertise en investissement et exécution pour créer une valeur productive et durable."
        ),

        paragraphs: [
          t(
            "We identify, structure, develop and manage opportunities across real estate, infrastructure, enterprises, technology, natural resources and sustainable development.",
            "Nous identifions, structurons, développons et gérons des opportunités dans l'immobilier, les infrastructures, les entreprises, la technologie, les ressources naturelles et le développement durable."
          ),

          t(
            "Through an integrated approach, we mobilise capital, coordinate expertise, build strategic partnerships and support projects and assets throughout their lifecycle, from opportunity identification and investment structuring to development, management and value creation.",
            "Grâce à une approche intégrée, nous mobilisons les capitaux, coordonnons les expertises, construisons des partenariats stratégiques et accompagnons les projets et les actifs tout au long de leur cycle de vie, de l'identification des opportunités à leur développement, leur gestion et la création de valeur."
          ),
        ],

        layout: "text",

        theme: "dark",

        cta: readMore("whatWeDo"),
      },

      /* Africa */

      {
        id: "africas-next-chapter",

        title: t(
          "Building Africa's Next Chapter of Prosperity",
          "Construire le prochain chapitre de la prospérité africaine"
        ),

        paragraphs: [
          t(
            "Africa's growth will be shaped by the quality of its investments, enterprises, infrastructure and institutions.",
            "La croissance de l'Afrique sera façonnée par la qualité de ses investissements, de ses entreprises, de ses infrastructures et de ses institutions."
          ),

          t(
            "We seek to contribute to this transformation by connecting capital with opportunity and combining investment discipline with development expertise and strategic partnerships.",
            "Nous cherchons à contribuer à cette transformation en reliant les capitaux aux opportunités et en associant discipline d'investissement, expertise en développement et partenariats stratégiques."
          ),

          t(
            "Our ambition is to help build the businesses, assets and institutions that support economic progress, inclusive growth and sustainable prosperity.",
            "Notre ambition est de contribuer à la construction des entreprises, des actifs et des institutions qui soutiennent le progrès économique, la croissance inclusive et la prospérité durable."
          ),
        ],

        layout: "text",

        theme: "light",

        cta: readMore("africaOpportunity"),
      },

      /* Corporate governance overview */

      {
        id: "responsible-leadership",

        eyebrow: t(
          "Corporate Governance",
          "Gouvernance d'entreprise"
        ),

        title: t(
          "Responsible Leadership. Disciplined Execution. Sustainable Value.",
          "Leadership responsable. Exécution rigoureuse. Valeur durable."
        ),

        paragraphs: [
          t(
            "Corporate governance is the framework through which we make decisions, allocate resources, manage risk, uphold integrity and create sustainable value.",
            "La gouvernance d'entreprise constitue le cadre dans lequel nous prenons des décisions, allouons les ressources, gérons les risques, préservons l'intégrité et créons une valeur durable."
          ),

          t(
            "Our governance framework establishes clear lines of authority, accountability, oversight and ethical responsibility, supporting disciplined growth while protecting the legitimate interests of stakeholders.",
            "Notre cadre de gouvernance établit des lignes claires d'autorité, de responsabilité, de supervision et d'éthique, favorisant une croissance rigoureuse tout en protégeant les intérêts légitimes des parties prenantes."
          ),

          t(
            "We believe strong governance creates confidence that decisions are responsible, capital is prudently managed, risks are understood and commitments are translated into action.",
            "Nous croyons qu'une gouvernance solide renforce la confiance dans la responsabilité des décisions, la gestion prudente des capitaux, la compréhension des risques et la concrétisation des engagements."
          ),
        ],

        layout: "text",

        theme: "soft",

        cta: readMore("governance"),
      },

      /* Impact and sustainability */

      {
        id: "impact-and-sustainability",

        eyebrow: t(
          "Our Approach to Impact & Sustainability",
          "Notre approche de l'impact et de la durabilité"
        ),

        title: t(
          "Stronger Assets. Lower Risk. More Resilient Long-Term Value.",
          "Des actifs plus solides. Des risques réduits. Une valeur à long terme plus résiliente."
        ),

        paragraphs: [
          t(
            "We approach impact and sustainability through an investor lens: improving investment quality, strengthening resilience, managing risk and protecting long-term value.",
            "Nous abordons l'impact et la durabilité du point de vue de l'investisseur : améliorer la qualité des investissements, renforcer la résilience, gérer les risques et protéger la valeur à long terme."
          ),

          t(
            "We integrate material ESG, sustainability and stakeholder considerations into investment, development and operational decisions, alongside commercial fundamentals, financial performance and disciplined execution.",
            "Nous intégrons les enjeux ESG, de durabilité et des parties prenantes dans les décisions d'investissement, de développement et d'exploitation, parallèlement aux fondamentaux commerciaux, aux performances financières et à une exécution rigoureuse."
          ),
        ],

        items: [
          {
            id: "productive-assets",

            title: t(
              "Productive Assets",
              "Actifs productifs"
            ),

            description: t(
              "Assets designed to generate utility, income, economic activity and long-term value.",
              "Des actifs conçus pour générer de l'utilité, des revenus, de l'activité économique et de la valeur à long terme."
            ),
          },

          {
            id: "stronger-enterprises",

            title: t(
              "Stronger Enterprises",
              "Entreprises renforcées"
            ),

            description: t(
              "Improved productivity, competitiveness, scalability and employment potential.",
              "Une productivité, une compétitivité, une capacité de croissance et un potentiel d'emploi améliorés."
            ),
          },

          {
            id: "risk-resilience",

            title: t(
              "Risk & Resilience",
              "Risques et résilience"
            ),

            description: t(
              "Better preparedness for economic, environmental, regulatory and market changes.",
              "Une meilleure préparation aux évolutions économiques, environnementales, réglementaires et des marchés."
            ),
          },

          {
            id: "market-relevance",

            title: t(
              "Market Relevance",
              "Pertinence sur le marché"
            ),

            description: t(
              "Solutions aligned with evolving customer needs, inclusive growth and emerging opportunities.",
              "Des solutions adaptées aux besoins évolutifs des clients, à la croissance inclusive et aux opportunités émergentes."
            ),
          },

          {
            id: "operational-efficiency",

            title: t(
              "Operational Efficiency",
              "Efficacité opérationnelle"
            ),

            description: t(
              "More responsible resource use, improved efficiency and sustainable performance.",
              "Une utilisation plus responsable des ressources, une efficacité accrue et des performances durables."
            ),
          },

          {
            id: "enduring-value",

            title: t(
              "Enduring Value",
              "Valeur durable"
            ),

            description: t(
              "Investments positioned for durable relevance, resilience and long-term value creation.",
              "Des investissements positionnés pour une pertinence durable, une résilience accrue et une création de valeur à long terme."
            ),
          },
        ],

        layout: "cards",

        theme: "light",

        cta: {
          title: t(
            "Sustainability is not separate from value creation—it is part of how lasting value is built.",
            "La durabilité n'est pas distincte de la création de valeur : elle fait partie de la construction d'une valeur durable."
          ),

          ...readMore("valueAndImpact"),
        },
      },

      /* Explore corporate identity */

      {
        id: "explore-our-company",

        title: t(
          "Discover More About Us",
          "Découvrez davantage notre entreprise"
        ),

        items: [
          {
            id: "history",

            title: t(
              "Our Foundation & Story",
              "Nos fondations et notre histoire"
            ),

            description: t(
              "Discover our entrepreneurial origins and institutional evolution since 2005.",
              "Découvrez nos origines entrepreneuriales et notre évolution institutionnelle depuis 2005."
            ),

            link: {
              label: t(
                "Explore Our Story",
                "Découvrir notre histoire"
              ),

              routeId: "ourStory",
            },
          },

          {
            id: "mission-vision",

            title: t(
              "Mission, Vision & Values",
              "Mission, vision et valeurs"
            ),

            description: t(
              "Understand the principles and ambitions that guide our decisions.",
              "Comprendre les principes et les ambitions qui guident nos décisions."
            ),

            link: {
              label: t(
                "Discover Our Values",
                "Découvrir nos valeurs"
              ),

              routeId: "missionVisionValues",
            },
          },

          {
            id: "chairman",

            title: t(
              "Chairman's Message",
              "Message du président"
            ),

            description: t(
              "Building with vision. Investing with purpose. Creating what endures.",
              "Construire avec vision. Investir avec détermination. Créer ce qui dure."
            ),

            link: {
              label: t(
                "Read the Message",
                "Lire le message"
              ),

              routeId: "chairmansMessage",
            },
          },

          {
            id: "leadership",

            title: t(
              "Leadership & Management",
              "Leadership et gestion"
            ),

            description: t(
              "Visionary leadership, entrepreneurial execution and institutional discipline.",
              "Leadership visionnaire, exécution entrepreneuriale et discipline institutionnelle."
            ),

            link: {
              label: t(
                "Explore Leadership",
                "Découvrir notre leadership"
              ),

              routeId: "leadership",
            },
          },

          {
            id: "team",

            title: t(
              "Meet the Team",
              "Découvrez notre équipe"
            ),

            description: t(
              "Diverse expertise. Integrated thinking. One shared vision.",
              "Une expertise diversifiée. Une réflexion intégrée. Une vision commune."
            ),

            link: {
              label: t(
                "Meet Our Team",
                "Rencontrer notre équipe"
              ),

              routeId: "team",
            },
          },

          {
            id: "strengths",

            title: t(
              "Our Strengths",
              "Nos atouts"
            ),

            description: t(
              "African roots, international reach and sustainable ambition.",
              "Des racines africaines, une portée internationale et une ambition durable."
            ),

            link: {
              label: t(
                "Explore Our Strengths",
                "Découvrir nos atouts"
              ),

              routeId: "strengths",
            },
          },
        ],

        layout: "cards",

        theme: "soft",
      },
    ];

    return createPage(
      t(
        "About Us",
        "À propos de nous"
      ),

      t(
        "Discover ELF–PROSPECTA–SAS, a boutique investment, asset management and advisory platform rooted in Africa and guided by a long-term commitment to sustainable value creation.",
        "Découvrez ELF–PROSPECTA–SAS, une plateforme spécialisée dans l'investissement, la gestion d'actifs et le conseil, ancrée en Afrique et engagée dans la création de valeur durable."
      ),

      t(
        "About Us — African Investment & Asset Management",
        "À propos — Investissement et gestion d'actifs en Afrique"
      ),

      t(
        "Who We Are",
        "Qui sommes-nous"
      ),

      sections,

      [
        "ourStory",
        "missionVisionValues",
        "chairmansMessage",
        "leadership",
        "team",
        "strengths",
        "governance",
      ],

      image(
        "who-we-are.webp",
        "Illustrative modern African corporate and commercial environment.",
        "Illustration d'un environnement institutionnel et commercial africain moderne."
      )
    );
  }

  /* =======================================================
     PAGE 02 — OUR FOUNDATION & STORY
     ======================================================= */

  if (routeId === "ourStory") {
    const sections: ContentSection[] = [
      {
        id: "our-origins",

        title: t(
          "An Entrepreneurial Vision Established in 2005",
          "Une vision entrepreneuriale née en 2005"
        ),

        paragraphs: [
          t(
            "ELF–PROSPECTA–SAS traces its origins to an entrepreneurial vision established in Buea, Cameroon, in 2005.",
            "ELF–PROSPECTA–SAS trouve ses origines dans une vision entrepreneuriale née à Buea, au Cameroun, en 2005."
          ),

          t(
            "Over the years, that journey has evolved through challenges, experience, resilience and renewal into a multidisciplinary platform for investment, asset management and strategic value creation.",
            "Au fil des années, ce parcours a évolué à travers les défis, l'expérience, la résilience et le renouvellement pour devenir une plateforme multidisciplinaire d'investissement, de gestion d'actifs et de création de valeur stratégique."
          ),
        ],

        layout: "text",

        theme: "light",
      },

      {
        id: "our-journey",

        eyebrow: t(
          "Our Journey",
          "Notre parcours"
        ),

        title: t(
          "From Entrepreneurial Beginnings to Institutional Transformation",
          "Des débuts entrepreneuriaux à la transformation institutionnelle"
        ),

        items: [
          {
            id: "journey-2005",

            value: "2005",

            title: t(
              "Entrepreneurial Beginnings",
              "Débuts entrepreneuriaux"
            ),

            description: t(
              "Prospecta Company Ltd was incorporated in Buea, Cameroon, establishing the foundation of an enduring entrepreneurial and investment vision.",
              "Prospecta Company Ltd a été constituée à Buea, au Cameroun, établissant les fondations d'une vision entrepreneuriale et d'investissement durable."
            ),
          },

          {
            id: "journey-2005-2025",

            value: "2005–2025",

            title: t(
              "Challenges, Experience and Renewal",
              "Défis, expérience et renouvellement"
            ),

            description: t(
              "Two decades of challenges, experience, professional development and institutional evolution shaped our understanding of markets, enterprise development and long-term investment resilience.",
              "Deux décennies de défis, d'expérience, de développement professionnel et d'évolution institutionnelle ont façonné notre compréhension des marchés, du développement des entreprises et de la résilience des investissements à long terme."
            ),
          },

          {
            id: "journey-2025",

            value: "2025",

            title: t(
              "Strategic Repositioning",
              "Repositionnement stratégique"
            ),

            description: t(
              "The company embarked on a strategic and institutional repositioning, strengthening its foundations for investment, asset development, governance and sustainable growth.",
              "La société a engagé un repositionnement stratégique et institutionnel, renforçant ses fondations pour l'investissement, le développement d'actifs, la gouvernance et la croissance durable."
            ),
          },

          {
            id: "journey-2026",

            value: "2026",

            title: t(
              "Institutional Transformation",
              "Transformation institutionnelle"
            ),

            description: t(
              "Prospecta Company Ltd was transformed into ELF–PROSPECTA–SAS, a Société par Actions Simplifiée à Capital Variable, establishing a broader platform for investment, asset management, finance and strategic advisory.",
              "Prospecta Company Ltd a été transformée en ELF–PROSPECTA–SAS, une Société par Actions Simplifiée à Capital Variable, établissant une plateforme élargie d'investissement, de gestion d'actifs, de finance et de conseil stratégique."
            ),
          },

          {
            id: "journey-today",

            value: t(
              "Today",
              "Aujourd'hui"
            ),

            title: t(
              "Building the Future",
              "Construire l'avenir"
            ),

            description: t(
              "We bring together experience, capital, expertise, innovation and strategic partnerships to develop productive assets, strengthen enterprises and advance investment opportunities with lasting potential.",
              "Nous réunissons expérience, capitaux, expertise, innovation et partenariats stratégiques pour développer des actifs productifs, renforcer les entreprises et promouvoir des opportunités d'investissement à potentiel durable."
            ),
          },
        ],

        layout: "cards",

        theme: "soft",
      },

      {
        id: "positioned-for-the-future",

        title: t(
          "Positioned for the Future",
          "Tournés vers l'avenir"
        ),

        paragraphs: [
          t(
            "Our history provides perspective. Our experience builds resilience. Our renewed institutional platform positions us to pursue the opportunities ahead.",
            "Notre histoire nous apporte du recul. Notre expérience renforce notre résilience. Notre plateforme institutionnelle renouvelée nous positionne pour saisir les opportunités à venir."
          ),
        ],

        layout: "text",

        theme: "dark",

        cta: {
          primary: {
            label: t(
              "Discover Our Mission & Values",
              "Découvrir notre mission et nos valeurs"
            ),

            routeId: "missionVisionValues",
          },
        },
      },
    ];

    return createPage(
      t(
        "Our Foundation & Story",
        "Nos fondations et notre histoire"
      ),

      t(
        "Discover our journey from the establishment of Prospecta Company Ltd in Buea in 2005 to the institutional transformation of ELF–PROSPECTA–SAS in 2026.",
        "Découvrez notre parcours depuis la création de Prospecta Company Ltd à Buea en 2005 jusqu'à la transformation institutionnelle d'ELF–PROSPECTA–SAS en 2026."
      ),

      t(
        "Our History — From Prospecta Company Ltd to ELF–PROSPECTA–SAS",
        "Notre histoire — De Prospecta Company Ltd à ELF–PROSPECTA–SAS"
      ),

      t(
        "Built on Experience. Renewed with Purpose.",
        "Forts de notre expérience. Renouvelés avec détermination."
      ),

      sections,

      [
        "about",
        "missionVisionValues",
        "strengths",
      ],

      image(
        "our-foundation.webp",
        "Illustrative view of urban and economic development in Cameroon.",
        "Vue illustrative du développement urbain et économique au Cameroun."
      )
    );
  }

  /* =======================================================
     PAGE 03 — MISSION, VISION & VALUES
     ======================================================= */

  if (routeId === "missionVisionValues") {
    const sections: ContentSection[] = [
      {
        id: "our-mission",

        eyebrow: t(
          "Our Purpose",
          "Notre raison d'être"
        ),

        title: t(
          "Our Mission",
          "Notre mission"
        ),

        paragraphs: [
          t(
            "To unlock opportunities, mobilise resources, develop productive assets and create lasting value for our investors, partners and communities.",
            "Libérer les opportunités, mobiliser les ressources, développer des actifs productifs et créer une valeur durable pour nos investisseurs, nos partenaires et nos communautés."
          ),
        ],

        layout: "text",

        theme: "light",
      },

      {
        id: "our-vision",

        eyebrow: t(
          "Our Ambition",
          "Notre ambition"
        ),

        title: t(
          "Our Vision",
          "Notre vision"
        ),

        paragraphs: [
          t(
            "To become a trusted investment and development platform, connecting capital, innovation and opportunity to advance inclusive growth, resilient markets and sustainable prosperity.",
            "Devenir une plateforme de confiance pour l'investissement et le développement, reliant les capitaux, l'innovation et les opportunités afin de promouvoir une croissance inclusive, des marchés résilients et une prospérité durable."
          ),
        ],

        layout: "text",

        theme: "soft",
      },

      {
        id: "our-values",

        title: t(
          "Our Values",
          "Nos valeurs"
        ),

        introduction: t(
          "Our values shape how we make decisions, serve stakeholders, confront challenges and pursue opportunities. They define not only what we do, but how we do it.",
          "Nos valeurs façonnent notre manière de prendre des décisions, de servir les parties prenantes, d'affronter les défis et de saisir les opportunités. Elles définissent non seulement ce que nous faisons, mais aussi notre manière de le faire."
        ),

        items: [
          {
            id: "integrity",

            title: t(
              "Integrity",
              "Intégrité"
            ),

            description: t(
              "We do the right thing—even when it is difficult.",
              "Nous faisons ce qui est juste, même lorsque cela est difficile."
            ),
          },

          {
            id: "courageous-leadership",

            title: t(
              "Courageous Leadership",
              "Leadership courageux"
            ),

            description: t(
              "We lead with conviction and the courage to act.",
              "Nous dirigeons avec conviction et avec le courage d'agir."
            ),
          },

          {
            id: "commitment-to-hard-things",

            title: t(
              "Commitment to Hard Things",
              "Engagement face aux défis"
            ),

            description: t(
              "We confront complex challenges directly.",
              "Nous affrontons directement les défis complexes."
            ),
          },

          {
            id: "sustainability",

            title: t(
              "Sustainability",
              "Durabilité"
            ),

            description: t(
              "We think and work sustainably, seeking to create enduring economic, social and environmental value while protecting the interests of future generations.",
              "Nous réfléchissons et travaillons de manière durable, cherchant à créer une valeur économique, sociale et environnementale pérenne tout en protégeant les intérêts des générations futures."
            ),
          },

          {
            id: "stewardship",

            title: t(
              "Stewardship",
              "Gestion responsable"
            ),

            description: t(
              "We manage capital, assets, opportunities and relationships responsibly. We act with care, accountability and commitment to improving lives and strengthening communities.",
              "Nous gérons les capitaux, les actifs, les opportunités et les relations de manière responsable. Nous agissons avec soin, responsabilité et engagement pour améliorer les conditions de vie et renforcer les communautés."
            ),
          },

          {
            id: "shared-prosperity",

            title: t(
              "Shared Prosperity",
              "Prospérité partagée"
            ),

            description: t(
              "We believe progress is collective. We collaborate with investors, enterprises, institutions, professionals and communities to share knowledge, expand opportunity and help one another prosper.",
              "Nous croyons que le progrès est collectif. Nous collaborons avec les investisseurs, les entreprises, les institutions, les professionnels et les communautés pour partager les connaissances, élargir les opportunités et favoriser une prospérité commune."
            ),
          },
        ],

        layout: "cards",

        theme: "light",
      },

      {
        id: "values-in-action",

        title: t(
          "From Principles to Action",
          "Des principes à l'action"
        ),

        paragraphs: [
          t(
            "We seek to translate our mission, vision and values into responsible decisions, disciplined execution and sustainable value creation.",
            "Nous cherchons à traduire notre mission, notre vision et nos valeurs en décisions responsables, en exécution rigoureuse et en création de valeur durable."
          ),
        ],

        layout: "cta",

        theme: "dark",

        cta: {
          primary: {
            label: t(
              "Explore Our Governance",
              "Découvrir notre gouvernance"
            ),

            routeId: "governance",
          },

          secondary: {
            label: t(
              "Discover Our Strengths",
              "Découvrir nos atouts"
            ),

            routeId: "strengths",
          },
        },
      },
    ];

    return createPage(
      t(
        "Mission, Vision & Values",
        "Mission, vision et valeurs"
      ),

      t(
        "Explore the mission, vision and six core values guiding ELF–PROSPECTA–SAS in responsible investment, sustainable development and shared prosperity.",
        "Découvrez la mission, la vision et les six valeurs fondamentales qui guident ELF–PROSPECTA–SAS dans l'investissement responsable, le développement durable et la prospérité partagée."
      ),

      t(
        "Our Mission, Vision & Corporate Values",
        "Notre mission, notre vision et nos valeurs"
      ),

      t(
        "What Guides Us",
        "Ce qui nous guide"
      ),

      sections,

      [
        "about",
        "ourStory",
        "strengths",
        "governance",
      ],

      image(
        "mission-vision.webp",
        "Illustrative sustainable urban development representing long-term prosperity and shared opportunity.",
        "Illustration d'un développement urbain durable représentant la prospérité à long terme et les opportunités partagées."
      )
    );
  }

  /* =======================================================
     PAGE 04 — OUR STRENGTHS
     ======================================================= */

  const sections: ContentSection[] = [
    {
      id: "african-roots",

      title: t(
        "African Roots. International Reach. Sustainable Ambition.",
        "Des racines africaines. Une portée internationale. Une ambition durable."
      ),

      paragraphs: [
        t(
          "Rooted in Africa and guided by global standards, ELF–PROSPECTA combines local market insight, international perspectives, strategic expertise and a long-term commitment to sustainable value creation.",
          "Ancrée en Afrique et guidée par des normes internationales, ELF–PROSPECTA associe connaissance des marchés locaux, perspectives internationales, expertise stratégique et engagement à long terme en faveur de la création de valeur durable."
        ),

        t(
          "We connect businesses, institutions, entrepreneurs and development partners to opportunities across emerging markets, bridging capital, knowledge, innovation and strategic partnerships.",
          "Nous mettons en relation les entreprises, les institutions, les entrepreneurs et les partenaires du développement avec les opportunités des marchés émergents, en reliant les capitaux, les connaissances, l'innovation et les partenariats stratégiques."
        ),
      ],

      layout: "text",

      theme: "light",
    },

    {
      id: "our-network",

      title: t(
        "A Diverse and High-Caliber Network",
        "Un réseau diversifié et de haut niveau"
      ),

      paragraphs: [
        t(
          "Our strength lies in building and sustaining mutually beneficial relationships with investors, enterprises, institutions, professionals and strategic partners.",
          "Notre force réside dans la création et le maintien de relations mutuellement bénéfiques avec les investisseurs, les entreprises, les institutions, les professionnels et les partenaires stratégiques."
        ),

        t(
          "Through this network, we provide integrated investment, advisory, asset-management, enterprise-development and strategic support tailored to the objectives of our clients and partners.",
          "Grâce à ce réseau, nous fournissons des services intégrés d'investissement, de conseil, de gestion d'actifs, de développement des entreprises et de soutien stratégique adaptés aux objectifs de nos clients et partenaires."
        ),
      ],

      layout: "text",

      theme: "soft",

      cta: readMore("partnerships"),
    },

    {
      id: "what-sets-us-apart",

      title: t(
        "What Sets Us Apart",
        "Ce qui nous distingue"
      ),

      items: [
        {
          id: "local-knowledge",

          title: t(
            "Local Knowledge, Global Perspective",
            "Connaissance locale, perspective mondiale"
          ),
        },

        {
          id: "market-intelligence",

          title: t(
            "Strategic Insight and Market Intelligence",
            "Expertise stratégique et intelligence économique"
          ),
        },

        {
          id: "practical-solutions",

          title: t(
            "Strong Execution and Practical Solutions",
            "Exécution efficace et solutions pratiques"
          ),
        },

        {
          id: "entrepreneurial-thinking",

          title: t(
            "Innovation and Entrepreneurial Thinking",
            "Innovation et esprit entrepreneurial"
          ),
        },

        {
          id: "responsible-investment",

          title: t(
            "Responsible Investment and Sound Governance",
            "Investissement responsable et bonne gouvernance"
          ),
        },

        {
          id: "trusted-partnerships",

          title: t(
            "Trusted, Long-Term Partnerships",
            "Partenariats de confiance à long terme"
          ),
        },

        {
          id: "integrated-capabilities",

          title: t(
            "Integrated Investment and Advisory Capabilities",
            "Capacités intégrées d'investissement et de conseil"
          ),
        },
      ],

      layout: "cards",

      theme: "light",
    },

    {
      id: "partnership-value",

      title: t(
        "Creating Value Through Partnership",
        "Créer de la valeur grâce aux partenariats"
      ),

      paragraphs: [
        t(
          "We bring together capital, expertise, innovation and execution to help our clients and partners unlock opportunities, manage complexity, strengthen resilience and create lasting economic, social and environmental value.",
          "Nous réunissons capitaux, expertise, innovation et capacités d'exécution pour aider nos clients et partenaires à saisir les opportunités, gérer la complexité, renforcer la résilience et créer une valeur économique, sociale et environnementale durable."
        ),
      ],

      layout: "text",

      theme: "soft",

      cta: readMore("partnerships"),
    },

    {
      id: "build-what-comes-next",

      title: t(
        "Let's Build What Comes Next",
        "Construisons ensemble l'avenir"
      ),

      paragraphs: [
        t(
          "Whether you are seeking an investment opportunity, developing a strategic initiative, scaling an enterprise or looking for a trusted partner in Africa, ELF–PROSPECTA–SAS is ready to help turn potential into progress.",
          "Que vous recherchiez une opportunité d'investissement, développiez une initiative stratégique, souhaitiez faire croître une entreprise ou recherchiez un partenaire de confiance en Afrique, ELF–PROSPECTA–SAS est prêt à contribuer à transformer le potentiel en progrès."
        ),
      ],

      layout: "cta",

      theme: "dark",

      cta: {
        title: t(
          "Explore Opportunities. Build Partnerships. Create Lasting Value.",
          "Explorer les opportunités. Construire des partenariats. Créer une valeur durable."
        ),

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

  return createPage(
    t(
      "Our Strengths",
      "Nos atouts"
    ),

    t(
      "Discover the local market knowledge, international perspective, strategic expertise and integrated investment capabilities that distinguish ELF–PROSPECTA–SAS.",
      "Découvrez la connaissance des marchés locaux, les perspectives internationales, l'expertise stratégique et les capacités intégrées d'investissement qui distinguent ELF–PROSPECTA–SAS."
    ),

    t(
      "Our Strengths — Local Expertise & Global Perspective",
      "Nos atouts — Expertise locale et perspective mondiale"
    ),

    t(
      "What Sets Us Apart",
      "Ce qui nous distingue"
    ),

    sections,

    [
      "about",
      "ourStory",
      "missionVisionValues",
      "partnerships",
    ],

    {
      src: `${MEDIA_FOLDERS.home}/our-strengths.webp`,

      alt: t(
        "Illustrative African commercial district representing local expertise and international opportunity.",
        "Illustration d'un quartier commercial africain représentant l'expertise locale et les opportunités internationales."
      ),

      aspect: "landscape",

      position: "center",
    }
  );
}
