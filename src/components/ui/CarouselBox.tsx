import React, { useState, useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Bookmark, Heart, MessageCircle, Send } from 'lucide-react';
import type { CarouselPost } from '../../data/work-samples';
import { PillarMotif } from './PillarMotif';

interface CarouselBoxProps {
  post: CarouselPost;
  className?: string;
}

export const CarouselBox: React.FC<CarouselBoxProps> = ({ post, className = '' }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  const totalSlides = post.slides.length;

  return (
    <div
      className={`group relative bg-white rounded-2xl border border-[#DCEAFB] overflow-hidden transition-all duration-300 hover:border-[#38BDF8] hover:shadow-[0_12px_32px_rgba(56,189,248,0.12)] ${className}`}
    >
      {/* IG Header Bar Mock */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#DCEAFB]/60 bg-white">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#38BDF8] to-[#1478D4] p-[2px] flex items-center justify-center">
            <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
              <PillarMotif size={14} />
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-[#0B2545] leading-tight">{post.brand}</h4>
            <p className="text-[10px] text-[#3E5878] leading-tight">{post.category}</p>
          </div>
        </div>
        <div className="px-2 py-1 rounded bg-[#F4F9FF] text-[#1478D4] text-[11px] font-mono font-medium">
          {selectedIndex + 1}/{totalSlides}
        </div>
      </div>

      {/* Embla Carousel viewport */}
      <div className="overflow-hidden relative bg-[#0B2545] text-white aspect-square" ref={emblaRef}>
        <div className="flex h-full">
          {post.slides.map((slide) => (
            <div
              key={slide.id}
              className={`flex-none w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br ${slide.bgGradient} relative select-none`}
            >
              {/* Background accent ambient light */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#38BDF8]/10 rounded-full blur-2xl pointer-events-none" />

              {/* Slide badge header */}
              <div className="flex justify-between items-center z-10">
                <span className="text-[10px] font-mono tracking-wider font-semibold text-[#38BDF8] uppercase bg-white/10 px-2.5 py-1 rounded-full backdrop-blur-xs">
                  {slide.badge || `SLIDE ${slide.slideNumber}`}
                </span>
                <span className="text-[11px] font-mono text-white/60">Officien Hub</span>
              </div>

              {/* Main Content */}
              <div className="my-auto py-4 z-10 space-y-3">
                <h3 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight leading-snug">
                  {slide.headline}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 font-normal leading-relaxed">
                  {slide.subtext}
                </p>
              </div>

              {/* Footer indicator on slide */}
              <div className="flex items-center justify-between text-[11px] text-white/50 border-t border-white/10 pt-3 z-10">
                <span>Swipe to read →</span>
                <PillarMotif size={12} color="#38BDF8" topColor="#FFFFFF" sideColor="#1478D4" />
              </div>
            </div>
          ))}
        </div>

        {/* Prev / Next Overlay Controls */}
        {selectedIndex > 0 && (
          <button
            onClick={scrollPrev}
            aria-label="Previous slide"
            className="aria-label-button absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#0B2545] shadow-md backdrop-blur-xs flex items-center justify-center transition-all z-20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        {selectedIndex < totalSlides - 1 && (
          <button
            onClick={scrollNext}
            aria-label="Next slide"
            className="aria-label-button absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#0B2545] shadow-md backdrop-blur-xs flex items-center justify-center transition-all z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* IG Action Bar & Dot Indicators */}
      <div className="p-3 bg-white border-t border-[#DCEAFB]/60 flex items-center justify-between">
        <div className="flex items-center gap-3 text-[#3E5878]">
          <Heart className="w-4 h-4 hover:text-red-500 cursor-pointer transition-colors" />
          <MessageCircle className="w-4 h-4 hover:text-[#1478D4] cursor-pointer transition-colors" />
          <Send className="w-4 h-4 hover:text-[#1478D4] cursor-pointer transition-colors" />
        </div>

        {/* Dots */}
        <div className="flex items-center gap-1.5">
          {post.slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollTo(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={selectedIndex === idx ? 'true' : 'false'}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                selectedIndex === idx
                  ? 'w-5 bg-[#1478D4]'
                  : 'w-1.5 bg-[#DCEAFB] hover:bg-[#38BDF8]'
              }`}
            />
          ))}
        </div>

        <Bookmark className="w-4 h-4 text-[#3E5878] hover:text-[#1478D4] cursor-pointer transition-colors" />
      </div>
    </div>
  );
};
