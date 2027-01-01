import { Check } from 'lucide-react';
import { type PricingTier } from '../../content';
import { cn } from '../../lib/cn';
import { Button } from '../ui';

export interface PlanCardProps {
  tier: PricingTier;
  selected: boolean;
  onSelect: () => void;
}

/** The plan with a badge is drawn large and dark; the others stay compact. */
export function PlanCard({ tier, selected, onSelect }: PlanCardProps) {
  const lead = Boolean(tier.badge);

  return (
    <article
      data-surface={lead ? 'dark' : undefined}
      className={cn(
        'flex h-full flex-col rounded-2xl',
        lead
          ? 'bg-charcoal p-7 text-offwhite sm:p-10'
          : 'border border-charcoal/15 bg-white p-6 text-charcoal sm:p-7',
        selected &&
          (lead
            ? 'ring-4 ring-inset ring-lime'
            : 'border-charcoal bg-[#EAF7D0] ring-2 ring-charcoal')
      )}
    >
      <div className={cn(!lead && 'sm:flex sm:items-start sm:justify-between sm:gap-6')}>
        <div>
          <h3 className={cn('font-display font-bold', lead ? 'text-2xl sm:text-3xl' : 'text-2xl')}>
            {tier.name}
          </h3>
          {(tier.badge || selected) && (
            <p
              className={cn(
                'mt-1.5 flex flex-wrap items-center gap-x-4 font-display text-base font-semibold',
                lead ? 'text-lime' : 'text-charcoal'
              )}
            >
              {tier.badge && <span>{tier.badge}</span>}
              {selected && (
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Selected
                </span>
              )}
            </p>
          )}
          <p
            className={cn(
              'mt-2 leading-relaxed',
              lead ? 'max-w-md text-lg text-offwhite/85' : 'text-[0.9375rem] text-[#424A42]'
            )}
          >
            {tier.description}
          </p>
        </div>

        <p className={cn('shrink-0', lead ? 'mt-7' : 'mt-4 sm:mt-0 sm:text-right')}>
          <span
            className={cn(
              'block font-display font-bold leading-none',
              lead ? 'text-[clamp(2.25rem,11vw,3rem)] text-lime sm:text-6xl' : 'text-2xl sm:text-3xl'
            )}
          >
            Custom quote
          </span>
          <span className={cn('mt-1.5 block', lead ? 'text-base text-offwhite/85' : 'text-sm text-[#424A42]')}>
            for your monthly scope
          </span>
        </p>
      </div>

      <ul
        className={cn(
          lead
            ? 'mt-8 space-y-3.5 text-base sm:text-lg'
            : 'mt-5 grid gap-x-6 gap-y-2.5 text-[0.9375rem] sm:grid-cols-2'
        )}
      >
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 leading-snug">
            <Check
              aria-hidden="true"
              className={cn('mt-0.5 shrink-0', lead ? 'h-5 w-5 text-lime' : 'h-4 w-4 text-charcoal')}
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className={cn('mt-auto', lead ? 'pt-9' : 'pt-6')}>
        <Button
          variant={lead ? 'primary' : 'secondary'}
          size={lead ? 'lg' : 'md'}
          showArrow
          onClick={onSelect}
          aria-label={`Get a quote: ${tier.name}`}
          className={cn(
            'min-h-11 w-full',
            lead
              ? 'shadow-none hover:shadow-none'
              : 'sm:w-auto'
          )}
        >
          {tier.ctaLabel}
        </Button>
      </div>
    </article>
  );
}
