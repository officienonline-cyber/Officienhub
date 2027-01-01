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
  title: 'What clients say about working with us.',
  description: 'Published with permission, in their own words.',
} as const;

/**
 * Real client reviews. While this list is empty the section shows the working
 * commitments below instead. Add one review and the review display takes over.
 *
 * To add a review:
 *  1. Get the client's written permission to publish their words, name and business.
 *  2. Copy their words exactly. Do not rewrite, combine or invent reviews.
 *  3. Add an entry to the list, replacing each description in <angle brackets>:
 *
 *     {
 *       id: '<short-unique-id>',
 *       name: '<client name>',
 *       business: '<business name>',
 *       role: '<job title, optional>',
 *       service: '<service we delivered>',
 *       review: '<their exact words, without quotation marks>',
 *       avatarUrl: '<optional, e.g. /reviews/file.jpg stored in public/reviews>',
 *     },
 */
export const testimonials: TestimonialItem[] = [];

export interface CommitmentItem {
  id: string;
  title: string;
  detail: string;
}

export const commitmentsHeading = {
  title: 'Our commitments to you.',
  description: 'What you can hold us to when we work together.',
} as const;

// These are our own promises, not client reviews. Each one repeats a fact from
// faqs.ts or siteCopy.ts, so change both places together.
export const commitments: CommitmentItem[] = [
  {
    id: 'ownership',
    title: 'You own the final work.',
    detail:
      'Approved designs, videos, copy and workflows are yours once the invoice for them is settled.',
  },
  {
    id: 'revisions',
    title: 'Two revision rounds, included.',
    detail: 'Every deliverable comes with two structured rounds of changes.',
  },
  {
    id: 'ad-budget',
    title: 'Your ad budget stays in your account.',
    detail:
      'You pay Meta directly from your own ad account, so you see every rupee spent.',
  },
  {
    id: 'onboarding',
    title: 'Onboarding in 3 to 5 business days.',
    detail: 'Counted from your discovery call and the handover of your brand files.',
  },
  {
    id: 'reporting',
    title: 'A report every month.',
    detail: 'A plain summary of what we published and how it performed.',
  },
];
