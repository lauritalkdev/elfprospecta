
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type ContainerSize =
  | "full"
  | "wide"
  | "default"
  | "reading"
  | "narrow";

interface ContainerProps
  extends ComponentPropsWithoutRef<"div"> {
  size?: ContainerSize;
  padded?: boolean;
}

const sizeClasses: Record<ContainerSize, string> = {
  full: "max-w-none",
  wide: "max-w-[1440px]",
  default: "max-w-[1280px]",
  reading: "max-w-[800px]",
  narrow: "max-w-[640px]",
};

export default function Container({
  children,
  className,
  size = "default",
  padded = true,
  ...props
}: ContainerProps) {
  return (
    <div
      {...props}
      className={cn(
        "mx-auto w-full",
        sizeClasses[size],
        padded && "px-4 sm:px-6 lg:px-10 xl:px-12",
        className
      )}
    >
      {children}
    </div>
  );
}
