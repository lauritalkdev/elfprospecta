
import Link from "next/link";

import {
  ChevronRight,
  House,
} from "lucide-react";

import type { Locale } from "@/config/locales";

import {
  getRoute,
  getRouteIdByPath,
  getRouteLabel,
  getLocalizedRoute,
  type RouteId,
} from "@/config/routes";

import { cn } from "@/lib/utils";

interface BreadcrumbsProps {
  locale: Locale;

  routeId: RouteId;

  publishedRoutes: ReadonlySet<RouteId>;

  currentLabel?: string;

  variant?: "light" | "dark";

  className?: string;
}

interface BreadcrumbItem {
  id: RouteId;
  label: string;
  href: string;
  current: boolean;
}

const BREADCRUMB_LABELS = {
  en: "Breadcrumb navigation",
  fr: "Fil d'Ariane",
} as const;

function buildBreadcrumbs(
  routeId: RouteId,
  locale: Locale,
  publishedRoutes: ReadonlySet<RouteId>,
  currentLabel?: string
): BreadcrumbItem[] {
  const route = getRoute(routeId);

  const items: BreadcrumbItem[] = [
    {
      id: "home",
      label: getRouteLabel(
        "home",
        locale
      ),
      href: getLocalizedRoute(
        "home",
        locale
      ),
      current: routeId === "home",
    },
  ];

  if (routeId === "home") {
    return items;
  }

  const segments = route.path
    .split("/")
    .filter(Boolean);

  for (
    let index = 1;
    index < segments.length;
    index++
  ) {
    const parentPath =
      "/" +
      segments.slice(0, index).join("/");

    const parentId =
      getRouteIdByPath(parentPath);

    if (
      parentId &&
      parentId !== "home" &&
      parentId !== routeId &&
      publishedRoutes.has(parentId)
    ) {
      items.push({
        id: parentId,

        label: getRouteLabel(
          parentId,
          locale
        ),

        href: getLocalizedRoute(
          parentId,
          locale
        ),

        current: false,
      });
    }
  }

  items.push({
    id: routeId,

    label:
      currentLabel ||
      getRouteLabel(
        routeId,
        locale
      ),

    href: getLocalizedRoute(
      routeId,
      locale
    ),

    current: true,
  });

  return items;
}

export default function Breadcrumbs({
  locale,
  routeId,
  publishedRoutes,
  currentLabel,
  variant = "light",
  className,
}: BreadcrumbsProps) {
  if (routeId === "home") {
    return null;
  }

  const dark = variant === "dark";

  const breadcrumbs = buildBreadcrumbs(
    routeId,
    locale,
    publishedRoutes,
    currentLabel
  );

  return (
    <nav
      aria-label={BREADCRUMB_LABELS[locale]}
      className={cn(
        "w-full",
        className
      )}
    >
      <ol
        className="
          flex flex-wrap items-center
          gap-x-2 gap-y-2
          text-xs leading-relaxed
          sm:gap-x-3 sm:text-sm
        "
      >
        {breadcrumbs.map(
          (breadcrumb, index) => (
            <li
              key={breadcrumb.id}
              className="
                inline-flex min-w-0
                items-center gap-2
                sm:gap-3
              "
            >
              {index > 0 && (
                <ChevronRight
                  aria-hidden="true"
                  className={cn(
                    "size-3.5 shrink-0",

                    dark
                      ? "text-brand-gold-light"
                      : "text-brand-gold-dark"
                  )}
                />
              )}

              {breadcrumb.current ? (
                <span
                  aria-current="page"
                  className={cn(
                    "font-semibold",

                    dark
                      ? "text-brand-gold-light"
                      : "text-brand-navy"
                  )}
                >
                  {breadcrumb.label}
                </span>
              ) : (
                <Link
                  href={breadcrumb.href}
                  className={cn(
                    "inline-flex items-center",
                    "gap-1.5 transition-colors",

                    dark
                      ? "text-slate-300 hover:text-brand-gold-light"
                      : "text-text-secondary hover:text-brand-gold-dark"
                  )}
                >
                  {breadcrumb.id === "home" && (
                    <House
                      aria-hidden="true"
                      className="size-3.5"
                    />
                  )}

                  {breadcrumb.label}
                </Link>
              )}
            </li>
          )
        )}
      </ol>
    </nav>
  );
}
