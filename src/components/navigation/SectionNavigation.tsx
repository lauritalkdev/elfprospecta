
import {
    ArrowRight,
    List,
  } from "lucide-react";
  
  import type { Locale } from "@/config/locales";
  
  import { COMMON_LABELS } from "@/config/site";
  
  import { cn } from "@/lib/utils";
  
  export interface SectionNavigationItem {
    id: string;
  
    label: string;
  
    number?: string;
  }
  
  interface SectionNavigationProps {
    locale: Locale;
  
    items: readonly SectionNavigationItem[];
  
    title?: string;
  
    variant?: "sidebar" | "horizontal";
  
    theme?: "light" | "dark";
  
    sticky?: boolean;
  
    showNumbers?: boolean;
  
    className?: string;
  }
  
  export default function SectionNavigation({
    locale,
    items,
    title,
    variant = "sidebar",
    theme = "light",
    sticky = false,
    showNumbers = false,
    className,
  }: SectionNavigationProps) {
    const validItems = items.filter(
      (item) =>
        item.id.trim() &&
        item.label.trim()
    );
  
    if (validItems.length === 0) {
      return null;
    }
  
    const dark = theme === "dark";
  
    const horizontal =
      variant === "horizontal";
  
    const heading =
      title ||
      COMMON_LABELS.onThisPage[locale];
  
    return (
      <nav
        aria-label={heading}
        className={cn(
          "w-full rounded-xl border",
          "transition-colors",
  
          dark
            ? "border-white/15 bg-brand-navy-deep"
            : "border-border bg-surface-soft",
  
          sticky &&
            "lg:sticky lg:top-[calc(var(--header-height)+1.5rem)]",
  
          className
        )}
      >
        <div
          className={cn(
            "flex items-center gap-3",
            "border-b px-5 py-4",
  
            dark
              ? "border-white/10"
              : "border-border"
          )}
        >
          <span
            className={cn(
              "inline-flex size-9",
              "shrink-0 items-center",
              "justify-center rounded-lg",
  
              dark
                ? "bg-white/10 text-brand-gold-light"
                : "bg-brand-gold-light text-brand-navy-deep"
            )}
          >
            <List
              aria-hidden="true"
              className="size-5"
            />
          </span>
  
          <span
            className={cn(
              "text-sm font-semibold",
  
              dark
                ? "text-white"
                : "text-brand-navy"
            )}
          >
            {heading}
          </span>
        </div>
  
        <ul
          className={cn(
            "p-3",
  
            horizontal
              ? "flex flex-wrap gap-2"
              : "space-y-1"
          )}
        >
          {validItems.map(
            (item, index) => (
              <li key={item.id}>
                <a
                  href={`#${encodeURIComponent(
                    item.id
                  )}`}
                  className={cn(
                    "group flex min-h-11",
                    "items-center gap-3",
                    "rounded-lg px-3 py-3",
                    "text-sm font-medium",
                    "leading-relaxed",
                    "transition-colors",
  
                    horizontal
                      ? "border"
                      : "w-full",
  
                    dark
                      ? "border-white/10 text-slate-300 hover:bg-white/10 hover:text-brand-gold-light"
                      : "border-border text-text-secondary hover:bg-white hover:text-brand-gold-dark"
                  )}
                >
                  {showNumbers && (
                    <span
                      className={cn(
                        "shrink-0 text-xs",
                        "font-semibold tabular-nums",
  
                        dark
                          ? "text-brand-gold-light"
                          : "text-brand-gold-dark"
                      )}
                    >
                      {item.number ||
                        String(index + 1).padStart(
                          2,
                          "0"
                        )}
                    </span>
                  )}
  
                  <span className="flex-1">
                    {item.label}
                  </span>
  
                  <ArrowRight
                    aria-hidden="true"
                    className={cn(
                      "size-4 shrink-0",
                      "transition-transform",
                      "group-hover:translate-x-0.5",
  
                      dark
                        ? "text-brand-gold-light"
                        : "text-brand-gold-dark"
                    )}
                  />
                </a>
              </li>
            )
          )}
        </ul>
      </nav>
    );
  }
  