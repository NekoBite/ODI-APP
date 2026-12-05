-- ODI POC - Supabase migration 001
-- Creates the minimal table used by the Supabase Cron keep-alive job (decision D-005).
-- Each cron run inserts one row; the table is intentionally tiny.
-- Safe to re-run: CREATE IF NOT EXISTS + idempotent policy statements.

create table if not exists public.health_checks (
  id uuid primary key default gen_random_uuid(),
  checked_at timestamptz not null default now(),
  status text not null,
  response_time_ms integer,
  note text
);

alter table public.health_checks enable row level security;

-- Clients may SELECT health_checks to verify keep-alive rows exist.
-- No INSERT policy is granted: only the SECURITY DEFINER keepalive() function
-- (defined in migration 002) writes, and no service_role key is used.
drop policy if exists "allow public read health_checks" on public.health_checks;

create policy "allow public read health_checks"
  on public.health_checks
  for select
  to anon, authenticated
  using (true);
