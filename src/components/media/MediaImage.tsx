
import Image from "next/image";
import { ImageIcon } from "lucide-react";

import type { Locale } from
  "@/config/locales";

import {
  MEDIA_ASPECT_CLASSES,
  MEDIA_LABELS,
  type MediaAspectRatio,
} from "@/config/media";

import {
  getAvailableImage,
} from "@/lib/media/discovery";

import { cn } from "@/lib/utils";

interface MediaImageProps {
  src: string;
  alt: string;

  locale?: Locale;

  aspect?: MediaAspectRatio;

  fit?: "cover" | "contain";

  position?: string;

  eager?: boolean;

  sizes?: string;

  fallback?: "placeholder" | "hide";

  fallbackSrc?: string;

  placeholderLabel?: string;

  theme?: "light" | "dark";

  rounded?: boolean;

  unoptimized?: boolean;

  overlay?: boolean;

  className?: string;

  imageClassName?: string;
}

export default function MediaImage({
  src,
  alt,
  locale = "en",
  aspect = "landscape",
  fit = "cover",
  position = "center",
  eager = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  fallback = "placeholder",
  fallbackSrc,
  placeholderLabel,
  theme = "light",
  rounded = true,
  unoptimized = true,
  overlay = false,
  className,
  imageClassName,
}: MediaImageProps) {
  const primaryImage =
    getAvailableImage(src);

  const alternateImage = fallbackSrc
    ? getAvailableImage(fallbackSrc)
    : null;

  const availableImage =
    primaryImage || alternateImage;

  const dark = theme === "dark";

  if (
    !availableImage &&
    fallback === "hide"
  ) {
    return null;
  }

  const containerClasses = cn(
    "relative isolate w-full",
    "overflow-hidden",
    MEDIA_ASPECT_CLASSES[aspect],

    rounded && "rounded-xl",

    dark
      ? "bg-brand-navy"
      : "bg-surface-muted",

    className
  );

  if (!availableImage) {
    return (
      <div
        role={alt ? "img" : undefined}
        aria-label={
          alt
            ? `${alt} — ${MEDIA_LABELS.imageUnavailable[locale]}`
            : undefined
        }
        aria-hidden={
          alt ? undefined : true
        }
        className={containerClasses}
      >
        <div
          className={cn(
            "absolute inset-0 flex",
            "flex-col items-center",
            "justify-center gap-4 p-6",
            "text-center",

            dark
              ? "bg-linear-to-br from-brand-navy-deep to-brand-navy-light"
              : "bg-linear-to-br from-surface-soft to-surface-muted"
          )}
        >
          <span
            className={cn(
              "flex size-16 items-center",
              "justify-center rounded-full",
              "border sm:size-20",

              dark
                ? "border-brand-gold/30 bg-white/5 text-brand-gold-light"
                : "border-brand-gold/30 bg-white text-brand-gold-dark"
            )}
          >
            <ImageIcon
              aria-hidden="true"
              className="size-7 sm:size-9"
            />
          </span>

          <span
            className={cn(
              "max-w-xs text-xs",
              "font-medium leading-relaxed",
              "sm:text-sm",

              dark
                ? "text-slate-300"
                : "text-text-muted"
            )}
          >
            {placeholderLabel ||
              MEDIA_LABELS.imageUnavailable[
                locale
              ]}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={containerClasses}>
      <Image
        src={availableImage}
        alt={primaryImage ? alt : ""}
        fill
        sizes={sizes}
        loading={
          eager ? "eager" : "lazy"
        }
        fetchPriority={
          eager ? "high" : "auto"
        }
        unoptimized={unoptimized}
        style={{
          objectPosition: position,
        }}
        className={cn(
          fit === "contain"
            ? "object-contain"
            : "object-cover",

          imageClassName
        )}
      />

      {overlay && (
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0
            bg-linear-to-t
            from-brand-navy-deep/80
            via-brand-navy-deep/20
            to-transparent
          "
        />
      )}
    </div>
  );
}
