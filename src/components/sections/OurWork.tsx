import React, { useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Play, Eye } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';
import { CarouselBox } from '../ui/CarouselBox';
import { carouselPosts, reelSamples } from '../../data/work-samples';
import { PillarMotif } from '../ui/PillarMotif';

export const OurWork: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'reels' | 'carousels'>('reels');
  const [emblaRef] = useEmblaCarousel({ loop: false, dragFree: true });
  const [activeVideoModal, setActiveVideoModal] = useState<string | null>(null);

  return (
    <section id="work" className="py-20 md:py-32 bg-[#F4F9FF] border-t border-[#DCEAFB]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header & Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 max-w-2xl">
            <SectionLabel>OUR WORK</SectionLabel>
            <h2 className="text-h2 text-[#0B2545]">
              See it in motion
            </h2>
            <p className="text-body-l text-[#3E5878]">
              Browse actual Reels and Instagram Carousel Posts engineered for our D2C client partners.
            </p>
          </div>

          {/* Sub-Group Tabs Switcher */}
          <div className="inline-flex p-1.5 rounded-full bg-white border border-[#DCEAFB] shadow-xs self-start md:self-auto">
            <button
              onClick={() => setActiveTab('reels')}
              className={`px-5 py-2 rounded-full text-xs font-mono font-semibold tracking-wider transition-all duration-300 ${
                activeTab === 'reels'
                  ? 'bg-[#1478D4] text-white shadow-xs'
                  : 'text-[#3E5878] hover:text-[#0B2545]'
              }`}
            >
              REELS & SHORTS
            </button>
            <button
              onClick={() => setActiveTab('carousels')}
              className={`px-5 py-2 rounded-full text-xs font-mono font-semibold tracking-wider transition-all duration-300 ${
                activeTab === 'carousels'
                  ? 'bg-[#1478D4] text-white shadow-xs'
                  : 'text-[#3E5878] hover:text-[#0B2545]'
              }`}
            >
              CAROUSEL POSTS
            </button>
          </div>
        </div>

        {/* TAB 1: REELS SHOWCASE (9:16 Cards Horizontal Carousel) */}
        {activeTab === 'reels' && (
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6">
              {reelSamples.map((reel) => (
                <div
                  key={reel.id}
                  className="flex-none w-[260px] sm:w-[290px] group cursor-pointer"
                  onClick={() => setActiveVideoModal(reel.title)}
                >
                  <div className="relative aspect-[9/16] rounded-2xl overflow-hidden border border-[#DCEAFB] bg-[#0B2545] transition-all duration-300 group-hover:border-[#38BDF8] group-hover:shadow-[0_16px_36px_rgba(56,189,248,0.18)] group-hover:-translate-y-1">
                    
                    {/* Gradient Background Mock Thumbnail */}
                    <div className={`w-full h-full bg-gradient-to-b ${reel.gradient} opacity-90 p-5 flex flex-col justify-between relative`}>
                      
                      {/* Top Header Badge */}
                      <div className="flex justify-between items-center z-10">
                        <span className="text-[10px] font-mono tracking-wider font-semibold text-white bg-black/30 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                          {reel.category}
                        </span>
                        <span className="text-[11px] font-mono font-medium text-white/80 flex items-center gap-1 bg-black/20 px-2 py-0.5 rounded">
                          <Eye className="w-3 h-3 text-[#38BDF8]" />
                          {reel.views}
                        </span>
                      </div>

                      {/* Center Play Icon Button */}
                      <div className="my-auto self-center w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-[#1478D4] transition-all duration-300">
                        <Play className="w-6 h-6 fill-white ml-0.5" />
                      </div>

                      {/* Bottom Footer Info */}
                      <div className="space-y-1 z-10 border-t border-white/15 pt-3">
                        <span className="text-[11px] font-mono text-[#38BDF8] font-semibold">{reel.brand}</span>
                        <h4 className="text-sm font-bold text-white leading-snug line-clamp-2">
                          {reel.title}
                        </h4>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: CAROUSELS SHOWCASE (Grid of CarouselBox Components) */}
        {activeTab === 'carousels' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {carouselPosts.map((post) => (
              <CarouselBox key={post.id} post={post} />
            ))}
          </div>
        )}

      </div>

      {/* Video Modal Mock */}
      {activeVideoModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveVideoModal(null)}
        >
          <div
            className="bg-[#0B2545] border border-[#38BDF8] p-6 rounded-2xl max-w-md w-full text-white text-center space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-full bg-[#1478D4] flex items-center justify-center mx-auto">
              <PillarMotif size={24} />
            </div>
            <h3 className="text-lg font-bold font-display">{activeVideoModal}</h3>
            <p className="text-xs text-white/70">
              Interactive Reel Preview. In production, full 9:16 high-FPS video plays with audio.
            </p>
            <button
              onClick={() => setActiveVideoModal(null)}
              className="px-6 py-2 bg-white text-[#0B2545] rounded-full text-xs font-bold hover:bg-[#38BDF8] hover:text-white transition-colors"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
