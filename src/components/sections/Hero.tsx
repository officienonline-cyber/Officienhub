import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { SectionLabel } from '../ui/SectionLabel';
import { HeroPillar3D } from '../ui/HeroPillar3D';
import { fadeInUp, staggerContainer } from '../../lib/motion-variants';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-white">
      {/* Background Subtle Gradient Highlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-[#F4F9FF] to-transparent rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Actions */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start space-y-6"
          >
            {/* Eyebrow */}
            <motion.div variants={fadeInUp}>
              <SectionLabel>SOCIAL MEDIA AGENCY FOR BRANDS & D2C</SectionLabel>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={fadeInUp}
              className="text-h1 text-[#0B2545] tracking-tight"
            >
              Content that works <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1478D4] via-[#38BDF8] to-[#1478D4]">
                while you don't.
              </span>
            </motion.h1>

            {/* Body Subtext */}
            <motion.p
              variants={fadeInUp}
              className="text-body-l max-w-xl text-[#3E5878]"
            >
              We craft viral Reels, high-converting UGC, and strategic carousels for D2C e-commerce brands — managed end-to-end so you can focus on building your product.
            </motion.p>

            {/* CTAs with 3D perspective wrapper */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto"
              style={{ perspective: 800 }}
            >
              <Button
                as="a"
                href="#contact"
                size="lg"
                variant="primary"
                className="gap-2.5 group w-full sm:w-auto"
              >
                Book a Free Audit
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
              </Button>

              <Button
                as="a"
                href="#work"
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto"
              >
                See Our Work
              </Button>
            </motion.div>

            {/* Trust Row / Proof Bar */}
            <motion.div
              variants={fadeInUp}
              className="pt-6 border-t border-[#DCEAFB]/80 w-full flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#3E5878]"
            >
              <span className="flex items-center gap-1.5 font-semibold text-[#0B2545]">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8]" />
                Trusted by 25+ D2C Brands Across India
              </span>
              <span className="hidden sm:inline text-[#DCEAFB]">•</span>
              <span>100% Content Rights</span>
              <span className="hidden sm:inline text-[#DCEAFB]">•</span>
              <span>Month-to-Month Flexible Retainers</span>
            </motion.div>
          </motion.div>

          {/* Right Column: 3D Pillar Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <HeroPillar3D />
          </motion.div>

        </div>
      </div>
    </section>
  );
};
