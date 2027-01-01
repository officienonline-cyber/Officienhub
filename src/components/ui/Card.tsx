import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface CardProps {
  variant?: "dark" | "light";
  hoverable?: boolean;
  className?: string;
  children: ReactNode;
}

export function Card({
  variant = "dark",
  hoverable = false,
  className,
  children,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-6 sm:p-7",
        variant === "dark"
          ? "border-white/10 bg-charcoal-card text-offwhite"
          : "border-charcoal/12 bg-white text-charcoal shadow-[0_8px_30px_rgba(21,24,21,0.06)]",
        hoverable &&
          (variant === "dark"
            ? "transition-all duration-300 hover:-translate-y-1 hover:border-lime/45 hover:shadow-[0_14px_34px_rgba(0,0,0,0.35)]"
            : "transition-all duration-300 hover:-translate-y-1 hover:border-charcoal/30 hover:shadow-[0_14px_34px_rgba(21,24,21,0.12)]"),
        className
      )}
    >
      {children}
    </div>
  );
}
