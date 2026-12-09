
import type {
    Locale,
  } from "@/config/locales";
  
  import type {
    RouteId,
  } from "@/config/routes";
  
  import type {
    DocumentId,
  } from "@/config/documents";
  
  import type {
    MediaAspectRatio,
  } from "@/config/media";
  
  /* =========================================================
     ELF–PROSPECTA–SAS
     Shared website content contracts
     ========================================================= */
  
  export type PublicationStatus =
    | "draft"
    | "review"
    | "published";
  
  export type PageTemplate =
    | "home"
    | "standard"
    | "corporate"
    | "service"
    | "investment"
    | "opportunity"
    | "project"
    | "impact"
    | "governance"
    | "leadership"
    | "resources"
    | "faq"
    | "legal"
    | "contact"
    | "partnership"
    | "publication";
  
  export interface ContentImage {
    readonly src: string;
  
    readonly alt: string;
  
    readonly caption?: string;
  
    readonly aspect?: MediaAspectRatio;
  
    readonly position?: string;
  
    readonly decorative?: boolean;
  }
  
  export interface ContentLink {
    readonly label: string;
  
    readonly routeId: RouteId;
  }
  
  export interface ContentItem {
    readonly id: string;
  
    readonly title: string;
  
    readonly description?: string;
  
    readonly paragraphs?: readonly string[];
  
    readonly image?: ContentImage;
  
    readonly link?: ContentLink;
  
    readonly value?: string;
  
    readonly icon?: string;
  }
  
  export interface ContentFAQ {
    readonly id: string;
  
    readonly question: string;
  
    readonly answer: string;
  }
  
  export interface ContentCTA {
    readonly title?: string;
  
    readonly description?: string;
  
    readonly primary: ContentLink;
  
    readonly secondary?: ContentLink;
  }
  
  export type ContentSectionLayout =
    | "text"
    | "split"
    | "cards"
    | "grid"
    | "statistics"
    | "timeline"
    | "quote"
    | "gallery"
    | "faq"
    | "documents"
    | "cta"
    | "custom";
  
  export interface ContentSection {
    readonly id: string;
  
    readonly title?: string;
  
    readonly eyebrow?: string;
  
    readonly introduction?: string;
  
    readonly paragraphs?: readonly string[];
  
    readonly bullets?: readonly string[];
  
    readonly items?: readonly ContentItem[];
  
    readonly image?: ContentImage;
  
    readonly images?: readonly ContentImage[];
  
    readonly galleryDirectory?: string;
  
    readonly faqs?: readonly ContentFAQ[];
  
    readonly documents?: readonly DocumentId[];
  
    readonly cta?: ContentCTA;
  
    readonly layout?: ContentSectionLayout;
  
    readonly theme?:
      | "light"
      | "dark"
      | "soft";
  
    readonly showInSectionNavigation?: boolean;
  }
  
  export interface PageSEO {
    readonly title: string;
  
    readonly description: string;
  
    readonly keywords?: readonly string[];
  
    readonly socialImage?: ContentImage;
  
    readonly indexable?: boolean;
  }
  
  export interface PageHero {
    readonly title: string;
  
    readonly eyebrow?: string;
  
    readonly description?: string;
  
    readonly image?: ContentImage;
  
    readonly primaryCTA?: ContentLink;
  
    readonly secondaryCTA?: ContentLink;
  }
  
  export interface PageContent {
    readonly routeId: RouteId;
  
    readonly locale: Locale;
  
    readonly status: PublicationStatus;
  
    readonly template: PageTemplate;
  
    readonly title: string;
  
    readonly description: string;
  
    readonly seo: PageSEO;
  
    readonly hero?: PageHero;
  
    readonly sections:
      readonly ContentSection[];
  
    readonly relatedPages?:
      readonly RouteId[];
  
    readonly documents?:
      readonly DocumentId[];
  
    readonly searchTerms?:
      readonly string[];
  
    readonly sourceReferences?:
      readonly string[];
  
    readonly updatedAt?: string;
  
    readonly searchable?: boolean;
  
    readonly aiAccessible?: boolean;
  }
  