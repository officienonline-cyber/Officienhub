export type ServiceIconName =
  | 'Workflow'
  | 'Bot'
  | 'Clapperboard'
  | 'TrendingUp'
  | 'MonitorPlay'
  | 'UserCheck'
  | 'Share2';

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
  icon: ServiceIconName;
  /** Light colour behind this service's drawing. */
  tint: string;
  /** Must match an entry in SERVICE_OPTIONS (src/lib/leadSchema.ts). */
  inquiryServiceValue: string;
}

export const servicesHeading = {
  title: 'Everything your brand needs, from one team.',
  description:
    'Pick one service or combine several. Each one comes with a clear scope and a quote made for you.',
} as const;

export const services: ServiceItem[] = [
  {
    id: 'ai-automation',
    title: 'AI Automation',
    summary:
      'Capture every enquiry, reply on WhatsApp and keep your records updated without the manual work.',
    deliverables: [
      'Lead capture and qualification',
      'WhatsApp replies and follow-ups',
      'CRM and spreadsheet updates',
      'Alerts when a person needs to step in',
    ],
    icon: 'Workflow',
    tint: '#CFE5FF',
    inquiryServiceValue: 'AI Automation',
  },
  {
    id: 'ai-agents',
    title: 'AI Agents',
    summary:
      'Assistants trained on your business that answer questions, take bookings and hand over to your team.',
    deliverables: [
      'Customer support and sales agents',
      'Booking and reservation agents',
      'Answers drawn from your own information',
      'Human handover and conversation review',
    ],
    icon: 'Bot',
    tint: '#DED7FF',
    inquiryServiceValue: 'AI Agents',
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    summary:
      'Reels, product videos, carousels and ad creatives planned, edited and ready to publish.',
    deliverables: [
      'Short-form Reels and Shorts',
      'Product and UGC-style videos',
      'Carousels and campaign graphics',
      'Scripts, hooks and captions',
    ],
    icon: 'Clapperboard',
    tint: '#FFD8C6',
    inquiryServiceValue: 'Content Creation',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    summary:
      'Meta Ads campaigns with tested creatives, clear targeting and reports you can act on.',
    deliverables: [
      'Campaign planning and setup',
      'Audience research and retargeting',
      'Creative testing',
      'Budget tracking and monthly reporting',
    ],
    icon: 'TrendingUp',
    tint: '#FFEDB0',
    inquiryServiceValue: 'Digital Marketing',
  },
  {
    id: 'youtube',
    title: 'YouTube Management',
    summary:
      'We run the channel around your recordings: topics, scripts, editing, thumbnails and publishing.',
    deliverables: [
      'Topic research and scripting',
      'Long-form and Shorts editing',
      'Thumbnails, titles and descriptions',
      'Publishing and channel reporting',
    ],
    icon: 'MonitorPlay',
    tint: '#FFD3DC',
    inquiryServiceValue: 'YouTube Management',
  },
  {
    id: 'founder-branding',
    title: 'Founder Personal Branding',
    summary:
      'Turn what you know into a steady presence on LinkedIn, Instagram and YouTube, in your own voice.',
    deliverables: [
      'Positioning and core topics',
      'Monthly interview for content',
      'Founder videos and written posts',
      'Profile design and publishing',
    ],
    icon: 'UserCheck',
    tint: '#CDEFE0',
    inquiryServiceValue: 'Personal Branding',
  },
  {
    id: 'social-media',
    title: 'Social Media Management',
    summary:
      'A planned, consistent feed with posts designed, scheduled and reported on every month.',
    deliverables: [
      'Monthly content calendar',
      'Post design and captions',
      'Scheduled publishing',
      'Monthly performance summary',
    ],
    icon: 'Share2',
    tint: '#BFE6F2',
    inquiryServiceValue: 'Social Media Management',
  },
];
