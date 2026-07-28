export interface WorkflowStep {
  id: string;
  order: number;
  day: string;
  title: string;
  description: string;
  detail: string;
}

export const workflowSteps: WorkflowStep[] = [
  {
    id: "step-plan",
    order: 1,
    day: "Monday",
    title: "Plan",
    description: "Data-backed content calendar built with AI strategy tools & trend insights.",
    detail: "Topic ideation, scriptwriting, hook testing, and visual moodboard sign-off.",
  },
  {
    id: "step-create",
    order: 2,
    day: "Tue–Wed",
    title: "Create",
    description: "High-production video shooting, graphic design, motion graphics & UGC editing.",
    detail: "Batch editing Reels, carousel slide formatting, and copy finalization.",
  },
  {
    id: "step-engage",
    order: 3,
    day: "Thursday",
    title: "Engage",
    description: "Active community outreach, comment replies, and DM interaction setup.",
    detail: "Audience nurturing, influencer connection, and hashtag optimization.",
  },
  {
    id: "step-report",
    order: 4,
    day: "Friday",
    title: "Report",
    description: "Weekly analytics dashboard review, reach metrics, and iterative tuning.",
    detail: "Clear KPI tracking, conversion attribution, and next week action items.",
  },
];
