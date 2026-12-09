
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "outline-light"
  | "ghost"
  | "light"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg" | "icon";

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-brand-gold bg-brand-gold text-brand-navy-deep hover:border-brand-gold-light hover:bg-brand-gold-light",

  secondary:
    "border-brand-navy bg-brand-navy text-white hover:border-brand-navy-light hover:bg-brand-navy-light",

  outline:
    "border-brand-navy bg-transparent text-brand-navy hover:bg-brand-navy hover:text-white",

  "outline-light":
    "border-brand-gold-light bg-transparent text-white hover:bg-brand-gold-light hover:text-brand-navy-deep",

  ghost:
    "border-transparent bg-transparent text-brand-navy hover:bg-surface-muted",

  light:
    "border-white bg-white text-brand-navy hover:border-surface-soft hover:bg-surface-soft",

  danger:
    "border-error bg-error text-white hover:bg-red-800",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 py-2 text-sm",
  md: "min-h-12 px-6 py-3 text-sm",
  lg: "min-h-14 px-8 py-4 text-base",
  icon: "size-11 p-2",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-2",
    "rounded-md border font-semibold leading-snug",
    "text-center no-underline transition-colors duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-4",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className
  );
}

interface ButtonProps
  extends ComponentPropsWithoutRef<"button">,
    ButtonStyleOptions {
  loading?: boolean;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled = false,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonStyles({
        variant,
        size,
        fullWidth,
        className,
      })}
    >
      {loading && (
        <LoaderCircle
          aria-hidden="true"
          className="size-4 animate-spin"
        />
      )}

      {children}
    </button>
  );
}

interface ButtonLinkProps
  extends ComponentPropsWithoutRef<typeof Link>,
    ButtonStyleOptions {}

export function ButtonLink({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  target,
  rel,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      {...props}
      target={target}
      rel={
        target === "_blank"
          ? rel ?? "noopener noreferrer"
          : rel
      }
      className={buttonStyles({
        variant,
        size,
        fullWidth,
        className,
      })}
    >
      {children}
    </Link>
  );
}

export default Button;
