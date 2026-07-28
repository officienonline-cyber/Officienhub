import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';
import { testimonialsData } from '../../data/testimonials';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextTestimonial = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextTestimonial();
    }, 6000);

    return () => clearInterval(timer);
  }, [isPaused, nextTestimonial]);

  const current = testimonialsData[currentIndex];

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <SectionLabel>CLIENT WORDS</SectionLabel>
          <h2 className="text-h2 text-[#0B2545]">
            What brands say
          </h2>
          <p className="text-body-l text-[#3E5878]">
            Hear from founder-led D2C brands who scaled their social media reach and revenue with Officien Hub.
          </p>
        </div>

        {/* Testimonial Box */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="max-w-4xl mx-auto relative bg-[#F4F9FF] border border-[#DCEAFB] rounded-3xl p-8 sm:p-12 shadow-xs transition-all duration-300 hover:border-[#38BDF8]"
        >
          {/* Quote Icon Badge */}
          <div className="w-12 h-12 rounded-2xl bg-white border border-[#DCEAFB] flex items-center justify-center text-[#1478D4] mb-8">
            <Quote className="w-6 h-6" />
          </div>

          {/* Animated Quote Content */}
          <div className="min-h-[160px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-[#1478D4]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#38BDF8] text-[#38BDF8]" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-lg sm:text-2xl font-medium text-[#0B2545] leading-relaxed italic">
                  "{current.quote}"
                </p>

                {/* Author Info */}
                <div className="flex items-center justify-between pt-4 border-t border-[#DCEAFB]/80">
                  <div className="flex items-center gap-4">
                    <img
                      src={current.avatar}
                      alt={current.author}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-xs"
                    />
                    <div>
                      <h4 className="text-base font-bold text-[#0B2545]">{current.author}</h4>
                      <p className="text-xs text-[#3E5878]">
                        {current.role} • <span className="font-semibold text-[#1478D4]">{current.brand}</span>
                      </p>
                    </div>
                  </div>

                  {/* Highlight Metric */}
                  <span className="hidden sm:inline-block px-3 py-1.5 rounded-full bg-[#1478D4]/10 text-[#1478D4] text-xs font-mono font-bold">
                    {current.metric}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Navigation Arrows & Dots */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#DCEAFB]/60">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonialsData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to testimonial ${idx + 1}`}
                  aria-current={currentIndex === idx ? 'true' : 'false'}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === idx ? 'w-8 bg-[#1478D4]' : 'w-2 bg-[#DCEAFB] hover:bg-[#38BDF8]'
                  }`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevTestimonial}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full bg-white border border-[#DCEAFB] text-[#0B2545] hover:border-[#38BDF8] hover:text-[#1478D4] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextTestimonial}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full bg-white border border-[#DCEAFB] text-[#0B2545] hover:border-[#38BDF8] hover:text-[#1478D4] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
