import { services } from '../../content';
import { ServiceDetails } from './ServiceDetails';
import { ServiceIllustration } from './ServiceIllustration';

export interface ServiceStackProps {
  onSelect: (inquiryServiceValue: string) => void;
}

/**
 * Phones and tablets: each service is a card that holds its place while the next
 * one slides over it. Short screens get a plain list so nothing is covered early.
 */
export function ServiceStack({ onSelect }: ServiceStackProps) {
  return (
    <ul className="space-y-6">
      {services.map((service) => (
        <li
          key={service.id}
          className="overflow-hidden rounded-2xl bg-charcoal-card shadow-[0_-12px_32px_rgb(0_0_0/0.35)] [@media(min-height:640px)]:sticky [@media(min-height:640px)]:top-[5.25rem]"
        >
          <ServiceIllustration
            serviceId={service.id}
            active
            tint={service.tint}
            className="aspect-[2/1] w-full sm:aspect-[16/7]"
          />
          <div className="p-5 sm:p-7">
            <h3 className="mb-3 font-display text-2xl font-semibold leading-tight text-offwhite sm:text-3xl">
              {service.title}
            </h3>
            <ServiceDetails service={service} onSelect={onSelect} />
          </div>
        </li>
      ))}
    </ul>
  );
}
