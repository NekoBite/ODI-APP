# ODI backend skeleton (POC)

Supabase backend skeleton for the ODI POC. Scope for T0.4: a versioned SQL migration, an environment template with no real secrets, and the VPS keep-alive health check required by decision D-005.

This is intentionally a thin layer. The app talks to Supabase directly; there is no custom API server yet.

## Layout

```
backend/
  .env.example                     environment template (placeholders only)
  README.md                        this file
  scripts/
    supabase-keepalive.sh          VPS cron probe (one real DB query)
  supabase/
    migrations/
      001_health_checks.sql        health_checks table + RLS policy
```

## Setup

1. Create a Supabase project (Free plan is fine for the POC).
2. Apply `supabase/migrations/001_health_checks.sql` in the Supabase SQL editor, or with the Supabase CLI (`supabase db push`).
3. Copy `.env.example` to `.env` on the VPS and fill in real values. Never commit the filled-in file.
4. Set `.env` permissions: `chmod 600 /opt/odi/.env`.
5. Confirm the probe works by running it once manually with the environment loaded.

## Keep-alive cron (VPS)

Every 48 hours at 04:00:

```cron
0 4 */2 * * . /opt/odi/.env && /opt/odi/backend/scripts/supabase-keepalive.sh >> /var/log/odi-keepalive.log 2>&1
```

The script exits non-zero on any non-200 response, so failures are visible in the log and can be wired to an alert later.

Weekly database backup (same `.env`):

```cron
0 5 * * 0 . /opt/odi/.env && pg_dump "$DATABASE_URL" | gzip > /opt/odi/backups/odi-$(date +\%F).sql.gz
```

Keep at least four weekly backups and test a restore periodically.

## Security rules

- Never commit `.env`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL` with real credentials, or any token.
- Only the anon key is used by the probe. The anon key is a public identifier; the service role key is a secret and does not appear anywhere in this repository, the app bundle, or CI.
- The `health_checks` table has RLS enabled. Anonymous callers can only SELECT; no INSERT policy is granted.
- Logs contain status and latency only, never keys or connection strings.
- If the project is already paused, click **Resume project** in the Supabase dashboard before resuming cron.

## Verification

No automated test depends on live Supabase credentials. CI runs lint, typecheck, format, and unit tests only; none of them require secrets.
