import { cn } from "../../lib/cn";

export interface LogoProps {
  showDot?: boolean;
  size?: "sm" | "md";
  className?: string;
}

export function Logo({
  showDot = true,
  size = "md",
  className,
}: LogoProps) {
  const iconSize = size === "sm" ? 28 : 34;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 select-none",
        className
      )}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="10"
          fill="#1C201C"
          stroke="#A3E635"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <rect
          x="8.5"
          y="8.5"
          width="19"
          height="19"
          rx="6"
          stroke="#F5F5F0"
          strokeWidth="2.5"
        />
        <circle cx="24" cy="12" r="3" fill="#A3E635" />
      </svg>
      <span
        className={cn(
          "inline-flex items-center gap-1.5 font-display font-bold tracking-[0.12em] text-offwhite",
          size === "sm" ? "text-sm" : "text-base"
        )}
      >
        <span>OFFICIEN HUB</span>
        {showDot && (
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-lime"
          />
        )}
      </span>
    </span>
  );
}
