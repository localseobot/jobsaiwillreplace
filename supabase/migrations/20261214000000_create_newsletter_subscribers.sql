-- Newsletter signups from the footer form (app/api/newsletter/route.ts).
-- Run once in the Supabase SQL editor (or with `supabase db push`).

create table if not exists public.newsletter_subscribers (
  id bigint generated always as identity primary key,
  email text not null unique check (email = lower(email)),
  created_at timestamptz not null default now()
);

-- Only the server (service role key) writes to this table, and the service
-- role bypasses RLS. Enabling RLS with no policies blocks the public anon key
-- from reading or writing subscriber emails.
alter table public.newsletter_subscribers enable row level security;
