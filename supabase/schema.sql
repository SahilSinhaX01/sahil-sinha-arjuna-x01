-- Portfolio contact & call request submissions table for Supabase (project: SahilSinha.x01)
-- Run once in Supabase Dashboard -> SQL Editor.

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  submission_type text not null check (submission_type in ('message', 'call_request')),
  name text not null,
  email text not null,
  message text,
  preferred_date text,
  preferred_time_ist text,
  phone_or_whatsapp text,
  topic text,
  status text not null default 'new'
);

create index if not exists idx_contact_submissions_created_at
  on public.contact_submissions (created_at desc);

alter table public.contact_submissions enable row level security;

grant usage on schema public to anon, authenticated;
grant insert on table public.contact_submissions to anon, authenticated;

-- Allow public form submissions when using the anon/publishable key; restrict reads to service_role / dashboard only.
drop policy if exists "Allow public contact inserts" on public.contact_submissions;
create policy "Allow public contact inserts"
  on public.contact_submissions
  for insert
  to anon, authenticated
  with check (
    length(trim(name)) > 0
    and length(trim(email)) > 0
  );
