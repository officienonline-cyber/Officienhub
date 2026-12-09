import type { VercelRequest, VercelResponse } from "@vercel/node";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { leadSchema, type LeadInput } from "../src/lib/leadSchema";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_FORM_FILL_MS = 3000;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

// NOTE: In-memory rate limiting only persists per warm serverless instance.
// For multi-instance scale, replace this Map with a distributed KV/Redis store
// such as Upstash Redis or Vercel KV.
const rateLimitStore = new Map<string, RateLimitEntry>();

const GENERIC_SERVER_ERROR =
  "Unable to submit right now. Please try again or reach us on WhatsApp.";

function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim().length > 0) {
    return forwarded.split(",")[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0].split(",")[0].trim();
  }

  const realIp = req.headers["x-real-ip"];
  if (typeof realIp === "string" && realIp.trim().length > 0) {
    return realIp.trim();
  }

  return "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  // Prune expired buckets opportunistically to keep memory bounded.
  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) {
        rateLimitStore.delete(key);
      }
    }
  }

  const existing = rateLimitStore.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  existing.count += 1;
  return false;
}

function parseJsonBody(req: VercelRequest): Record<string, unknown> | null {
  try {
    const raw = req.body;
    if (raw === undefined || raw === null) {
      return null;
    }
    if (typeof raw === "string") {
      if (!raw.trim()) return null;
      const parsed: unknown = JSON.parse(raw);
      return isPlainObject(parsed) ? parsed : null;
    }
    if (Buffer.isBuffer(raw)) {
      const text = raw.toString("utf8").trim();
      if (!text) return null;
      const parsed: unknown = JSON.parse(text);
      return isPlainObject(parsed) ? parsed : null;
    }
    return isPlainObject(raw) ? raw : null;
  } catch {
    return null;
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function verifyTurnstile(
  secret: string,
  token: string,
  remoteIp: string
): Promise<boolean> {
  try {
    const params = new URLSearchParams({
      secret,
      response: token,
    });
    if (remoteIp !== "unknown") {
      params.set("remoteip", remoteIp);
    }

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      }
    );

    if (!response.ok) {
      console.warn(
        "[api/lead] Turnstile siteverify HTTP error:",
        response.status
      );
      return false;
    }

    const data = (await response.json()) as { success?: boolean };
    return data.success === true;
  } catch (err) {
    console.warn("[api/lead] Turnstile verification request failed:", err);
    return false;
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatUtmSummary(utm: LeadInput["utm"]): string {
  if (!utm) return "None";
  const parts = Object.entries(utm)
    .filter(([, v]) => typeof v === "string" && v.trim().length > 0)
    .map(([k, v]) => `${k}=${v}`);
  return parts.length > 0 ? parts.join(", ") : "None";
}

async function sendLeadNotificationEmail(lead: LeadInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.LEAD_FROM_EMAIL;
  const notifyEmail = process.env.LEAD_NOTIFY_EMAIL;

  if (!apiKey || !fromEmail || !notifyEmail) {
    return;
  }

  try {
    const resend = new Resend(apiKey);
    const servicesText = lead.services.join(", ");
    const utmSummary = formatUtmSummary(lead.utm);
    const subjectBusiness = lead.businessName?.trim()
      ? ` (${lead.businessName.trim()})`
      : "";

    const text = [
      `New Officien Hub Lead`,
      ``,
      `Name: ${lead.fullName}`,
      `Business: ${lead.businessName || "—"}`,
      `Email: ${lead.email}`,
      `Phone / WhatsApp: ${lead.phone}`,
      `Website / Instagram: ${lead.websiteOrInstagram || "—"}`,
      `Industry: ${lead.industry}`,
      `Services: ${servicesText}`,
      `Monthly Budget: ${lead.monthlyBudget}`,
      `Package Interest: ${lead.packageInterest || "—"}`,
      `Project Details: ${lead.projectDetails || "—"}`,
      `Source Page: ${lead.sourcePage || "—"}`,
      `UTM: ${utmSummary}`,
    ].join("\n");

    const rows: Array<[string, string]> = [
      ["Name", lead.fullName],
      ["Business", lead.businessName || "—"],
      ["Email", lead.email],
      ["Phone / WhatsApp", lead.phone],
      ["Website / Instagram", lead.websiteOrInstagram || "—"],
      ["Industry", lead.industry],
      ["Services", servicesText],
      ["Monthly Budget", lead.monthlyBudget],
      ["Package Interest", lead.packageInterest || "—"],
      ["Project Details", lead.projectDetails || "—"],
      ["Source Page", lead.sourcePage || "—"],
      ["UTM", utmSummary],
    ];

    const htmlRows = rows
      .map(
        ([label, val]) =>
          `<tr>
            <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#111827;width:180px;vertical-align:top;">${escapeHtml(label)}</td>
            <td style="padding:8px 12px;border-bottom:1px solid #e5e7eb;color:#374151;white-space:pre-wrap;">${escapeHtml(val)}</td>
          </tr>`
      )
      .join("");

    const html = `
      <div style="font-family:Inter,system-ui,-apple-system,sans-serif;max-width:640px;margin:0 auto;padding:24px;background:#ffffff;color:#111827;">
        <h2 style="margin:0 0 16px;font-size:20px;">New Project Inquiry — Officien Hub</h2>
        <table style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;border-radius:8px;">
          <tbody>${htmlRows}</tbody>
        </table>
      </div>
    `;

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: notifyEmail.split(",").map((addr) => addr.trim()).filter(Boolean),
      replyTo: lead.email,
      subject: `New Lead: ${lead.fullName}${subjectBusiness}`,
      text,
      html,
    });

    if (error) {
      console.error("[api/lead] Resend email error:", error.message);
    }
  } catch (err) {
    console.error("[api/lead] Failed to send Resend notification:", err);
  }
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
): Promise<void> {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ ok: false, error: "Method not allowed" });
    return;
  }

  const clientIp = getClientIp(req);
  const now = Date.now();

  if (isRateLimited(clientIp, now)) {
    res.status(429).json({
      ok: false,
      error: "Too many submissions. Please wait a few minutes and try again.",
    });
    return;
  }

  const body = parseJsonBody(req);
  if (!body) {
    res.status(400).json({ ok: false, error: "Invalid request payload." });
    return;
  }

  // Honeypot trap: bots filling the hidden field receive a silent 200 without storing or emailing.
  if (typeof body.honeypot === "string" && body.honeypot.trim().length > 0) {
    res.status(200).json({ ok: true });
    return;
  }

  // Minimum form fill time check to deter automated instant submissions.
  if (
    typeof body.formStartedAt === "number" &&
    Number.isFinite(body.formStartedAt) &&
    now - body.formStartedAt < MIN_FORM_FILL_MS
  ) {
    res.status(400).json({
      ok: false,
      error: "Please take a moment to review your inquiry before submitting.",
    });
    return;
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: "Please check the form fields and try again.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const lead = parsed.data;

  // Optional Cloudflare Turnstile verification when server secret is configured.
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token = lead.turnstileToken?.trim();
    if (!token) {
      res.status(400).json({
        ok: false,
        error: "Please complete the verification check and try again.",
      });
      return;
    }

    const verified = await verifyTurnstile(turnstileSecret, token, clientIp);
    if (!verified) {
      res.status(400).json({
        ok: false,
        error: "Verification failed. Please refresh and try again.",
      });
      return;
    }
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    console.error("[api/lead] Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
    res.status(500).json({ ok: false, error: GENERIC_SERVER_ERROR });
    return;
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });

    const utmPayload =
      lead.utm &&
      Object.values(lead.utm).some(
        (v) => typeof v === "string" && v.trim().length > 0
      )
        ? lead.utm
        : null;

    const { error: insertError } = await supabase.from("leads").insert({
      full_name: lead.fullName.trim(),
      business_name: lead.businessName?.trim() || null,
      email: lead.email.trim(),
      phone: lead.phone.trim(),
      website_or_instagram: lead.websiteOrInstagram?.trim() || null,
      industry: lead.industry.trim(),
      services: lead.services,
      monthly_budget: lead.monthlyBudget.trim(),
      package_interest: lead.packageInterest?.trim() || null,
      project_details: lead.projectDetails?.trim() || null,
      source_page: lead.sourcePage?.trim() || null,
      utm: utmPayload,
    });

    if (insertError) {
      console.error(
        "[api/lead] Supabase insert error:",
        insertError.code ?? insertError.message
      );
      res.status(500).json({ ok: false, error: GENERIC_SERVER_ERROR });
      return;
    }
  } catch (err) {
    console.error("[api/lead] Unexpected database error:", err);
    res.status(500).json({ ok: false, error: GENERIC_SERVER_ERROR });
    return;
  }

  // Email notification is best-effort and must never fail the lead submission response.
  await sendLeadNotificationEmail(lead);

  res.status(200).json({ ok: true });
}
