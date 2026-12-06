# ODI · Decision Record

**Status:** authoritative. Last updated 2026-12-06. Owner of all product decisions: OH (Heidi).

This file is the single source of truth for scope, market, language, age, stack and CMS-workflow decisions. D-001 to D-009 are imported from the Obsidian note `ODI/01-Decisions.md`; D-010 to D-014 were added by the T1.5 decision PR following Perplexity's 2026-12-06 review. `docs/SPEC.md` is a historical planning draft: where it conflicts with this file, **this file wins**.

> Rule: an item is not a decision until it appears here. Anything not listed is `TBD` and must not be locked in by an implementer.
> Markers: `[ASSUMPTION]` = unverified guess; `[VERIFY]` = must be re-checked against official sources before launch.

## Superseded assumptions

The following assumptions in `docs/SPEC.md` are **superseded**, not deleted. They are retained only as historical context and must not be used as a current plan:

| Old SPEC assumption                                                        | Current decision                                                                            | Decision     |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------ |
| US-only launch, English only                                               | Thai + Chinese + English, launched globally                                                 | D-001        |
| 16–24 target age, under-16 excluded from payments                          | Under-18 has no purchase entry in the POC; no fixed target-age band is locked               | D-006        |
| Real coin packs via Apple/Google IAP in the first release                  | POC uses simulated coins; real IAP excluded from POC                                        | D-006, D-007 |
| Under-18 purchase block marked `[ASSUMPTION]` in SPEC §4C                  | Under-18 rule is decided for the POC; only country-specific legal details remain `[VERIFY]` | D-006        |
| Live-video vendor and revenue model treated as pending engineering choices | Stack and phased scope are decided; only the live vendor comparison remains as a task       | D-004, D-007 |

## Decisions

### D-001 · Launch market and languages

**Decision.** Launch globally with three parallel languages: Thai, Chinese and English. There is no single first country.

**Impact.**

- Do not build a US-only or English-first content pipeline.
- Market focus is chosen later from observed traction.
- The three languages are three independent editorial tracks, not translations (see D-002).

**Status.** Decided. Source: OH via Obsidian `ODI/01-Decisions.md` D-001.

### D-002 · Content production model

**Decision.** Produce three independently edited content sets. AI may assist research, drafting, translation, formatting, tagging and review support; it does not replace native meme creation. Every item requires human review before publication.

Named editorial ownership, confirmed by OH on 2026-12-06:

| Language | Lead editor / reviewer      | Support       |
| -------- | --------------------------- | ------------- |
| Chinese  | Oscar                       | —             |
| Thai     | Heidi (Thai native speaker) | —             |
| English  | Heidi                       | Oscar assists |

**Impact.**

- CMS must store language, author, reviewer and review state per card.
- AI-generated translations must be labelled separately from native editorial copy.
- The Thai native-speaker final review requirement in D-002 is now satisfied by the named owner; no `[ASSUMPTION]` remains on that point.

**Status.** Recorded 2026-12-06 from Oscar's message to WorkBuddy relaying the ownership split. Perplexity flagged that there is no separate OH-authored record of this split, so final OH confirmation is requested; until then treat the names as recorded but not finally ratified.

### D-003 · Meme version and plain-facts version

**Decision.** Every news card has a meme version in the correct language and a plain-facts version. The plain version preserves facts, source, time, numbers, quotes and essential context. The meme version may change tone only; it must not alter facts, causality, attribution or severity. AI translation versions are supplementary and labelled.

**Impact.**

- A card is not publishable without both versions.
- `sponsored` and `age_restriction` disclosure copy must never be rewritten in meme voice.

**Status.** Decided. Source: D-003; implemented in the terminology rules in `docs/i18n.md`.

### D-004 · Technical stack

**Decision.** POC stack:

| Layer     | Choice                                                                    |
| --------- | ------------------------------------------------------------------------- |
| App       | React Native + Expo + TypeScript                                          |
| Backend   | Supabase: Postgres, Auth, Storage, Realtime                               |
| CMS       | Supabase tables plus a simple in-repo web admin                           |
| Live      | Pre-recorded live / Live Room placeholder in POC; real streaming deferred |
| Payments  | Simulated coins in POC; no real IAP                                       |
| Analytics | PostHog or Amplitude; final choice deferred                               |

**Impact.**

- One app codebase covers iOS and Android.
- **CMS build-vs-buy is resolved:** build a lightweight admin on Supabase tables for the POC; do not procure a third-party CMS before the content-production hypothesis is tested.
- Supabase is the POC starting point, not a permanent lock-in; preserve a migration path to self-hosted Postgres / VPS.
- Live, payments and analytics sit behind interfaces to avoid vendor lock-in.

**Status.** Decided. Source: D-004.

### D-005 · Supabase free-tier keep-alive

**Decision.** Use Supabase internal Cron (`pg_cron`) every 48 hours to write a keep-alive row. No VPS, external cron, Telegram reminder or VPS backup. The migration is idempotent; `keepalive()` permissions are restricted to the cron role; the client only reads `health_checks`. Weekly backups are a manual `supabase db dump` owned by OH.

**Impact.**

- No VPS account or external scheduler is required for the POC.
- Production credentials stay with OH (see D-009).

**Status.** Decided; first live Cron run TBD. Source: D-005.

### D-006 · Payments and minors

**Decision.** The POC does not integrate real payments. It uses simulated coins to validate interaction and willingness to engage. Registration records birth year; users under 18 are not shown a purchase entry. No card data is collected or stored. Coin ledger, order, refund and IAP data-model interfaces are retained for later.

**Impact.**

- T4.1–T4.4 (real wallet, IAP, gift spending, spending caps) are **out of POC scope** and must not be implemented as "recommended next".
- Before any real payment work, store commission rates, external-link rules, age policies and review rules must be re-verified `[VERIFY all of this]`.

**Status.** Decided for POC; real payments deferred until after funding. Source: D-006.

### D-007 · POC scope and phasing

**Decision.** Build the three-language news-feed POC first. Live interaction and simulated gifts are phase two.

**POC v0.1.** Three-language feed, plain-facts version, save/share/react, topic filter, editorial CMS, email/Google sign-in, basic moderation and reporting.

**Phase two.** Pre-recorded live, realtime chat, simulated coins and gifts, supporter leaderboard, replay.

**Impact.**

- Interaction events (save, share, react, plain-version open) are required to measure traction; persistence scope is confirmed below under Open items.
- Push notifications (T1.6) remain behind the core feed.

**Status.** Decided. Source: D-007.

### D-008 · Team permissions

**Decision.** WorkBuddy may create branches, commits and pull requests, including POC features, but must not push directly to `main`. Perplexity handles task breakdown, PR review, coordination and risk control. OH reviews the finished product after the POC is complete, not each individual PR. This is currently an Oscar-led solo project using existing AI tools.

**Impact.** All repo changes land through PRs reviewed by Perplexity. OH is not a per-PR reviewer.

**Status.** Decided. Source: D-008.

### D-009 · Supabase operations and credential boundary

**Decision.** No VPS. OH (Heidi) alone performs Supabase Dashboard work: enabling `pg_cron`, running migrations, checking Cron status and taking a weekly manual dump. WorkBuddy does not hold production credentials, does not run live migrations and delivers code, SQL migrations and English runbooks only. All OH-facing material is written in English; internal discussion and Obsidian notes may remain in Chinese.

**Impact.** `docs/HEIDI-SUPABASE-HANDOFF.md` is the handoff artifact. Migration presence in `main` does not mean it has been applied to the live Supabase project.

**Status.** Decided. Source: D-009.

### D-010 · CMS build vs buy

**Decision.** Build a lightweight editorial admin on Supabase tables for the POC. Do not procure a third-party CMS before the three-language content-production hypothesis has been tested.

**Impact.** T1.5 may implement only the minimum fields and workflow required by D-002, D-003, D-011 and D-012. Vendor selection remains open if the POC proves the model.

**Status.** Decided — this makes explicit the CMS choice already implied by D-004. Source: D-004.

### D-011 · Editorial and review roles

**Decision (recorded, pending final OH ratification).** Chinese: Oscar is lead editor and reviewer. Thai: Heidi is lead editor and reviewer, satisfying the native-speaker requirement. English: Heidi is lead editor and reviewer; Oscar assists.

**Proposed approval order.** Author writes the card → language lead reviews → publisher makes it visible. Thai cards require Heidi's review before publication. AI drafts never skip the human-review step.

**Impact.** The CMS must record author and reviewer separately; the reviewer must not be implicitly the author for AI-drafted cards.

**Status.** Recorded 2026-12-06 from Oscar's message. Perplexity requested a separate OH confirmation because no OH-authored source record exists yet.

### D-012 · Content state machine

**Decision (proposed — pending OH confirmation).** Card states are `draft`, `ai_draft`, `human_review`, `approved`, `scheduled`, `published`, `corrected`, `unpublished`. A card may be published only from `approved` or `scheduled`. Corrections create a new state rather than silently overwriting published copy.

**Impact.** T1.5 must expose these states and the transitions between them; no additional state may be invented in code without updating this record.

**Status.** Proposed. Source: T1.5 decision PR following Perplexity's 2026-12-06 review.

### D-013 · Interaction persistence in the POC

**Decision (proposed — pending OH confirmation).** Persist all four interactions needed for traction measurement: `save`, `share`, `react`, and `plain_version_view`. Each event records `article_id`, `language`, event type, timestamp and an anonymous session identifier until T2.1 introduces accounts. No payment or sensitive personal data is stored.

**Impact.** In-memory card actions in PR #6 are a prototype only. T1.5/T1.6 work must not treat them as validated behavior or traction evidence.

**Status.** Proposed. This is the highest-priority unresolved question from Perplexity's 2026-12-06 review.

### D-014 · Cross-language story association

**Decision (proposed — pending OH confirmation).** Each real-world news event has one `story_id`. Thai, Chinese and English cards are independent editorial items, but each references the `story_id` so cross-language coverage can be analysed without forcing identical content.

**Impact.** Languages may publish independently; assembling a "same story in three languages" view is an analysis feature, not a publishing constraint.

**Status.** Proposed. Source: T1.5 decision PR following Perplexity's 2026-12-06 review.

## Open items — owner decisions still required

These are not decisions. They are recorded here so implementers do not silently pick an answer.

| #   | Question                                                                  | Current state                                                                                                                                                       |
| --- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Is the current milestone the simulated-coin POC or a monetized MVP?       | **Answered by D-006/D-007:** simulated-coin POC. Re-open only if OH changes the milestone.                                                                          |
| 2   | Is the under-18 purchase block global for the POC?                        | **Answered by D-006:** yes, global rule in POC. Country-specific legal detail `[VERIFY]`.                                                                           |
| 3   | Who edits and reviews Thai, Chinese and English content?                  | **Recorded 2026-12-06:** Chinese = Oscar; Thai = Heidi; English = Heidi lead, Oscar assists. Source is Oscar's message; Perplexity requested final OH ratification. |
| 4   | Build or buy the POC CMS?                                                 | **Answered by D-004/D-010:** build a lightweight admin on Supabase tables; no third-party CMS in POC.                                                               |
| 5   | Which interactions must persist in the POC?                               | **Proposed in D-013, pending OH confirmation:** save, share, react and plain-version view. Without persistence there is no traction evidence.                       |
| 6   | Is live still deferred until the three-language feed shows traction?      | **Answered by D-007:** yes, deferred to phase two.                                                                                                                  |
| 7   | Are real IAP, subscriptions and guest-streamer payouts excluded from POC? | **Answered by D-006/D-007:** yes, excluded.                                                                                                                         |
| 8   | Which board items are P0 in the next two weeks?                           | Proposed in `docs/BOARD-PLAN.md`; needs OH confirmation.                                                                                                            |
| 9   | Is the content state machine in D-012 acceptable?                         | **Proposed, pending OH confirmation.** T1.5 must not implement a different state set before this is ratified.                                                       |
| 10  | Is cross-language association via `story_id` in D-014 acceptable?         | **Proposed, pending OH confirmation.** Languages publish independently but share a story identifier.                                                                |
| 11  | Does OH ratify the ownership split in D-011?                              | **Pending.** Recorded from Oscar's message; Perplexity asked for an OH-authored source record.                                                                      |

## Task ID note

Two numbering schemes exist. The GitHub project board (`NekoBite #3`) and its issues use **T4.1 = coin wallet ledger, T4.2 = IAP, T4.3 = gift UI, T4.4 = minor caps, T4.5 = store policy verification**. The internal Obsidian board uses **T4.1 = metrics, T4.2 = content SOP, T4.3 = investor material**. This record follows the **GitHub board IDs**. The Obsidian IDs are legacy aliases and must be renamed or cross-referenced before any dependency work starts.
