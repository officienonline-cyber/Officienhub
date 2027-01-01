import { useRef, type KeyboardEvent } from 'react';
import { services, servicesHeading } from '../../content';
import { useStepScroll } from '../../hooks/useStepScroll';
import { cn } from '../../lib/cn';
import { Container } from '../ui';
import { ServiceDetails } from './ServiceDetails';
import { ServiceIllustration } from './ServiceIllustration';

export interface ServiceExplorerProps {
  onSelect: (inquiryServiceValue: string) => void;
}

/** Large screens: the stage holds still and every scroll brings up the next service. */
export function ServiceExplorer({ onSelect }: ServiceExplorerProps) {
  const trackRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { index: activeIndex, goTo } = useStepScroll(trackRef, services.length);

  const handleKeyDown = (event: KeyboardEvent, index: number) => {
    const last = services.length - 1;
    let next: number;
    if (event.key === 'ArrowDown') next = index === last ? 0 : index + 1;
    else if (event.key === 'ArrowUp') next = index === 0 ? last : index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;

    event.preventDefault();
    goTo(next);
    tabRefs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <section
      id="services"
      ref={trackRef}
      className="relative scroll-mt-0 bg-[#181C18] text-offwhite"
      style={{ height: `${100 + (services.length - 1) * 60}vh` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center pb-6 pt-24">
        <Container className="grid max-h-[46rem] min-h-0 w-full flex-1 grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex min-h-0 flex-col">
            <h2 className="max-w-[24rem] pr-6 font-display text-[clamp(1.5rem,4.6vh,2.5rem)] font-bold leading-[1.08]">
              {servicesHeading.title}
            </h2>
            <div
              role="tablist"
              aria-label="Services"
              aria-orientation="vertical"
              className="mt-[2.5vh] flex min-h-0 flex-1 flex-col"
            >
              {services.map((service, index) => {
                const active = index === activeIndex;
                return (
                  <button
                    key={service.id}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`service-tab-${service.id}`}
                    aria-selected={active}
                    aria-controls={`service-panel-${service.id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => goTo(index)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                    className={cn(
                      'flex min-h-0 w-full flex-1 cursor-pointer items-center text-left font-display text-[clamp(1.25rem,3.6vh,1.875rem)] font-semibold leading-tight tracking-tight transition-colors duration-200 focus-visible:-outline-offset-2',
                      active ? 'text-offwhite' : 'text-muted hover:text-[#C6CCC6]'
                    )}
                  >
                    <span className="shrink-0">{service.title}</span>
                    {/* The signal running from the chosen name into the stage. */}
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: service.tint }}
                      className={cn(
                        'ml-5 h-0.5 min-w-0 flex-1 origin-left transition-[scale,opacity] duration-300 ease-out motion-reduce:transition-none',
                        active ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative min-h-0 overflow-hidden rounded-2xl bg-charcoal-card">
            {services.map((service, index) => {
              const active = index === activeIndex;
              return (
                <div
                  key={service.id}
                  role="tabpanel"
                  id={`service-panel-${service.id}`}
                  aria-labelledby={`service-tab-${service.id}`}
                  className={cn(
                    'absolute inset-0 flex flex-col bg-charcoal-card transition-[translate,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                    active
                      ? 'visible translate-y-0'
                      : cn('invisible', index < activeIndex ? '-translate-y-full' : 'translate-y-full')
                  )}
                >
                  <ServiceIllustration
                    serviceId={service.id}
                    active={active}
                    contain
                    tint={service.tint}
                    className="min-h-0 flex-1"
                  />
                  <div className="shrink-0 p-6 xl:p-7">
                    <ServiceDetails service={service} onSelect={onSelect} />
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </div>
    </section>
  );
}
