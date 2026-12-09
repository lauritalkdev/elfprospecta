
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center" | "right";
  theme?: "light" | "dark";
  as?: "h1" | "h2" | "h3";
  showDivider?: boolean;
  className?: string;
}

export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  as: Heading = "h2",
  showDivider = true,
  className,
}: SectionHeadingProps) {
  const dark = theme === "dark";

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-4",
        align === "left" && "items-start text-left",
        align === "center" && "items-center text-center",
        align === "right" && "items-end text-right",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "section-eyebrow",
            dark && "text-brand-gold-light"
          )}
        >
          {eyebrow}
        </span>
      )}

      <Heading
        id={id}
        className={cn(
          "max-w-5xl font-serif font-semibold tracking-tight",
          dark ? "text-white" : "text-brand-navy",
          Heading === "h1" &&
            "text-4xl sm:text-5xl lg:text-6xl",
          Heading === "h2" &&
            "text-3xl sm:text-4xl lg:text-5xl",
          Heading === "h3" &&
            "text-2xl sm:text-3xl"
        )}
      >
        {title}
      </Heading>

      {showDivider && (
        <span
          aria-hidden="true"
          className="gold-divider"
        />
      )}

      {description && (
        <div
          className={cn(
            "max-w-3xl text-base leading-relaxed sm:text-lg",
            dark ? "text-slate-300" : "text-text-secondary"
          )}
        >
          {description}
        </div>
      )}
    </div>
  );
}
