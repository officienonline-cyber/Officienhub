import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

/** Section colours. The light ones are tints; `navy` comes from the logo. */
const TONES = {
  charcoal: { fill: "#151815", light: false },
  navy: { fill: "#0B2347", light: false },
  lime: { fill: "#A3E635", light: true },
  sky: { fill: "#CFE5FF", light: true },
  peach: { fill: "#FFE0D1", light: true },
  lilac: { fill: "#E4DEFF", light: true },
  butter: { fill: "#FFF0BF", light: true },
  offwhite: { fill: "#F5F5F0", light: true },
} as const;

export type SectionTone = keyof typeof TONES;

export interface SectionProps {
  id?: string;
  variant?: "dark" | "light";
  /** Overrides variant with a named colour. */
  tone?: SectionTone;
  /** Colour of the section above, shown behind this one's rounded top corners. */
  after?: SectionTone;
  className?: string;
  children: ReactNode;
}

export function Section({
  id,
  variant = "dark",
  tone,
  after,
  className,
  children,
}: SectionProps) {
  const name = tone ?? (variant === "dark" ? "charcoal" : "offwhite");
  const { fill, light } = TONES[name];

  return (
    <section
      id={id}
      data-surface={light ? "light" : "dark"}
      className={cn(
        "relative isolate py-20 sm:py-24 lg:py-28 scroll-mt-16",
        light ? "text-charcoal" : "text-offwhite",
        className
      )}
      style={{ backgroundColor: after ? TONES[after].fill : fill }}
    >
      {after && (
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 rounded-t-[2rem] sm:rounded-t-[3.5rem]"
          style={{ backgroundColor: fill }}
        />
      )}
      {children}
    </section>
  );
}
