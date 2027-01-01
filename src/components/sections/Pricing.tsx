import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { planGroups, pricingHeading, pricingTiers, type PlanGroup } from '../../content';
import { cn } from '../../lib/cn';
import { PlanCard } from '../pricing/PlanCard';
import { PlanToggle } from '../pricing/PlanToggle';
import { Container, Reveal, Section, SectionHeading } from '../ui';

export interface PricingProps {
  selectedPackage?: string;
  onSelectPackage: (tier: {
    id: string;
    name: string;
    preselectService: string;
  }) => void;
}

const PANEL_ID = 'plan-panel';

export function Pricing({ selectedPackage, onSelectPackage }: PricingProps) {
  const [group, setGroup] = useState<PlanGroup>('growth');
  const reduceMotion = useReducedMotion();
  const tiers = pricingTiers.filter((tier) => tier.group === group);
  const description = planGroups.find((item) => item.id === group)?.description;

  return (
    <Section id="pricing" tone="butter" after="charcoal">
      <Container>
        <Reveal>
          <SectionHeading
            variant="light"
            title={pricingHeading.title}
            description={pricingHeading.description}
          />
        </Reveal>

        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
          <PlanToggle value={group} onChange={setGroup} panelId={PANEL_ID} />
          <p className="text-[#424A42]">{description}</p>
        </div>

        {/* Compact plans stack on the left; the full plan fills the right. */}
        <div
          key={group}
          id={PANEL_ID}
          role="tabpanel"
          aria-labelledby={`plan-tab-${group}`}
          className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:grid-rows-2"
        >
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={cn(tier.badge && 'lg:col-start-2 lg:row-span-2 lg:row-start-1')}
            >
              <PlanCard
                tier={tier}
                selected={selectedPackage === tier.name}
                onSelect={() =>
                  onSelectPackage({
                    id: tier.id,
                    name: tier.name,
                    preselectService: tier.preselectService,
                  })
                }
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default Pricing;
