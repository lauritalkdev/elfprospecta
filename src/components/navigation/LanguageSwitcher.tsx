
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe2 } from "lucide-react";

import {
  SUPPORTED_LOCALES,
  LOCALE_CONFIG,
  localizePath,
  removeLocaleFromPath,
  type Locale,
} from "@/config/locales";

import { COMMON_LABELS } from "@/config/site";
import { getRouteIdByPath } from "@/config/routes";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  locale: Locale;
  variant?: "light" | "dark";
  showIcon?: boolean;
  className?: string;
}

export default function LanguageSwitcher({
  locale,
  variant = "light",
  showIcon = true,
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname() ?? `/${locale}`;

  const currentPath =
    removeLocaleFromPath(pathname);

  const routeId =
    getRouteIdByPath(currentPath);

  const targetPath = routeId
    ? currentPath
    : "/";

  const dark = variant === "dark";

  return (
    <nav
      aria-label={
        COMMON_LABELS.languageSelection[locale]
      }
      className={cn(
        "inline-flex shrink-0 items-center gap-2",
        className
      )}
    >
      {showIcon && (
        <Globe2
          aria-hidden="true"
          className={cn(
            "size-4",
            dark
              ? "text-brand-gold-light"
              : "text-brand-gold-dark"
          )}
        />
      )}

      <div
        className={cn(
          "inline-flex items-center gap-1",
          "rounded-md border p-0.5",
          dark
            ? "border-white/20"
            : "border-border"
        )}
      >
        {SUPPORTED_LOCALES.map((language) => {
          const active = language === locale;

          const config =
            LOCALE_CONFIG[language];

          const itemClasses = cn(
            "inline-flex min-h-7 min-w-8",
            "items-center justify-center",
            "rounded px-2 py-1",
            "text-xs font-semibold",
            "transition-colors duration-200",

            active &&
              "bg-brand-gold text-brand-navy-deep",

            !active &&
              dark &&
              "text-white hover:bg-white/10",

            !active &&
              !dark &&
              "text-brand-navy hover:bg-surface-muted"
          );

          if (active) {
            return (
              <span
                key={language}
                aria-current="true"
                aria-label={config.nativeName}
                title={config.nativeName}
                lang={language}
                className={itemClasses}
              >
                {config.shortName}
              </span>
            );
          }

          return (
            <Link
              key={language}
              href={localizePath(
                language,
                targetPath
              )}
              hrefLang={language}
              lang={language}
              aria-label={config.nativeName}
              title={config.nativeName}
              className={itemClasses}
            >
              {config.shortName}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
