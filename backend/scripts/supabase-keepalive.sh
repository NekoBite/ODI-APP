#!/usr/bin/env bash
# ODI POC - Supabase keep-alive probe (decision D-005)
# Runs every 48 hours from VPS cron. Performs ONE real database query through the
# Supabase REST API so a free-tier project is not paused for inactivity.
# Uses only the anon key. Never use the service_role key here.
# Logs one line per run; the cron entry redirects stdout/stderr to a log file.

set -euo pipefail

SUPABASE_URL="${SUPABASE_URL:?Missing SUPABASE_URL}"
SUPABASE_ANON_KEY="${SUPABASE_ANON_KEY:?Missing SUPABASE_ANON_KEY}"

START_MS=$(date +%s%3N)

RESPONSE=$(curl -sS -w "\n%{http_code}" \
  "${SUPABASE_URL}/rest/v1/health_checks?select=id&limit=1" \
  -H "apikey: ${SUPABASE_ANON_KEY}" \
  -H "Authorization: Bearer ${SUPABASE_ANON_KEY}")

HTTP_CODE=$(echo "$RESPONSE" | tail -n 1)
END_MS=$(date +%s%3N)
ELAPSED_MS=$((END_MS - START_MS))

if [ "$HTTP_CODE" = "200" ]; then
  echo "$(date -Is) OK status=${HTTP_CODE} latency=${ELAPSED_MS}ms"
  exit 0
fi

echo "$(date -Is) FAIL status=${HTTP_CODE} latency=${ELAPSED_MS}ms" >&2
exit 1
