export interface ResultMetric {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  description?: string;
}

// Keep empty until verified, permissioned client metrics are available.
export const resultsMetrics: ResultMetric[] = [];

export const resultsHeading = {
  title: 'AI does the legwork. People make the calls.',
  description:
    'Automation takes on the repetitive part of each job. Our team decides what is worth making and checks it before you see it.',
} as const;

export interface HandoverItem {
  /** What AI speeds up. */
  ai: string;
  /** What a person decides. */
  person: string;
}

export const handovers: HandoverItem[] = [
  { ai: 'Researches topics and gathers ideas', person: 'We pick the idea worth making' },
  { ai: 'Drafts the first version of a script', person: 'We write the hook in your voice' },
  { ai: 'Adapts one piece for several formats', person: 'We design and edit the final cut' },
  { ai: 'Replies to a new enquiry and logs it', person: 'We step in when it needs a person' },
];

export interface DifferentiatorItem {
  title: string;
  description: string;
}

export const differentiators: DifferentiatorItem[] = [
  {
    title: 'One team across content, ads and automation',
    description:
      'The people making your videos work with the people running your ads and building your follow-ups. You brief us once.',
  },
  {
    title: 'Sized to where your business is now',
    description:
      'A showroom in Rajkot and an online brand selling worldwide need different things, so we scope the work to your stage and add to it as demand grows.',
  },
];
