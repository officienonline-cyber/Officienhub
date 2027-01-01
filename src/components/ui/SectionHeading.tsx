import { cn } from "../../lib/cn";

export interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: "left" | "center";
  variant?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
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
      <h2
        className={cn(
          "font-display text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.04]",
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
