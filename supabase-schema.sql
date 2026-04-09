-- MailMute Waitlist Schema
-- Run this in your Supabase SQL editor

create table if not exists waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  confirmed boolean default false not null,
  confirmation_token text,
  source text,
  created_at timestamptz default now() not null
);

-- Indexes for common query patterns
create index if not exists waitlist_signups_email_idx on waitlist_signups(email);
create index if not exists waitlist_signups_confirmed_idx on waitlist_signups(confirmed);
create index if not exists waitlist_signups_created_at_idx on waitlist_signups(created_at desc);

-- Row level security — no public read/write, service role only
alter table waitlist_signups enable row level security;

-- Only service role can read/write (no public access)
-- The Next.js API uses SUPABASE_SERVICE_ROLE_KEY which bypasses RLS

-- Useful analytics queries:
-- Total signups: SELECT count(*) FROM waitlist_signups;
-- Confirmed: SELECT count(*) FROM waitlist_signups WHERE confirmed = true;
-- Today's signups: SELECT count(*) FROM waitlist_signups WHERE created_at > now() - interval '24 hours';
-- By source: SELECT source, count(*) FROM waitlist_signups GROUP BY source ORDER BY count DESC;
