import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  portfolioItems,
  workCategories,
  workHeading,
  type WorkCategory,
  type WorkItem,
} from '../../content';
import { cn } from '../../lib/cn';
import { Container, Reveal, Section, SectionHeading } from '../ui';
import { ConceptArt } from '../work/ConceptArt';

const WorkModal = lazy(() =>
  import('./WorkModal').then((m) => ({ default: m.WorkModal }))
);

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
    <Section id="work" tone="lilac" after="navy">
      <Container>
        <Reveal>
          <SectionHeading
            variant="light"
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
                  'stretch min-h-11 cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200',
                  isActive
                    ? 'font-semibold text-offwhite [--fill:var(--color-charcoal)]'
                    : 'text-charcoal [--fill:rgb(255_255_255/0.7)] hover:[--fill:#fff]'
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid or Empty State */}
        {filteredItems.length === 0 ? (
          <p className="mt-12 max-w-xl text-lg leading-relaxed text-[#424A42]">
            No concepts in this category yet. Tell us what you need and we will
            share samples made for your business.
          </p>
        ) : (
          <motion.div
            layout={!prefersReducedMotion}
            className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, index) => {
                return (
                  <motion.article
                    key={item.id}
                    layout={!prefersReducedMotion}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                    animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className={cn(index % 2 === 1 && 'md:mt-24')}
                  >
                    <button
                      type="button"
                      onClick={() => handleOpenItem(item)}
                      className="group block w-full cursor-pointer rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-8"
                    >
                      <ConceptArt item={item} />
                      <span className="mt-5 flex items-start justify-between gap-4">
                        <span className="font-display text-2xl font-bold leading-tight tracking-tight text-charcoal sm:text-3xl">
                          {item.title}
                        </span>
                        <ArrowUpRight
                          className="mt-1 h-6 w-6 shrink-0 text-charcoal transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="mt-2 block text-sm text-charcoal/75">
                        {item.brand}
                      </span>
                      <span className="mt-3 block max-w-lg text-base leading-relaxed text-[#424A42]">
                        {item.shortDescription}
                      </span>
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
