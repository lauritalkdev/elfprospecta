
import type { ReactNode } from "react";
import { Plus } from "lucide-react";

import { cn } from "@/lib/utils";

export interface FAQItem {
  id: string;
  question: string;
  answer: ReactNode;
}

interface FAQAccordionProps {
  items: readonly FAQItem[];
  openFirst?: boolean;
  className?: string;
  variant?: "default" | "bordered" | "dark";
}

export default function FAQAccordion({
  items,
  openFirst = false,
  className,
  variant = "default",
}: FAQAccordionProps) {
  if (items.length === 0) {
    return null;
  }

  const dark = variant === "dark";

  return (
    <div
      className={cn(
        "w-full space-y-3",
        className
      )}
    >
      {items.map((item, index) => (
        <details
          key={item.id}
          open={
            openFirst && index === 0
              ? true
              : undefined
          }
          className={cn(
            "group overflow-hidden rounded-xl border",
            "transition-colors duration-200",

            variant === "default" &&
              "border-border bg-white open:border-brand-gold",

            variant === "bordered" &&
              "border-brand-gold/40 bg-surface-soft open:border-brand-gold",

            dark &&
              "border-white/15 bg-white/5 open:border-brand-gold"
          )}
        >
          <summary
            className={cn(
              "flex cursor-pointer list-none items-center",
              "justify-between gap-5 px-5 py-5",
              "sm:px-7",
              "font-semibold leading-relaxed",
              "[&::-webkit-details-marker]:hidden",
              dark
                ? "text-white"
                : "text-brand-navy"
            )}
          >
            <span className="flex-1">
              {item.question}
            </span>

            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center",
                "rounded-full border transition-colors",
                dark
                  ? "border-white/20 text-brand-gold-light"
                  : "border-brand-gold/30 text-brand-gold-dark",
                "group-open:border-brand-gold",
                "group-open:bg-brand-gold",
                "group-open:text-brand-navy-deep"
              )}
            >
              <Plus
                aria-hidden="true"
                className={cn(
                  "size-5 transition-transform duration-300",
                  "group-open:rotate-45"
                )}
              />
            </span>
          </summary>

          <div
            className={cn(
              "border-t px-5 py-5 sm:px-7",
              "text-sm leading-relaxed sm:text-base",
              dark
                ? "border-white/10 text-slate-300"
                : "border-border text-text-secondary"
            )}
          >
            <div className="space-y-3">
              {item.answer}
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
