# Supabase handoff - ODI POC

For: Heidi (OH)
Scope: enable Supabase Cron keep-alive, verify it runs, and take a weekly manual backup.

**No VPS is required.** The keep-alive job runs inside Supabase using `pg_cron`. You do not need a server, a Telegram bot, a server `.env`, system cron, logrotate, or a `pg_dump` script. WorkBuddy does not hold any production credentials.

---

## 1. What to do in Supabase Dashboard

1. Open the ODI Supabase project.
2. Go to **Database > Extensions** and enable **pg_cron**.
   - Migration 002 also runs `create extension if not exists pg_cron`, but the SQL editor role may not have permission to create extensions. Enabling it here first is the reliable path.
3. Go to **SQL Editor** to run the two migrations below.
4. If the project is paused, click **Resume project** first, then continue.

---

## 2. Which migrations to run

Run them in the SQL Editor **in this order**:

1. `backend/supabase/migrations/001_health_checks.sql`
   - Creates `public.health_checks` (id, checked_at, status, response_time_ms, note), enables RLS, and grants SELECT to anon/authenticated.
2. `backend/supabase/migrations/002_supabase_cron_keepalive.sql`
   - Enables `pg_cron`.
   - Creates `SECURITY DEFINER` function `public.keepalive()` that inserts one row: `checked_at = now()`, `status = 'ok'`, `response_time_ms = 0`, `note = 'Supabase Cron keep-alive'`.
   - Revokes EXECUTE from `public`, `anon`, and `authenticated`.
   - Schedules job `odi-supabase-keepalive` with `0 0 */2 * *` (00:00 UTC every second day = every 48 hours).

Alternative with the Supabase CLI, from the repo root:

```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

**Both migrations are idempotent** and safe to re-run:

- `001`: `create table if not exists` + `drop policy if exists` before creating the policy.
- `002`: `create extension if not exists`, `create or replace function`, and it unschedules any existing job named `odi-supabase-keepalive` before scheduling it again.

Re-running does not create duplicate jobs or duplicate rows beyond the normal 48-hour insert.

---

## 3. How to enable and verify Supabase Cron

Confirm the extension is enabled:

```sql
select extname from pg_extension where extname = 'pg_cron';
```

Confirm the job exists:

```sql
select jobid, jobname, schedule, command
from cron.job
where jobname = 'odi-supabase-keepalive';
```

Expected: one row, schedule `0 0 */2 * *`, command `select public.keepalive()`.

Confirm the job ran (successes and failures):

```sql
select jobid, runid, status, return_message, start_time
from cron.job_run_details
where jobid = (
  select jobid from cron.job where jobname = 'odi-supabase-keepalive'
)
order by start_time desc
limit 10;
```

Look for `status = 'succeeded'`. The first scheduled run happens at the next 00:00 UTC on an even cycle; you can also trigger the function manually once to confirm it inserts:

```sql
select public.keepalive();
```

---

## 4. How to verify health_checks

```sql
select id, checked_at, status, response_time_ms, note
from public.health_checks
order by checked_at desc
limit 10;
```

Expected after a run: a row with `status = 'ok'` and `note = 'Supabase Cron keep-alive'`. The newest `checked_at` should advance every 48 hours.

---

## 5. Weekly manual backup

Supabase Free plan has **no user-managed automatic database backup and no point-in-time recovery** (PITR is a paid feature). Do not assume the platform will restore your data.

Once a week, from a machine with the Supabase CLI linked to the project:

```bash
supabase db dump --linked > odi-$(date +%F).sql
gzip odi-$(date +%F).sql
```

Store the `.sql.gz` archive somewhere outside Supabase. Keep at least four weekly copies and test a restore periodically. There is no automated backup job in this repository.

---

## 6. Security rules

- **Never commit or share secrets.** Do not paste a `service_role` key, a real `DATABASE_URL`, a token, or a filled-in `.env` into Git, a PR, chat, or a screenshot.
- The anon key is a public identifier; the `service_role` key is a secret and must never appear in the app bundle, frontend, Git, or CI.
- This keep-alive flow uses **no `service_role` key**. The `keepalive()` function is `SECURITY DEFINER` and its EXECUTE privilege is revoked from `public`, `anon`, and `authenticated`.
- `health_checks` has RLS enabled. Clients can only SELECT; anon/authenticated have no INSERT policy.
- `backend/.env.example` contains placeholders only. Do not fill it in inside the repo.
- If you need to change credentials, rotate them in the Supabase Dashboard rather than committing new values.

---

## 7. Acceptance checklist

- [ ] `pg_cron` extension enabled in Supabase Dashboard.
- [ ] Migration 001 applied; `public.health_checks` exists with RLS.
- [ ] Migration 002 applied; `public.keepalive()` exists.
- [ ] Job `odi-supabase-keepalive` exists with schedule `0 0 */2 * *`.
- [ ] `cron.job_run_details` shows a `succeeded` run.
- [ ] `health_checks` contains at least one row with `note = 'Supabase Cron keep-alive'`.
- [ ] First manual backup produced a `.sql.gz` archive stored outside Supabase.
- [ ] No secrets committed or shared anywhere.
- [ ] No VPS, Telegram, system cron, logrotate, or `pg_dump` script was deployed.

Once this checklist is complete, report the result back so the team can move to the next phase.
