
import { Expand } from "lucide-react";

import type { Locale } from
  "@/config/locales";

import {
  MEDIA_LABELS,
  type MediaAspectRatio,
} from "@/config/media";

import {
  getGalleryImages,
  getMediaFilename,
} from "@/lib/media/discovery";

import MediaImage from
  "@/components/media/MediaImage";

import { cn } from "@/lib/utils";

interface MediaGalleryProps {
  directory: string;

  locale: Locale;

  title?: string;

  description?: string;

  columns?: 2 | 3 | 4;

  aspect?: MediaAspectRatio;

  limit?: number;

  descriptions?: Readonly<
    Record<string, string>
  >;

  showEmptyState?: boolean;

  className?: string;
}

const gridClasses = {
  2: "grid-cols-1 sm:grid-cols-2",

  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",

  4: "grid-cols-2 md:grid-cols-3 xl:grid-cols-4",
} as const;

export default function MediaGallery({
  directory,
  locale,
  title,
  description,
  columns = 3,
  aspect = "landscape",
  limit,
  descriptions,
  showEmptyState = false,
  className,
}: MediaGalleryProps) {
  const images = getGalleryImages(
    directory,
    limit
  );

  if (images.length === 0) {
    if (!showEmptyState) {
      return null;
    }

    return (
      <div
        className={cn(
          "rounded-xl border border-border",
          "bg-surface-soft p-8",
          "text-center",
          className
        )}
      >
        <p className="text-sm text-text-muted">
          {
            MEDIA_LABELS
              .imageUnavailable[locale]
          }
        </p>
      </div>
    );
  }

  return (
    <section
      aria-label={
        title ||
        MEDIA_LABELS.gallery[locale]
      }
      className={cn(
        "w-full space-y-6",
        className
      )}
    >
      {(title || description) && (
        <div className="space-y-3">
          {title && (
            <h2 className="font-serif text-3xl text-brand-navy">
              {title}
            </h2>
          )}

          {description && (
            <p className="max-w-3xl text-text-secondary">
              {description}
            </p>
          )}
        </div>
      )}

      <div
        className={cn(
          "grid gap-4 sm:gap-6",
          gridClasses[columns]
        )}
      >
        {images.map(
          (image, index) => {
            const filename =
              getMediaFilename(image);

            const alt =
              descriptions?.[filename] ||
              `${MEDIA_LABELS.galleryImage[locale]} ${index + 1}`;

            return (
              <figure
                key={image}
                className="
                  group relative
                  min-w-0 overflow-hidden
                  rounded-xl
                  border border-border
                  bg-surface-muted
                "
              >
                <a
                  href={image}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${MEDIA_LABELS.openImage[locale]} — ${alt}`}
                  className="
                    relative block
                    overflow-hidden
                  "
                >
                  <MediaImage
                    src={image}
                    alt={alt}
                    locale={locale}
                    aspect={aspect}
                    rounded={false}
                    fallback="hide"
                    sizes="
                      (max-width: 640px) 100vw,
                      (max-width: 1024px) 50vw,
                      33vw
                    "
                    imageClassName="
                      transition-transform
                      duration-500
                      group-hover:scale-105
                    "
                  />

                  <span
                    className="
                      absolute bottom-3
                      right-3 flex size-10
                      items-center
                      justify-center
                      rounded-full
                      bg-brand-navy-deep/80
                      text-white
                      transition-colors
                      group-hover:bg-brand-gold
                      group-hover:text-brand-navy-deep
                    "
                  >
                    <Expand
                      aria-hidden="true"
                      className="size-4"
                    />
                  </span>
                </a>

                {descriptions?.[filename] && (
                  <figcaption
                    className="
                      bg-white px-4 py-3
                      text-xs leading-relaxed
                      text-text-secondary
                    "
                  >
                    {descriptions[filename]}
                  </figcaption>
                )}
              </figure>
            );
          }
        )}
      </div>
    </section>
  );
}
