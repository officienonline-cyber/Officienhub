export interface CarouselSlide {
  id: string;
  slideNumber: number;
  headline: string;
  subtext: string;
  bgGradient: string;
  accentColor: string;
  badge?: string;
}

export interface CarouselPost {
  id: string;
  title: string;
  category: string;
  brand: string;
  slides: CarouselSlide[];
}

export interface ReelSample {
  id: string;
  title: string;
  brand: string;
  views: string;
  duration: string;
  gradient: string;
  category: string;
}

export const carouselPosts: CarouselPost[] = [
  {
    id: "carousel-1",
    title: "5 D2C Hook Formulas That Quadrupled CTR",
    category: "E-Commerce Strategy",
    brand: "GlowAura Botanicals",
    slides: [
      {
        id: "c1-s1",
        slideNumber: 1,
        headline: "5 D2C Hook Formulas",
        subtext: "That generated 4.2x higher click-through rates in Q2.",
        bgGradient: "from-[#0B2545] to-[#1478D4]",
        accentColor: "#38BDF8",
        badge: "SLIDE 1/4 — THE HOOK",
      },
      {
        id: "c1-s2",
        slideNumber: 2,
        headline: "1. The 'Stop Doing This' Pattern",
        subtext: "Call out common buyer mistakes in the first 0.5 seconds.",
        bgGradient: "from-[#0B2545] via-[#1478D4] to-[#0B2545]",
        accentColor: "#38BDF8",
        badge: "SLIDE 2/4 — RULE #1",
      },
      {
        id: "c1-s3",
        slideNumber: 3,
        headline: "2. The Split-Screen Comparison",
        subtext: "Before vs After visual contrast drives instant curiosity.",
        bgGradient: "from-[#1478D4] to-[#0B2545]",
        accentColor: "#FFFFFF",
        badge: "SLIDE 3/4 — VISUAL PROOF",
      },
      {
        id: "c1-s4",
        slideNumber: 4,
        headline: "Save this for your next campaign launch!",
        subtext: "Link in bio for full D2C growth blueprint breakdown.",
        bgGradient: "from-[#38BDF8] via-[#1478D4] to-[#0B2545]",
        accentColor: "#FFFFFF",
        badge: "SLIDE 4/4 — CALL TO ACTION",
      },
    ],
  },
  {
    id: "carousel-2",
    title: "How We Scaled Organic Reach to 1.2M",
    category: "Brand Growth",
    brand: "Kuro Skincare",
    slides: [
      {
        id: "c2-s1",
        slideNumber: 1,
        headline: "From Zero to 1.2M Monthly Reach",
        subtext: "Our 3-pillar content framework for direct-to-consumer brands.",
        bgGradient: "from-[#0F172A] to-[#1E3A8A]",
        accentColor: "#38BDF8",
        badge: "CASE STUDY",
      },
      {
        id: "c2-s2",
        slideNumber: 2,
        headline: "Pillar A: Education-First Reels",
        subtext: "Explain ingredients and problem-solving mechanisms directly.",
        bgGradient: "from-[#1E3A8A] to-[#0F172A]",
        accentColor: "#60A5FA",
        badge: "PILLAR 1",
      },
      {
        id: "c2-s3",
        slideNumber: 3,
        headline: "Pillar B: Raw Creator Testimonials",
        subtext: "Unfiltered reaction clips converting cold traffic.",
        bgGradient: "from-[#0F172A] to-[#3B82F6]",
        accentColor: "#93C5FD",
        badge: "PILLAR 2",
      },
      {
        id: "c2-s4",
        slideNumber: 4,
        headline: "Ready to scale your brand's organic traffic?",
        subtext: "Book a free audit call with Officien Hub today.",
        bgGradient: "from-[#1D4ED8] to-[#0B2545]",
        accentColor: "#FFFFFF",
        badge: "GET STARTED",
      },
    ],
  },
  {
    id: "carousel-3",
    title: "UGC Ad Script Breakdown: 85% Retention",
    category: "UGC & Ads",
    brand: "UrbanFit Activewear",
    slides: [
      {
        id: "c3-s1",
        slideNumber: 1,
        headline: "The 15-Sec UGC Script Structure",
        subtext: "Hook, Problem, Solution, Social Proof, CTA.",
        bgGradient: "from-[#0B2545] to-[#0284C7]",
        accentColor: "#38BDF8",
        badge: "UGC BLUEPRINT",
      },
      {
        id: "c3-s2",
        slideNumber: 2,
        headline: "Sec 0-3: The Visual Disruptor",
        subtext: "Show problem in real life setting before speaking a word.",
        bgGradient: "from-[#0284C7] to-[#0B2545]",
        accentColor: "#BAE6FD",
        badge: "SEC 0-3",
      },
      {
        id: "c3-s3",
        slideNumber: 3,
        headline: "Sec 4-10: Value & Feature Tease",
        subtext: "Fast cuts highlighting key benefits in everyday use.",
        bgGradient: "from-[#0B2545] to-[#1D4ED8]",
        accentColor: "#38BDF8",
        badge: "SEC 4-10",
      },
      {
        id: "c3-s4",
        slideNumber: 4,
        headline: "Need 10+ High-Converting UGC Ads/Month?",
        subtext: "We pair your brand with top-tier creators effortlessly.",
        bgGradient: "from-[#1478D4] to-[#0B2545]",
        accentColor: "#FFFFFF",
        badge: "WORK WITH US",
      },
    ],
  },
];

export const reelSamples: ReelSample[] = [
  {
    id: "reel-1",
    title: "Unboxing & Aesthetic Routine Reel",
    brand: "Velvet Home",
    views: "245K Views",
    duration: "0:24",
    gradient: "from-[#0B2545] via-[#1478D4] to-[#38BDF8]",
    category: "Lifestyle D2C",
  },
  {
    id: "reel-2",
    title: "High-Paced Product Feature Breakdown",
    brand: "NutriPulse",
    views: "512K Views",
    duration: "0:18",
    gradient: "from-[#1E3A8A] via-[#0284C7] to-[#0B2545]",
    category: "Health & Nutrition",
  },
  {
    id: "reel-3",
    title: "Behind-the-Scenes Founder Story",
    brand: "Artisan Leather Co",
    views: "189K Views",
    duration: "0:35",
    gradient: "from-[#0F172A] via-[#1D4ED8] to-[#38BDF8]",
    category: "Fashion Brand",
  },
  {
    id: "reel-4",
    title: "Creator Reaction & UGC Ad",
    brand: "Aura Glow Cosmetics",
    views: "890K Views",
    duration: "0:22",
    gradient: "from-[#0B2545] via-[#38BDF8] to-[#1478D4]",
    category: "Beauty & Personal Care",
  },
];
