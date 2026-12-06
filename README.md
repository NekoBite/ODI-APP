# ODI

News for the extremely online. ODI is a native iOS and Android app that pairs a scrolling, meme-fluent news feed with live news broadcasts.

> **Status: POC in development.** The app scaffold, CI, Supabase backend skeleton, three-language foundation and a feed prototype on mock data are merged. The live room, editorial CMS, persisted interactions and accounts are not finished. The POC uses **simulated coins only**; there is no real IAP. See [docs/DECISIONS.md](docs/DECISIONS.md) for the authoritative scope and [passdown.md](passdown.md) for the task list.

## Current milestone

A three-language news-feed POC (Thai, Chinese, English). The goal is to validate whether ODI can produce and review three independent editorial tracks and whether readers engage with meme-version plus plain-facts cards. Live interaction and simulated gifts are phase two. Monetization is post-POC.

## What is built

- **App scaffold.** Expo + React Native + TypeScript, one codebase for iOS and Android, tabs and theme foundation (PR #2).
- **CI.** ESLint, Prettier, TypeScript strict and Jest run on each PR (PR #3).
- **Backend skeleton.** Supabase health checks, environment template, Cron keep-alive migration and an English runbook for OH (PR #4, PR #5). Migrations exist in the repo; they are **not** applied to a live Supabase project by WorkBuddy.
- **Feed prototype.** Vertical paging cards, pull-to-refresh and loading/error states, save/share/react and plain-version toggle, topic filter — currently on mock data and in-memory actions (PR #6).
- **Three-language foundation.** `en` / `zh` / `th` locales and a terminology guide. Thai copy is marked as awaiting native-speaker review.

## Product rules that are already decided

- Thai, Chinese and English are **three independently edited content sets**, not translations of one English source. AI translations are supplementary and labelled.
- Every card has a meme version and a plain-facts version. Facts, source, time, numbers and quotes must not change between them.
- Users under 18 are not shown a purchase entry. In the POC there is nothing real to purchase.
- No real IAP, subscription, store account or live-video vendor commitment is part of the POC.

Full list with sources and status: [docs/DECISIONS.md](docs/DECISIONS.md). Historical planning assumptions that conflict with it are marked superseded in [docs/SPEC.md](docs/SPEC.md).

## Stack

| Layer     | Choice                                          |
| --------- | ----------------------------------------------- |
| App       | React Native + Expo + TypeScript                |
| Backend   | Supabase (Postgres, Auth, Storage, Realtime)    |
| CMS       | Supabase tables plus a simple in-repo web admin |
| Live      | Pre-recorded / Live Room placeholder in POC     |
| Payments  | Simulated coins in POC; no real IAP             |
| Analytics | TBD (PostHog or Amplitude)                      |

## Repo layout

```
README.md                       this file
passdown.md                     handoff and task list
docs/DECISIONS.md               authoritative product and scope decisions
docs/SPEC.md                    historical planning draft (superseded where conflicting)
docs/i18n.md                    three-language terminology and content constraints
docs/HEIDI-SUPABASE-HANDOFF.md  English Supabase operations checklist for OH
docs/BOARD-PLAN.md              applied board status / priority / size fields
app/                            Expo Router screens
components/, lib/, locales/      UI, feed logic and translations
backend/supabase/migrations/    SQL migrations, not applied by WorkBuddy
```

## Working rules

Work on a branch and open a pull request; do not push to `main`. Perplexity reviews pull requests; OH reviews the finished product after the POC is complete. All OH-facing material is in English. Never commit secrets. Store fee and policy facts are `[VERIFY]` until re-checked against official store pages before any real payment implementation.
