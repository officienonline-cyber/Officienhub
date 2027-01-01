export interface ClientItem {
  id: string;
  name: string;
  category: string;
  logoSvg?: string;
  logoUrl?: string;
}

// Keep empty until verified client logos & permissions are ready for display.
export const clients: ClientItem[] = [];

export const trustedByContent = {
  headline: "Brands We've Worked With",
  emptyEyebrow: 'Who We Work With',
  emptyHeadline: 'Built for ambitious businesses ready to grow.',
  industriesLabel: 'Industries we serve',
} as const;

export const industriesServed: string[] = [
  'Retail & Fashion',
  'Jewellery',
  'Food & Beverage',
  'Real Estate',
  'Education',
  'Healthcare',
  'Manufacturing',
  'E-Commerce & D2C',
  'Professional Services',
  'Creators & Founders',
];
