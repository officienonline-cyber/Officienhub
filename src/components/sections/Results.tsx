import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  Compass,
  Layers,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { useInView, useReducedMotion } from "framer-motion";
import {
  differentiators,
  resultsHeading,
  resultsMetrics,
  type ResultMetric,
} from "../../content";
import { cn } from "../../lib/cn";
import { Card, Container, Reveal, Section, SectionHeading } from "../ui";

const DIFFERENTIATOR_ICONS = [
  Sparkles,
  Compass,
  SlidersHorizontal,
  BarChart3,
  Layers,
] as const;

function AnimatedMetricValue({ metric }: { metric: ResultMetric }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(() =>
    prefersReducedMotion ? metric.value : 0
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(metric.value);
      return;
    }
    if (!isInView) {
      return;
    }

    let frameId = 0;
    const durationMs = 1000;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Number.isInteger(metric.value)
        ? Math.round(metric.value * eased)
        : Number((metric.value * eased).toFixed(1));
      setDisplayValue(next);
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isInView, metric.value, prefersReducedMotion]);

  const formatted = Number.isInteger(metric.value)
    ? displayValue.toLocaleString("en-IN")
    : displayValue.toString();

  return (
    <span ref={ref}>
      {metric.prefix ?? ""}
      {formatted}
      {metric.suffix ?? ""}
    </span>
  );
}

export function Results() {
  const hasMetrics = resultsMetrics.length > 0;

  return (
    <Section id="results" variant="dark" className="border-t border-white/5">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={resultsHeading.eyebrow}
            title={resultsHeading.title}
            description={resultsHeading.description}
          />
        </Reveal>

        {hasMetrics && (
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {resultsMetrics.map((metric, index) => (
              <Reveal key={metric.id} delay={index * 0.06}>
                <Card variant="dark" className="h-full border-lime/20">
                  <div className="font-display text-3xl font-bold tracking-tight text-lime sm:text-4xl">
                    <AnimatedMetricValue metric={metric} />
                  </div>
                  <div className="mt-2 font-display text-base font-semibold text-offwhite">
                    {metric.label}
                  </div>
                  {metric.description && (
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {metric.description}
                    </p>
                  )}
                </Card>
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {differentiators.map((item, index) => {
            const Icon =
              DIFFERENTIATOR_ICONS[index % DIFFERENTIATOR_ICONS.length];
            const numberLabel = String(index + 1).padStart(2, "0");
            const spanClass =
              index < 3
                ? "lg:col-span-2"
                : index === 3
                  ? "lg:col-span-3"
                  : "md:col-span-2 lg:col-span-3";

            return (
              <Reveal key={item.title} delay={index * 0.05} className={spanClass}>
                <Card
                  variant="dark"
                  hoverable
                  className={cn(
                    "flex h-full flex-col justify-between bg-charcoal-card/90"
                  )}
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <span className="font-display text-xs font-semibold tracking-[0.18em] text-lime">
                        {numberLabel}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-lime/20 bg-lime/10 text-lime">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-offwhite">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export default Results;
