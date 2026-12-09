import { cn } from "../../lib/cn";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  variant?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  variant = "dark",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = variant === "dark";

  return (
    <div
      className={cn(
        "max-w-3xl",
        isCenter && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em]",
            isDark
              ? "border-lime/30 bg-lime/10 text-lime"
              : "border-charcoal/15 bg-charcoal/5 text-charcoal"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isDark ? "bg-lime" : "bg-charcoal"
            )}
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={cn(
          "font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]",
          isDark ? "text-offwhite" : "text-charcoal"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            isDark ? "text-muted" : "text-[#424A42]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
