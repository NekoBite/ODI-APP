-- ODI - Supabase migration 003 (T1.1)
-- News articles for the scrolling feed.
-- Editorial content is written separately per language (D-002), so each row has one locale.
-- Idempotent: safe to re-run.

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  locale text not null check (locale in ('en', 'th', 'zh')),
  headline text not null,
  summary text not null,
  plain_summary text not null,
  image_url text,
  source_url text not null,
  topic text not null,
  is_sponsored boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'scheduled', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  -- A published or scheduled card must have a publish time.
  constraint articles_published_at_required
    check (status = 'draft' or published_at is not null)
);

create index if not exists articles_feed_idx
  on public.articles (locale, published_at desc)
  where status = 'published';

create index if not exists articles_topic_idx
  on public.articles (topic, published_at desc)
  where status = 'published';

alter table public.articles enable row level security;

-- Readers see only published cards whose publish time has passed.
-- No INSERT/UPDATE/DELETE policies: staff writes will come with the editor tool (T1.5)
-- and must use an authenticated staff role, never the anon key.
drop policy if exists "read published articles" on public.articles;

create policy "read published articles"
  on public.articles
  for select
  to anon, authenticated
  using (status = 'published' and published_at <= now());
