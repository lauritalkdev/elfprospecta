
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  useId,
  useRef,
  useState,
} from "react";

import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

import type { Locale } from "@/config/locales";

import {
  isNavigationGroupActive,
  type NavigationItem,
} from "@/config/navigation";

import { COMMON_LABELS } from "@/config/site";
import { cn } from "@/lib/utils";

interface MobileNavigationProps {
  locale: Locale;
  items: readonly NavigationItem[];
  className?: string;
}

interface MobileMenuContentProps
  extends MobileNavigationProps {
  pathname: string;
}

function MobileMenuContent({
  locale,
  items,
  pathname,
  className,
}: MobileMenuContentProps) {
  const [isOpen, setIsOpen] =
    useState(false);

  const [expandedGroups, setExpandedGroups] =
    useState<NavigationItem["id"][]>(
      () =>
        items
          .filter(
            (item) =>
              item.links.length > 1 &&
              isNavigationGroupActive(
                pathname,
                item
              )
          )
          .map((item) => item.id)
    );

  const menuId = useId();

  const triggerRef =
    useRef<HTMLButtonElement>(null);

  function toggleGroup(
    groupId: NavigationItem["id"]
  ) {
    setExpandedGroups((previous) =>
      previous.includes(groupId)
        ? previous.filter(
            (id) => id !== groupId
          )
        : [...previous, groupId]
    );
  }

  function closeMenu() {
    setIsOpen(false);
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        "xl:hidden",
        className
      )}
      onKeyDown={(event) => {
        if (
          event.key === "Escape" &&
          isOpen
        ) {
          event.preventDefault();
          closeMenu();
          triggerRef.current?.focus();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={
          isOpen
            ? COMMON_LABELS.closeMenu[locale]
            : COMMON_LABELS.openMenu[locale]
        }
        onClick={() =>
          setIsOpen((previous) => !previous)
        }
        className={cn(
          "inline-flex size-11",
          "items-center justify-center",
          "rounded-lg border border-border",
          "bg-white text-brand-navy",
          "transition-colors",

          isOpen
            ? "border-brand-gold bg-surface-soft"
            : "hover:border-brand-gold hover:bg-surface-soft"
        )}
      >
        {isOpen ? (
          <X
            aria-hidden="true"
            className="size-6"
          />
        ) : (
          <Menu
            aria-hidden="true"
            className="size-6"
          />
        )}
      </button>

      {isOpen && (
        <nav
          id={menuId}
          aria-label={
            COMMON_LABELS.mobileNavigation[
              locale
            ]
          }
          className={cn(
            "absolute inset-x-0 top-full",
            "z-50 max-h-[70vh]",
            "max-h-[calc(100dvh-125px)]",
            "overflow-y-auto",
            "overscroll-contain",
            "border-b border-t border-border",
            "bg-white",
            "shadow-institutional-elevated"
          )}
        >
          <ul className="divide-y divide-border px-4 py-3 sm:px-6">
            {items.map((item) => {
              const hasChildren =
                item.links.length > 1;

              const expanded =
                expandedGroups.includes(
                  item.id
                );

              const active =
                isNavigationGroupActive(
                  pathname,
                  item
                );

              const itemClasses = cn(
                "flex min-h-14 w-full",
                "items-center justify-between",
                "gap-4 py-3",
                "text-left text-sm",
                "font-semibold",

                active
                  ? "text-brand-gold-dark"
                  : "text-brand-navy"
              );

              return (
                <li key={item.id}>
                  {hasChildren ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={
                          expanded
                        }
                        aria-controls={`${menuId}-${item.id}`}
                        className={
                          itemClasses
                        }
                        onClick={() =>
                          toggleGroup(
                            item.id
                          )
                        }
                      >
                        <span>
                          {item.label}
                        </span>

                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            "size-5 shrink-0",
                            "transition-transform",
                            expanded &&
                              "rotate-180"
                          )}
                        />
                      </button>

                      {expanded && (
                        <ul
                          id={`${menuId}-${item.id}`}
                          className={cn(
                            "mb-4 space-y-1",
                            "rounded-lg",
                            "border border-border",
                            "bg-surface-soft p-2"
                          )}
                        >
                          {item.links.map(
                            (link) => {
                              const exactActive =
                                pathname ===
                                link.href;

                              return (
                                <li
                                  key={
                                    link.id
                                  }
                                >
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
                                      closeMenu
                                    }
                                    className={cn(
                                      "flex min-h-11",
                                      "items-center",
                                      "justify-between",
                                      "gap-3 rounded-md",
                                      "px-3 py-3",
                                      "text-sm leading-snug",

                                      exactActive
                                        ? "bg-brand-gold-light font-semibold text-brand-navy-deep"
                                        : "text-text-secondary hover:bg-white hover:text-brand-navy"
                                    )}
                                  >
                                    <span>
                                      {
                                        link.label
                                      }
                                    </span>

                                    <ArrowUpRight
                                      aria-hidden="true"
                                      className="size-4 shrink-0 text-brand-gold-dark"
                                    />
                                  </Link>
                                </li>
                              );
                            }
                          )}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={
                        itemClasses
                      }
                      aria-current={
                        pathname ===
                        item.href
                          ? "page"
                          : undefined
                      }
                      onClick={closeMenu}
                    >
                      {item.label}

                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4"
                      />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}

export default function MobileNavigation(
  props: MobileNavigationProps
) {
  const pathname =
    usePathname() ?? `/${props.locale}`;

  return (
    <MobileMenuContent
      key={pathname}
      {...props}
      pathname={pathname}
    />
  );
}
