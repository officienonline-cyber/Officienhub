import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  differentiators,
  resultsHeading,
  resultsMetrics,
  type ResultMetric,
} from "../../content";
import { handovers, type HandoverItem } from "../../content/results";
import { Container, Reveal, Section, SectionHeading } from "../ui";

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

/** One job passing from AI to a person. The line draws itself as the row scrolls in. */
function HandoverRow({ item }: { item: HandoverItem }) {
  const ref = useRef<HTMLLIElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "start 0.55"],
  });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <li
      ref={ref}
      className="grid grid-cols-[2.5rem_1fr] items-center gap-x-4 gap-y-2 border-t border-white/10 py-6 md:grid-cols-[minmax(0,5fr)_minmax(4rem,2fr)_minmax(0,7fr)] md:gap-x-8 md:py-8"
    >
      <p className="col-span-2 text-base text-muted md:col-span-1 md:text-lg">
        <span className="sr-only">AI: </span>
        {item.ai}
      </p>
      <span aria-hidden="true" className="relative block h-2">
        <motion.span
          style={{ scaleX: prefersReducedMotion ? 1 : scaleX }}
          className="absolute inset-x-0 top-1/2 h-0.5 origin-left -translate-y-1/2 bg-lime"
        />
        <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-lime" />
      </span>
      <p className="font-display text-xl font-semibold leading-snug tracking-tight text-offwhite sm:text-2xl lg:text-3xl">
        <span className="sr-only">Our team: </span>
        {item.person}
      </p>
    </li>
  );
}

export function Results() {
  const hasMetrics = resultsMetrics.length > 0;

  return (
    <Section id="results" tone="charcoal" after="lilac">
      <Container>
        <Reveal>
          <SectionHeading
            title={resultsHeading.title}
            description={resultsHeading.description}
          />
        </Reveal>

        {hasMetrics && (
          <dl className="mt-14 flex flex-wrap gap-x-16 gap-y-10">
            {resultsMetrics.map((metric) => (
              <div key={metric.id} className="flex max-w-xs flex-col">
                <dt className="order-2 mt-2 font-display text-base font-semibold text-offwhite">
                  {metric.label}
                </dt>
                <dd className="order-1 font-display text-5xl font-bold tracking-tight text-lime sm:text-6xl">
                  <AnimatedMetricValue metric={metric} />
                </dd>
                {metric.description && (
                  <dd className="order-3 mt-1.5 text-sm leading-relaxed text-muted">
                    {metric.description}
                  </dd>
                )}
              </div>
            ))}
          </dl>
        )}

        <ul className="mt-12 border-b border-white/10 sm:mt-16">
          {handovers.map((item) => (
            <HandoverRow key={item.ai} item={item} />
          ))}
        </ul>

        <div className="mt-14 grid gap-10 sm:mt-20 md:grid-cols-12 md:gap-8">
          {differentiators.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.08}
              className={
                index === 0
                  ? "md:col-span-6"
                  : "md:col-span-5 md:col-start-8 md:mt-16"
              }
            >
              <h3 className="text-balance font-display text-2xl font-bold leading-tight tracking-tight text-offwhite sm:text-3xl">
                {item.title}
              </h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default Results;
