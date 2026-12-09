import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface BadgeProps {
  variant?: "lime" | "neutral" | "outline" | "light";
  className?: string;
  children: ReactNode;
}

const badgeVariants: Record<NonNullable<BadgeProps["variant"]>, string> = {
  lime: "bg-lime text-charcoal font-semibold",
  neutral: "bg-white/10 text-offwhite border border-white/10",
  outline: "border border-lime/40 text-lime bg-lime/10",
  light: "bg-charcoal/8 text-charcoal border border-charcoal/12",
};

export function Badge({
  variant = "neutral",
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
