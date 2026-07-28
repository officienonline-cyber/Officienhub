import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Video, Users, Sparkles, Repeat, BarChart3, Hash, ArrowUpRight } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';
import { servicesData, type Service } from '../../data/services';
import { ServiceDetailModal } from '../ui/ServiceDetailModal';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { fadeInUp, staggerContainer } from '../../lib/motion-variants';

const iconMap: Record<string, React.ReactNode> = {
  Video: <Video className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  Sparkles: <Sparkles className="w-6 h-6" />,
  Repeat: <Repeat className="w-6 h-6" />,
  BarChart3: <BarChart3 className="w-6 h-6" />,
  Hash: <Hash className="w-6 h-6" />,
};

export const Services: React.FC = () => {
  const { ref, isInView } = useScrollReveal(0.15);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="services" className="py-20 md:py-28 bg-[#F4F9FF] border-y border-[#DCEAFB]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <SectionLabel>WHAT WE DO</SectionLabel>
          <h2 className="text-h2 text-[#0B2545]">
            Everything your social presence needs
          </h2>
          <p className="text-body-l text-[#3E5878]">
            Complete social media execution built specifically to increase brand trust, audience retention, and sales conversions.
          </p>
        </div>

        {/* 3x2 Grid of Cards */}
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {servicesData.map((service) => (
            <motion.div
              key={service.id}
              variants={fadeInUp}
              onClick={() => setSelectedService(service)}
              className="group relative bg-white p-8 rounded-2xl border border-[#DCEAFB] transition-all duration-300 hover:border-[#38BDF8] hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(56,189,248,0.12)] flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Number & Badge Header */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs font-semibold text-[#3E5878] tracking-widest bg-[#F4F9FF] px-2.5 py-1 rounded border border-[#DCEAFB]/80 group-hover:text-[#1478D4] transition-colors">
                    {service.number}
                  </span>
                  {service.badge && (
                    <span className="text-[10px] font-mono font-semibold tracking-wider text-[#1478D4] bg-[#38BDF8]/15 px-2 py-0.5 rounded-full uppercase">
                      {service.badge}
                    </span>
                  )}
                </div>

                {/* Icon with Color Shift */}
                <div className="w-12 h-12 rounded-xl bg-[#F4F9FF] border border-[#DCEAFB] flex items-center justify-center text-[#0B2545] group-hover:bg-[#1478D4] group-hover:border-[#1478D4] group-hover:text-white transition-all duration-300 mb-5">
                  {iconMap[service.iconName] || <Video className="w-6 h-6" />}
                </div>

                {/* Title & Description */}
                <h3 className="text-h3 text-[#0B2545] group-hover:text-[#1478D4] transition-colors mb-3">
                  {service.title}
                </h3>
                <p className="text-body text-[#3E5878] leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Bottom Action Arrow */}
              <div className="pt-6 mt-6 border-t border-[#F4F9FF] flex items-center justify-between text-xs font-semibold text-[#3E5878] group-hover:text-[#1478D4] transition-colors">
                <span>Learn more</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </section>
  );
};
