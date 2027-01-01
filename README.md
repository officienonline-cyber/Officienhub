# Officien Hub — Agency Website & Lead Platform

Official marketing website and lead capture backend for **Officien Hub** (`officienhub.com`) — an AI-Powered Content, Marketing & Automation Agency based in Rajkot, Gujarat, India.

Built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, **Vercel Serverless Functions**, **Supabase**, and **Resend**.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS v4, React Router v6, Framer Motion, React Hook Form + Zod
- **Fonts:** Self-hosted Space Grotesk & Inter via `@fontsource`
- **Backend API:** Vercel Serverless Function (`api/lead.ts`)
- **Email Alerts:** Resend (`resend`), required for lead emails
- **Database (optional):** Supabase PostgreSQL (`supabase/schema.sql`) with strict Row Level Security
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
node --test tests/lead.test.ts
```

The last command tests the lead endpoint. It replaces all network calls, so it never sends a real email. It needs Node.js 22.18 or newer.

---

## 2. Lead Emails (Required)

Every enquiry is emailed to **officien.online@gmail.com**. The address is the `DEFAULT_NOTIFY_EMAIL` constant in [`api/lead.ts`](./api/lead.ts); set `LEAD_NOTIFY_EMAIL` to send somewhere else. Emails go out through [Resend](https://resend.com).

1. Create a Resend account at [resend.com](https://resend.com). **Sign up with officien.online@gmail.com**, for the reason given below.
2. Open **API Keys**, create a key and copy it.
3. In Vercel, open **Project → Settings → Environment Variables** and add `RESEND_API_KEY` with that key.
4. Redeploy the site so the key takes effect.
5. Submit the form on the live site and check the inbox, including spam.

> **The test sender only reaches your own address.** Until you verify a domain, emails are sent from `onboarding@resend.dev`, and Resend only delivers those to the address that owns the Resend account. If the account uses a different address, the emails are rejected.

To send to any inbox and look more professional, verify your domain:

1. In Resend, open **Domains → Add Domain** and add `officienhub.com`.
2. Add the DNS records Resend shows you and wait until the domain is verified.
3. Set `LEAD_FROM_EMAIL` in Vercel, for example `Officien Hub <leads@officienhub.com>`.
4. To notify several people, set `LEAD_NOTIFY_EMAIL` to a comma-separated list.

**When the form reports success:** the visitor sees a success message only if the enquiry was emailed or saved to Supabase. If neither worked, they see an error, keep their answers and can send them by email or WhatsApp instead. Failures are recorded in the Vercel function logs without the visitor's details.

---

## 3. Supabase Setup (Optional)

Supabase keeps a searchable copy of every enquiry. The form works without it as long as email is set up. To skip it, leave both `SUPABASE_*` variables blank.

1. Create a new project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** → **New query** in the Supabase dashboard.
3. Copy the entire contents of [`supabase/schema.sql`](./supabase/schema.sql) and click **Run**.
   - This enables `pgcrypto`, creates `public.leads`, adds `leads_created_at_idx`, and enables Row Level Security with **no** `anon` or `authenticated` policies (all browser access is blocked; only the server-side `service_role` key writes to it).
4. Retrieve your credentials in **Project Settings → API**:
   - `SUPABASE_URL` → **Project URL**
   - `SUPABASE_SERVICE_ROLE_KEY` → **Project API keys → `service_role` (secret)**

> **Security Warning:** Never prefix `SUPABASE_SERVICE_ROLE_KEY` with `VITE_` or use it in `src/`. It must only exist as a server-side environment variable on Vercel / `.env.local`.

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
| `SUPABASE_URL` | Server | Optional | Supabase Project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server | Optional | Supabase `service_role` secret key (**never `VITE_`**) |
| `RESEND_API_KEY` | Server | Yes | Resend API key for lead emails |
| `LEAD_FROM_EMAIL` | Server | Optional | Verified sender. Defaults to `Officien Hub <onboarding@resend.dev>` |
| `LEAD_NOTIFY_EMAIL` | Server | Optional | Destination inbox or comma-separated inboxes. Defaults to `officien.online@gmail.com` |
| `TURNSTILE_SECRET_KEY` | Server | Optional | Cloudflare Turnstile secret key |

---

## 5. Editing Content & Site Configuration

All marketing copy, portfolio items, pricing, FAQs, and site settings live in typed TypeScript files so you never need to hunt through UI components:

- **Site config (URLs, email, WhatsApp, socials, analytics):** [`src/config/site.ts`](./src/config/site.ts)
- **Hero, About, Contact, Final CTA, Footer & Nav copy:** [`src/content/siteCopy.ts`](./src/content/siteCopy.ts)
- **Services:** [`src/content/services.ts`](./src/content/services.ts)
- **Process Steps:** [`src/content/process.ts`](./src/content/process.ts)
- **Portfolio / Our Work:** [`src/content/portfolio.ts`](./src/content/portfolio.ts)
  - Replace the placeholder entries (`isPlaceholder: true`) with real client projects, `videoUrl` or `instagramEmbedUrl`, and verified `results`.
- **Clients & Industries:** [`src/content/clients.ts`](./src/content/clients.ts)
  - `clients` is empty by default (`[]`); once you add real client logos/names, the Trusted By section automatically switches from the Industries fallback to the Client Logo Grid.
- **Why us and results metrics:** [`src/content/results.ts`](./src/content/results.ts)
  - `resultsMetrics` is empty by default (`[]`); add verified metrics when ready to display the numeric strip.
- **Testimonials:** [`src/content/testimonials.ts`](./src/content/testimonials.ts)
  - While `testimonials` is `[]` the section shows our working commitments. Add one real review, following the steps in that file, and the review display replaces them. Never publish invented reviews.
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
- [ ] **Legal Review:** Have `/privacy` and `/terms` reviewed for your jurisdiction and business entity details.
- [ ] **OG Image PNG:** Export a `1200x630` `public/og-image.png` (for WhatsApp/Meta/LinkedIn/X link previews; SVG placeholder is currently at `public/og-image.svg`).
- [ ] **End-to-End Lead Form Test:** Deploy (or run `vercel dev`), submit the contact form, and verify:
  - The enquiry arrives at officien.online@gmail.com
  - If Supabase is set up, a row appears in `public.leads`
  - Honeypot & fast-submit protections behave as expected
  - If Supabase is set up, anonymous client reads/writes to `public.leads` are rejected by RLS
- [ ] **Analytics Consent Gating Test:** If `VITE_GA_ID` or `VITE_META_PIXEL_ID` is configured, verify in browser DevTools Network tab that GA4 / Meta Pixel scripts do **not** load before clicking Accept on the cookie banner, and **do** load after accepting.
- [ ] **Production Rate Limiting (Scale):** Note that `api/lead.ts` uses an in-memory per-instance rate limiter (`5` requests / `10` minutes / IP); swap to Upstash Redis / Vercel KV if traffic scales across many concurrent serverless instances.
