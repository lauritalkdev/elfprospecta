
import type { Locale } from "@/config/locales";
import type { RouteId } from "@/config/routes";

import type {
  PageContent,
  ContentSection,
} from "@/types/content";

/* =========================================================
   ELF-PROSPECTA-SAS
   Legal, Privacy and Investor Protection

   Primary source:
   - LEGAL & PRIVACY.docx

   Additional provisions reflect the website's
   actual and planned technical architecture.
   ========================================================= */

export type LegalRouteId =
  | "terms"
  | "privacy"
  | "investmentDisclaimer"
  | "intellectualProperty"
  | "fraudWarning";

type Bilingual = readonly [string, string];

/* =========================================================
   LEGAL PUBLICATION APPROVAL

   Do not change approved to true until the client
   has approved the final legal content and integrations.
   ========================================================= */

const LEGAL_RELEASE: {
  approved: boolean;
  effectiveDate: Bilingual | null;
} = {
  approved: false,
  effectiveDate: null,
};

const LEGAL_ROUTES: readonly LegalRouteId[] = [
  "terms",
  "privacy",
  "investmentDisclaimer",
  "intellectualProperty",
  "fraudWarning",
];

/* =========================================================
   SHARED BILINGUAL PAGE BUILDER
   ========================================================= */

export function buildLegalContent(
  routeId: LegalRouteId,
  locale: Locale
): PageContent {
  const t = (en: string, fr: string): string =>
    locale === "en" ? en : fr;

  const local = (value: Bilingual): string =>
    t(...value);

  const translate = (
    values: readonly Bilingual[]
  ): string[] => values.map(local);

  function section(
    id: string,
    title: Bilingual,
    paragraphs: readonly Bilingual[],
    bullets: readonly Bilingual[] = [],
    theme: "light" | "soft" | "dark" = "light"
  ): ContentSection {
    return {
      id,

      title: local(title),

      paragraphs: translate(paragraphs),

      ...(bullets.length
        ? {
            bullets: translate(bullets),
          }
        : {}),

      layout: "text",
      theme,
    };
  }

  function contactSection(): ContentSection {
    return {
      id: "legal-contact",

      title: t(
        "Questions or Concerns?",
        "Questions ou préoccupations ?"
      ),

      paragraphs: [
        t(
          "For enquiries concerning this notice, please contact ELF–PROSPECTA–SAS through the official communication channels identified on our Contact page.",
          "Pour toute question concernant cette notice, veuillez contacter ELF–PROSPECTA–SAS par les canaux de communication officiels indiqués sur notre page Contact."
        ),
      ],

      layout: "cta",
      theme: "dark",

      cta: {
        primary: {
          routeId: "contact",

          label: t(
            "Contact Us",
            "Contactez-nous"
          ),
        },

        secondary: {
          routeId: "resources",

          label: t(
            "Corporate Resources",
            "Ressources institutionnelles"
          ),
        },
      },
    };
  }

  function releaseNotice(): ContentSection {
    const approved =
      LEGAL_RELEASE.approved &&
      LEGAL_RELEASE.effectiveDate !== null;

    return {
      id: "legal-publication-status",

      title: approved
        ? t("Effective Date", "Date d'entrée en vigueur")
        : t(
            "Development Preview",
            "Version de développement"
          ),

      paragraphs: [
        approved && LEGAL_RELEASE.effectiveDate
          ? local(LEGAL_RELEASE.effectiveDate)
          : t(
              "This notice is undergoing final review. Website integrations and legal provisions must be confirmed before official publication. Please do not submit actual personal or confidential information through development-preview forms.",
              "Cette notice fait l'objet d'une révision finale. Les intégrations du site et les dispositions juridiques doivent être confirmées avant la publication officielle. Veuillez ne pas transmettre de véritables informations personnelles ou confidentielles par les formulaires en cours de développement."
            ),
      ],

      layout: "text",
      theme: "soft",
    };
  }

  function createPage(
    title: Bilingual,
    description: Bilingual,
    sections: ContentSection[],
    keywords: readonly Bilingual[]
  ): PageContent {
    const approved =
      LEGAL_RELEASE.approved &&
      LEGAL_RELEASE.effectiveDate !== null;

    const relatedPages: RouteId[] = [
      ...LEGAL_ROUTES.filter(
        (id) => id !== routeId
      ),

      "governance",
      "businessEthics",
      "contact",
    ];

    return {
      routeId,
      locale,

      // Published in the content registry for
      // development routing and local testing.
      status: "published",

      template: "corporate",

      title: local(title),
      description: local(description),

      seo: {
        title: local(title),
        description: local(description),
        keywords: translate(keywords),

        indexable: approved,
      },

      hero: {
        title: local(title),

        eyebrow: t(
          "Legal & Privacy",
          "Mentions légales et confidentialité"
        ),

        description: local(description),

        image: {
          src: "/images/home/strategic-partnerships.webp",

          alt: t(
            "Illustrative institutional and professional environment.",
            "Illustration d'un environnement institutionnel et professionnel."
          ),

          aspect: "landscape",
          position: "center",
        },
      },

      sections: [
        releaseNotice(),
        ...sections,
        contactSection(),
      ],

      relatedPages,

      searchTerms: translate(keywords),

      searchable: true,

      aiAccessible: approved,

      sourceReferences: [
        "LEGAL & PRIVACY.docx",
        "CONTENT FOR QUICK LINKS.docx",
      ],
    };
  }

  /* =======================================================
     PAGE 01 — TERMS OF USE
     ======================================================= */

  if (routeId === "terms") {
    const sections: ContentSection[] = [
      section(
        "user-agreement",
        ["User Agreement", "Conditions d'utilisation"],
        [
          [
            "Welcome to the website of ELF–PROSPECTA–SAS. These Terms describe the conditions governing access to and use of our website.",
            "Bienvenue sur le site d'ELF–PROSPECTA–SAS. Les présentes conditions décrivent les modalités régissant l'accès et l'utilisation de notre site.",
          ],
          [
            "By using the website, you agree to comply with its applicable Terms of Use. If you do not agree with these Terms, please discontinue use of the website.",
            "En utilisant le site, vous acceptez de respecter les conditions d'utilisation applicables. Si vous n'acceptez pas ces conditions, veuillez cesser d'utiliser le site.",
          ],
        ]
      ),

      section(
        "website-purpose",
        ["Purpose of the Website", "Objet du site"],
        [
          [
            "The website provides general information about ELF–PROSPECTA–SAS, its investment approach, asset management, strategic advisory, projects, development objectives and professional capabilities.",
            "Le site fournit des informations générales sur ELF–PROSPECTA–SAS, son approche d'investissement, sa gestion d'actifs, son conseil stratégique, ses projets, ses objectifs de développement et ses compétences professionnelles.",
          ],
          [
            "Information presented on the website does not constitute:",
            "Les informations présentées sur le site ne constituent pas :",
          ],
        ],
        [
          [
            "Investment, financial, legal, tax or other professional advice.",
            "Des conseils en investissement, financiers, juridiques, fiscaux ou autres conseils professionnels.",
          ],
          [
            "A recommendation to buy, sell or hold an investment.",
            "Une recommandation d'achat, de vente ou de conservation d'un investissement.",
          ],
          [
            "An offer, solicitation or invitation to invest.",
            "Une offre, une sollicitation ou une invitation à investir.",
          ],
          [
            "A guarantee of performance, availability or future results.",
            "Une garantie de performance, de disponibilité ou de résultats futurs.",
          ],
        ],
        "soft"
      ),

      section(
        "lawful-use",
        ["Lawful & Responsible Use", "Utilisation légale et responsable"],
        [
          [
            "Visitors must use the website responsibly and in accordance with applicable laws and regulations.",
            "Les visiteurs doivent utiliser le site de manière responsable et conformément aux lois et réglementations applicables.",
          ],
        ],
        [
          [
            "Do not use the website for unlawful or fraudulent purposes.",
            "Ne pas utiliser le site à des fins illégales ou frauduleuses.",
          ],
          [
            "Do not submit false, misleading, defamatory or harmful material.",
            "Ne pas transmettre de contenu faux, trompeur, diffamatoire ou nuisible.",
          ],
          [
            "Do not infringe intellectual property or privacy rights.",
            "Ne pas porter atteinte aux droits de propriété intellectuelle ou à la vie privée.",
          ],
          [
            "Do not distribute spam, malware or harmful code.",
            "Ne pas diffuser de spam, logiciels malveillants ou codes nuisibles.",
          ],
          [
            "Do not impersonate the company or another person or entity.",
            "Ne pas usurper l'identité de l'entreprise ou d'une autre personne ou entité.",
          ],
          [
            "Do not interfere with the website, its security or another visitor's access.",
            "Ne pas perturber le site, sa sécurité ou l'accès d'un autre visiteur.",
          ],
          [
            "Do not attempt unauthorized access or circumvent security controls.",
            "Ne pas tenter d'accéder sans autorisation aux systèmes ni contourner les contrôles de sécurité.",
          ],
        ]
      ),

      section(
        "website-availability",
        ["Website Availability", "Disponibilité du site"],
        [
          [
            "We seek to maintain accurate and accessible information. However, content, features and availability may change as the website and the company's activities evolve.",
            "Nous cherchons à maintenir des informations exactes et accessibles. Toutefois, le contenu, les fonctionnalités et la disponibilité peuvent évoluer avec le site et les activités de l'entreprise.",
          ],
          [
            "Access may be restricted where reasonably necessary for security, maintenance, legal requirements or misuse of the website.",
            "L'accès peut être restreint lorsque cela est raisonnablement nécessaire pour la sécurité, la maintenance, les exigences légales ou une utilisation abusive du site.",
          ],
        ],
        [],
        "soft"
      ),

      section(
        "electronic-communications",
        ["Electronic Communications", "Communications électroniques"],
        [
          [
            "When an active website form or official electronic communication channel is used, information may be processed to review and respond to the relevant enquiry.",
            "Lorsqu'un formulaire actif ou un canal officiel de communication électronique est utilisé, les informations peuvent être traitées pour examiner la demande concernée et y répondre.",
          ],
          [
            "An enquiry does not establish an investment agreement, contractual engagement or commitment to provide financing.",
            "Une demande ne constitue ni un accord d'investissement, ni un engagement contractuel, ni un engagement de financement.",
          ],
          [
            "Marketing and newsletter subscriptions are separate from general enquiries.",
            "Les abonnements aux newsletters et les communications marketing sont distincts des demandes générales.",
          ],
        ]
      ),

      section(
        "ai-assistant-use",
        ["Use of the AI Assistant", "Utilisation de l'assistant IA"],
        [
          [
            "Where enabled, the website's AI assistant is intended to help visitors understand publicly available company information and related general concepts.",
            "Lorsqu'il est activé, l'assistant IA du site vise à aider les visiteurs à comprendre les informations publiques de l'entreprise et les concepts généraux connexes.",
          ],
          [
            "AI-generated responses may be incomplete or inaccurate. Important information should be verified against official documents and authorized company communications.",
            "Les réponses générées par l'IA peuvent être incomplètes ou inexactes. Les informations importantes doivent être vérifiées auprès des documents officiels et des communications autorisées de l'entreprise.",
          ],
          [
            "The assistant is not authorized to provide personalized investment advice, approve transactions, make commitments or request payments on behalf of the company.",
            "L'assistant n'est pas autorisé à fournir des conseils d'investissement personnalisés, approuver des transactions, prendre des engagements ou demander des paiements au nom de l'entreprise.",
          ],
        ],
        [],
        "soft"
      ),

      section(
        "third-party-services",
        ["Third-Party Links & Services", "Liens et services tiers"],
        [
          [
            "The website may contain links to external websites and services. These are subject to their respective terms, privacy notices and security arrangements.",
            "Le site peut contenir des liens vers des sites et services externes. Ceux-ci sont soumis à leurs propres conditions, notices de confidentialité et dispositifs de sécurité.",
          ],
          [
            "External links do not automatically imply endorsement or a guarantee by ELF–PROSPECTA–SAS.",
            "Les liens externes n'impliquent pas automatiquement une approbation ou une garantie d'ELF–PROSPECTA–SAS.",
          ],
        ]
      ),

      section(
        "applicable-requirements",
        ["Applicable Requirements & Changes", "Exigences applicables et modifications"],
        [
          [
            "These Terms are subject to applicable law. Nothing in these Terms is intended to exclude rights or obligations that cannot lawfully be excluded.",
            "Les présentes conditions sont soumises au droit applicable. Aucune disposition ne vise à exclure des droits ou obligations qui ne peuvent légalement être exclus.",
          ],
          [
            "We may update these Terms to reflect changes in our activities, website functionality and applicable requirements.",
            "Nous pouvons mettre à jour ces conditions afin de tenir compte des évolutions de nos activités, des fonctionnalités du site et des exigences applicables.",
          ],
        ],
        [],
        "soft"
      ),
    ];

    return createPage(
      ["Terms of Use", "Conditions d'utilisation"],

      [
        "The terms governing responsible access to and use of the ELF–PROSPECTA–SAS website.",
        "Les conditions régissant l'accès et l'utilisation responsable du site ELF–PROSPECTA–SAS.",
      ],

      sections,

      [
        ["Terms of use", "Conditions d'utilisation"],
        ["Website user agreement", "Conditions d'accès au site"],
        ["Responsible website use", "Utilisation responsable du site"],
      ]
    );
  }

  /* =======================================================
     PAGE 02 — PRIVACY POLICY
     ======================================================= */

  if (routeId === "privacy") {
    const sections: ContentSection[] = [
      section(
        "privacy-overview",
        ["Protecting Personal Data Responsibly", "Protéger les données personnelles de manière responsable"],
        [
          [
            "ELF–PROSPECTA–SAS, based in Buea, Cameroon, is responsible for determining the purposes and means of processing personal information submitted to its website, subject to applicable arrangements and law.",
            "ELF–PROSPECTA–SAS, établie à Buea, au Cameroun, est responsable de la détermination des finalités et moyens de traitement des informations personnelles transmises à son site, sous réserve des dispositifs et lois applicables.",
          ],
          [
            "We seek to process personal information lawfully, fairly, transparently and responsibly, in accordance with applicable data-protection requirements.",
            "Nous cherchons à traiter les informations personnelles de manière licite, loyale, transparente et responsable, conformément aux exigences applicables de protection des données.",
          ],
        ]
      ),

      {
        id: "privacy-principles",

        title: t(
          "Our Privacy Principles",
          "Nos principes de confidentialité"
        ),

        items: [
          {
            id: "lawfulness",
            title: t("Lawfulness & Transparency", "Licéité et transparence"),
            description: t(
              "Process information for appropriate and lawful purposes.",
              "Traiter les informations à des fins appropriées et licites."
            ),
          },
          {
            id: "minimization",
            title: t("Purpose & Minimization", "Finalité et minimisation"),
            description: t(
              "Collect only information reasonably necessary for specified purposes.",
              "Collecter uniquement les informations raisonnablement nécessaires aux finalités définies."
            ),
          },
          {
            id: "accuracy",
            title: t("Accuracy", "Exactitude"),
            description: t(
              "Take reasonable steps to maintain accurate information.",
              "Prendre des mesures raisonnables pour maintenir des informations exactes."
            ),
          },
          {
            id: "retention",
            title: t("Responsible Retention", "Conservation responsable"),
            description: t(
              "Retain information only for justified purposes and periods.",
              "Conserver les informations uniquement pour des finalités et durées justifiées."
            ),
          },
          {
            id: "security",
            title: t("Security", "Sécurité"),
            description: t(
              "Use appropriate safeguards to protect information.",
              "Utiliser des mesures appropriées pour protéger les informations."
            ),
          },
          {
            id: "sharing",
            title: t("Responsible Sharing", "Partage responsable"),
            description: t(
              "Share information only where appropriate and lawful.",
              "Partager les informations uniquement lorsque cela est approprié et licite."
            ),
          },
        ],

        layout: "cards",
        theme: "soft",
      },

      section(
        "technical-information",
        ["Technical Website Information", "Informations techniques du site"],
        [
          [
            "When you visit the website, hosting and security systems may process technical information necessary to deliver pages, identify errors, maintain availability and prevent misuse.",
            "Lorsque vous visitez le site, les systèmes d'hébergement et de sécurité peuvent traiter des informations techniques nécessaires à la fourniture des pages, à l'identification des erreurs, au maintien de la disponibilité et à la prévention des abus.",
          ],
        ],
        [
          ["IP address and request information.", "Adresse IP et informations de requête."],
          ["Browser and device information.", "Informations sur le navigateur et l'appareil."],
          ["Access timestamps and technical logs.", "Horodatages d'accès et journaux techniques."],
          ["Requested pages and security-related information.", "Pages demandées et informations liées à la sécurité."],
        ]
      ),

      section(
        "enquiry-information",
        ["Contact & Opportunity Enquiries", "Demandes de contact et opportunités"],
        [
          [
            "When enquiry delivery is enabled, the information you provide may be transmitted to our authorized company representatives through our professional email service.",
            "Lorsque l'envoi des demandes est activé, les informations fournies peuvent être transmises aux représentants autorisés de l'entreprise par notre service de messagerie professionnelle.",
          ],
          [
            "The planned email service is Namecheap Private Email. Information may be retained in the receiving mailbox and associated authorized business records.",
            "Le service de messagerie prévu est Namecheap Private Email. Les informations peuvent être conservées dans la boîte de réception et les dossiers professionnels autorisés associés.",
          ],
        ],
        [
          ["First and last name.", "Prénom et nom."],
          ["Country and city of residence.", "Pays et ville de résidence."],
          ["Email address.", "Adresse e-mail."],
          ["Optional telephone number and organization.", "Numéro de téléphone et organisation facultatifs."],
          ["Enquiry topic and message.", "Sujet et message de la demande."],
          ["Business or project information, where relevant.", "Informations sur l'entreprise ou le projet, le cas échéant."],
          ["Consent or acknowledgement information.", "Informations relatives au consentement ou à l'acceptation."],
        ],
        "soft"
      ),

      section(
        "processing-purposes",
        ["Purposes & Legal Grounds", "Finalités et fondements juridiques"],
        [
          [
            "The appropriate legal basis depends on the nature of the processing and applicable law. Processing may rely on consent, steps requested before entering into a contract, legitimate interests or legal obligations where permitted.",
            "Le fondement juridique approprié dépend de la nature du traitement et du droit applicable. Le traitement peut reposer sur le consentement, des mesures précontractuelles demandées, des intérêts légitimes ou des obligations légales lorsque cela est permis.",
          ],
        ],
        [
          ["Responding to enquiries and requests.", "Répondre aux demandes et sollicitations."],
          ["Assessing potential business opportunities.", "Évaluer les opportunités commerciales potentielles."],
          ["Managing relevant stakeholder relationships.", "Gérer les relations pertinentes avec les parties prenantes."],
          ["Providing requested communications and updates.", "Fournir les communications et actualités demandées."],
          ["Protecting website security and preventing misuse.", "Protéger la sécurité du site et prévenir les abus."],
          ["Meeting applicable legal and regulatory obligations.", "Respecter les obligations légales et réglementaires applicables."],
        ]
      ),

      section(
        "newsletter-subscriptions",
        ["Newsletter Subscriptions", "Abonnements à la newsletter"],
        [
          [
            "When enabled, our newsletter service will allow visitors to subscribe voluntarily to company news and updates.",
            "Lorsqu'il sera activé, notre service de newsletter permettra aux visiteurs de s'abonner volontairement aux actualités de l'entreprise.",
          ],
          [
            "The planned newsletter provider is Brevo. Subscription information may include your first name, last name, email address and subscription or consent records.",
            "Le prestataire de newsletter prévu est Brevo. Les informations d'abonnement peuvent comprendre votre prénom, nom, adresse e-mail et les enregistrements d'abonnement ou de consentement.",
          ],
          [
            "Newsletter consent is separate from submitting a contact enquiry. Subscribers will be able to withdraw consent through the unsubscribe mechanism included in newsletter communications.",
            "Le consentement à la newsletter est distinct de l'envoi d'une demande de contact. Les abonnés pourront retirer leur consentement par le mécanisme de désabonnement inclus dans les newsletters.",
          ],
        ],
        [],
        "soft"
      ),

      section(
        "ai-assistant-privacy",
        ["Artificial Intelligence & Privacy", "Intelligence artificielle et confidentialité"],
        [
          [
            "Where enabled, the website assistant will use publicly available website content and relevant visitor questions to generate informational responses.",
            "Lorsqu'il sera activé, l'assistant du site utilisera le contenu public du site et les questions pertinentes des visiteurs pour générer des réponses informatives.",
          ],
          [
            "The planned AI service is Google Gemini. Questions and relevant public-content excerpts may be transmitted to Google for response generation, subject to the applicable service terms and data-processing arrangements.",
            "Le service d'IA prévu est Google Gemini. Les questions et extraits pertinents du contenu public peuvent être transmis à Google pour générer des réponses, sous réserve des conditions de service et modalités de traitement applicables.",
          ],
          [
            "Do not enter personal financial records, identification documents, passwords, banking details, confidential business information or other sensitive data into the assistant.",
            "Ne saisissez pas de documents financiers personnels, pièces d'identité, mots de passe, coordonnées bancaires, informations commerciales confidentielles ou autres données sensibles dans l'assistant.",
          ],
          [
            "The assistant is not intended to make automated investment approvals, employment decisions or other legally significant decisions about visitors.",
            "L'assistant n'est pas destiné à prendre des décisions automatisées d'approbation d'investissement, de recrutement ou d'autres décisions ayant des effets juridiques significatifs sur les visiteurs.",
          ],
        ]
      ),

      section(
        "whatsapp-communications",
        ["WhatsApp Communications", "Communications WhatsApp"],
        [
          [
            "Our website may provide a link allowing visitors to initiate communication through WhatsApp.",
            "Notre site peut fournir un lien permettant aux visiteurs d'engager une communication via WhatsApp.",
          ],
          [
            "When you follow this link, you enter an external communication service governed by its own privacy policies and terms. Information you subsequently share may also be processed by the recipient to respond to your message.",
            "Lorsque vous suivez ce lien, vous accédez à un service de communication externe régi par ses propres politiques de confidentialité et conditions. Les informations que vous partagez ensuite peuvent également être traitées par le destinataire afin de répondre à votre message.",
          ],
        ],
        [],
        "soft"
      ),

      section(
        "cookies-and-analytics",
        ["Cookies, Storage & Analytics", "Cookies, stockage et analyses"],
        [
          [
            "Technical cookies or browser storage may be used where necessary for website functionality, security and user preferences.",
            "Des cookies techniques ou un stockage dans le navigateur peuvent être utilisés lorsque cela est nécessaire au fonctionnement du site, à la sécurité et aux préférences des utilisateurs.",
          ],
          [
            "This website is not designed to include advertising trackers. Any future non-essential analytics or tracking tools must be assessed and disclosed before activation, with consent mechanisms where required.",
            "Ce site n'est pas conçu pour intégrer des traceurs publicitaires. Tout futur outil d'analyse ou de suivi non essentiel doit être évalué et déclaré avant son activation, avec des mécanismes de consentement lorsque cela est requis.",
          ],
        ]
      ),

      section(
        "information-recipients",
        ["Information Sharing & Service Providers", "Partage des informations et prestataires"],
        [
          [
            "Personal information may be accessed by authorized company representatives and relevant service providers where necessary for legitimate website or business functions.",
            "Les informations personnelles peuvent être accessibles aux représentants autorisés de l'entreprise et aux prestataires concernés lorsque cela est nécessaire aux fonctions légitimes du site ou de l'entreprise.",
          ],
          [
            "Information may also be disclosed to professional advisers or competent authorities where legally required or otherwise permitted by applicable law.",
            "Les informations peuvent également être communiquées aux conseillers professionnels ou autorités compétentes lorsque cela est légalement requis ou autrement autorisé par le droit applicable.",
          ],
        ],
        [
          ["Website hosting and security providers.", "Prestataires d'hébergement et de sécurité du site."],
          ["Professional email services.", "Services de messagerie professionnelle."],
          ["Newsletter services, when enabled.", "Services de newsletter, lorsqu'ils sont activés."],
          ["AI services, when enabled.", "Services d'IA, lorsqu'ils sont activés."],
        ],
        "soft"
      ),

      section(
        "international-processing",
        ["International Data Processing", "Traitement international des données"],
        [
          [
            "Some technology and communication providers may process information outside Cameroon or outside the visitor's country of residence.",
            "Certains prestataires technologiques et de communication peuvent traiter des informations en dehors du Cameroun ou du pays de résidence du visiteur.",
          ],
          [
            "Applicable international transfer requirements, provider arrangements and safeguards must be considered before activating the relevant service.",
            "Les exigences applicables aux transferts internationaux, les modalités des prestataires et les garanties doivent être examinées avant l'activation du service concerné.",
          ],
        ]
      ),

      section(
        "data-retention",
        ["Data Retention", "Conservation des données"],
        [
          [
            "Information should be retained only for the period reasonably necessary to fulfill the relevant purpose, manage legitimate business relationships, address security matters or comply with applicable legal requirements.",
            "Les informations doivent être conservées uniquement pendant la durée raisonnablement nécessaire à la réalisation de la finalité concernée, à la gestion des relations commerciales légitimes, au traitement des questions de sécurité ou au respect des exigences légales applicables.",
          ],
          [
            "Retention arrangements depend on the nature of the information, the relevant service, contractual requirements and applicable law.",
            "Les modalités de conservation dépendent de la nature des informations, du service concerné, des exigences contractuelles et du droit applicable.",
          ],
        ],
        [],
        "soft"
      ),

      section(
        "information-security",
        ["Information Security", "Sécurité des informations"],
        [
          [
            "We seek to maintain appropriate technical and organizational safeguards against unauthorized access, loss, misuse, alteration and disclosure.",
            "Nous cherchons à maintenir des mesures techniques et organisationnelles appropriées contre l'accès non autorisé, la perte, l'utilisation abusive, l'altération et la divulgation.",
          ],
          [
            "No internet transmission or information system can be guaranteed completely secure. Visitors should avoid submitting sensitive information through general website communication channels.",
            "Aucune transmission Internet ni aucun système d'information ne peut être garanti totalement sécurisé. Les visiteurs doivent éviter de transmettre des informations sensibles par les canaux généraux de communication du site.",
          ],
        ]
      ),

      section(
        "personal-data-rights",
        ["Your Personal Data Rights", "Vos droits relatifs aux données personnelles"],
        [
          [
            "Depending on applicable law and the circumstances of processing, individuals may have the following rights.",
            "Selon le droit applicable et les circonstances du traitement, les personnes peuvent disposer des droits suivants.",
          ],
        ],
        [
          ["Request access to personal information.", "Demander l'accès aux informations personnelles."],
          ["Request correction of inaccurate information.", "Demander la rectification des informations inexactes."],
          ["Request deletion where applicable.", "Demander l'effacement lorsque cela est applicable."],
          ["Request restriction of processing.", "Demander la limitation du traitement."],
          ["Object to certain types of processing.", "S'opposer à certains types de traitement."],
          ["Withdraw consent where processing relies on consent.", "Retirer le consentement lorsque le traitement repose sur celui-ci."],
          ["Request data portability where applicable.", "Demander la portabilité des données lorsque cela est applicable."],
          ["Submit a complaint to a competent authority.", "Introduire une réclamation auprès d'une autorité compétente."],
        ],
        "soft"
      ),

      section(
        "privacy-requests",
        ["Privacy Enquiries & Policy Updates", "Demandes de confidentialité et mises à jour"],
        [
          [
            "Privacy requests may be submitted through our official contact channels. Appropriate identity verification may be necessary before fulfilling a request.",
            "Les demandes relatives à la confidentialité peuvent être soumises par nos canaux de contact officiels. Une vérification appropriée de l'identité peut être nécessaire avant de traiter une demande.",
          ],
          [
            "This notice may be updated when our website features, service providers, processing arrangements or applicable requirements change.",
            "Cette notice peut être mise à jour lorsque les fonctionnalités du site, les prestataires, les modalités de traitement ou les exigences applicables évoluent.",
          ],
        ]
      ),
    ];

    return createPage(
      ["Privacy Policy", "Politique de confidentialité"],

      [
        "Understand how ELF–PROSPECTA–SAS seeks to collect, use, protect and responsibly process personal information.",
        "Découvrez comment ELF–PROSPECTA–SAS cherche à collecter, utiliser, protéger et traiter les informations personnelles de manière responsable.",
      ],

      sections,

      [
        ["Privacy policy", "Politique de confidentialité"],
        ["Personal data protection", "Protection des données personnelles"],
        ["Website privacy", "Confidentialité du site"],
        ["Privacy rights", "Droits relatifs à la vie privée"],
        ["AI privacy", "Confidentialité de l'intelligence artificielle"],
      ]
    );
  }

  /* =======================================================
     PAGE 03 — INVESTMENT DISCLAIMER
     ======================================================= */

  if (routeId === "investmentDisclaimer") {
    const sections: ContentSection[] = [
      section(
        "investment-information",
        ["Important Information for Investors", "Informations importantes pour les investisseurs"],
        [
          [
            "Information presented on this website is provided for general informational purposes only.",
            "Les informations présentées sur ce site sont fournies à titre informatif général uniquement.",
          ],
          [
            "Nothing on this website constitutes investment, financial, legal, tax or other professional advice, or an offer, solicitation, recommendation or invitation to invest in any fund, company, project, asset or opportunity.",
            "Aucune information sur ce site ne constitue des conseils en investissement, financiers, juridiques, fiscaux ou autres conseils professionnels, ni une offre, sollicitation, recommandation ou invitation à investir dans un fonds, une entreprise, un projet, un actif ou une opportunité.",
          ],
        ]
      ),

      section(
        "investment-risk",
        ["Investments Involve Risk", "Les investissements comportent des risques"],
        [
          [
            "The value of investments may rise or fall. Investors may lose part or all of their invested capital. Past performance is not a reliable indicator of future results.",
            "La valeur des investissements peut augmenter ou diminuer. Les investisseurs peuvent perdre une partie ou la totalité de leur capital investi. Les performances passées ne constituent pas un indicateur fiable des résultats futurs.",
          ],
          [
            "Relevant risks vary according to the investment, asset, market, jurisdiction and transaction structure.",
            "Les risques pertinents varient selon l'investissement, l'actif, le marché, la juridiction et la structure de la transaction.",
          ],
        ],
        [
          ["Market and economic risk.", "Risques de marché et économiques."],
          ["Financial and liquidity risk.", "Risques financiers et de liquidité."],
          ["Operational and development risk.", "Risques opérationnels et de développement."],
          ["Legal and regulatory risk.", "Risques juridiques et réglementaires."],
          ["Environmental and geopolitical risk.", "Risques environnementaux et géopolitiques."],
        ],
        "dark"
      ),

      section(
        "future-expectations",
        ["Forward-Looking Information", "Informations prospectives"],
        [
          [
            "Descriptions of proposed projects, development plans, investment objectives and future opportunities may reflect expectations, assumptions or intended outcomes.",
            "Les descriptions de projets envisagés, plans de développement, objectifs d'investissement et opportunités futures peuvent refléter des attentes, hypothèses ou résultats prévus.",
          ],
          [
            "Actual outcomes may differ materially. Concept illustrations and proposed facilities should not be interpreted as confirmation of final design, completion, approval or investment performance.",
            "Les résultats effectifs peuvent différer sensiblement. Les illustrations conceptuelles et installations envisagées ne doivent pas être interprétées comme une confirmation de conception définitive, d'achèvement, d'approbation ou de performance d'investissement.",
          ],
        ],
        [],
        "soft"
      ),

      section(
        "investment-conditions",
        ["Investment Conditions & Eligibility", "Conditions d'investissement et éligibilité"],
        [
          [
            "Any actual investment opportunity remains subject to the relevant transaction terms and applicable legal and regulatory requirements.",
            "Toute opportunité d'investissement effective reste soumise aux conditions de transaction pertinentes et aux exigences légales et réglementaires applicables.",
          ],
        ],
        [
          ["Appropriate due diligence.", "Diligence raisonnable appropriée."],
          ["Investor eligibility and suitability.", "Éligibilité et adéquation des investisseurs."],
          ["Relevant disclosures and risk assessments.", "Informations et évaluations des risques pertinentes."],
          ["Required approvals and authorizations.", "Approbations et autorisations requises."],
          ["Definitive investment documentation.", "Documentation définitive d'investissement."],
        ]
      ),

      section(
        "independent-assessment",
        ["Independent Assessment & Professional Advice", "Évaluation indépendante et conseils professionnels"],
        [
          [
            "Prospective investors should conduct their own independent assessment and obtain appropriate financial, legal, tax and other professional advice before making an investment decision.",
            "Les investisseurs potentiels doivent effectuer leur propre évaluation indépendante et obtenir des conseils financiers, juridiques, fiscaux et autres conseils professionnels appropriés avant de prendre une décision d'investissement.",
          ],
          [
            "The general website and its AI assistant are not substitutes for transaction-specific documentation or independent professional advice.",
            "Le site général et son assistant IA ne remplacent pas les documents spécifiques à une transaction ni les conseils professionnels indépendants.",
          ],
        ],
        [],
        "soft"
      ),

      section(
        "no-performance-guarantee",
        ["No Website Guarantee of Returns", "Aucune garantie de rendement sur le site"],
        [
          [
            "The website does not guarantee future returns, valuations, liquidity, distributions or investment outcomes.",
            "Le site ne garantit pas les rendements futurs, les valorisations, la liquidité, les distributions ou les résultats d'investissement.",
          ],
          [
            "Any transaction-specific rights, commitments or protections must be established in appropriate binding documentation and remain subject to applicable law.",
            "Tous droits, engagements ou protections spécifiques à une transaction doivent être établis dans une documentation contraignante appropriée et restent soumis au droit applicable.",
          ],
        ]
      ),
    ];

    return createPage(
      ["Investment Disclaimer", "Avertissement relatif aux investissements"],

      [
        "Important information about investment risks, eligibility, proposed opportunities and the limitations of general website information.",
        "Informations importantes concernant les risques d'investissement, l'éligibilité, les opportunités envisagées et les limites des informations générales du site.",
      ],

      sections,

      [
        ["Investment disclaimer", "Avertissement relatif aux investissements"],
        ["Investment risks", "Risques d'investissement"],
        ["Investor protection", "Protection des investisseurs"],
        ["No guaranteed returns", "Absence de rendement garanti"],
      ]
    );
  }

  /* =======================================================
     PAGE 04 — INTELLECTUAL PROPERTY
     ======================================================= */

  if (routeId === "intellectualProperty") {
    const sections: ContentSection[] = [
      section(
        "intellectual-property-overview",
        ["Protecting Ideas, Brand & Content", "Protéger les idées, la marque et le contenu"],
        [
          [
            "Website content is protected by applicable intellectual-property laws. Rights may belong to ELF–PROSPECTA–SAS, its licensors or other identified rights holders.",
            "Le contenu du site est protégé par les lois applicables en matière de propriété intellectuelle. Les droits peuvent appartenir à ELF–PROSPECTA–SAS, à ses concédants de licence ou à d'autres titulaires de droits identifiés.",
          ],
        ],
        [
          ["Written content and documents.", "Contenu écrit et documents."],
          ["Logos, branding and visual identity.", "Logos, marque et identité visuelle."],
          ["Photographs, graphics and illustrations.", "Photographies, graphiques et illustrations."],
          ["Website designs and visual materials.", "Conceptions du site et supports visuels."],
          ["Videos and other multimedia materials.", "Vidéos et autres supports multimédias."],
        ]
      ),

      section(
        "permitted-use",
        ["Permitted Use", "Utilisation autorisée"],
        [
          [
            "Subject to applicable law and relevant third-party rights, visitors may view, download or print reasonable portions of publicly available website content for personal, educational or non-commercial reference purposes.",
            "Sous réserve du droit applicable et des droits pertinents des tiers, les visiteurs peuvent consulter, télécharger ou imprimer des portions raisonnables du contenu public du site à des fins personnelles, éducatives ou de référence non commerciale.",
          ],
          [
            "Copyright and attribution notices should be retained where applicable.",
            "Les mentions de droit d'auteur et d'attribution doivent être conservées lorsque cela est applicable.",
          ],
        ],
        [],
        "soft"
      ),

      section(
        "restricted-use",
        ["Restricted Use", "Utilisation restreinte"],
        [
          [
            "Except where permitted by law, applicable licensing terms or prior written authorization, visitors must not:",
            "Sauf lorsque cela est autorisé par la loi, les conditions de licence applicables ou une autorisation écrite préalable, les visiteurs ne doivent pas :",
          ],
        ],
        [
          ["Reproduce or commercially exploit protected content.", "Reproduire ou exploiter commercialement du contenu protégé."],
          ["Distribute or republish protected materials without authorization.", "Distribuer ou republier des supports protégés sans autorisation."],
          ["Create unauthorized derivative works.", "Créer des œuvres dérivées non autorisées."],
          ["Misrepresent the ownership or origin of content.", "Présenter de manière trompeuse la propriété ou l'origine du contenu."],
          ["Use protected materials to imply false endorsement or affiliation.", "Utiliser des supports protégés pour suggérer une approbation ou affiliation inexistante."],
        ]
      ),

      section(
        "brand-protection",
        ["Company Name, Logo & Brand Identity", "Nom, logo et identité visuelle de l'entreprise"],
        [
          [
            "The ELF–PROSPECTA–SAS name, logos and associated branding must not be used to impersonate the company or suggest an unauthorized partnership, affiliation or endorsement.",
            "Le nom ELF–PROSPECTA–SAS, ses logos et éléments de marque associés ne doivent pas être utilisés pour usurper l'identité de l'entreprise ou suggérer un partenariat, une affiliation ou une approbation non autorisés.",
          ],
          [
            "Requests for authorized use of company branding should be directed through our official contact channels.",
            "Les demandes d'autorisation d'utilisation de la marque doivent être adressées par nos canaux de contact officiels.",
          ],
        ],
        [],
        "soft"
      ),

      section(
        "third-party-materials",
        ["Third-Party Materials & Illustrations", "Supports tiers et illustrations"],
        [
          [
            "Some website materials may be provided under third-party licenses or may be illustrative or concept-based. Rights remain subject to the relevant ownership and licensing arrangements.",
            "Certains supports du site peuvent être fournis sous licence de tiers ou être de nature illustrative ou conceptuelle. Les droits restent soumis aux modalités de propriété et de licence pertinentes.",
          ],
          [
            "Illustrative images should not be interpreted as evidence of ownership, completed projects, actual personnel or existing facilities unless specifically identified as such.",
            "Les images illustratives ne doivent pas être interprétées comme des preuves de propriété, de projets achevés, de personnel réel ou d'installations existantes, sauf indication spécifique.",
          ],
        ]
      ),
    ];

    return createPage(
      ["Intellectual Property", "Propriété intellectuelle"],

      [
        "Information concerning the use and protection of ELF–PROSPECTA–SAS website content, branding and intellectual property.",
        "Informations concernant l'utilisation et la protection du contenu, de la marque et de la propriété intellectuelle du site ELF–PROSPECTA–SAS.",
      ],

      sections,

      [
        ["Intellectual property", "Propriété intellectuelle"],
        ["Copyright", "Droit d'auteur"],
        ["Brand protection", "Protection de la marque"],
        ["Content usage", "Utilisation du contenu"],
      ]
    );
  }

  /* =======================================================
     PAGE 05 — FRAUD & IMPERSONATION WARNING
     ======================================================= */

  const sections: ContentSection[] = [
    section(
      "fraud-overview",
      ["Protect Yourself from Fraudulent Investment Schemes", "Protégez-vous contre les fraudes à l'investissement"],
      [
        [
          "Fraudsters may attempt to misuse the ELF–PROSPECTA–SAS name, logo, projects, investment opportunities or identities of company personnel to create a false appearance of legitimacy.",
          "Des fraudeurs peuvent tenter d'utiliser abusivement le nom ELF–PROSPECTA–SAS, son logo, ses projets, ses opportunités d'investissement ou l'identité de son personnel afin de créer une fausse apparence de légitimité.",
        ],
        [
          "Such schemes may seek investment funds, advance fees, deposits, personal information or banking details.",
          "Ces stratagèmes peuvent viser à obtenir des fonds d'investissement, des frais anticipés, des dépôts, des informations personnelles ou des coordonnées bancaires.",
        ],
      ],
      [],
      "soft"
    ),

    {
      id: "fraud-warning-signs",

      title: t(
        "Recognize the Warning Signs",
        "Reconnaître les signes d'alerte"
      ),

      items: [
        {
          id: "guaranteed-returns",
          title: t(
            "Guaranteed or Unusually High Returns",
            "Rendements garantis ou anormalement élevés"
          ),
          description: t(
            "Be cautious of unrealistic investment promises.",
            "Méfiez-vous des promesses d'investissement irréalistes."
          ),
        },
        {
          id: "urgent-payments",
          title: t(
            "Pressure to Pay Immediately",
            "Pression pour payer immédiatement"
          ),
          description: t(
            "Fraudsters may create artificial urgency to prevent verification.",
            "Les fraudeurs peuvent créer une urgence artificielle afin d'empêcher les vérifications."
          ),
        },
        {
          id: "unverified-accounts",
          title: t(
            "Unverified Accounts",
            "Comptes non vérifiés"
          ),
          description: t(
            "Do not trust a company name, photograph or logo as proof of identity.",
            "Ne considérez pas un nom d'entreprise, une photographie ou un logo comme preuve d'identité."
          ),
        },
        {
          id: "advance-fees",
          title: t(
            "Advance-Fee Requests",
            "Demandes de frais anticipés"
          ),
          description: t(
            "Unexpected fees or deposits should be independently verified.",
            "Les frais ou dépôts inattendus doivent être vérifiés de manière indépendante."
          ),
        },
        {
          id: "sensitive-information",
          title: t(
            "Requests for Sensitive Information",
            "Demandes d'informations sensibles"
          ),
          description: t(
            "Never share passwords or banking credentials with unverified parties.",
            "Ne partagez jamais de mots de passe ou d'identifiants bancaires avec des parties non vérifiées."
          ),
        },
        {
          id: "unofficial-links",
          title: t(
            "Suspicious Websites or Links",
            "Sites ou liens suspects"
          ),
          description: t(
            "Check website addresses carefully for imitation domains and misleading links.",
            "Vérifiez attentivement les adresses des sites afin de détecter les domaines imités et liens trompeurs."
          ),
        },
      ],

      layout: "cards",
      theme: "light",
    },

    section(
      "verify-before-committing",
      ["Verify Before You Commit", "Vérifier avant de s'engager"],
      [
        [
          "Before committing funds or sharing sensitive information, independently verify the legitimacy of the opportunity and the identity and authority of its representatives.",
          "Avant d'engager des fonds ou de partager des informations sensibles, vérifiez de manière indépendante la légitimité de l'opportunité ainsi que l'identité et l'autorité de ses représentants.",
        ],
      ],
      [
        ["Use independently verified official contact channels.", "Utilisez des canaux de contact officiels vérifiés indépendamment."],
        ["Confirm the existence and status of the investment opportunity.", "Confirmez l'existence et le statut de l'opportunité d'investissement."],
        ["Request appropriate formal transaction documentation.", "Demandez une documentation formelle appropriée."],
        ["Verify payment instructions separately.", "Vérifiez séparément les instructions de paiement."],
        ["Seek independent professional advice where appropriate.", "Sollicitez des conseils professionnels indépendants lorsque cela est approprié."],
      ],
      "soft"
    ),

    section(
      "website-payment-warning",
      ["Website Payments & Investment Transactions", "Paiements sur le site et transactions d'investissement"],
      [
        [
          "This public corporate website does not provide an online investment payment or deposit facility.",
          "Ce site institutionnel public ne propose pas de dispositif de paiement ou de dépôt d'investissement en ligne.",
        ],
        [
          "Website enquiries and AI-generated responses do not authorize any transfer of funds or establish an investment agreement.",
          "Les demandes transmises sur le site et les réponses générées par l'IA n'autorisent aucun transfert de fonds et ne constituent pas un accord d'investissement.",
        ],
        [
          "Any legitimate transaction requires appropriate verification, approvals and definitive documentation.",
          "Toute transaction légitime nécessite des vérifications, approbations et documents définitifs appropriés.",
        ],
      ],
      [],
      "dark"
    ),

    section(
      "suspected-fraud",
      ["If You Suspect Fraud", "Si vous soupçonnez une fraude"],
      [
        [
          "If you believe that someone is fraudulently claiming to represent ELF–PROSPECTA–SAS, discontinue the suspicious communication and verify the situation independently.",
          "Si vous pensez qu'une personne prétend frauduleusement représenter ELF–PROSPECTA–SAS, interrompez la communication suspecte et vérifiez la situation de manière indépendante.",
        ],
      ],
      [
        ["Do not transfer additional funds.", "Ne transférez pas de fonds supplémentaires."],
        ["Preserve messages, documents and relevant evidence.", "Conservez les messages, documents et preuves pertinentes."],
        ["Contact your bank or payment provider promptly if money has been transferred.", "Contactez rapidement votre banque ou prestataire de paiement si des fonds ont été transférés."],
        ["Report the matter through verified company channels and relevant authorities.", "Signalez la situation par les canaux vérifiés de l'entreprise et auprès des autorités compétentes."],
      ]
    ),

    section(
      "fraud-responsibility",
      ["Unauthorized Representation", "Représentation non autorisée"],
      [
        [
          "ELF–PROSPECTA–SAS does not authorize fraudulent schemes or unauthorized representation of the company.",
          "ELF–PROSPECTA–SAS n'autorise ni les stratagèmes frauduleux ni la représentation non autorisée de l'entreprise.",
        ],
        [
          "Responsibility for losses arising from unauthorized activities is subject to the facts, relevant arrangements and applicable law.",
          "La responsabilité relative aux pertes résultant d'activités non autorisées dépend des faits, des dispositions pertinentes et du droit applicable.",
        ],
      ],
      [],
      "soft"
    ),
  ];

  return createPage(
    ["Fraud & Impersonation Warning", "Avertissement relatif à la fraude et à l'usurpation d'identité"],

    [
      "Learn how to identify suspicious investment schemes, verify official communications and protect yourself against unauthorized representation.",
      "Apprenez à identifier les stratagèmes d'investissement suspects, vérifier les communications officielles et vous protéger contre les représentations non autorisées.",
    ],

    sections,

    [
      ["Fraud warning", "Avertissement relatif à la fraude"],
      ["Investment scams", "Fraudes à l'investissement"],
      ["Impersonation warning", "Avertissement relatif à l'usurpation d'identité"],
      ["Investment verification", "Vérification des investissements"],
    ]
  );
}
