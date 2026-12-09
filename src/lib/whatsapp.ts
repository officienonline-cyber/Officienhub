import { siteConfig } from "../config/site";
import type { LeadInput } from "./leadSchema";

/**
 * Build a WhatsApp click-to-chat URL, or return null if no WhatsApp number
 * has been configured in siteConfig.
 */
export function buildWhatsAppUrl(message?: string): string | null {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, "");
  if (!digits) {
    return null;
  }
  const text = (message ?? siteConfig.whatsappDefaultMessage).trim();
  if (!text) {
    return `https://wa.me/${digits}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/**
 * Build a pre-filled WhatsApp fallback URL from partial inquiry form fields.
 */
export function buildLeadFallbackWhatsAppUrl(
  details: Partial<LeadInput>
): string | null {
  const lines: string[] = ["Hi Officien Hub, I'd like to discuss a project."];

  if (details.fullName) {
    lines.push(`Name: ${details.fullName}`);
  }
  if (details.businessName) {
    lines.push(`Business: ${details.businessName}`);
  }
  if (details.industry) {
    lines.push(`Industry: ${details.industry}`);
  }
  if (details.services && details.services.length > 0) {
    lines.push(`Services: ${details.services.join(", ")}`);
  }
  if (details.monthlyBudget) {
    lines.push(`Budget: ${details.monthlyBudget}`);
  }
  if (details.packageInterest) {
    lines.push(`Plan: ${details.packageInterest}`);
  }
  if (details.projectDetails) {
    lines.push(`Details: ${details.projectDetails}`);
  }

  return buildWhatsAppUrl(lines.join("\n"));
}
