
import type {
    LocalizedText,
  } from "@/config/locales";
  
  import type {
    RouteId,
  } from "@/config/routes";
  
  import {
    MEDIA_FOLDERS,
  } from "@/config/media";
  
  /* =========================================================
     ELF-PROSPECTA-SAS
     Bilingual homepage hero content
  
     Primary source:
     FIN HOME PAGE CONTENT update.docx
  
     Twelve rotating corporate statements
     ========================================================= */
  
  export interface HomeHeroSlide {
    readonly id: string;
  
    readonly headline: LocalizedText;
  
    readonly image: string;
  
    readonly imageAlt: LocalizedText;
  
    readonly imagePosition: string;
  
    readonly destination: RouteId;
  }
  
  export const HOME_HERO_CONFIG = {
    intervalMs: 7000,
  
    transitionMs: 900,
  
    autoplay: true,
  
    pauseOnHover: true,
  
    pauseOnFocus: true,
  
    respectReducedMotion: true,
  
    showNavigation: true,
  
    showIndicators: true,
  
    showSlideCounter: true,
  
    showPauseControl: true,
  } as const;
  
  export const HOME_HERO_LABELS = {
    eyebrow: {
      en: "Invest. Develop. Create Value.",
  
      fr: "Investir. Développer. Créer de la valeur.",
    },
  
    explore: {
      en: "Explore Opportunities",
  
      fr: "Explorer les opportunités",
    },
  
    learnMore: {
      en: "Learn More",
  
      fr: "En savoir plus",
    },
  
    partner: {
      en: "Partner With Us",
  
      fr: "Devenez notre partenaire",
    },
  
    previous: {
      en: "Previous slide",
  
      fr: "Diapositive précédente",
    },
  
    next: {
      en: "Next slide",
  
      fr: "Diapositive suivante",
    },
  
    pause: {
      en: "Pause slideshow",
  
      fr: "Mettre le diaporama en pause",
    },
  
    play: {
      en: "Resume slideshow",
  
      fr: "Reprendre le diaporama",
    },
  
    slide: {
      en: "Slide",
  
      fr: "Diapositive",
    },
  
    carousel: {
      en: "Corporate vision and investment priorities",
  
      fr: "Vision institutionnelle et priorités d'investissement",
    },
  } as const satisfies Record<
    string,
    LocalizedText
  >;
  
  export const HOME_HERO_SLIDES = [
    /* 01 — Identifying opportunities */
  
    {
      id: "hero-01",
  
      headline: {
        en: "We Are Identifying Opportunities, Where Others See Constraints.",
  
        fr: "Nous identifions des opportunités là où d'autres voient des contraintes.",
      },
  
      image:
        `${MEDIA_FOLDERS.hero}/hero-01.webp`,
  
      imageAlt: {
        en: "Illustrative view of urban development and infrastructure in Africa.",
  
        fr: "Vue illustrative du développement urbain et des infrastructures en Afrique.",
      },
  
      imagePosition: "center",
  
      destination: "investmentLens",
    },
  
    /* 02 — Transforming market gaps */
  
    {
      id: "hero-02",
  
      headline: {
        en: "We Are Transforming Market Gaps Into Investible Value.",
  
        fr: "Nous transformons les lacunes du marché en opportunités d'investissement créatrices de valeur.",
      },
  
      image:
        `${MEDIA_FOLDERS.hero}/hero-02.webp`,
  
      imageAlt: {
        en: "Illustrative commercial development and productive infrastructure.",
  
        fr: "Illustration d'un développement commercial et d'infrastructures productives.",
      },
  
      imagePosition: "center",
  
      destination: "valueCreation",
    },
  
    /* 03 — Sustainable growth */
  
    {
      id: "hero-03",
  
      headline: {
        en: "Creating Growth, Advancing Sustainability, Delivering SDG Value Is Our Focus.",
  
        fr: "Notre priorité est de stimuler la croissance, de promouvoir la durabilité et de contribuer aux objectifs de développement durable.",
      },
  
      image:
        `${MEDIA_FOLDERS.hero}/hero-03.webp`,
  
      imageAlt: {
        en: "Illustrative sustainable urban environment with renewable energy and green spaces.",
  
        fr: "Illustration d'un environnement urbain durable intégrant des énergies renouvelables et des espaces verts.",
      },
  
      imagePosition: "center",
  
      destination: "sdgPriorities",
    },
  
    /* 04 — Global challenges */
  
    {
      id: "hero-04",
  
      headline: {
        en: "Turning Global Challenges Into Growth Opportunities and SDG Value.",
  
        fr: "Transformer les défis mondiaux en opportunités de croissance et en contributions aux objectifs de développement durable.",
      },
  
      image:
        `${MEDIA_FOLDERS.hero}/hero-04.webp`,
  
      imageAlt: {
        en: "Illustrative renewable energy infrastructure supporting sustainable economic development.",
  
        fr: "Illustration d'infrastructures d'énergie renouvelable favorisant le développement économique durable.",
      },
  
      imagePosition: "center",
  
      destination: "impactPathways",
    },
  
    /* 05 — Africa's digital economy */
  
    {
      id: "hero-05",
  
      headline: {
        en: "Expanding Africa’s Participation in the Global Digital Economy.",
  
        fr: "Renforcer la participation de l'Afrique à l'économie numérique mondiale.",
      },
  
      image:
        `${MEDIA_FOLDERS.hero}/hero-05.webp`,
  
      imageAlt: {
        en: "Illustrative African technology professionals working in a digital innovation environment.",
  
        fr: "Illustration de professionnels africains de la technologie travaillant dans un environnement d'innovation numérique.",
      },
  
      imagePosition: "center",
  
      destination: "technology",
    },
  
    /* 06 — Small businesses */
  
    {
      id: "hero-06",
  
      headline: {
        en: "Supporting Small Businesses and Advancing Inclusive Growth.",
  
        fr: "Soutenir les petites entreprises et favoriser une croissance inclusive.",
      },
  
      image:
        `${MEDIA_FOLDERS.hero}/hero-06.webp`,
  
      imageAlt: {
        en: "Illustrative African entrepreneurs operating a growing small business.",
  
        fr: "Illustration d'entrepreneurs africains dirigeant une petite entreprise en pleine croissance.",
      },
  
      imagePosition: "center",
  
      destination: "enterpriseGrowth",
    },
  
    /* 07 — Underserved markets */
  
    {
      id: "hero-07",
  
      headline: {
        en: "Unlocking Underserved Markets and Creating Opportunities.",
  
        fr: "Libérer le potentiel des marchés insuffisamment desservis et créer de nouvelles opportunités.",
      },
  
      image:
        `${MEDIA_FOLDERS.hero}/hero-07.webp`,
  
      imageAlt: {
        en: "Illustrative emerging African commercial district and local economic activity.",
  
        fr: "Illustration d'un quartier commercial africain émergent et de son activité économique locale.",
      },
  
      imagePosition: "center",
  
      destination: "africaOpportunity",
    },
  
    /* 08 — Sustainable assets */
  
    {
      id: "hero-08",
  
      headline: {
        en: "Building Sustainable Assets, Strengthening Communities and Creating Long-Term Value.",
  
        fr: "Construire des actifs durables, renforcer les communautés et créer de la valeur à long terme.",
      },
  
      image:
        `${MEDIA_FOLDERS.hero}/hero-08.webp`,
  
      imageAlt: {
        en: "Illustrative sustainable mixed-use development with residential and community facilities.",
  
        fr: "Illustration d'un développement immobilier durable à usage mixte intégrant des logements et des équipements communautaires.",
      },
  
      imagePosition: "center",
  
      destination: "valueAndImpact",
    },
  
    /* 09 — Capital and expertise */
  
    {
      id: "hero-09",
  
      headline: {
        en: "Bridging Market Gaps by Connecting Capital, Expertise, and Opportunity.",
  
        fr: "Combler les lacunes du marché en reliant les capitaux, l'expertise et les opportunités.",
      },
  
      image:
        `${MEDIA_FOLDERS.hero}/hero-09.webp`,
  
      imageAlt: {
        en: "Illustrative strategic partners reviewing a development and investment project.",
  
        fr: "Illustration de partenaires stratégiques examinant un projet de développement et d'investissement.",
      },
  
      imagePosition: "center",
  
      destination: "partnerships",
    },
  
    /* 10 — Building tomorrow */
  
    {
      id: "hero-10",
  
      headline: {
        en: "Building Assets, Opportunities, and Values of Tomorrow.",
  
        fr: "Construire les actifs, les opportunités et les valeurs de demain.",
      },
  
      image:
        `${MEDIA_FOLDERS.hero}/hero-10.webp`,
  
      imageAlt: {
        en: "Illustrative modern construction project and commercial infrastructure.",
  
        fr: "Illustration d'un projet de construction moderne et d'infrastructures commerciales.",
      },
  
      imagePosition: "center",
  
      destination: "opportunityPipeline",
    },
  
    /* 11 — Investment structures */
  
    {
      id: "hero-11",
  
      headline: {
        en: "Offering Tailor-Made Investment Structures for Strategic Capital Partners.",
  
        fr: "Proposer des structures d'investissement sur mesure aux partenaires stratégiques en capital.",
      },
  
      image:
        `${MEDIA_FOLDERS.hero}/hero-11.webp`,
  
      imageAlt: {
        en: "Illustrative investment partners examining project plans and financial documents.",
  
        fr: "Illustration de partenaires en investissement examinant des plans de projet et des documents financiers.",
      },
  
      imagePosition: "center",
  
      destination: "investmentHolding",
    },
  
    /* 12 — Resilient economies */
  
    {
      id: "hero-12",
  
      headline: {
        en: "Solutions for a More Resilient, Inclusive, and Sustainable Economy.",
  
        fr: "Des solutions pour une économie plus résiliente, inclusive et durable.",
      },
  
      image:
        `${MEDIA_FOLDERS.hero}/hero-12.webp`,
  
      imageAlt: {
        en: "Illustrative green African city integrating economic activity, infrastructure and nature.",
  
        fr: "Illustration d'une ville africaine verte intégrant l'activité économique, les infrastructures et la nature.",
      },
  
      imagePosition: "center",
  
      destination: "focus",
    },
  ] as const satisfies readonly HomeHeroSlide[];
  
  export const HOME_HERO_COUNT =
    HOME_HERO_SLIDES.length;
  