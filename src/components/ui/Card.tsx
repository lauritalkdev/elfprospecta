
import type {
    ComponentPropsWithoutRef,
    ReactNode,
  } from "react";
  
  import { cn } from "@/lib/utils";
  
  export type CardVariant =
    | "default"
    | "outline"
    | "soft"
    | "dark"
    | "gold"
    | "transparent";
  
  export type CardPadding =
    | "none"
    | "sm"
    | "md"
    | "lg";
  
  interface CardProps
    extends ComponentPropsWithoutRef<"div"> {
    variant?: CardVariant;
    padding?: CardPadding;
    interactive?: boolean;
  }
  
  const variantClasses: Record<CardVariant, string> = {
    default:
      "institutional-card bg-white",
  
    outline:
      "rounded-xl border border-border bg-white",
  
    soft:
      "rounded-xl border border-border bg-surface-soft",
  
    dark:
      "section-dark rounded-xl border border-brand-navy-light",
  
    gold:
      "rounded-xl border border-brand-gold bg-brand-gold-light text-brand-navy-deep",
  
    transparent:
      "rounded-xl bg-transparent",
  };
  
  const paddingClasses: Record<CardPadding, string> = {
    none: "p-0",
    sm: "p-4",
    md: "p-6",
    lg: "p-8 lg:p-10",
  };
  
  export function Card({
    children,
    className,
    variant = "default",
    padding = "md",
    interactive = false,
    ...props
  }: CardProps) {
    return (
      <div
        {...props}
        className={cn(
          "flex min-w-0 flex-col",
          variantClasses[variant],
          paddingClasses[padding],
          interactive &&
            "institutional-card-interactive transition-transform duration-300",
          className
        )}
      >
        {children}
      </div>
    );
  }
  
  export function CardHeader({
    children,
    className,
    ...props
  }: ComponentPropsWithoutRef<"div">) {
    return (
      <div
        {...props}
        className={cn(
          "flex flex-col gap-3",
          className
        )}
      >
        {children}
      </div>
    );
  }
  
  interface CardTitleProps {
    children: ReactNode;
    as?: "h2" | "h3" | "h4";
    className?: string;
  }
  
  export function CardTitle({
    children,
    as: Heading = "h3",
    className,
  }: CardTitleProps) {
    return (
      <Heading
        className={cn(
          "font-serif text-xl font-semibold leading-snug",
          className
        )}
      >
        {children}
      </Heading>
    );
  }
  
  export function CardDescription({
    children,
    className,
    ...props
  }: ComponentPropsWithoutRef<"p">) {
    return (
      <p
        {...props}
        className={cn(
          "text-sm leading-relaxed",
          className
        )}
      >
        {children}
      </p>
    );
  }
  
  export function CardContent({
    children,
    className,
    ...props
  }: ComponentPropsWithoutRef<"div">) {
    return (
      <div
        {...props}
        className={cn(
          "mt-4 flex-1",
          className
        )}
      >
        {children}
      </div>
    );
  }
  
  export function CardFooter({
    children,
    className,
    ...props
  }: ComponentPropsWithoutRef<"div">) {
    return (
      <div
        {...props}
        className={cn(
          "mt-auto flex flex-wrap items-center gap-3 pt-5",
          className
        )}
      >
        {children}
      </div>
    );
  }
  
  export default Card;
  