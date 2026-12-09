-- ============================================================================
-- Officien Hub — Supabase Database Schema
-- ============================================================================
-- How to apply:
--   1. Open your Supabase project dashboard.
--   2. Navigate to "SQL Editor" in the left sidebar and click "New query".
--   3. Paste the contents of this file and click "Run".
--
-- Security model:
--   - Row Level Security (RLS) is enabled on `public.leads`.
--   - Intentionally NO policies are created for `anon` or `authenticated` roles,
--     blocking all direct client/browser reads and writes.
--   - Inserts are performed exclusively server-side by `/api/lead` using
--     `SUPABASE_SERVICE_ROLE_KEY`, which bypasses RLS.
-- ============================================================================

create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  business_name text check (business_name is null or char_length(business_name) <= 150),
  email text not null check (char_length(email) <= 254),
  phone text not null check (char_length(phone) between 7 and 20),
  website_or_instagram text check (website_or_instagram is null or char_length(website_or_instagram) <= 300),
  industry text not null check (char_length(industry) <= 100),
  services text[] not null check (cardinality(services) >= 1),
  monthly_budget text not null check (char_length(monthly_budget) <= 100),
  package_interest text check (package_interest is null or char_length(package_interest) <= 100),
  project_details text check (project_details is null or char_length(project_details) <= 2000),
  source_page text check (source_page is null or char_length(source_page) <= 300),
  utm jsonb,
  status text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'archived'))
);

alter table public.leads enable row level security;

create index if not exists leads_created_at_idx
  on public.leads (created_at desc);
