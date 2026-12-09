import type { MouseEventHandler, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { cn } from "../../lib/cn";

export interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  showArrow?: boolean;
  href?: string;
  to?: string;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  children: ReactNode;
  target?: string;
  rel?: string;
  "aria-label"?: string;
}

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-4 py-2 text-xs gap-1.5",
  md: "px-6 py-3 text-sm gap-2",
  lg: "px-7 py-3.5 text-base gap-2.5",
};

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-lime text-charcoal font-semibold hover:bg-lime-hover hover:-translate-y-0.5 shadow-[0_6px_24px_rgba(163,230,53,0.22)] hover:shadow-[0_10px_28px_rgba(163,230,53,0.34)] active:translate-y-0",
  secondary:
    "bg-charcoal-card text-offwhite border border-white/15 font-medium hover:border-lime/50 hover:bg-charcoal-light hover:-translate-y-0.5 active:translate-y-0",
  ghost:
    "bg-transparent text-offwhite font-medium hover:bg-white/10 hover:text-lime",
};

export function Button({
  variant = "primary",
  size = "md",
  showArrow = false,
  href,
  to,
  onClick,
  type = "button",
  disabled = false,
  loading = false,
  className,
  children,
  target,
  rel,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const classes = cn(
    "inline-flex items-center justify-center rounded-full font-display tracking-tight transition-all duration-200 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime",
    sizeClasses[size],
    variantClasses[variant],
    isDisabled && "pointer-events-none opacity-55",
    className
  );

  const content = (
    <>
      {loading && (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
      )}
      <span className="inline-flex items-center justify-center gap-2">
        {children}
      </span>
      {showArrow && !loading && (
        <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        onClick={onClick}
        className={classes}
        aria-label={ariaLabel}
        aria-disabled={isDisabled || undefined}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    const safeRel =
      target === "_blank" ? rel ?? "noopener noreferrer" : rel;
    return (
      <a
        href={href}
        target={target}
        rel={safeRel}
        onClick={onClick}
        className={classes}
        aria-label={ariaLabel}
        aria-disabled={isDisabled || undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
