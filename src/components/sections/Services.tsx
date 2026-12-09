import {
  ArrowUpRight,
  Bot,
  Check,
  Clapperboard,
  Globe,
  Share2,
  TrendingUp,
  UserCheck,
  type LucideIcon,
} from 'lucide-react';
import { services, servicesHeading, type ServiceIconName } from '../../content';
import { Card, Container, Reveal, Section, SectionHeading } from '../ui';

const SERVICE_ICON_MAP: Record<ServiceIconName, LucideIcon> = {
  Share2,
  Clapperboard,
  Bot,
  TrendingUp,
  UserCheck,
  Globe,
};

export interface ServicesProps {
  onSelectService?: (service: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const handleSelect = (inquiryServiceValue: string) => {
    if (onSelectService) {
      onSelectService(inquiryServiceValue);
      return;
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <Section id="services" variant="dark" className="bg-charcoal-light/45">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={servicesHeading.eyebrow}
            title={servicesHeading.title}
            description={servicesHeading.description}
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = SERVICE_ICON_MAP[service.icon];

            return (
              <Reveal key={service.id} delay={index * 0.05}>
                <Card
                  variant="dark"
                  hoverable
                  className="group flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-lime/25 bg-lime/10 text-lime transition-colors group-hover:border-lime/50 group-hover:bg-lime/15">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-white/10 bg-charcoal-deep/80 px-3 py-1 font-display text-xs font-semibold tracking-[0.14em] text-lime">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-tight text-offwhite">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-white/8 pt-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-offwhite/85 sm:text-sm"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-lime"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => handleSelect(service.inquiryServiceValue)}
                      className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-lime transition-colors hover:text-lime-hover cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                    >
                      <span>Start with {service.title}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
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

export default Services;
