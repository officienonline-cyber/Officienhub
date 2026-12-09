export type WorkCategory =
  | 'All'
  | 'Instagram Reels'
  | 'Social Media Posts'
  | 'Carousels'
  | 'UGC & Product Ads';

export const workCategories: WorkCategory[] = [
  'All',
  'Instagram Reels',
  'Social Media Posts',
  'Carousels',
  'UGC & Product Ads',
];

export interface WorkMetric {
  label: string;
  value: string;
}

export interface WorkItem {
  id: string;
  slug: string;
  title: string;
  brand: string;
  service: string;
  platform: string;
  category: Exclude<WorkCategory, 'All'>;
  aspect: 'reel' | 'square' | 'landscape';
  shortDescription: string;
  overview: string;
  challenge: string;
  strategy: string;
  creativeExecution: string;
  results?: WorkMetric[];
  videoUrl?: string;
  instagramEmbedUrl?: string;
  posterGradient: string;
  accentColor: string;
  isPlaceholder: true;
}

export const workHeading = {
  eyebrow: 'Our Work',
  title: 'Ideas Into Content. Content Into Impact.',
  description:
    'Selected concept reels, carousels and UGC ad blueprints built to demonstrate our creative and technical standards.',
} as const;

export const portfolioItems: WorkItem[] = [
  {
    id: 'work-jewellery-reel',
    slug: 'heritage-jewellery-launch-reel',
    title: 'Festive Collection Reveal Reel',
    brand: 'Aurelia Jewels (Concept Showcase)',
    service: 'Content Creation & UGC Ads',
    platform: 'Instagram Reels',
    category: 'Instagram Reels',
    aspect: 'reel',
    shortDescription:
      'High-contrast macro product pacing paired with kinetic typography built for festive jewellery discovery.',
    overview:
      'A concept 9:16 launch reel designed to help regional jewellery brands translate in-store craftsmanship into scroll-stopping short-form video.',
    challenge:
      'Jewellery feeds often look static and indistinguishable, causing viewers to swipe past new seasonal collections within the first two seconds.',
    strategy:
      'Open on an immediate macro sparkle frame within 0.4s, layer rhythmic beat-matched transitions, and close with a direct showroom/WhatsApp inquiry prompt.',
    creativeExecution:
      '9:16 vertical edit with warm-to-lime contrast grading, clean serif-sans title cards, subtle sound design risers and save-worthy styling cues.',
    posterGradient: 'linear-gradient(155deg, #1C201C 0%, #2B331F 52%, #151815 100%)',
    accentColor: '#A3E635',
    isPlaceholder: true,
  },
  {
    id: 'work-founder-reel',
    slug: 'founder-authority-short-series',
    title: 'Founder Authority Talking-Head Series',
    brand: 'Kinetix Manufacturing (Concept Showcase)',
    service: 'Personal Branding',
    platform: 'Instagram Reels & LinkedIn',
    category: 'Instagram Reels',
    aspect: 'reel',
    shortDescription:
      'Clean studio-style talking-head framework turning B2B manufacturing expertise into bite-sized authority clips.',
    overview:
      'A repeatable vertical video format crafted for B2B founders and industrial leaders looking to build trust before sales calls.',
    challenge:
      'Founders rarely have hours to script and shoot polished videos, yet unedited phone clips fail to reflect the caliber of their business.',
    strategy:
      'Extract 30-second insights from a single 20-minute monthly founder interview and package each clip around one buyer question.',
    creativeExecution:
      'Dynamic reframing, crisp kinetic captions for sound-off viewing, visual B-roll callouts and cohesive lower-third framing.',
    posterGradient: 'linear-gradient(160deg, #181D1A 0%, #212A24 55%, #0E100E 100%)',
    accentColor: '#B4F04D',
    isPlaceholder: true,
  },
  {
    id: 'work-d2c-carousel',
    slug: 'd2c-ingredient-breakdown-carousel',
    title: 'Product Education Swipe Carousel',
    brand: 'Botanica Labs (Concept Showcase)',
    service: 'Social Media Management',
    platform: 'Instagram Carousel',
    category: 'Carousels',
    aspect: 'square',
    shortDescription:
      'Editorial 7-slide swipe deck breaking down product benefits, usage routines and common buyer objections.',
    overview:
      'A modular square carousel system engineered to drive saves, shares and profile link clicks for D2C consumer brands.',
    challenge:
      'Overly promotional product graphics fail to earn organic distribution or educate first-time buyers on why a formulation matters.',
    strategy:
      'Lead with a bold curiosity hook on Slide 1, use scannable comparison visuals across Slides 2–5, and end with a clear routine checklist.',
    creativeExecution:
      '1080×1080 modular grid typography, high-contrast callout badges, ingredient spec cards and consistent brand framing.',
    posterGradient: 'linear-gradient(140deg, #212621 0%, #2C3626 50%, #151815 100%)',
    accentColor: '#A3E635',
    isPlaceholder: true,
  },
  {
    id: 'work-ugc-product-ad',
    slug: 'd2c-problem-solution-ugc-ad',
    title: 'Problem-to-Proof UGC Video Ad',
    brand: 'BrewCraft Co. (Concept Showcase)',
    service: 'Content Creation & UGC Ads',
    platform: 'Meta Ads (Reels / Stories)',
    category: 'UGC & Product Ads',
    aspect: 'reel',
    shortDescription:
      'Native creator-led ad blueprint structured with 3 interchangeable 3-second hooks for Meta Ads testing.',
    overview:
      'A direct-response vertical ad concept built for paid social testing, combining authentic creator delivery with clean motion overlays.',
    challenge:
      'Ad fatigue hits quickly on Meta when brands run a single polished commercial without native, relatable social proof.',
    strategy:
      'Script one core body demonstration paired with three distinct opening hooks (pain point, curiosity, comparison) to isolate winning creative.',
    creativeExecution:
      '9:16 handheld creator pacing, product-in-hand demo cuts, bold retention subtitles and clear offer end-card.',
    posterGradient: 'linear-gradient(165deg, #1E241C 0%, #2E3B21 48%, #151815 100%)',
    accentColor: '#A3E635',
    isPlaceholder: true,
  },
];
