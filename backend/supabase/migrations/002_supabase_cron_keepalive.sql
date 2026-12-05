-- ODI POC - Supabase migration 002
-- Supabase Cron keep-alive (decision D-005, revised 2026-12-05).
-- No VPS, no external cron, no secrets required: the database schedules itself.
--
-- Idempotency strategy (safe to re-run):
--   1. CREATE EXTENSION IF NOT EXISTS - no-op when already enabled.
--   2. CREATE OR REPLACE FUNCTION - replaces the definition, keeps grants.
--   3. Unschedule any existing job named 'odi-supabase-keepalive' before scheduling.
--      cron.schedule() errors if the name already exists, so the explicit
--      unschedule makes this migration repeatable.
--
-- Security: the function is SECURITY DEFINER so it can INSERT into health_checks
-- even though anon clients only have SELECT. EXECUTE is revoked from PUBLIC/anon/
-- authenticated; only the cron job (running as the postgres role) can call it.
-- No service_role key is used or exposed anywhere.

-- pg_cron may need to be enabled once in Supabase Dashboard >
-- Database > Extensions if the SQL editor role cannot create extensions.
create extension if not exists pg_cron;

create or replace function public.keepalive()
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  insert into public.health_checks (
    checked_at,
    status,
    response_time_ms,
    note
  ) values (
    now(),
    'ok',
    0,
    'Supabase Cron keep-alive'
  );
end;
$$;

-- Lock the function down: only the cron job / owner may execute it.
revoke all on function public.keepalive() from public;
revoke all on function public.keepalive() from anon;
revoke all on function public.keepalive() from authenticated;

-- Remove a previous job with the same name, if any, then schedule every 48h.
-- '0 0 */2 * *' = 00:00 UTC every second day (one run per 48 hours).
do $$
declare
  existing_job_id bigint;
begin
  select jobid into existing_job_id
  from cron.job
  where jobname = 'odi-supabase-keepalive';

  if existing_job_id is not null then
    perform cron.unschedule(existing_job_id);
  end if;
end
$$;

select cron.schedule(
  'odi-supabase-keepalive',
  '0 0 */2 * *',
  $$select public.keepalive()$$
);
