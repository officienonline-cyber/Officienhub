import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';
import { faqsData } from '../../data/faqs';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(faqsData[0].id);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 md:py-32 bg-[#F4F9FF] border-t border-[#DCEAFB]/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="text-h2 text-[#0B2545]">
            Good to know
          </h2>
          <p className="text-body-l text-[#3E5878]">
            Answers to common questions about our working process, revisions, and brand onboarding.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqsData.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-[#DCEAFB] overflow-hidden transition-all duration-300 hover:border-[#38BDF8]"
              >
                {/* Header Toggle Button */}
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1478D4]"
                >
                  <span className="text-base sm:text-lg font-bold font-display text-[#0B2545]">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-[#F4F9FF] border border-[#DCEAFB] flex items-center justify-center text-[#1478D4] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-45 bg-[#1478D4] text-white border-[#1478D4]' : ''
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </div>
                </button>

                {/* Animated Content Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-6 pb-6 pt-2 text-sm text-[#3E5878] leading-relaxed border-t border-[#F4F9FF]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
