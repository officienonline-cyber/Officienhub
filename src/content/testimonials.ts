export interface TestimonialItem {
  id: string;
  name: string;
  business: string;
  role?: string;
  service: string;
  review: string;
  avatarUrl?: string;
}

export const testimonialsHeading = {
  eyebrow: 'Client Stories',
  title: 'What Our Clients Say',
  description: 'Real feedback from partners we work with.',
} as const;

// Keep empty until verified client reviews with permission are ready.
export const testimonials: TestimonialItem[] = [];
