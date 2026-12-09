import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface SectionProps {
  id?: string;
  variant?: "dark" | "light";
  className?: string;
  children: ReactNode;
}

export function Section({
  id,
  variant = "dark",
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-20 sm:py-24 lg:py-28 scroll-mt-20",
        variant === "dark"
          ? "bg-charcoal text-offwhite"
          : "bg-offwhite text-charcoal",
        className
      )}
    >
      {children}
    </section>
  );
}
