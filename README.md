# Officien Hub — Agency Website & Lead Platform

Official marketing website and lead capture backend for **Officien Hub** (`officienhub.com`) — an AI-Powered Content, Marketing & Automation Agency based in Rajkot, Gujarat, India.

Built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, **Vercel Serverless Functions**, **Supabase**, and **Resend**.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS v4, React Router v6, Framer Motion, React Hook Form + Zod
- **Fonts:** Self-hosted Space Grotesk & Inter via `@fontsource`
- **Backend API:** Vercel Serverless Function (`api/lead.ts`)
- **Database:** Supabase PostgreSQL (`supabase/schema.sql`) with strict Row Level Security
- **Email Alerts:** Resend (`resend`)
- **Spam Protection:** Honeypot, minimum fill-time check, IP rate limiting, optional Cloudflare Turnstile

---

## 1. Local Setup

### Prerequisites

- Node.js 20+ and npm
- (Optional, for testing `/api/lead` locally) [Vercel CLI](https://vercel.com/docs/cli): `npm i -g vercel`

### Installation

```bash
npm install
cp .env.example .env.local
```

Fill in `.env.local` with your values (see [Environment Variables](#4-environment-variables)).

### Running Locally

- **Frontend-only dev server (Vite):**
  ```bash
  npm run dev
  ```
  > **Note:** `npm run dev` runs Vite alone and does **not** serve `/api/lead`. To test the serverless lead endpoint locally, run `vercel dev` instead.

- **Full-stack local dev (Frontend + `/api/lead`):**
  ```bash
  vercel dev
  ```

### Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```

---

## 2. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** → **New query** in the Supabase dashboard.
3. Copy the entire contents of [`supabase/schema.sql`](./supabase/schema.sql) and click **Run**.
   - This enables `pgcrypto`, creates `public.leads`, adds `leads_created_at_idx`, and enables Row Level Security with **no** `anon` or `authenticated` policies (all browser access is blocked; only the server-side `service_role` key writes to it).
4. Retrieve your credentials in **Project Settings → API**:
   - `SUPABASE_URL` → **Project URL**
   - `SUPABASE_SERVICE_ROLE_KEY` → **Project API keys → `service_role` (secret)**

> **Security Warning:** Never prefix `SUPABASE_SERVICE_ROLE_KEY` with `VITE_` or use it in `src/`. It must only exist as a server-side environment variable on Vercel / `.env.local`.

---

## 3. Resend Setup (Lead Email Notifications)

1. Sign up or log in at [resend.com](https://resend.com).
2. Go to **Domains → Add Domain** and add `officienhub.com` (or your sending subdomain like `mail.officienhub.com`).
3. Add the DNS records (SPF/DKIM) provided by Resend to your domain's DNS and wait for verification.
4. Create an API key under **API Keys** and save it as `RESEND_API_KEY`.
5. Configure:
   - `LEAD_FROM_EMAIL` — e.g. `Officien Hub <leads@officienhub.com>` (must match your verified Resend domain)
   - `LEAD_NOTIFY_EMAIL` — inbox (or comma-separated inboxes) where lead notifications should be delivered

> Lead submission succeeds (`200 { ok: true }`) as soon as the record is stored in Supabase; if Resend is unconfigured or temporarily fails, the error is logged on the server without blocking the user.

---

## 4. Environment Variables

Configure these variables in **Vercel → Project Settings → Environment Variables** (and `.env.local` locally):

| Variable | Scope | Required | Description |
| --- | --- | --- | --- |
| `VITE_SITE_URL` | Client | Yes | Canonical site URL (`https://officienhub.com`) |
| `VITE_CONTACT_EMAIL` | Client | Yes | Public contact email (`hello@officienhub.com`) |
| `VITE_WHATSAPP_NUMBER` | Client | Recommended | Digits only with country code, no `+` or spaces (e.g. `919876543210`) |
| `VITE_INSTAGRAM_URL` | Client | Recommended | Instagram profile URL |
| `VITE_LINKEDIN_URL` | Client | Optional | LinkedIn URL (omitted from UI if blank) |
| `VITE_X_URL` | Client | Optional | X / Twitter URL (omitted from UI if blank) |
| `VITE_YOUTUBE_URL` | Client | Optional | YouTube URL (omitted from UI if blank) |
| `VITE_GA_ID` | Client | Optional | Google Analytics 4 ID (`G-XXXXXXXXXX`), consent-gated |
| `VITE_META_PIXEL_ID` | Client | Optional | Meta Pixel ID, consent-gated |
| `VITE_TURNSTILE_SITE_KEY` | Client | Optional | Cloudflare Turnstile public site key |
| `SUPABASE_URL` | Server | Yes | Supabase Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server | Yes | Supabase `service_role` secret key (**never `VITE_`**) |
| `RESEND_API_KEY` | Server | Recommended | Resend API key for lead emails |
| `LEAD_FROM_EMAIL` | Server | Recommended | Verified sender (`Officien Hub <leads@officienhub.com>`) |
| `LEAD_NOTIFY_EMAIL` | Server | Recommended | Destination email for lead notifications |
| `TURNSTILE_SECRET_KEY` | Server | Optional | Cloudflare Turnstile secret key |

---

## 5. Editing Content & Site Configuration

All marketing copy, portfolio items, pricing, FAQs, and site settings live in typed TypeScript files so you never need to hunt through UI components:

- **Site config (URLs, email, WhatsApp, socials, analytics, pricing note):** [`src/config/site.ts`](./src/config/site.ts)
- **Hero, About, Contact, Final CTA, Footer & Nav copy:** [`src/content/siteCopy.ts`](./src/content/siteCopy.ts)
- **Services:** [`src/content/services.ts`](./src/content/services.ts)
- **Process Steps:** [`src/content/process.ts`](./src/content/process.ts)
- **Portfolio / Our Work:** [`src/content/portfolio.ts`](./src/content/portfolio.ts)
  - Replace the placeholder entries (`isPlaceholder: true`) with real client projects, `videoUrl` or `instagramEmbedUrl`, and verified `results`.
- **Clients & Industries:** [`src/content/clients.ts`](./src/content/clients.ts)
  - `clients` is empty by default (`[]`); once you add real client logos/names, the Trusted By section automatically switches from the Industries fallback to the Client Logo Grid.
- **Results Metrics & Differentiators:** [`src/content/results.ts`](./src/content/results.ts)
  - `resultsMetrics` is empty by default (`[]`); add verified metrics when ready to display the numeric strip.
- **Testimonials:** [`src/content/testimonials.ts`](./src/content/testimonials.ts)
  - Section stays hidden while `testimonials` is `[]` and renders automatically once real reviews are added.
- **Pricing & Add-ons:** [`src/content/pricing.ts`](./src/content/pricing.ts)
- **FAQs:** [`src/content/faqs.ts`](./src/content/faqs.ts)

---

## 6. Deploying & Connecting `officienhub.com` on Vercel

1. Push this repository to GitHub/GitLab/Bitbucket and import it into [Vercel](https://vercel.com).
2. Framework Preset is automatically detected as **Vite** (`npm run build`, output directory `dist`).
3. Add all environment variables from [Section 4](#4-environment-variables) in Vercel Project Settings.
4. Deploy and verify `vercel.json` is active (handles SPA rewrites without swallowing `/api/*` and attaches security headers).
5. Connect your custom domain:
   - Go to **Vercel → Project → Settings → Domains**.
   - Add `officienhub.com` and `www.officienhub.com` (redirect `www` to apex or vice versa).
   - Update your DNS `A` record (`76.76.21.21`) and `CNAME` (`cname.vercel-dns.com`) as instructed by Vercel.
   - Wait for SSL certificate provisioning to complete.

---

## 7. Social OG Image Note

This repository includes a branded SVG placeholder at [`public/og-image.svg`](./public/og-image.svg). Because major social platforms (WhatsApp, LinkedIn, X/Twitter, Facebook, iMessage) do **not** render `.svg` Open Graph images reliably, generate and supply a `1200x630` PNG at `public/og-image.png` before launch and ensure `<meta property="og:image">` / `<meta name="twitter:image">` point to `/og-image.png`.

---

## 8. Pre-Launch Checklist

- [ ] **Real Contact Info & Socials:** Set real `VITE_CONTACT_EMAIL`, `VITE_WHATSAPP_NUMBER`, and `VITE_INSTAGRAM_URL` (plus optional LinkedIn/X/YouTube) in Vercel env vars.
- [ ] **Portfolio & Proof Assets:** Replace all `isPlaceholder: true` items in `src/content/portfolio.ts` with real case studies/videos, and populate `clients`, `testimonials`, and `resultsMetrics` only with verified data.
- [ ] **Pricing Note Confirmation:** Review `siteConfig.pricingNote` in `src/config/site.ts` with the business owner (confirm GST, ad spend, UGC talent fees, and third-party software exclusions).
- [ ] **Legal Review:** Have `/privacy` and `/terms` reviewed for your jurisdiction and business entity details.
- [ ] **OG Image PNG:** Export a `1200x630` `public/og-image.png` (for WhatsApp/Meta/LinkedIn/X link previews; SVG placeholder is currently at `public/og-image.svg`).
- [ ] **End-to-End Lead Form Test:** Deploy (or run `vercel dev`), submit the contact form, and verify:
  - Row appears in Supabase `public.leads`
  - Notification email arrives via Resend
  - Honeypot & fast-submit protections behave as expected
  - Anonymous client reads/writes to `public.leads` are rejected by RLS
- [ ] **Analytics Consent Gating Test:** If `VITE_GA_ID` or `VITE_META_PIXEL_ID` is configured, verify in browser DevTools Network tab that GA4 / Meta Pixel scripts do **not** load before clicking Accept on the cookie banner, and **do** load after accepting.
- [ ] **Production Rate Limiting (Scale):** Note that `api/lead.ts` uses an in-memory per-instance rate limiter (`5` requests / `10` minutes / IP); swap to Upstash Redis / Vercel KV if traffic scales across many concurrent serverless instances.
