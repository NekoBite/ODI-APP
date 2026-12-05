-- ODI POC - Supabase migration 001
-- Creates the minimal table used by the VPS keep-alive job (decision D-005).
-- The table is intentionally tiny: the probe only needs a real database query.
-- Safe to re-run: CREATE IF NOT EXISTS + idempotent policy statements.

create table if not exists public.health_checks (
  id uuid primary key default gen_random_uuid(),
  checked_at timestamptz not null default now(),
  status text not null,
  response_time_ms integer,
  note text
);

alter table public.health_checks enable row level security;

-- The keep-alive script uses only the public anon key (never service_role).
-- Allow anon to SELECT so a probe is a real read against the table.
-- No INSERT policy is granted: writes are intentional, admin-only operations.
drop policy if exists "allow public read health_checks" on public.health_checks;

create policy "allow public read health_checks"
  on public.health_checks
  for select
  to anon, authenticated
  using (true);
