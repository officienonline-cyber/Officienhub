import { z } from "zod";

export const INDUSTRY_OPTIONS = [
  "E-Commerce & D2C",
  "Retail & Fashion",
  "Jewellery",
  "Food & Beverage",
  "Real Estate",
  "Education",
  "Healthcare",
  "Manufacturing",
  "Professional Services",
  "Creators & Founders",
  "Other",
] as const;

export const SERVICE_OPTIONS = [
  "AI Automation",
  "AI Agents",
  "Content Creation",
  "Digital Marketing",
  "YouTube Management",
  "Personal Branding",
  "Social Media Management",
  "Other",
] as const;

export const leadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100, "Full name must be 100 characters or fewer"),
  businessName: z
    .string()
    .trim()
    .max(150, "Business name must be 150 characters or fewer")
    .optional(),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address")
    .max(254, "Email must be 254 characters or fewer"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number")
    .max(20, "Phone number must be 20 characters or fewer"),
  websiteOrInstagram: z
    .string()
    .trim()
    .max(300, "Website or handle must be 300 characters or fewer")
    .optional(),
  industry: z
    .string()
    .trim()
    .min(1, "Please select an industry")
    .max(100, "Industry must be 100 characters or fewer"),
  services: z
    .array(z.string().trim().min(1).max(100))
    .min(1, "Select at least one service"),
  packageInterest: z.string().trim().max(100).optional(),
  projectDetails: z
    .string()
    .trim()
    .max(2000, "Project details must be 2000 characters or fewer")
    .optional(),
  honeypot: z.string().max(200).optional(),
  formStartedAt: z.number().finite().nonnegative().optional(),
  sourcePage: z.string().trim().max(300).optional(),
  utm: z
    .object({
      utm_source: z.string().trim().max(150).optional(),
      utm_medium: z.string().trim().max(150).optional(),
      utm_campaign: z.string().trim().max(150).optional(),
    })
    .optional(),
  turnstileToken: z.string().trim().max(4096).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;
