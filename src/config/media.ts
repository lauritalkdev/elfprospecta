
/* =========================================================
   ELF–PROSPECTA–SAS
   Central media configuration
   ========================================================= */

   export const MEDIA_FOLDERS = {
    brand: "/images/brand",
    hero: "/images/hero",
    home: "/images/home",
    about: "/images/about",
    team: "/images/team",
    services: "/images/services",
    investment: "/images/investment",
    sectors: "/images/sectors",
    opportunities: "/images/opportunities",
    projects: "/images/projects",
  
    prospectaCapitol:
      "/images/projects/prospecta-capitol",
  
    prospectaCapitolGallery:
      "/images/projects/prospecta-capitol/gallery",
  
    impact: "/images/impact",
    governance: "/images/governance",
    partnerships: "/images/partnerships",
    insights: "/images/insights",
  
    documents: "/documents",
    videos: "/videos",
    icons: "/icons",
    fonts: "/fonts",
  } as const;
  
  export const IMAGE_EXTENSIONS = [
    ".webp",
    ".png",
    ".jpg",
    ".jpeg",
    ".avif",
    ".gif",
  ] as const;
  
  export const PUBLIC_MEDIA_ROOTS = [
    "images",
    "documents",
    "videos",
    "icons",
    "fonts",
  ] as const;
  
  export type MediaFolder =
    keyof typeof MEDIA_FOLDERS;
  
  export type MediaAspectRatio =
    | "landscape"
    | "portrait"
    | "square"
    | "wide"
    | "cinematic"
    | "classic";
  
  export const MEDIA_ASPECT_CLASSES: Record<
    MediaAspectRatio,
    string
  > = {
    landscape: "aspect-video",
    portrait: "aspect-[4/5]",
    square: "aspect-square",
    wide: "aspect-[21/9]",
    cinematic: "aspect-[2/1]",
    classic: "aspect-[4/3]",
  };
  
  export const MEDIA_RECOMMENDATIONS = {
    hero: {
      width: 1920,
      height: 1080,
      targetSizeKB: 350,
    },
  
    section: {
      width: 1200,
      height: 800,
      targetSizeKB: 200,
    },
  
    portrait: {
      width: 800,
      height: 1000,
      targetSizeKB: 150,
    },
  
    gallery: {
      width: 1600,
      height: 1000,
      targetSizeKB: 300,
    },
  
    socialShare: {
      width: 1200,
      height: 630,
      targetSizeKB: 200,
    },
  } as const;
  
  export const MEDIA_LABELS = {
    imageUnavailable: {
      en: "Image not yet available",
      fr: "Image pas encore disponible",
    },
  
    gallery: {
      en: "Image gallery",
      fr: "Galerie d'images",
    },
  
    openImage: {
      en: "Open full image",
      fr: "Ouvrir l'image en grand",
    },
  
    galleryImage: {
      en: "Gallery image",
      fr: "Image de la galerie",
    },
  
    downloadDocument: {
      en: "Download document",
      fr: "Télécharger le document",
    },
  
    documentUnavailable: {
      en: "Document not yet available",
      fr: "Document pas encore disponible",
    },
  } as const;
  
  export function getMediaPath(
    folder: MediaFolder,
    filename: string
  ): string {
    return `${MEDIA_FOLDERS[folder]}/${filename}`;
  }
  