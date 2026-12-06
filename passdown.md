# Passdown for Oscar

This file tracks what is merged and what is next. The repository is no longer empty: the app scaffold, CI, backend skeleton and a feed prototype are already merged.

## Read first

1. [docs/DECISIONS.md](docs/DECISIONS.md) — authoritative decisions. If `docs/SPEC.md` disagrees with it, the decision record wins.
2. [README.md](README.md) — current milestone and repo layout.
3. [docs/BOARD-PLAN.md](docs/BOARD-PLAN.md) — proposed status, priority and size for the open board items.

## Current milestone

Three-language news-feed POC with simulated coins. Live interaction and gifts are phase two. Real IAP, subscriptions and guest payouts are excluded from the POC.

## Decisions already made

- Market and languages: Thai + Chinese + English, global, three independent editorial tracks (D-001, D-002).
- Every card has a meme version and a plain-facts version (D-003).
- Stack: Expo + TypeScript, Supabase, lightweight admin on Supabase tables, no real payment integration (D-004).
- Supabase keep-alive uses internal Cron, no VPS (D-005).
- Under-18 has no purchase entry; no real payments in POC (D-006).
- Feed first; live and simulated gifts later (D-007).
- WorkBuddy works on branches and PRs only; OH owns production Supabase operations and final product review (D-008, D-009).

Named owners are confirmed in D-002: Chinese = Oscar; Thai = Heidi; English = Heidi lead with Oscar assisting. Still open: persistence confirmation for interactions and P0 confirmation for the next two weeks. Do not invent answers; ask OH.

## Task list

Checked items are merged on `main`. `TBD` means the date is not set.

### Phase 0 · Setup

- [x] **T0.1** Write and unify `docs/DECISIONS.md`; update stale docs (this PR).
- [x] **T0.2** Expo + TypeScript scaffold, three-locale foundation (PR #2).
- [x] **T0.3** Lint, format, strict TypeScript and PR CI (PR #3).
- [x] **T0.4** Supabase backend skeleton and `.env.example` (PR #4).
- [x] **T0.5** Three-language terminology guide, `docs/i18n.md` (PR #2). Thai copy still needs native-speaker review.
- [x] **T0.6** Supabase Cron keep-alive migration and English runbook (PR #5). Code merged; OH still needs to execute the migration and verify the first Cron run.

### Phase 1 · News feed — current focus

- [x] **T1.1** `articles` data model, migration `003_articles.sql` (PR #6). Migration exists in repo; not applied to the live project.
- [x] **T1.2** Feed screen with vertical paging and loading/error states on mock data (PR #6).
- [x] **T1.3** Save, share, react and plain-version toggle — in-memory only (PR #6).
- [x] **T1.4** Topic filter (PR #6).
- [ ] **T1.5** Editorial admin on Supabase tables for three-language cards, AI draft import and human review state. Decision baseline in D-010–D-014; implementation starts after OH ratifies the proposed decisions.
- [ ] **T1.6** Push notifications for breaking items. Backlog; behind the core feed and T2.1.

### Phase 2 · Accounts and safety

- [ ] **T2.1** Email / Google sign-in; Apple interface reserved. **P1** — developer-account dependency for Apple.
- [ ] **T2.2** Birth-year age gate; under-18 sees no purchase entry. **P0** — rule is decided in D-006.
- [ ] **T2.3** Reporting and basic moderation state. Internal ID; not on the GitHub board.

### Phase 3 · Live interaction — later

- [ ] **T3.1** Live-video vendor spike (LiveKit / Agora / Mux). **P2**, one-page price and latency comparison.
- [ ] **T3.2** Pre-recorded stream and Live Room. **P2**; blocked on T3.1.
- [ ] **T3.3** Realtime chat with slow mode, banned-word filter and reporting. **P2**; blocked on T3.2 and language rules.
- [ ] **T3.4** Replay of finished streams. **P2**; blocked on T3.2.

### Phase 4 · Payments and store rules — later / P2, not recommended next

- [ ] **T4.1** Provider-independent coin wallet ledger. **P2** — excluded from POC.
- [ ] **T4.2** Coin packs through IAP with server-side receipt checks. **P2** — requires store accounts; excluded from POC.
- [ ] **T4.3** Gift picker, animations and coin spending. **P2** — requires T3.2 and T4.1.
- [ ] **T4.4** Minor spending caps and purchase history. **P2** — requires T2.2 and T4.1.
- [ ] **T4.5** Re-verify current Apple/Google fees, external-link rules, age policies and review rules. **P2** — do before any real payment work; facts are `[VERIFY]`.

### Later

ODI+ subscription, sponsored cards, guest streamers and payouts, analytics selection.

## Ground rules

- Work on a branch and open a pull request. Perplexity reviews PRs; OH reviews the finished product after the POC. Do not push to `main`.
- Store editorial metadata in Supabase. Never store card/payment details or secrets in the repo.
- The POC uses simulated coins only. No real IAP, no store account dependency.
- Sponsored content must be labelled in the UI; disclosure copy is not rewritten in meme voice.
- Moderation and age handling are launch requirements, not extras.
- Mark any guess as `[ASSUMPTION]` or `[VERIFY]` in docs and link it to `docs/DECISIONS.md`.
- WorkBuddy does not hold production credentials and does not run live migrations.

## Who to ask

OH owns product decisions and Supabase Dashboard operations, and reviews the finished product after the POC. Perplexity handles task breakdown, PR review, coordination and risk control. The editorial voice is in the ODI style guide draft.
