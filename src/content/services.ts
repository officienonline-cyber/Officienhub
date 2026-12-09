export type ServiceIconName =
  | 'Share2'
  | 'Clapperboard'
  | 'Bot'
  | 'TrendingUp'
  | 'UserCheck'
  | 'Globe';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  icon: ServiceIconName;
  inquiryServiceValue: string;
}

export const servicesHeading = {
  eyebrow: 'What We Do',
  title: 'Everything Your Brand Needs to Grow.',
  description:
    'Integrated creative, marketing and automation systems tailored for ambitious local and global brands.',
} as const;

export const services: ServiceItem[] = [
  {
    id: 'social-media-management',
    number: '01',
    title: 'Social Media Management',
    summary:
      'Consistent brand presence powered by structured content calendars, publishing, account management, strategy and clear performance reporting.',
    deliverables: [
      'Monthly content calendars & creative direction',
      'Scheduled publishing & daily account management',
      'Audience engagement & channel strategy',
      'Monthly performance reporting & next-step insights',
    ],
    icon: 'Share2',
    inquiryServiceValue: 'Social Media Management',
  },
  {
    id: 'content-creation-ugc-ads',
    number: '02',
    title: 'Content Creation & UGC Ads',
    summary:
      'Scroll-stopping reels, short-form videos, product showcases, carousels and creative ad assets engineered for retention and conversion.',
    deliverables: [
      'Short-form Reels & YouTube Shorts editing',
      'Product videos & studio-style visual hooks',
      'Educational & storytelling graphic carousels',
      'UGC-style ad creatives built for paid campaigns',
    ],
    icon: 'Clapperboard',
    inquiryServiceValue: 'Video Editing & Content Creation',
  },
  {
    id: 'ai-automation',
    number: '03',
    title: 'AI Automation',
    summary:
      'Practical automation systems that capture leads instantly, route WhatsApp conversations, sync your CRM and eliminate repetitive manual work.',
    deliverables: [
      'Automated lead capture & qualification flows',
      'WhatsApp inquiry & follow-up workflows',
      'CRM integration & pipeline notifications',
      'Repetitive content & ops task automation',
    ],
    icon: 'Bot',
    inquiryServiceValue: 'AI Automation',
  },
  {
    id: 'performance-marketing',
    number: '04',
    title: 'Performance Marketing',
    summary:
      'Data-backed Meta Ads campaigns combining sharp creative testing, structured audience targeting and ongoing conversion optimization.',
    deliverables: [
      'Meta Ads campaign architecture & setup',
      'Audience research, lookalikes & retargeting',
      'Creative split-testing & funnel alignment',
      'Ongoing budget & conversion optimization',
    ],
    icon: 'TrendingUp',
    inquiryServiceValue: 'Meta Ads',
  },
  {
    id: 'personal-branding',
    number: '05',
    title: 'Personal Branding',
    summary:
      'Executive positioning, founder-led content strategy and a credible online presence that turns expertise into inbound trust and opportunities.',
    deliverables: [
      'Founder positioning & messaging pillars',
      'LinkedIn & short-form video content strategy',
      'Profile optimization & visual consistency',
      'Consistent thought-leadership publishing',
    ],
    icon: 'UserCheck',
    inquiryServiceValue: 'Personal Branding',
  },
  {
    id: 'website-seo',
    number: '06',
    title: 'Website & SEO',
    summary:
      'Fast, conversion-focused landing pages and business websites paired with foundational SEO strategy to strengthen your digital presence.',
    deliverables: [
      'High-converting landing pages & lead funnels',
      'Modern responsive business websites',
      'On-page SEO structure & metadata strategy',
      'Analytics, speed & mobile experience polish',
    ],
    icon: 'Globe',
    inquiryServiceValue: 'Website Development',
  },
];
