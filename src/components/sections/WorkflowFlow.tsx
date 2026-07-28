import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SectionLabel } from '../ui/SectionLabel';
import { workflowSteps } from '../../data/workflow';
import { PillarMotif } from '../ui/PillarMotif';

export const WorkflowFlow: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll progress for animated connecting line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 50%'],
  });

  const pathLength = useTransform(scrollYProgress, [0, 0.9], [0, 1]);

  return (
    <section id="process" className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <SectionLabel>OUR PROCESS</SectionLabel>
          <h2 className="text-h2 text-[#0B2545]">
            From plan to published — every week
          </h2>
          <p className="text-body-l text-[#3E5878]">
            Our predictable weekly sprint rhythm ensures your social media calendar stays fresh, on-brand, and consistently high-quality.
          </p>
        </div>

        {/* Workflow Container */}
        <div ref={containerRef} className="relative py-8">
          
          {/* DESKTOP HORIZONTAL CONNECTED TIMELINE (hidden on mobile) */}
          <div className="hidden md:block relative">
            
            {/* Background Base Line */}
            <div className="absolute top-1/2 left-[10%] right-[10%] h-[3px] bg-[#DCEAFB] -translate-y-1/2 z-0 rounded-full" />

            {/* Scroll-Driven Animated Progress Line */}
            <div className="absolute top-1/2 left-[10%] right-[10%] h-[3px] -translate-y-1/2 z-0 overflow-hidden">
              <motion.div
                style={{ scaleX: pathLength, transformOrigin: 'left' }}
                className="w-full h-full bg-gradient-to-r from-[#1478D4] via-[#38BDF8] to-[#1478D4] rounded-full"
              />
            </div>

            {/* 4 Nodes in 1 Row */}
            <div className="grid grid-cols-4 gap-6 relative z-10">
              {workflowSteps.map((step, idx) => {
                const isEven = idx % 2 === 0;

                return (
                  <div key={step.id} className="relative flex flex-col items-center">
                    
                    {/* Content Box (alternating above / below horizontal line) */}
                    <div
                      className={`w-full max-w-[260px] bg-white p-6 rounded-2xl border border-[#DCEAFB] shadow-xs hover:border-[#38BDF8] hover:shadow-[0_12px_28px_rgba(56,189,248,0.12)] transition-all duration-300 ${
                        isEven ? 'mb-16' : 'mt-16 order-last'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-xs font-bold text-[#1478D4] uppercase tracking-wider bg-[#F4F9FF] px-2.5 py-1 rounded border border-[#DCEAFB]">
                          {step.day}
                        </span>
                        <span className="text-xs font-mono text-[#3E5878]">Step 0{step.order}</span>
                      </div>

                      <h3 className="text-xl font-bold font-display text-[#0B2545] mb-2">
                        {step.title}
                      </h3>

                      <p className="text-xs text-[#3E5878] leading-relaxed mb-3">
                        {step.description}
                      </p>

                      <p className="text-[11px] text-[#3E5878]/80 border-t border-[#F4F9FF] pt-2 italic">
                        {step.detail}
                      </p>
                    </div>

                    {/* Central Connected Node Badge on Line */}
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0.5 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ amount: 0.5 }}
                      transition={{ duration: 0.3 }}
                      className="w-12 h-12 rounded-full bg-white border-2 border-[#1478D4] shadow-md flex items-center justify-center text-[#1478D4] hover:bg-[#38BDF8] hover:text-white transition-colors cursor-pointer my-2 z-20 group"
                    >
                      <PillarMotif size={18} />
                    </motion.div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* MOBILE VERTICAL CONNECTED TIMELINE (hidden on desktop) */}
          <div className="block md:hidden relative pl-8 border-l-2 border-[#DCEAFB] space-y-10 ml-4">
            {workflowSteps.map((step) => (
              <div key={step.id} className="relative">
                {/* Node Bullet */}
                <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-white border-2 border-[#1478D4] flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#1478D4]" />
                </div>

                <div className="bg-white p-6 rounded-2xl border border-[#DCEAFB] shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-bold text-[#1478D4] uppercase bg-[#F4F9FF] px-2 py-0.5 rounded border border-[#DCEAFB]">
                      {step.day}
                    </span>
                    <span className="text-xs font-mono text-[#3E5878]">Step 0{step.order}</span>
                  </div>

                  <h3 className="text-lg font-bold font-display text-[#0B2545] mb-1">
                    {step.title}
                  </h3>

                  <p className="text-xs text-[#3E5878] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
