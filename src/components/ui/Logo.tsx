import wordmark from "../../assets/officienhub-wordmark.png";
import { cn } from "../../lib/cn";
import { LOGO_PATHS, LOGO_VIEWBOX } from "./logoShape";

export interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZES = {
  sm: { mark: 24, word: 15 },
  md: { mark: 30, word: 19 },
  lg: { mark: 40, word: 25 },
} as const;

/** The OfficienHub logo in its light version, for dark backgrounds. */
export function Logo({ size = "md", className }: LogoProps) {
  const { mark, word } = SIZES[size];

  return (
    <span className={cn("inline-flex items-center gap-3 select-none", className)}>
      <svg
        height={mark}
        width={(mark * LOGO_VIEWBOX.width) / LOGO_VIEWBOX.height}
        viewBox={`0 0 ${LOGO_VIEWBOX.width} ${LOGO_VIEWBOX.height}`}
        aria-hidden="true"
        className="shrink-0"
      >
        <path d={LOGO_PATHS.o} fill="#F5F5F0" />
        <path d={LOGO_PATHS.door} fill="#2EA0FF" />
        <path d={LOGO_PATHS.h} fill="#F5F5F0" />
      </svg>
      <img
        src={wordmark}
        alt="OfficienHub"
        width={Math.round(word * 7.97)}
        height={word}
        draggable={false}
        style={{ height: word, width: "auto" }}
      />
    </span>
  );
}
