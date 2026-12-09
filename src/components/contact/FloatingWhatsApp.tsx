
import type { Locale } from
  "@/config/locales";

import {
  CONTACT_LABELS,
  getWhatsAppLink,
} from "@/config/contact";

import {
  FEATURE_CONFIG,
} from "@/config/features";

import { cn } from "@/lib/utils";

/* =========================================================
   ELF–PROSPECTA–SAS
   Floating WhatsApp communication button
   ========================================================= */

interface FloatingWhatsAppProps {
  locale: Locale;

  position?:
    | "bottom-left"
    | "bottom-right";

  showLabel?: boolean;

  className?: string;
}

function WhatsAppIcon({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.075-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.227 1.36.195 1.871.118.57-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.377l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.002-5.45 4.437-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.9 9.83 9.83 0 0 1 2.893 6.99c-.002 5.45-4.436 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.685 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.481-8.413Z" />
    </svg>
  );
}

export default function FloatingWhatsApp({
  locale,

  position =
    FEATURE_CONFIG.whatsapp.position,

  showLabel = true,

  className,
}: FloatingWhatsAppProps) {
  if (
    !FEATURE_CONFIG.whatsapp.enabled
  ) {
    return null;
  }

  const href = getWhatsAppLink(locale);

  if (!href) {
    return null;
  }

  const label =
    CONTACT_LABELS.whatsapp[locale];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className={cn(
        "group fixed bottom-5 z-40",
        "inline-flex min-h-14",
        "items-center justify-center gap-3",
        "rounded-full bg-[#25D366]",
        "px-4 text-[#063B20]",
        "shadow-lg transition-colors",
        "hover:bg-[#20BD5A]",
        "focus-visible:outline-offset-4",
        "sm:bottom-6",
        "no-print",

        position === "bottom-left"
          ? "left-4 sm:left-6"
          : "right-4 sm:right-6",

        className
      )}
    >
      <WhatsAppIcon
        className="size-7 shrink-0"
      />

      {showLabel && (
        <span
          className="
            hidden whitespace-nowrap
            text-sm font-semibold
            sm:inline
          "
        >
          {label}
        </span>
      )}
    </a>
  );
}
