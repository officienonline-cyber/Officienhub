export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processHeading = {
  eyebrow: 'How We Work',
  title: 'From Idea to Impact. Four Simple Steps.',
  description:
    'A structured workflow designed to move quickly from discovery to compounding results.',
} as const;

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We audit your business, target audience, current bottlenecks and growth goals so every creative and system starts with context.',
  },
  {
    number: '02',
    title: 'Strategize',
    description:
      'We build a customized content, marketing and automation roadmap tailored to your positioning, channels and budget.',
  },
  {
    number: '03',
    title: 'Create & Execute',
    description:
      'Our team produces your creatives, launches campaigns and deploys automated workflows on a predictable weekly cadence.',
  },
  {
    number: '04',
    title: 'Analyze & Optimize',
    description:
      'We track performance transparently, spot new opportunities in the data and refine creative and targeting to improve results.',
  },
];
