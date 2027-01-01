import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/cn";

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

export interface AccordionProps {
  items: AccordionItem[];
  variant?: "dark" | "light";
  className?: string;
}

export function Accordion({
  items,
  variant = "dark",
  className,
}: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const isDark = variant === "dark";

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const triggerId = `accordion-trigger-${item.id}`;
        const panelId = `accordion-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={cn(
              "rounded-2xl border transition-colors duration-200",
              isDark
                ? cn(
                    "border-white/10 bg-charcoal-card",
                    isOpen && "border-lime/40"
                  )
                : cn(
                    "border-charcoal/12 bg-white",
                    isOpen && "border-charcoal/30"
                  )
            )}
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className={cn(
                  "flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-semibold transition-colors sm:px-6 sm:py-5 sm:text-lg cursor-pointer rounded-2xl",
                  isDark
                    ? "text-offwhite hover:text-lime"
                    : "text-charcoal hover:text-charcoal/80"
                )}
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-5 w-5 shrink-0 transition-transform duration-200",
                    isOpen && "rotate-180",
                    isDark ? "text-lime" : "text-charcoal"
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className={cn(
                "px-5 pb-5 text-sm leading-relaxed sm:px-6 sm:pb-6 sm:text-base",
                isDark ? "text-muted" : "text-[#424A42]"
              )}
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
