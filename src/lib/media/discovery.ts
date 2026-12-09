
import "server-only";

import {
  lstatSync,
  readdirSync,
} from "node:fs";

import path from "node:path";

import {
  IMAGE_EXTENSIONS,
  PUBLIC_MEDIA_ROOTS,
} from "@/config/media";

import { SITE_CONFIG } from "@/config/site";

import manifest from
  "@/generated/media-manifest.json";

/* =========================================================
   ELF–PROSPECTA–SAS
   Server-side public media discovery
   ========================================================= */

/**
 * Explicitly define the manifest structure
 * to support both empty and populated
 * media directories.
 */

interface MediaManifest {
  readonly version: number;
  readonly files: readonly string[];
}

const mediaManifest: MediaManifest = manifest;

const publicDirectory = path.join(
  process.cwd(),
  "public"
);

const isDevelopment =
  process.env.NODE_ENV === "development";

const indexedFiles = new Set<string>(
  mediaManifest.files
);

const allowedRoots = new Set<string>(
  PUBLIC_MEDIA_ROOTS
);

const allowedImageExtensions =
  new Set<string>(IMAGE_EXTENSIONS);

const safeNamePattern =
  /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/;

/**
 * Validates public media paths and prevents
 * access outside our designated asset folders.
 */
function isSafeMediaPath(
  publicPath: string
): boolean {
  if (
    !publicPath.startsWith("/") ||
    publicPath.includes("\\")
  ) {
    return false;
  }

  const segments = publicPath
    .slice(1)
    .split("/");

  if (segments.length < 1) {
    return false;
  }

  if (!allowedRoots.has(segments[0])) {
    return false;
  }

  return segments.every(
    (segment) =>
      segment !== "." &&
      segment !== ".." &&
      safeNamePattern.test(segment)
  );
}

function resolveMediaPath(
  publicPath: string
): string | null {
  if (!isSafeMediaPath(publicPath)) {
    return null;
  }

  const resolvedPath = path.resolve(
    publicDirectory,
    publicPath.slice(1)
  );

  if (
    !resolvedPath.startsWith(
      publicDirectory + path.sep
    )
  ) {
    return null;
  }

  return resolvedPath;
}

/**
 * Checks whether a public asset exists.
 *
 * Development:
 * Checks the actual public directory.
 *
 * Production:
 * Uses the generated build-time manifest.
 */
export function mediaExists(
  publicPath: string
): boolean {
  if (!isSafeMediaPath(publicPath)) {
    return false;
  }

  if (!isDevelopment) {
    return indexedFiles.has(publicPath);
  }

  const filePath =
    resolveMediaPath(publicPath);

  if (!filePath) {
    return false;
  }

  try {
    return lstatSync(filePath).isFile();
  } catch {
    return false;
  }
}

/**
 * Checks whether the file has a supported
 * image extension.
 */
export function isSupportedImage(
  publicPath: string
): boolean {
  return allowedImageExtensions.has(
    path.posix.extname(
      publicPath
    ).toLowerCase()
  );
}

/**
 * Checks whether a supported image exists.
 */
export function imageExists(
  publicPath: string
): boolean {
  return (
    isSupportedImage(publicPath) &&
    mediaExists(publicPath)
  );
}

/**
 * Checks whether a downloadable PDF exists.
 */
export function documentExists(
  publicPath: string
): boolean {
  return (
    publicPath.startsWith("/documents/") &&
    path.posix.extname(
      publicPath
    ).toLowerCase() === ".pdf" &&
    mediaExists(publicPath)
  );
}

/**
 * Returns the image path when available.
 */
export function getAvailableImage(
  publicPath: string
): string | null {
  return imageExists(publicPath)
    ? publicPath
    : null;
}

/**
 * Returns files immediately within a media
 * directory, excluding nested directories.
 */
export function getMediaFiles(
  directory: string
): string[] {
  const normalizedDirectory =
    directory.replace(/\/+$/, "");

  if (
    !isSafeMediaPath(
      normalizedDirectory
    )
  ) {
    return [];
  }

  const prefix =
    `${normalizedDirectory}/`;

  let files: string[];

  if (isDevelopment) {
    const directoryPath =
      resolveMediaPath(
        normalizedDirectory
      );

    if (!directoryPath) {
      return [];
    }

    try {
      files = readdirSync(
        directoryPath,
        { withFileTypes: true }
      )
        .filter(
          (entry) =>
            entry.isFile() &&
            safeNamePattern.test(
              entry.name
            )
        )
        .map(
          (entry) =>
            `${prefix}${entry.name}`
        );
    } catch {
      return [];
    }
  } else {
    files = mediaManifest.files.filter(
      (file) =>
        file.startsWith(prefix) &&
        !file
          .slice(prefix.length)
          .includes("/")
    );
  }

  return files.sort(
    (first, second) =>
      first.localeCompare(
        second,
        "en",
        { numeric: true }
      )
  );
}

/**
 * Discovers images automatically within
 * a gallery folder.
 */
export function getGalleryImages(
  directory: string,
  limit?: number
): string[] {
  const images = getMediaFiles(
    directory
  ).filter(isSupportedImage);

  if (
    typeof limit === "number" &&
    Number.isFinite(limit)
  ) {
    return images.slice(
      0,
      Math.max(0, Math.floor(limit))
    );
  }

  return images;
}

/**
 * Detects each corporate branding asset
 * independently.
 */
export function getBrandAvailability() {
  const brand = SITE_CONFIG.brand;

  return {
    primary: imageExists(
      brand.logoPrimary
    ),

    white: imageExists(
      brand.logoWhite
    ),

    dark: imageExists(
      brand.logoDark
    ),

    symbol: imageExists(
      brand.logoSymbol
    ),

    socialShare: imageExists(
      brand.socialShare
    ),
  };
}

/**
 * Returns the filename from a public path.
 */
export function getMediaFilename(
  publicPath: string
): string {
  return publicPath
    .split("/")
    .pop() ?? "";
}
