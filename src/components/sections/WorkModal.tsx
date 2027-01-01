import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Pause, Play, Sparkles } from 'lucide-react';
import type { WorkItem } from '../../content';
import { cn } from '../../lib/cn';
import { Badge, Button, Modal } from '../ui';

export interface WorkModalProps {
  item: WorkItem | null;
  onClose: () => void;
}

function createPosterDataUri(item: WorkItem): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><rect width="800" height="450" fill="#151815"/><circle cx="400" cy="225" r="96" fill="${item.accentColor}" fill-opacity="0.16"/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function WorkModal({ item, onClose }: WorkModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false);

  useEffect(() => {
    setIsPreviewPlaying(false);
  }, [item?.id]);

  const handleInquireClick = () => {
    onClose();
    window.setTimeout(() => {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  return (
    <Modal
      open={Boolean(item)}
      onClose={onClose}
      title={item?.title ?? ''}
      maxWidthClass="max-w-3xl"
    >
      {item && (
        <div className="space-y-6">
          {/* Meta header */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="lime">{item.category}</Badge>
            <Badge variant="neutral">{item.platform}</Badge>
            <Badge variant="outline">{item.service}</Badge>
            {item.isPlaceholder && (
              <Badge variant="neutral" className="border-amber-400/30 text-amber-200">
                Concept Showcase
              </Badge>
            )}
          </div>

          <p className="text-sm font-medium text-offwhite/80">{item.brand}</p>

          {/* Media Player / Embed / Interactive Concept Preview */}
          <div className="overflow-hidden rounded-2xl border border-white/12 bg-charcoal-deep p-4 sm:p-6">
            {item.videoUrl ? (
              <video
                controls
                preload="none"
                poster={createPosterDataUri(item)}
                className="mx-auto max-h-[420px] w-full rounded-xl bg-black"
              >
                <source src={item.videoUrl} />
                Your browser does not support embedded video playback.
              </video>
            ) : item.instagramEmbedUrl ? (
              <div className="mx-auto aspect-[9/16] max-h-[440px] w-full max-w-[300px] overflow-hidden rounded-xl border border-white/10 bg-charcoal">
                <iframe
                  src={item.instagramEmbedUrl}
                  title={item.title}
                  loading="lazy"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div
                  style={{ background: item.posterGradient }}
                  className={cn(
                    'relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/15 p-6 shadow-2xl',
                    item.aspect === 'reel'
                      ? 'aspect-[9/16] w-full max-w-[230px]'
                      : item.aspect === 'square'
                        ? 'aspect-square w-full max-w-[300px]'
                        : 'aspect-video w-full'
                  )}
                >
                  <div className="pointer-events-none absolute inset-0 pattern-grid-dark opacity-40" />

                  <button
                    type="button"
                    onClick={() => setIsPreviewPlaying((prev) => !prev)}
                    aria-label={
                      isPreviewPlaying
                        ? 'Pause concept preview'
                        : 'Play concept preview'
                    }
                    className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-lime/60 bg-lime text-charcoal shadow-[0_0_28px_rgba(163,230,53,0.4)] transition-transform hover:scale-105 cursor-pointer"
                  >
                    {isPreviewPlaying ? (
                      <Pause className="h-5 w-5 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    )}
                  </button>

                  <div className="relative z-10 mt-4 text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-charcoal-deep/80 px-3 py-1 text-[11px] font-medium text-offwhite">
                      <Sparkles className="h-3 w-3 text-lime" aria-hidden="true" />
                      {isPreviewPlaying
                        ? 'Concept Storyboard Playing'
                        : 'Interactive Concept Preview'}
                    </span>
                  </div>

                  {/* Subtle playback progress bar */}
                  <div className="absolute bottom-4 left-4 right-4 h-1.5 overflow-hidden rounded-full bg-white/15">
                    {isPreviewPlaying && !prefersReducedMotion ? (
                      <motion.div
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        className="h-full rounded-full bg-lime"
                      />
                    ) : (
                      <div
                        className={cn(
                          'h-full rounded-full bg-lime transition-all duration-300',
                          isPreviewPlaying ? 'w-2/3' : 'w-1/4'
                        )}
                      />
                    )}
                  </div>
                </div>

                <p className="mt-3 text-center text-xs text-muted">
                  Placeholder player ready for final client video or Instagram embed asset swap.
                </p>
              </div>
            )}
          </div>

          {/* Case Narrative */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-charcoal-card p-4">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-lime">
                Overview
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-offwhite/90">
                {item.overview}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-charcoal-card p-4">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-lime">
                The Challenge
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-offwhite/90">
                {item.challenge}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-charcoal-card p-4">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-lime">
                Our Strategy
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-offwhite/90">
                {item.strategy}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-charcoal-card p-4">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-lime">
                Creative Execution
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-offwhite/90">
                {item.creativeExecution}
              </p>
            </div>
          </div>

          {/* Verified Results block — ONLY rendered when results exist */}
          {item.results && item.results.length > 0 && (
            <div className="rounded-xl border border-lime/25 bg-lime/5 p-5">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-lime">
                Verified Results
              </h3>
              <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {item.results.map((metric) => (
                  <div key={metric.label}>
                    <dt className="text-xs text-muted">{metric.label}</dt>
                    <dd className="mt-1 font-display text-2xl font-bold text-offwhite">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* Modal Footer CTA */}
          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
            <p className="text-sm text-muted">
              Want a tailored creative or automation system like this?
            </p>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={handleInquireClick}
              className="shrink-0"
            >
              <span>Request Similar Scope</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default WorkModal;
