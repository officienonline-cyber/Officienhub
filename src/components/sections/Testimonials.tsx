import { useRef, useState, type KeyboardEvent } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  type PanInfo,
} from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  testimonials,
  testimonialsHeading,
  type TestimonialItem,
} from "../../content";
import {
  commitments,
  commitmentsHeading,
  type CommitmentItem,
} from "../../content/testimonials";
import { cn } from "../../lib/cn";
import { Container, Reveal, Section, SectionHeading } from "../ui";

const SWIPE_DISTANCE = 60;
const SWIPE_VELOCITY = 400;
const EASE = [0.22, 1, 0.36, 1] as const;

function quoteSize(review: string): string {
  if (review.length > 320) return "text-xl sm:text-2xl";
  if (review.length > 160) return "text-2xl sm:text-3xl lg:text-4xl";
  return "text-3xl sm:text-4xl lg:text-5xl";
}

function ReviewDisplay({ items }: { items: TestimonialItem[] }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const prefersReducedMotion = useReducedMotion();
  const item = items[index];
  const hasMany = items.length > 1;

  const go = (step: 1 | -1) => {
    setDirection(step);
    setIndex((current) => (current + step + items.length) % items.length);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (!hasMany) return;
    if (event.key === "ArrowRight") go(1);
    if (event.key === "ArrowLeft") go(-1);
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const { offset, velocity } = info;
    if (offset.x < -SWIPE_DISTANCE || velocity.x < -SWIPE_VELOCITY) go(1);
    else if (offset.x > SWIPE_DISTANCE || velocity.x > SWIPE_VELOCITY) go(-1);
  };

  const shift = prefersReducedMotion ? 0 : 32;
  const buttonClass =
    "stretch inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full [--fill:var(--color-charcoal)] text-offwhite transition-colors hover:text-lime";

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Client reviews"
      onKeyDown={handleKeyDown}
      className="mt-12 border-t border-charcoal/15 pt-10 sm:mt-16 sm:pt-14"
    >
      <div aria-live="polite" className="min-h-72 overflow-hidden">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.figure
            key={item.id}
            custom={direction}
            variants={{
              enter: (dir: number) => ({ opacity: 0, x: dir * shift }),
              center: { opacity: 1, x: 0 },
              exit: (dir: number) => ({ opacity: 0, x: dir * -shift }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: EASE }}
            drag={hasMany ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={handleDragEnd}
            className={cn(hasMany && "cursor-grab active:cursor-grabbing")}
          >
            <blockquote
              className={cn(
                "max-w-5xl font-display font-medium leading-snug tracking-tight text-charcoal",
                quoteSize(item.review)
              )}
            >
              &ldquo;{item.review}&rdquo;
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              {item.avatarUrl && (
                <img
                  src={item.avatarUrl}
                  alt=""
                  width={56}
                  height={56}
                  loading="lazy"
                  draggable={false}
                  className="h-14 w-14 shrink-0 rounded-full object-cover"
                />
              )}
              <div className="min-w-0">
                <div className="font-display text-lg font-semibold text-charcoal">
                  {item.name}
                </div>
                <div className="text-sm text-[#424A42]">
                  {item.role ? `${item.role}, ` : ""}
                  {item.business}. Service: {item.service}
                </div>
              </div>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      {hasMany && (
        <div className="mt-8 flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous review"
            className={buttonClass}
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next review"
            className={buttonClass}
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="ml-2 text-sm tabular-nums text-[#424A42]">
            {index + 1} of {items.length}
          </span>
        </div>
      )}
    </div>
  );
}

/** A lime marker sweeps across the commitment that is at reading height. */
function CommitmentRow({ item }: { item: CommitmentItem }) {
  const ref = useRef<HTMLLIElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isActive = useInView(ref, { margin: "-45% 0px -45% 0px" });
  const isMarked = isActive && !prefersReducedMotion;

  return (
    <li
      ref={ref}
      className="relative border-t border-charcoal/15 px-5 py-6 sm:px-8 sm:py-8"
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 origin-left bg-lime transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isMarked ? "scale-x-100" : "scale-x-0"
        )}
      />
      <div className="relative">
        <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-charcoal sm:text-3xl">
          {item.title}
        </h3>
        <p className="mt-2 max-w-xl text-base leading-relaxed text-charcoal/80">
          {item.detail}
        </p>
      </div>
    </li>
  );
}

function Commitments() {
  return (
    <div className="grid overflow-clip rounded-3xl bg-white text-charcoal lg:grid-cols-12">
      <div className="px-5 pb-10 pt-8 sm:p-10 lg:col-span-5 lg:p-12">
        <SectionHeading
          variant="light"
          title={commitmentsHeading.title}
          description={commitmentsHeading.description}
          className="lg:sticky lg:top-28"
        />
      </div>
      <ul className="lg:col-span-7 lg:border-l lg:border-charcoal/15 [&>li:first-child]:lg:border-t-0">
        {commitments.map((item) => (
          <CommitmentRow key={item.id} item={item} />
        ))}
      </ul>
    </div>
  );
}

export function Testimonials() {
  return (
    <Section id="testimonials" tone="sky" after="butter">
      <Container>
        {testimonials.length > 0 ? (
          <>
            <Reveal>
              <SectionHeading
                variant="light"
                title={testimonialsHeading.title}
                description={testimonialsHeading.description}
              />
            </Reveal>
            <ReviewDisplay items={testimonials} />
          </>
        ) : (
          <Commitments />
        )}
      </Container>
    </Section>
  );
}

export default Testimonials;
