# ODI backend (POC)

Supabase backend for the ODI POC. Scope: versioned SQL migrations, a keep-alive job that runs **inside Supabase** via `pg_cron`, and an environment template with no real secrets.

**No VPS is required.** Supabase Cron handles keep-alive inside the database. There is no external cron, no server to maintain, and no server-side secret to store.

This is intentionally a thin layer. The app talks to Supabase directly; there is no custom API server yet.

## Layout

```
backend/
  .env.example                          template placeholders only
  README.md                             this file
  supabase/
    migrations/
      001_health_checks.sql              health_checks table + RLS
      002_supabase_cron_keepalive.sql    pg_cron extension, keepalive(), scheduled job
```

## How to enable Supabase Cron

`pg_cron` is a Supabase extension. It must be enabled once in the dashboard:

1. Open **Supabase Dashboard > Database > Extensions**.
2. Find **pg_cron** and enable it. (The migration also runs `create extension if not exists pg_cron`, but the SQL editor role may not have permission to create extensions - enabling in the dashboard is the reliable path.)
3. Confirm it worked:

   ```sql
   select extname from pg_extension where extname = 'pg_cron';
   ```

## How to apply migrations

In the Supabase SQL editor, run the files in order:

1. `supabase/migrations/001_health_checks.sql`
2. `supabase/migrations/002_supabase_cron_keepalive.sql`

Or with the Supabase CLI against a linked project:

```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

Both migrations are idempotent: `001` uses `create table if not exists` plus `drop policy if exists`; `002` uses `create extension if not exists`, `create or replace function`, and unschedules any existing `odi-supabase-keepalive` job before scheduling it again. Re-running them is safe.

## How to verify the cron job ran

Check the scheduled job:

```sql
select jobid, jobname, schedule, command
from cron.job
where jobname = 'odi-supabase-keepalive';
```

Check recent run history (successes and failures):

```sql
select jobid, runid, status, return_message, start_time
from cron.job_run_details
where jobid = (
  select jobid from cron.job where jobname = 'odi-supabase-keepalive'
)
order by start_time desc
limit 10;
```

A `succeeded` status means the job is running. The schedule `0 0 */2 * *` means 00:00 UTC every second day - one run per 48 hours.

## How to check health_checks records

```sql
select id, checked_at, status, response_time_ms, note
from public.health_checks
order by checked_at desc
limit 10;
```

Each cron run inserts one row with `status = 'ok'` and `note = 'Supabase Cron keep-alive'`. The row count over time is the keep-alive evidence that prevents a free-tier project from being paused for inactivity.

## Free plan backup limitation

Supabase Free plan does **not** provide user-managed automatic backups or point-in-time recovery. PITR is a paid feature. Do not assume the platform will restore your data for you.

## Manual weekly backup

Use the Supabase CLI to export a logical dump:

```bash
supabase db dump --linked > odi-$(date +%F).sql
gzip odi-$(date +%F).sql
```

Run this weekly, store the archive somewhere outside Supabase, and test a restore periodically. There is no automated backup job in this repository.

## Security rules

- Never commit `.env`, a `service_role` key, a real `DATABASE_URL`, or any token. The anon key is a public identifier; the service role key is a secret and must never appear in Git, the app bundle, or CI.
- No service_role key is used anywhere in the keep-alive flow. The `keepalive()` function is `SECURITY DEFINER` and its `EXECUTE` privilege is revoked from `public`, `anon`, and `authenticated`.
- `health_checks` has RLS enabled. Anonymous callers can only SELECT; no INSERT policy is granted to them.
- If the project is already paused, click **Resume project** in the dashboard before checking the cron job.

## Verification in CI

No automated test depends on live Supabase credentials. CI runs lint, typecheck, format, and unit tests only; none of them require secrets.
