# Passdown for Oscar

Hi Oscar. This file gets you from zero to working. The repo is empty apart from docs, so you are starting the app from scratch.

## Read first (10 minutes)

1. [README.md](README.md) for the pitch.
2. [docs/SPEC.md](docs/SPEC.md) for the product, revenue model and MVP scope.

## What we are building

A native iOS and Android news app for a very online, meme-speaking young audience. It has a scrolling news feed and live news broadcasts where viewers send paid gifts. The money comes mostly from live gifts and a subscription, so the live and payments pieces matter more than they look.

## Decisions that are still open

Ask OH before you lock these in. Everything below is currently an assumption.

- Age range (assumed 16 to 24), country and language (assumed US, English), and tone.
- Framework (recommended React Native with Expo), live-video vendor (LiveKit, Agora or Mux), backend (Supabase).
- Store fee numbers in the spec are marked **[VERIFY]** and need a check against Apple and Google's current official pages.

## Task list

Work in order. Each is a small branch and pull request. Check a task off here in your PR.

### Phase 0: Setup

- [ ] **T0.1** Confirm stack choices with OH. Write the decision in `docs/DECISIONS.md`.
- [ ] **T0.2** Scaffold the app in `app/` (Expo, TypeScript) so it runs on an iOS simulator and an Android emulator.
- [x] **T0.3** Add lint, format, and a CI workflow that runs lint and tests on each PR.
- [ ] **T0.4** Create the backend project and a `.env.example`. Never commit secrets.

### Phase 1: News feed (MVP part A)

- [ ] **T1.1** Data model for `articles` (headline, summary, plain_summary, image_url, source_url, topic, published_at).
- [ ] **T1.2** Feed screen: vertical paging cards, pull to refresh, loading and error states.
- [ ] **T1.3** Card actions: save, share, react. Plain-version toggle.
- [ ] **T1.4** Topic filter.
- [ ] **T1.5** Simple editor tool or CMS so staff can add and schedule cards.
- [ ] **T1.6** Push notifications for breaking items.

### Phase 2: Accounts

- [ ] **T2.1** Sign in with Apple, Google and email.
- [ ] **T2.2** Age gate at signup. Store only what is needed.

### Phase 3: Live broadcast (MVP part B)

- [ ] **T3.1** Spike: pick the live-video vendor, with a one-page comparison of price and latency.
- [ ] **T3.2** Host a stream and watch it in the app.
- [ ] **T3.3** Realtime chat with slow mode, report button and banned-word filter.
- [ ] **T3.4** Replay of finished streams.

### Phase 4: Gifts and payments

- [ ] **T4.1** Coin wallet ledger in the backend. Keep it separate from Apple and Google so we can change providers.
- [ ] **T4.2** Coin packs sold by in-app purchase (RevenueCat), with server-side receipt checks.
- [ ] **T4.3** Gift picker and on-screen animations during a stream, spending coins from the wallet.
- [ ] **T4.4** Spending caps for minors and a purchase history screen.
- [ ] **T4.5** Verify current Apple and Google fee and policy rules and update `docs/SPEC.md`.

### Later

ODI+ subscription, sponsored cards, guest streamers and payouts, analytics.

## Ground rules

- Work on a branch, open a pull request, and let OH review. Do not push to `main`.
- Do not store card data ourselves. All payments go through the stores.
- Sponsored content must be labeled in the UI.
- Moderation and age handling are launch requirements, not extras.
- Mark any guess in docs as **[ASSUMPTION]** so it can be answered later.

## Who to ask

OH owns product decisions. The editorial voice is in the style guide draft shared in the ODI project.
