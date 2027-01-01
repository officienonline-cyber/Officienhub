import { Check } from 'lucide-react';
import { type ServiceItem } from '../../content';
import { Button } from '../ui';

export interface ServiceDetailsProps {
  service: ServiceItem;
  onSelect: (inquiryServiceValue: string) => void;
}

/** Summary, action and deliverables. Same content on every screen size. */
export function ServiceDetails({ service, onSelect }: ServiceDetailsProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 sm:gap-8">
      <p className="text-base leading-relaxed text-offwhite/90 sm:row-start-1">{service.summary}</p>
      <ul className="space-y-2 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:space-y-2.5">
        {service.deliverables.map((item) => (
          <li key={item} className="flex items-start gap-3 text-[0.9375rem] leading-snug text-offwhite/90">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <Button
        showArrow
        className="min-h-11 w-full self-end shadow-none hover:shadow-none sm:row-start-2 sm:w-auto sm:justify-self-start"
        aria-label={`Get a quote: ${service.title}`}
        onClick={() => onSelect(service.inquiryServiceValue)}
      >
        Get a quote
      </Button>
    </div>
  );
}
