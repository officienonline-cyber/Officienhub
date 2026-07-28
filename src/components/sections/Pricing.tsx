import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';
import { Button } from '../ui/Button';
import { pricingTiers } from '../../data/pricing';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { fadeInUp, staggerContainer } from '../../lib/motion-variants';

export const Pricing: React.FC = () => {
  const { ref, isInView } = useScrollReveal(0.15);

  return (
    <section id="pricing" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <SectionLabel>PRICING</SectionLabel>
          <h2 className="text-h2 text-[#0B2545]">
            Plans that grow with you
          </h2>
          <p className="text-body-l text-[#3E5878]">
            Transparent pricing packages crafted for D2C e-commerce brands at every stage of growth.
          </p>
        </div>

        {/* 3 Pricing Cards Side-by-Side */}
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch"
        >
          {pricingTiers.map((tier) => (
            <motion.div
              key={tier.id}
              variants={fadeInUp}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                tier.highlighted
                  ? 'bg-[#F4F9FF] border-2 border-[#1478D4] shadow-[0_16px_40px_rgba(20,120,212,0.15)] lg:-translate-y-3'
                  : 'bg-white border border-[#DCEAFB] hover:border-[#38BDF8] hover:shadow-lg'
              }`}
            >
              {/* Most Popular Badge */}
              {tier.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#1478D4] text-white text-[11px] font-mono font-bold tracking-wider uppercase shadow-xs">
                  {tier.badge}
                </div>
              )}

              <div>
                {/* Header Info */}
                <div className="mb-6">
                  <h3 className="text-xl font-bold font-display text-[#0B2545] mb-2">{tier.name}</h3>
                  <p className="text-xs text-[#3E5878] leading-relaxed min-h-[36px]">{tier.description}</p>
                </div>

                {/* Price Display */}
                <div className="mb-8 pb-6 border-b border-[#DCEAFB]/80">
                  <span className="text-3xl font-extrabold font-display text-[#0B2545] tracking-tight">
                    {tier.price}
                  </span>
                  <span className="text-xs text-[#3E5878] font-medium ml-1">{tier.period}</span>
                </div>

                {/* Feature List */}
                <div className="space-y-4 mb-8">
                  <span className="text-xs font-mono font-semibold text-[#0B2545] uppercase tracking-wider block mb-3">
                    What's Included:
                  </span>
                  {tier.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-sm text-[#3E5878]">
                      <div className="w-5 h-5 rounded-full bg-[#38BDF8]/20 flex items-center justify-center text-[#1478D4] shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="leading-snug">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action CTA Button */}
              <div className="pt-4">
                <Button
                  as="a"
                  href="#contact"
                  variant={tier.highlighted ? 'primary' : 'secondary'}
                  size="md"
                  className="w-full text-center"
                >
                  {tier.ctaText}
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Guarantee Note */}
        <div className="mt-12 text-center text-xs text-[#3E5878]">
          Need a custom scope or enterprise multi-brand package? <a href="#contact" className="text-[#1478D4] font-semibold underline">Contact us for custom pricing</a>.
        </div>

      </div>
    </section>
  );
};
