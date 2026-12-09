
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import {
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";

import type { Locale } from "@/config/locales";

import {
  isNavigationGroupActive,
  type NavigationItem,
} from "@/config/navigation";

import { COMMON_LABELS } from "@/config/site";

import { cn } from "@/lib/utils";

interface DesktopNavigationProps {
  locale: Locale;
  items: readonly NavigationItem[];
  className?: string;
}

interface NavigationContentProps
  extends DesktopNavigationProps {
  pathname: string;
}

function NavigationContent({
  locale,
  items,
  pathname,
  className,
}: NavigationContentProps) {
  const [openGroup, setOpenGroup] =
    useState<NavigationItem["id"] | null>(
      null
    );

  const navigationRef =
    useRef<HTMLDivElement>(null);

  const instanceId = useId();

  const activeDropdown = items.find(
    (item) => item.id === openGroup
  );

  function closeDropdown() {
    setOpenGroup(null);
  }

  useEffect(() => {
    if (!openGroup) {
      return;
    }

    function handleOutsideClick(
      event: PointerEvent
    ) {
      if (
        event.target instanceof Node &&
        !navigationRef.current?.contains(
          event.target
        )
      ) {
        setOpenGroup(null);
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, [openGroup]);

  if (items.length === 0) {
    return null;
  }

  return (
    <div
      ref={navigationRef}
      className={cn(
        "relative hidden xl:block",
        className
      )}
      onKeyDown={(event) => {
        if (
          event.key === "Escape" &&
          openGroup
        ) {
          event.preventDefault();

          document
            .getElementById(
              `${instanceId}-${openGroup}-trigger`
            )
            ?.focus();

          closeDropdown();
        }
      }}
      onBlur={(event) => {
        if (
          !event.currentTarget.contains(
            event.relatedTarget
          )
        ) {
          closeDropdown();
        }
      }}
    >
      <nav
        aria-label={
          COMMON_LABELS.mainNavigation[locale]
        }
      >
        <ul
          className={cn(
            "flex flex-wrap items-center",
            "justify-between gap-x-2 gap-y-1"
          )}
        >
          {items.map((item) => {
            const hasDropdown =
              item.links.length > 1;

            const active =
              isNavigationGroupActive(
                pathname,
                item
              );

            const expanded =
              openGroup === item.id;

            const commonClasses = cn(
              "group inline-flex min-h-12",
              "items-center gap-1",
              "border-b-2 border-transparent",
              "px-2 py-3",
              "text-[12px] font-semibold",
              "leading-snug 2xl:text-[13px]",
              "transition-colors duration-200",

              active || expanded
                ? "border-brand-gold text-brand-gold-dark"
                : "text-brand-navy hover:border-brand-gold hover:text-brand-gold-dark"
            );

            return (
              <li key={item.id}>
                {hasDropdown ? (
                  <button
                    id={`${instanceId}-${item.id}-trigger`}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`${instanceId}-${item.id}-panel`}
                    className={commonClasses}
                    onClick={() =>
                      setOpenGroup(
                        expanded
                          ? null
                          : item.id
                      )
                    }
                  >
                    {item.label}

                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "size-3.5 shrink-0",
                        "transition-transform",
                        expanded &&
                          "rotate-180"
                      )}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={commonClasses}
                    aria-current={
                      pathname === item.href
                        ? "page"
                        : undefined
                    }
                    onClick={closeDropdown}
                  >
                    {item.label}
                  </Link>
                )}

                {hasDropdown && expanded && (
                  <div
                    id={`${instanceId}-${item.id}-panel`}
                    aria-labelledby={`${instanceId}-${item.id}-trigger`}
                    className={cn(
                      "absolute inset-x-0 top-full",
                      "z-50 overflow-hidden",
                      "rounded-b-xl",
                      "border border-border",
                      "border-t-2 border-t-brand-gold",
                      "bg-white",
                      "shadow-institutional-elevated"
                    )}
                  >
                    <div className="grid grid-cols-[240px_1fr]">
                      <div
                        className={cn(
                          "section-dark",
                          "flex flex-col justify-between",
                          "bg-brand-navy-deep p-8"
                        )}
                      >
                        <div className="space-y-4">
                          <span className="section-eyebrow">
                            {COMMON_LABELS.overview[locale]}
                          </span>

                          <p className="font-serif text-2xl font-semibold text-white">
                            {activeDropdown?.label ??
                              item.label}
                          </p>

                          <div
                            aria-hidden="true"
                            className="gold-divider"
                          />
                        </div>

                        <Link
                          href={item.href}
                          onClick={closeDropdown}
                          className={cn(
                            "mt-8 inline-flex",
                            "items-center gap-2",
                            "text-sm font-semibold",
                            "text-brand-gold-light",
                            "hover:text-white"
                          )}
                        >
                          {
                            COMMON_LABELS
                              .learnMore[locale]
                          }

                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-4"
                          />
                        </Link>
                      </div>

                      <ul
                        className={cn(
                          "grid grid-cols-2 gap-2",
                          "p-6 2xl:grid-cols-3"
                        )}
                      >
                        {item.links.map(
                          (link) => {
                            const exactActive =
                              pathname ===
                              link.href;

                            return (
                              <li key={link.id}>
                                <Link
                                  href={
                                    link.href
                                  }
                                  aria-current={
                                    exactActive
                                      ? "page"
                                      : undefined
                                  }
                                  onClick={
                                    closeDropdown
                                  }
                                  className={cn(
                                    "group/link",
                                    "flex min-h-16",
                                    "items-center",
                                    "justify-between",
                                    "gap-3 rounded-lg",
                                    "border border-transparent",
                                    "px-4 py-3",
                                    "text-sm font-medium",
                                    "leading-relaxed",
                                    "transition-colors",

                                    exactActive
                                      ? "border-brand-gold/40 bg-surface-soft text-brand-gold-dark"
                                      : "text-brand-navy hover:border-border hover:bg-surface-soft"
                                  )}
                                >
                                  <span>
                                    {link.label}
                                  </span>

                                  <ArrowUpRight
                                    aria-hidden="true"
                                    className={cn(
                                      "size-4 shrink-0",
                                      "text-brand-gold-dark",
                                      "transition-transform",
                                      "group-hover/link:-translate-y-0.5",
                                      "group-hover/link:translate-x-0.5"
                                    )}
                                  />
                                </Link>
                              </li>
                            );
                          }
                        )}
                      </ul>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

export default function DesktopNavigation(
  props: DesktopNavigationProps
) {
  const pathname =
    usePathname() ?? `/${props.locale}`;

  return (
    <NavigationContent
      key={pathname}
      {...props}
      pathname={pathname}
    />
  );
}
