import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Play, Sparkles } from 'lucide-react';
import {
  portfolioItems,
  workCategories,
  workHeading,
  type WorkCategory,
  type WorkItem,
} from '../../content';
import { cn } from '../../lib/cn';
import { Badge, Card, Container, Reveal, Section, SectionHeading } from '../ui';

const WorkModal = lazy(() =>
  import('./WorkModal').then((m) => ({ default: m.WorkModal }))
);

function ArtworkPattern({ item }: { item: WorkItem }) {
  const accent = item.accentColor;

  if (item.aspect === 'reel') {
    return (
      <svg
        viewBox="0 0 180 320"
        className="h-full w-full opacity-90"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="90"
          cy="145"
          r="58"
          stroke={accent}
          strokeOpacity="0.28"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <circle cx="90" cy="145" r="38" fill={accent} fillOpacity="0.08" />
        <rect
          x="22"
          y="236"
          width="96"
          height="10"
          rx="5"
          fill="rgba(245,245,240,0.72)"
        />
        <rect
          x="22"
          y="254"
          width="68"
          height="7"
          rx="3.5"
          fill="rgba(245,245,240,0.35)"
        />
        <rect
          x="22"
          y="272"
          width="48"
          height="14"
          rx="7"
          fill={accent}
          fillOpacity="0.25"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 200"
      className="h-full w-full opacity-90"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="215"
        cy="65"
        r="52"
        stroke={accent}
        strokeOpacity="0.32"
        strokeWidth="1.5"
      />
      <rect
        x="28"
        y="34"
        width="136"
        height="132"
        rx="14"
        fill="rgba(14,16,14,0.45)"
        stroke="rgba(245,245,240,0.16)"
      />
      <rect x="44" y="54" width="68" height="10" rx="5" fill={accent} />
      <rect
        x="44"
        y="74"
        width="102"
        height="7"
        rx="3.5"
        fill="rgba(245,245,240,0.55)"
      />
      <rect
        x="44"
        y="89"
        width="84"
        height="7"
        rx="3.5"
        fill="rgba(245,245,240,0.3)"
      />
      <rect
        x="44"
        y="124"
        width="54"
        height="22"
        rx="11"
        fill={accent}
        fillOpacity="0.22"
        stroke={accent}
        strokeOpacity="0.5"
      />
    </svg>
  );
}

function getSlugFromHash(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const hash = window.location.hash;
  if (hash.startsWith('#work-') && hash.length > 6) {
    return hash.slice(6);
  }
  return null;
}

export function Work() {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');
  const [selectedItem, setSelectedItem] = useState<WorkItem | null>(() => {
    const slug = getSlugFromHash();
    if (!slug) {
      return null;
    }
    return portfolioItems.find((item) => item.slug === slug) ?? null;
  });
  const [hasLoadedModal, setHasLoadedModal] = useState<boolean>(
    () => selectedItem !== null
  );

  useEffect(() => {
    const handleHashChange = () => {
      const slug = getSlugFromHash();
      if (!slug) {
        setSelectedItem(null);
        return;
      }
      const match = portfolioItems.find((item) => item.slug === slug) ?? null;
      if (match) {
        setHasLoadedModal(true);
        setSelectedItem(match);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') {
      return portfolioItems;
    }
    return portfolioItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleOpenItem = useCallback((item: WorkItem) => {
    setHasLoadedModal(true);
    setSelectedItem(item);
    window.history.replaceState(null, '', `#work-${item.slug}`);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedItem(null);
    if (window.location.hash.startsWith('#work-')) {
      window.history.replaceState(null, '', '#work');
    }
  }, []);

  return (
    <Section id="work" variant="dark" className="bg-charcoal-light/35">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={workHeading.eyebrow}
            title={workHeading.title}
            description={workHeading.description}
          />
        </Reveal>

        {/* Category filter chips */}
        <div
          role="group"
          aria-label="Filter showcase items by category"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          {workCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime sm:text-sm',
                  isActive
                    ? 'bg-lime font-semibold text-charcoal shadow-[0_6px_20px_rgba(163,230,53,0.25)]'
                    : 'border border-white/12 bg-charcoal-card text-offwhite/85 hover:border-lime/45 hover:text-offwhite'
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <Card
            variant="dark"
            className="mt-8 border-dashed border-white/15 py-12 text-center"
          >
            <div className="mx-auto flex max-w-md flex-col items-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-lime/30 bg-lime/10 text-lime">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-4 font-display text-lg font-semibold text-offwhite">
                No showcase items in this category yet — reach out to see tailored concept samples.
              </p>
            </div>
          </Card>
        ) : (
          <motion.div
            layout={!prefersReducedMotion}
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => {
                const isReel = item.aspect === 'reel';

                return (
                  <motion.article
                    key={item.id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                    animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full"
                  >
                    <button
                      type="button"
                      onClick={() => handleOpenItem(item)}
                      aria-label={`Open showcase details for ${item.title}`}
                      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-charcoal-card text-left transition-all duration-300 hover:-translate-y-1 hover:border-lime/45 hover:shadow-[0_14px_34px_rgba(0,0,0,0.35)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                    >
                      {/* Generated SVG/CSS gradient art preview */}
                      <div
                        className="relative flex h-64 w-full items-center justify-center overflow-hidden border-b border-white/10 p-4"
                        style={{ background: item.posterGradient }}
                      >
                        {item.isPlaceholder && (
                          <Badge
                            variant="neutral"
                            className="absolute left-3.5 top-3.5 z-10 bg-charcoal-deep/80 text-[11px] backdrop-blur-sm"
                          >
                            Concept Showcase
                          </Badge>
                        )}

                        <Badge
                          variant="outline"
                          className="absolute right-3.5 top-3.5 z-10 bg-charcoal-deep/75 text-[11px] backdrop-blur-sm"
                        >
                          {item.category}
                        </Badge>

                        {isReel ? (
                          <div className="relative flex aspect-[9/16] h-full max-h-52 items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-charcoal-deep/65 shadow-2xl transition-transform duration-300 group-hover:scale-[1.03]">
                            <ArtworkPattern item={item} />
                            <span
                              aria-hidden="true"
                              className="absolute flex h-11 w-11 items-center justify-center rounded-full border border-lime/60 bg-lime text-charcoal shadow-[0_0_24px_rgba(163,230,53,0.45)] transition-transform duration-300 group-hover:scale-110"
                            >
                              <Play className="ml-0.5 h-4 w-4 fill-current" />
                            </span>
                          </div>
                        ) : (
                          <div
                            className={cn(
                              'relative flex items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-charcoal-deep/50 shadow-xl transition-transform duration-300 group-hover:scale-[1.02]',
                              item.aspect === 'square'
                                ? 'aspect-square h-full max-h-48'
                                : 'aspect-video w-full max-w-[270px]'
                            )}
                          >
                            <ArtworkPattern item={item} />
                          </div>
                        )}
                      </div>

                      {/* Card body */}
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                            <span className="font-medium text-lime">
                              {item.service}
                            </span>
                            <span aria-hidden="true">•</span>
                            <span>{item.platform}</span>
                          </div>

                          <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-offwhite transition-colors group-hover:text-lime">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-offwhite/70">
                            {item.brand}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-muted">
                            {item.shortDescription}
                          </p>
                        </div>

                        <div className="mt-5 inline-flex items-center gap-1.5 font-display text-xs font-semibold uppercase tracking-[0.12em] text-lime">
                          <span>View Details</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </div>
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </Container>

      {hasLoadedModal && (
        <Suspense fallback={null}>
          <WorkModal item={selectedItem} onClose={handleCloseModal} />
        </Suspense>
      )}
    </Section>
  );
}

export default Work;
