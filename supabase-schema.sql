-- MailMute Waitlist Schema
-- Run this in your Supabase SQL editor

create table if not exists waitlist (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  confirmed boolean default false not null,
  confirmation_token text,
  source text,
  created_at timestamptz default now() not null
);

-- Indexes for common query patterns
create index if not exists waitlist_email_idx on waitlist(email);
create index if not exists waitlist_confirmed_idx on waitlist(confirmed);
create index if not exists waitlist_created_at_idx on waitlist(created_at desc);

-- Row level security
alter table waitlist enable row level security;

-- Only service role can read/write (no public access)
-- The Next.js API uses SUPABASE_SERVICE_ROLE_KEY which bypasses RLS

-- Useful analytics queries:
-- Total signups: SELECT count(*) FROM waitlist;
-- Confirmed: SELECT count(*) FROM waitlist WHERE confirmed = true;
-- Today's signups: SELECT count(*) FROM waitlist WHERE created_at > now() - interval '24 hours';
-- By source: SELECT source, count(*) FROM waitlist GROUP BY source ORDER BY count DESC;
