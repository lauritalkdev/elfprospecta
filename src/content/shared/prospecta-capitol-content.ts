
import type { Locale } from "@/config/locales";

import type {
  PageContent,
  ContentSection,
} from "@/types/content";

import { MEDIA_FOLDERS } from "@/config/media";

/* =========================================================
   ELF-PROSPECTA-SAS
   Prospecta-Capitol Plaza & Resort

   Sources:
   - OUR OPPORTUNITY PIPELINE.docx
   - Generate an image.docx
   - FIN HOME PAGE CONTENT update.docx

   All development specifications are preliminary.
   ========================================================= */

type Bilingual = readonly [string, string];

export function buildProspectaCapitolContent(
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
      ...(value ? { value } : {}),
    };
  }

  const projectName =
    "Prospecta-Capitol Plaza & Resort";

  const projectImage = {
    src:
      `${MEDIA_FOLDERS.prospectaCapitol}/project-concept.webp`,

    alt: t(
      "Illustrative architectural concept of the proposed Prospecta-Capitol Plaza and Resort development.",
      "Concept architectural illustratif du projet Prospecta-Capitol Plaza and Resort."
    ),

    caption: t(
      "Concept illustration only. Not a confirmed final architectural design.",
      "Illustration conceptuelle uniquement. Ne constitue pas un projet architectural définitif confirmé."
    ),

    aspect: "landscape" as const,

    position: "center",
  };

  const sections: ContentSection[] = [

    /* =====================================================
       01 — FLAGSHIP PROJECT OVERVIEW
       ===================================================== */

    {
      id: "project-overview",

      eyebrow: t(
        "Our Flagship Investment Opportunity",
        "Notre opportunité d'investissement phare"
      ),

      title: t(
        "More Than a Property Development. A Productive Destination.",
        "Bien plus qu'un projet immobilier. Une destination productive."
      ),

      introduction: t(
        "A Destination Connecting Business, Hospitality, Leisure and Productive Investment.",
        "Une destination reliant affaires, hôtellerie, loisirs et investissement productif."
      ),

      paragraphs: translate([
        [
          "Prospecta-Capitol Plaza & Resort is envisioned as an integrated mixed-use destination in Buea, Cameroon, combining real estate, hospitality, commerce, leisure, services and strategic infrastructure.",
          "Prospecta-Capitol Plaza & Resort est envisagé comme une destination intégrée à usage mixte à Buea, au Cameroun, associant immobilier, hôtellerie, commerce, loisirs, services et infrastructures stratégiques.",
        ],
        [
          "The development aims to create a coordinated platform for business, tourism, enterprise, investment and economic activity.",
          "Le projet vise à créer une plateforme coordonnée pour les affaires, le tourisme, les entreprises, l'investissement et l'activité économique.",
        ],
        [
          "By bringing complementary activities together, the project seeks to create diversified market demand, multiple potential income streams, stronger asset utilization and long-term value.",
          "En réunissant des activités complémentaires, le projet cherche à diversifier la demande du marché, créer plusieurs sources potentielles de revenus, améliorer l'utilisation des actifs et générer une valeur à long terme.",
        ],
      ]),

      layout: "text",

      theme: "light",
    },

    /* =====================================================
       02 — PRELIMINARY DEVELOPMENT SPECIFICATIONS
       ===================================================== */

    {
      id: "development-specifications",

      eyebrow: t(
        "Preliminary Development Concept",
        "Concept préliminaire de développement"
      ),

      title: t(
        "The Proposed Development at a Glance",
        "Le projet de développement en un coup d'œil"
      ),

      introduction: t(
        "The following figures describe the preliminary architectural brief and remain subject to feasibility studies, technical design and required approvals.",
        "Les chiffres suivants décrivent le programme architectural préliminaire et restent soumis aux études de faisabilité, à la conception technique et aux autorisations requises."
      ),

      items: [
        card(
          "land-area",
          ["Land Area", "Superficie du terrain"],
          [
            "Proposed development site.",
            "Site de développement envisagé.",
          ],
          "6,120 m²"
        ),

        card(
          "highway-frontage",
          ["Highway Frontage", "Façade sur la voie principale"],
          [
            "Indicative frontage along the highway.",
            "Façade indicative le long de la voie principale.",
          ],
          "114 m"
        ),

        card(
          "retail-buildings",
          ["Retail Buildings", "Bâtiments commerciaux"],
          [
            "Six proposed linear retail blocks.",
            "Six bâtiments commerciaux linéaires envisagés.",
          ],
          "06"
        ),

        card(
          "retail-spaces",
          ["Retail Spaces", "Espaces commerciaux"],
          [
            "72 proposed ground-floor units and 72 first-floor units.",
            "72 locaux envisagés au rez-de-chaussée et 72 au premier étage.",
          ],
          "144"
        ),

        card(
          "furnished-apartments",
          ["Furnished Apartments", "Appartements meublés"],
          [
            "Two proposed accommodation levels with 16 furnished apartments each.",
            "Deux niveaux d'hébergement envisagés comprenant chacun 16 appartements meublés.",
          ],
          "32"
        ),

        card(
          "office-development",
          ["Office Block", "Bâtiment de bureaux"],
          [
            "Indicative office development of approximately four storeys.",
            "Projet indicatif de bâtiment de bureaux d'environ quatre niveaux.",
          ],
          t("4 storeys", "4 niveaux")
        ),
      ],

      paragraphs: [
        t(
          "All quantities, dimensions, building arrangements and facilities remain preliminary and may change during architectural, engineering, commercial and regulatory assessments.",
          "Toutes les quantités, dimensions, dispositions des bâtiments et installations restent préliminaires et peuvent évoluer au cours des évaluations architecturales, techniques, commerciales et réglementaires."
        ),
      ],

      layout: "cards",

      theme: "soft",
    },

    /* =====================================================
       03 — COMMERCIAL AND RETAIL DEVELOPMENT
       ===================================================== */

    {
      id: "commercial-retail",

      eyebrow: t(
        "Commercial Real Estate",
        "Immobilier commercial"
      ),

      title: t(
        "Linear Shopping Mall & Retail Spaces",
        "Centre commercial linéaire et espaces commerciaux"
      ),

      paragraphs: translate([
        [
          "The preliminary concept proposes six elongated retail buildings, each accommodating commercial spaces across two levels.",
          "Le concept préliminaire prévoit six bâtiments commerciaux allongés, comprenant chacun des espaces commerciaux répartis sur deux niveaux.",
        ],
        [
          "Each building is envisaged with 12 ground-floor retail spaces and 12 first-floor retail spaces, creating a proposed total of 144 commercial units.",
          "Chaque bâtiment est envisagé avec 12 espaces commerciaux au rez-de-chaussée et 12 au premier étage, soit un total proposé de 144 locaux commerciaux.",
        ],
        [
          "The commercial environment is intended to accommodate retailers, SMEs, service providers and other businesses serving residents, visitors and the wider market.",
          "L'environnement commercial est destiné à accueillir des détaillants, des PME, des prestataires de services et d'autres entreprises au service des résidents, des visiteurs et du marché environnant.",
        ],
      ]),

      bullets: translate([
        [
          "Six proposed retail building blocks.",
          "Six bâtiments commerciaux envisagés.",
        ],
        [
          "Indicative building lengths of 50–54 metres.",
          "Longueurs indicatives des bâtiments de 50 à 54 mètres.",
        ],
        [
          "Approximately eight metres in building width.",
          "Largeur des bâtiments d'environ huit mètres.",
        ],
        [
          "Two commercial levels per building.",
          "Deux niveaux commerciaux par bâtiment.",
        ],
        [
          "Internal circulation routes between the retail blocks.",
          "Voies de circulation internes entre les bâtiments commerciaux.",
        ],
      ]),

      image: {
        src:
          `${MEDIA_FOLDERS.prospectaCapitol}/retail-plaza.webp`,

        alt: t(
          "Illustrative linear shopping mall with two-level retail buildings.",
          "Illustration d'un centre commercial linéaire avec des bâtiments commerciaux à deux niveaux."
        ),

        caption: t(
          "Illustrative retail development concept.",
          "Concept illustratif du développement commercial."
        ),

        aspect: "landscape",
        position: "center",
      },

      layout: "split",

      theme: "light",
    },

    /* =====================================================
       04 — OFFICE AND BUSINESS FACILITIES
       ===================================================== */

    {
      id: "office-business",

      eyebrow: t(
        "Business & Enterprise",
        "Affaires et entreprises"
      ),

      title: t(
        "Office & Professional Business Facilities",
        "Bureaux et espaces professionnels"
      ),

      paragraphs: translate([
        [
          "The proposed office block is intended to provide professional business accommodation within the wider mixed-use development.",
          "Le bâtiment de bureaux envisagé est destiné à fournir des espaces professionnels au sein du projet à usage mixte.",
        ],
        [
          "The preliminary brief describes a building of approximately nine metres in width and 30 metres in length, with around four storeys.",
          "Le programme préliminaire décrit un bâtiment d'environ neuf mètres de largeur et 30 mètres de longueur, comprenant environ quatre niveaux.",
        ],
        [
          "The concept connects business activity with nearby retail, hospitality and supporting services.",
          "Le concept relie les activités professionnelles aux commerces, aux services hôteliers et aux services connexes situés à proximité.",
        ],
      ]),

      image: {
        src:
          `${MEDIA_FOLDERS.prospectaCapitol}/office-block.webp`,

        alt: t(
          "Illustrative modern professional office building.",
          "Illustration d'un bâtiment de bureaux professionnels moderne."
        ),

        caption: t(
          "Illustrative office development concept.",
          "Concept illustratif du bâtiment de bureaux."
        ),

        aspect: "landscape",
        position: "center",
      },

      layout: "split",

      theme: "soft",
    },

    /* =====================================================
       05 — HOSPITALITY AND ACCOMMODATION
       ===================================================== */

    {
      id: "hospitality-accommodation",

      eyebrow: t(
        "Hospitality & Accommodation",
        "Hôtellerie et hébergement"
      ),

      title: t(
        "A Destination Designed Around Comfort and Convenience",
        "Une destination conçue autour du confort et de la commodité"
      ),

      paragraphs: translate([
        [
          "The preliminary hospitality concept includes an L-shaped apartment-hotel and accommodation block positioned behind the commercial development.",
          "Le concept hôtelier préliminaire comprend un bloc d'appartements-hôtel et d'hébergement en forme de L, situé derrière le développement commercial.",
        ],
        [
          "The furnished apartment concept includes two bedrooms, a living room, two toilets and a kitchen.",
          "Le concept d'appartement meublé comprend deux chambres, un séjour, deux toilettes et une cuisine.",
        ],
        [
          "Additional accommodation levels are envisaged with single guest rooms, toilets and balconies. The final number of rooms remains subject to confirmation.",
          "Des niveaux d'hébergement supplémentaires sont envisagés avec des chambres individuelles, des toilettes et des balcons. Le nombre définitif de chambres reste à confirmer.",
        ],
      ]),

      items: [
        card(
          "furnished-apartments",
          ["Furnished Apartments", "Appartements meublés"],
          [
            "Proposed two-bedroom furnished accommodation.",
            "Hébergement meublé de deux chambres envisagé.",
          ]
        ),

        card(
          "guest-rooms",
          ["Guest Rooms", "Chambres d'hôtel"],
          [
            "Proposed individual accommodation with toilets and balconies.",
            "Hébergement individuel envisagé avec toilettes et balcons.",
          ]
        ),

        card(
          "guest-services",
          ["Guest Services", "Services aux clients"],
          [
            "Hospitality services supporting visitors and accommodation users.",
            "Services hôteliers destinés aux visiteurs et aux résidents.",
          ]
        ),
      ],

      image: {
        src:
          `${MEDIA_FOLDERS.prospectaCapitol}/hospitality-block.webp`,

        alt: t(
          "Illustrative apartment-hotel and resort building.",
          "Illustration d'un bâtiment d'appartements-hôtel et de complexe hôtelier."
        ),

        caption: t(
          "Illustrative hospitality development concept.",
          "Concept illustratif du développement hôtelier."
        ),

        aspect: "landscape",
        position: "center",
      },

      layout: "split",

      theme: "light",
    },

    /* =====================================================
       06 — LEISURE AND SUPPORTING FACILITIES
       ===================================================== */

    {
      id: "leisure-facilities",

      title: t(
        "Food, Leisure, Events & Lifestyle",
        "Restauration, loisirs, événements et art de vivre"
      ),

      introduction: t(
        "Complementary facilities are envisioned to encourage commercial activity, visitor engagement and repeat visits.",
        "Des installations complémentaires sont envisagées pour encourager l'activité commerciale, l'engagement des visiteurs et les visites répétées."
      ),

      items: [
        card(
          "restaurants",
          ["Restaurants & Cafés", "Restaurants et cafés"],
          [
            "Proposed dining and refreshment facilities.",
            "Installations de restauration envisagées.",
          ]
        ),

        card(
          "fitness",
          ["Fitness Facilities", "Installations de remise en forme"],
          [
            "Proposed gym and fitness spaces.",
            "Salles de sport et espaces de remise en forme envisagés.",
          ]
        ),

        card(
          "events",
          ["Event Spaces", "Espaces événementiels"],
          [
            "Flexible spaces for meetings and events.",
            "Espaces flexibles pour les réunions et événements.",
          ]
        ),

        card(
          "conferences",
          ["Conference Facilities", "Salles de conférence"],
          [
            "Proposed facilities supporting professional and business gatherings.",
            "Installations envisagées pour les rencontres professionnelles et d'affaires.",
          ]
        ),
      ],

      image: {
        src:
          `${MEDIA_FOLDERS.prospectaCapitol}/leisure-facilities.webp`,

        alt: t(
          "Illustrative restaurant, lounge and lifestyle facilities.",
          "Illustration d'espaces de restauration, de détente et de loisirs."
        ),

        caption: t(
          "Illustrative leisure and hospitality concept.",
          "Concept illustratif des installations de loisirs et d'hôtellerie."
        ),

        aspect: "landscape",
        position: "center",
      },

      layout: "split",

      theme: "soft",
    },

    /* =====================================================
       07 — THE OPPORTUNITY
       ===================================================== */

    {
      id: "the-opportunity",

      title: t(
        "Turning Strategic Potential into Destination Value",
        "Transformer le potentiel stratégique en valeur de destination"
      ),

      items: [
        card(
          "hospitality",
          ["Hospitality & Accommodation", "Hôtellerie et hébergement"],
          [
            "Comfortable accommodation and visitor services.",
            "Hébergement confortable et services aux visiteurs.",
          ]
        ),

        card(
          "commerce",
          ["Commercial & Business Space", "Espaces commerciaux et professionnels"],
          [
            "Retail, offices, services and enterprise activity.",
            "Commerce, bureaux, services et activités entrepreneuriales.",
          ]
        ),

        card(
          "leisure",
          ["Food, Leisure & Entertainment", "Restauration, loisirs et divertissement"],
          [
            "Dining and experiences intended to attract and retain users.",
            "Restauration et expériences destinées à attirer et fidéliser les visiteurs.",
          ]
        ),

        card(
          "real-estate",
          ["Real Estate Development", "Développement immobilier"],
          [
            "Quality built assets with potential income and appreciation.",
            "Actifs immobiliers de qualité présentant un potentiel de revenus et d'appréciation.",
          ]
        ),

        card(
          "investment-platform",
          ["Business & Investment Platform", "Plateforme d'affaires et d'investissement"],
          [
            "A setting where investors, operators, tenants and partners can connect.",
            "Un environnement où investisseurs, opérateurs, locataires et partenaires peuvent se rencontrer.",
          ]
        ),
      ],

      layout: "cards",

      theme: "light",
    },

    /* =====================================================
       08 — INVESTMENT THESIS
       ===================================================== */

    {
      id: "investment-thesis",

      eyebrow: t(
        "The Investment Thesis",
        "La thèse d'investissement"
      ),

      title: t(
        "Integration. Diversification. Long-Term Value.",
        "Intégration. Diversification. Valeur à long terme."
      ),

      introduction: t(
        "The project's investment potential is built around the integration of complementary commercial and hospitality activities.",
        "Le potentiel d'investissement du projet repose sur l'intégration d'activités commerciales et hôtelières complémentaires."
      ),

      items: [
        card(
          "integrated-destination",
          ["Integrated Destination", "Destination intégrée"],
          [
            "Complementary uses creating diversified activity and revenue potential.",
            "Des usages complémentaires créant une activité diversifiée et un potentiel de revenus.",
          ]
        ),

        card(
          "multiple-value-drivers",
          ["Multiple Value Drivers", "Multiples moteurs de valeur"],
          [
            "Hospitality, commerce, services and real estate working together.",
            "L'hôtellerie, le commerce, les services et l'immobilier fonctionnant ensemble.",
          ]
        ),

        card(
          "development-upside",
          ["Development Upside", "Potentiel de valorisation"],
          [
            "Transforming land and development concepts into productive built assets.",
            "Transformer le foncier et les concepts de développement en actifs construits productifs.",
          ]
        ),

        card(
          "strategic-positioning",
          ["Strategic Positioning", "Positionnement stratégique"],
          [
            "Establishing a commercial and hospitality anchor within its market.",
            "Établir un pôle commercial et hôtelier au sein de son marché.",
          ]
        ),

        card(
          "partnership-potential",
          ["Partnership Potential", "Potentiel de partenariat"],
          [
            "Opportunities for investors, operators, tenants, developers and institutions.",
            "Des opportunités pour les investisseurs, opérateurs, locataires, promoteurs et institutions.",
          ]
        ),

        card(
          "long-term-value",
          ["Long-Term Value", "Valeur à long terme"],
          [
            "Building an operating platform capable of sustaining economic activity.",
            "Construire une plateforme opérationnelle capable de soutenir l'activité économique.",
          ]
        ),
      ],

      layout: "cards",

      theme: "dark",

      cta: {
        primary: {
          routeId: "investmentLens",

          label: t(
            "Explore Our Investment Lens",
            "Découvrir notre grille d'analyse"
          ),
        },
      },
    },

    /* =====================================================
       09 — THE VISION
       ===================================================== */

    {
      id: "project-vision",

      title: t(
        "Build More Than a Complex. Create a Destination.",
        "Construire plus qu'un complexe. Créer une destination."
      ),

      paragraphs: [
        t(
          "The vision is to create a productive destination where complementary activities support one another and contribute to the wider economy.",
          "La vision consiste à créer une destination productive où les activités complémentaires se soutiennent mutuellement et contribuent à l'économie environnante."
        ),
      ],

      items: [
        card(
          "business",
          ["Business", "Affaires"],
          ["Work, meetings, trade and connection.", "Travail, réunions, échanges et relations."]
        ),

        card(
          "commerce",
          ["Commerce", "Commerce"],
          ["Retail, services and enterprise.", "Commerce de détail, services et entreprises."]
        ),

        card(
          "hospitality",
          ["Hospitality", "Hôtellerie"],
          ["Accommodation and professional guest services.", "Hébergement et services professionnels aux clients."]
        ),

        card(
          "leisure",
          ["Leisure", "Loisirs"],
          ["Experiences that encourage engagement and repeat visits.", "Des expériences favorisant l'engagement et les visites répétées."]
        ),

        card(
          "investment",
          ["Investment", "Investissement"],
          ["A platform for operators, partners and capital.", "Une plateforme pour les opérateurs, partenaires et capitaux."]
        ),

        card(
          "economic-activity",
          ["Economic Activity", "Activité économique"],
          ["A productive development contributing to its wider economy.", "Un développement productif contribuant à l'économie environnante."]
        ),
      ],

      layout: "cards",

      theme: "light",
    },

    /* =====================================================
       10 — VALUE-CREATION POTENTIAL
       ===================================================== */

    {
      id: "value-creation-potential",

      title: t(
        "Multiple Potential Sources of Value",
        "Plusieurs sources potentielles de valeur"
      ),

      items: [
        card(
          "development-value",
          ["Development Value", "Valeur de développement"],
          [
            "Converting development potential into productive assets.",
            "Transformer le potentiel de développement en actifs productifs.",
          ]
        ),

        card(
          "income-value",
          ["Income Value", "Valeur des revenus"],
          [
            "Potential income from hospitality, retail, commercial and service activities.",
            "Revenus potentiels provenant de l'hôtellerie, du commerce et des services.",
          ]
        ),

        card(
          "capital-appreciation",
          ["Capital Appreciation", "Appréciation du capital"],
          [
            "Potential long-term growth in asset and enterprise value.",
            "Croissance potentielle à long terme de la valeur des actifs et des entreprises.",
          ]
        ),

        card(
          "synergy-value",
          ["Synergy Value", "Valeur des synergies"],
          [
            "Complementary uses supporting traffic, occupancy and commercial activity.",
            "Des usages complémentaires favorisant la fréquentation, l'occupation et l'activité commerciale.",
          ]
        ),

        card(
          "partnership-value",
          ["Partnership Value", "Valeur des partenariats"],
          [
            "Engaging specialist operators, businesses and investors.",
            "Mobiliser des opérateurs spécialisés, des entreprises et des investisseurs.",
          ]
        ),

        card(
          "economic-value",
          ["Economic Value", "Valeur économique"],
          [
            "Supporting employment, procurement, enterprise and local services.",
            "Soutenir l'emploi, les achats, les entreprises et les services locaux.",
          ]
        ),
      ],

      layout: "cards",

      theme: "soft",

      cta: {
        primary: {
          routeId: "valueCreation",

          label: t(
            "Our Approach to Value Creation",
            "Notre approche de la création de valeur"
          ),
        },
      },
    },

    /* =====================================================
       11 — ECONOMIC CONTRIBUTION
       ===================================================== */

    {
      id: "economic-contribution",

      title: t(
        "Contributing to the Wider Economy",
        "Contribuer à l'économie environnante"
      ),

      introduction: t(
        "Beyond the physical development, the project is intended to support broader economic opportunities.",
        "Au-delà du développement physique, le projet vise à soutenir des opportunités économiques plus larges."
      ),

      bullets: translate([
        [
          "Employment across construction, hospitality, retail, services and facility management.",
          "Emploi dans la construction, l'hôtellerie, le commerce, les services et la gestion des installations.",
        ],
        [
          "Enterprise development for SMEs, suppliers, operators and service providers.",
          "Développement des PME, fournisseurs, opérateurs et prestataires de services.",
        ],
        [
          "Local supply chains through demand for materials, food, logistics, maintenance and professional services.",
          "Chaînes d'approvisionnement locales grâce à la demande de matériaux, d'alimentation, de logistique, de maintenance et de services professionnels.",
        ],
        [
          "Tourism and hospitality activity.",
          "Activités touristiques et hôtelières.",
        ],
        [
          "Urban and infrastructure improvement.",
          "Amélioration urbaine et des infrastructures.",
        ],
        [
          "Business activity and local economic participation.",
          "Activité commerciale et participation économique locale.",
        ],
      ]),

      layout: "text",

      theme: "light",
    },

    /* =====================================================
       12 — SUSTAINABILITY BY DESIGN
       ===================================================== */

    {
      id: "sustainability-by-design",

      title: t(
        "Sustainability by Design",
        "La durabilité dès la conception"
      ),

      introduction: t(
        "Potential sustainability priorities will be evaluated during project planning and technical design.",
        "Les priorités potentielles de durabilité seront évaluées lors de la planification du projet et de la conception technique."
      ),

      items: [
        card(
          "energy",
          ["Energy Efficiency", "Efficacité énergétique"],
          [
            "Consider efficient building systems and energy use.",
            "Envisager des systèmes de bâtiment et une utilisation énergétique efficaces.",
          ]
        ),

        card(
          "water",
          ["Water Efficiency", "Efficacité hydrique"],
          [
            "Consider responsible water consumption and management.",
            "Envisager une consommation et une gestion responsables de l'eau.",
          ]
        ),

        card(
          "resources",
          ["Responsible Resources", "Ressources responsables"],
          [
            "Consider efficient materials and responsible resource use.",
            "Envisager des matériaux efficaces et une utilisation responsable des ressources.",
          ]
        ),

        card(
          "waste",
          ["Waste Reduction", "Réduction des déchets"],
          [
            "Consider waste reduction and responsible operational practices.",
            "Envisager la réduction des déchets et des pratiques opérationnelles responsables.",
          ]
        ),

        card(
          "environment",
          ["Environmental Integration", "Intégration environnementale"],
          [
            "Consider integration with the surrounding environment.",
            "Envisager l'intégration dans l'environnement existant.",
          ]
        ),

        card(
          "accessibility",
          ["Accessibility", "Accessibilité"],
          [
            "Consider accessible and inclusive environments.",
            "Envisager des environnements accessibles et inclusifs.",
          ]
        ),

        card(
          "resilience",
          ["Climate Resilience", "Résilience climatique"],
          [
            "Consider adaptability and long-term environmental resilience.",
            "Envisager l'adaptabilité et la résilience environnementale à long terme.",
          ]
        ),
      ],

      layout: "cards",

      theme: "soft",

      cta: {
        primary: {
          routeId: "responsibleInvestment",

          label: t(
            "Our Responsible Investment Approach",
            "Notre approche de l'investissement responsable"
          ),
        },
      },
    },

    /* =====================================================
       13 — QUALITY, ECO-FRIENDLINESS, AFFORDABILITY
       ===================================================== */

    {
      id: "three-project-features",

      title: t(
        "Three Features. One Compelling Proposition.",
        "Trois caractéristiques. Une proposition convaincante."
      ),

      items: [
        card(
          "quality",
          ["Quality", "Qualité"],
          [
            "Thoughtfully planned spaces, professional standards and a strong user experience.",
            "Des espaces soigneusement planifiés, des normes professionnelles et une expérience utilisateur de qualité.",
          ]
        ),

        card(
          "eco-friendly",
          ["Eco-Friendly", "Respect de l'environnement"],
          [
            "Sustainability-conscious development and responsible resource use.",
            "Un développement attentif à la durabilité et une utilisation responsable des ressources.",
          ]
        ),

        card(
          "affordability",
          ["Affordability", "Accessibilité financière"],
          [
            "Accessible value without compromising quality or commercial viability.",
            "Une valeur accessible sans compromettre la qualité ni la viabilité commerciale.",
          ]
        ),
      ],

      layout: "cards",

      theme: "dark",
    },

    /* =====================================================
       14 — PROJECT DEVELOPMENT ROADMAP
       ===================================================== */

    {
      id: "development-roadmap",

      eyebrow: t(
        "Current Stage",
        "Étape actuelle"
      ),

      title: t(
        "From Vision to Investment Readiness",
        "De la vision à la préparation à l'investissement"
      ),

      paragraphs: [
        t(
          "The project is being advanced as a flagship opportunity within the ELF–PROSPECTA–SAS pipeline. The following elements describe its development priorities rather than completed milestones.",
          "Le projet progresse en tant qu'opportunité phare au sein du portefeuille d'ELF–PROSPECTA–SAS. Les éléments suivants décrivent ses priorités de développement et non des étapes déjà achevées."
        ),
      ],

      items: [
        card(
          "concept",
          ["Concept & Vision", "Concept et vision"],
          [
            "Define the development concept and strategic objectives.",
            "Définir le concept de développement et les objectifs stratégiques.",
          ],
          "01"
        ),

        card(
          "commercial-case",
          ["Market & Commercial Case", "Marché et justification commerciale"],
          [
            "Evaluate market demand and commercial viability.",
            "Évaluer la demande du marché et la viabilité commerciale.",
          ],
          "02"
        ),

        card(
          "development-framework",
          ["Development Framework", "Cadre de développement"],
          [
            "Advance the technical and development framework.",
            "Faire progresser le cadre technique et de développement.",
          ],
          "03"
        ),

        card(
          "capital-structure",
          ["Capital Structure", "Structure du capital"],
          [
            "Evaluate appropriate investment and financing structures.",
            "Évaluer les structures appropriées d'investissement et de financement.",
          ],
          "04"
        ),

        card(
          "partnership-strategy",
          ["Partnership Strategy", "Stratégie de partenariat"],
          [
            "Identify complementary strategic and operating partners.",
            "Identifier des partenaires stratégiques et opérationnels complémentaires.",
          ],
          "05"
        ),

        card(
          "implementation",
          ["Implementation Roadmap", "Feuille de route de mise en œuvre"],
          [
            "Prepare the pathway toward implementation and investment readiness.",
            "Préparer la trajectoire vers la mise en œuvre et la préparation à l'investissement.",
          ],
          "06"
        ),
      ],

      layout: "cards",

      theme: "light",

      cta: {
        primary: {
          routeId: "opportunityPipeline",

          label: t(
            "Our Opportunity Pipeline",
            "Notre portefeuille d'opportunités"
          ),
        },
      },
    },

    /* =====================================================
       15 — AUTOMATIC PROJECT GALLERY
       ===================================================== */

    {
      id: "project-gallery",

      eyebrow: t(
        "Visualizing the Opportunity",
        "Visualiser l'opportunité"
      ),

      title: t(
        "Project Concepts & Visual Gallery",
        "Concepts du projet et galerie visuelle"
      ),

      introduction: t(
        "Explore illustrative project concepts and development visuals.",
        "Découvrez les concepts illustratifs du projet et les visuels de développement."
      ),

      paragraphs: [
        t(
          "Gallery images are illustrative unless expressly identified as approved project documentation. They do not establish final designs, specifications or construction commitments.",
          "Les images de la galerie sont illustratives, sauf indication expresse qu'elles constituent une documentation approuvée du projet. Elles n'établissent ni les plans définitifs, ni les spécifications, ni les engagements de construction."
        ),
      ],

      galleryDirectory:
        MEDIA_FOLDERS.prospectaCapitolGallery,

      layout: "custom",

      theme: "soft",
    },

    /* =====================================================
       16 — PARTNERSHIP OPPORTUNITIES
       ===================================================== */

    {
      id: "partnership-opportunities",

      title: t(
        "Explore the Partnership Opportunities",
        "Explorer les opportunités de partenariat"
      ),

      introduction: t(
        "The project may create opportunities for a range of qualified investment, development and operating partners.",
        "Le projet peut créer des opportunités pour divers partenaires qualifiés en investissement, développement et exploitation."
      ),

      items: [
        card(
          "investment-partners",
          ["Investment & Co-Investment Partners", "Partenaires d'investissement et de co-investissement"],
          [
            "Potential participation in appropriate project investment structures.",
            "Participation potentielle à des structures d'investissement appropriées.",
          ]
        ),

        card(
          "development-partners",
          ["Development & Technical Partners", "Partenaires de développement et techniques"],
          [
            "Development expertise and technical execution capabilities.",
            "Expertise en développement et capacités d'exécution technique.",
          ]
        ),

        card(
          "hospitality-operators",
          ["Hospitality Operators", "Opérateurs hôteliers"],
          [
            "Potential hospitality management and operating collaborations.",
            "Collaborations potentielles en gestion et exploitation hôtelières.",
          ]
        ),

        card(
          "commercial-tenants",
          ["Commercial Tenants & Business Partners", "Locataires commerciaux et partenaires commerciaux"],
          [
            "Potential retail, office and commercial participation.",
            "Participation potentielle dans les commerces, bureaux et activités commerciales.",
          ]
        ),

        card(
          "financing-institutions",
          ["Financing Institutions", "Institutions de financement"],
          [
            "Exploration of suitable project financing arrangements.",
            "Exploration de modalités de financement adaptées au projet.",
          ]
        ),

        card(
          "joint-ventures",
          ["Joint-Venture Partners", "Partenaires de coentreprise"],
          [
            "Potential collaboration through appropriate joint-venture structures.",
            "Collaboration potentielle au moyen de structures de coentreprise appropriées.",
          ]
        ),

        card(
          "strategic-service-partners",
          ["Technology, Infrastructure & Service Partners", "Partenaires technologiques, d'infrastructure et de services"],
          [
            "Specialist capabilities supporting development and future operations.",
            "Capacités spécialisées soutenant le développement et les opérations futures.",
          ]
        ),
      ],

      layout: "cards",

      theme: "light",
    },

    /* =====================================================
       17 — INVESTMENT INFORMATION AND CONFIDENTIALITY
       ===================================================== */

    {
      id: "investment-information",

      title: t(
        "Responsible Investment Engagement",
        "Engagement responsable en matière d'investissement"
      ),

      paragraphs: translate([
        [
          "Detailed financial projections, transaction structures, counterparties and proprietary development information may be shared selectively through appropriate engagement processes.",
          "Les projections financières détaillées, les structures de transaction, les contreparties et les informations confidentielles de développement peuvent être communiquées de manière sélective dans le cadre de processus appropriés.",
        ],
        [
          "This project presentation is for informational purposes. It is not an offer of securities, a funding commitment, an invitation to make an immediate investment or a guarantee of returns.",
          "Cette présentation du projet est fournie à titre informatif. Elle ne constitue ni une offre de titres, ni un engagement de financement, ni une invitation à investir immédiatement, ni une garantie de rendement.",
        ],
        [
          "Any proposed investment remains subject to appropriate assessment, due diligence, approvals, applicable legal requirements and definitive agreements.",
          "Tout investissement envisagé reste soumis à une évaluation appropriée, à une diligence raisonnable, aux approbations, aux exigences légales applicables et aux accords définitifs.",
        ],
      ]),

      layout: "text",

      theme: "soft",
    },

    /* =====================================================
       18 — FINAL CALL TO ACTION
       ===================================================== */

    {
      id: "explore-the-opportunity",

      eyebrow: t(
        "An Opportunity. A Platform. A Destination.",
        "Une opportunité. Une plateforme. Une destination."
      ),

      title: t(
        "Let's Explore What We Can Build—and What It Can Become.",
        "Explorons ce que nous pouvons construire et ce que cela peut devenir."
      ),

      paragraphs: [
        t(
          "We welcome discussions with qualified investors, developers, hospitality operators, financial institutions, commercial tenants, strategic partners and co-investors interested in the project's development, operation and long-term value creation.",
          "Nous encourageons les échanges avec les investisseurs qualifiés, promoteurs, opérateurs hôteliers, institutions financières, locataires commerciaux, partenaires stratégiques et co-investisseurs intéressés par le développement, l'exploitation et la création de valeur à long terme du projet."
        ),
      ],

      layout: "cta",

      theme: "dark",

      cta: {
        primary: {
          routeId: "partnerships",

          label: t(
            "Explore Partnership Opportunities",
            "Explorer les opportunités de partenariat"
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
    },
  ];

  /* =======================================================
     COMPLETE FLAGSHIP PROJECT PAGE
     ======================================================= */

  const description = t(
    "Discover Prospecta-Capitol Plaza & Resort, a proposed integrated commercial, hospitality, retail and real estate development in Buea, Cameroon.",
    "Découvrez Prospecta-Capitol Plaza & Resort, un projet intégré de développement commercial, hôtelier et immobilier à Buea, au Cameroun."
  );

  return {
    routeId: "prospectaCapitol",

    locale,

    status: "published",

    template: "corporate",

    title: projectName,

    description,

    seo: {
      title: t(
        "Prospecta-Capitol Plaza & Resort — Mixed-Use Development in Buea",
        "Prospecta-Capitol Plaza & Resort — Projet à usage mixte à Buea"
      ),

      description,

      indexable: true,

      socialImage: {
        src: projectImage.src,
        alt: projectImage.alt,
      },

      keywords: translate([
        [
          "Prospecta Capitol Plaza and Resort",
          "Prospecta Capitol Plaza et Resort",
        ],
        [
          "Mixed-use development Buea",
          "Développement à usage mixte Buea",
        ],
        [
          "Commercial real estate Cameroon",
          "Immobilier commercial Cameroun",
        ],
        [
          "Hospitality development Cameroon",
          "Développement hôtelier Cameroun",
        ],
        [
          "Shopping mall Buea",
          "Centre commercial Buea",
        ],
        [
          "Property development Africa",
          "Développement immobilier Afrique",
        ],
        [
          "Investment opportunities Cameroon",
          "Opportunités d'investissement Cameroun",
        ],
        [
          "ELF PROSPECTA SAS",
          "ELF PROSPECTA SAS",
        ],
      ]),
    },

    hero: {
      title: projectName,

      eyebrow: t(
        "Our Flagship Investment Opportunity",
        "Notre opportunité d'investissement phare"
      ),

      description: t(
        "Where Vision Meets Opportunity. Where Business Meets Lifestyle.",
        "Quand la vision rencontre l'opportunité. Quand les affaires rencontrent l'art de vivre."
      ),

      image: projectImage,
    },

    sections,

    relatedPages: [
      "opportunityPipeline",
      "developmentFocus",
      "sectors",
      "geographicalFocus",
      "investmentLens",
      "valueCreation",
      "responsibleInvestment",
      "partnerships",
      "contact",
    ],

    searchTerms: translate([
      ["Prospecta Capitol", "Prospecta Capitol"],
      ["Buea resort", "Complexe hôtelier Buea"],
      ["Retail plaza", "Centre commercial"],
      ["Furnished apartments", "Appartements meublés"],
      ["Office development", "Développement de bureaux"],
      ["Flagship project", "Projet phare"],
      ["Hotel development", "Développement hôtelier"],
      ["Commercial property", "Immobilier commercial"],
      ["Co-investment", "Co-investissement"],
    ]),

    searchable: true,

    aiAccessible: true,

    sourceReferences: [
      "OUR OPPORTUNITY PIPELINE.docx",
      "Generate an image.docx",
      "FIN HOME PAGE CONTENT update.docx",
    ],
  };
}
