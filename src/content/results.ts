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
  eyebrow: 'Why Choose Us',
  title: 'Creative Thinking. Measurable Execution.',
  description:
    'We pair modern AI production workflows with human creative judgment so every campaign stays sharp, consistent and accountable.',
} as const;

export interface DifferentiatorItem {
  title: string;
  description: string;
}

export const differentiators: DifferentiatorItem[] = [
  {
    title: 'AI-powered production workflows',
    description:
      'Accelerated research, scripting, content repurposing and lead automation pipelines that eliminate manual bottlenecks.',
  },
  {
    title: 'Human-led creative strategy',
    description:
      'Every hook, visual direction and brand voice is guided by experienced strategists and editors—never generic templates.',
  },
  {
    title: 'Custom solutions for each business',
    description:
      'Whether you are a local showroom in Rajkot or a global D2C brand, scope and deliverables match your actual stage of growth.',
  },
  {
    title: 'Transparent reporting',
    description:
      'Clear monthly performance summaries covering content output, reach, campaign learnings and actionable next steps.',
  },
  {
    title: 'Scalable marketing systems',
    description:
      'Connected content, paid acquisition and CRM workflows engineered to grow cleanly as your demand increases.',
  },
];
