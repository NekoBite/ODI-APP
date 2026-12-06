# ODI Product & Monetization Spec

Status: **historical planning draft v0.1 (2026-12-04) — superseded where it conflicts with [docs/DECISIONS.md](DECISIONS.md)**. Retained for background only; do not use it as the current source of scope. Items marked **[ASSUMPTION]** were guesses awaiting the owner's answers. Items marked **[VERIFY]** are fee or policy facts that must be re-checked against the official store pages before launch, because the rules change often.

> Current plan: global Thai + Chinese + English POC, three independent editorial tracks, under-18 purchase block, simulated coins and no real IAP. See D-001, D-002, D-006 and D-007 in `docs/DECISIONS.md`.

## 1. Product in one line

ODI is a native iOS and Android news app for very online young readers: a short-form scrolling news feed in meme-fluent language, plus live news broadcasts that viewers can pay to support.

## 2. Open questions (assumptions made)

| Question             | Assumption used in this spec                                                   | Status                                                                                       | Why it matters                                                             |
| -------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Age range            | **[ASSUMPTION]** 16 to 24. Under-16 is excluded from payments.                 | **SUPERSEDED** by D-006: under-18 has no purchase entry in the POC; no fixed age band locked | Drives child-safety law (COPPA, GDPR-K), payment rules and spending power. |
| Country and language | **[ASSUMPTION]** US launch, English.                                           | **SUPERSEDED** by D-001: Thai + Chinese + English, global launch                             | Drives store fee programs, tax and payout setup.                           |
| Tone                 | **[ASSUMPTION]** Chaotic and meme-heavy in voice, but facts are never altered. | Partly retained; see D-003 for the mandatory plain-facts version                             | See the editorial style guide (draft, linked in the project).              |

## 3. Recommended revenue model

Ranked by expected contribution once the app has real traffic. Percentages are **[ASSUMPTION]** planning targets, not forecasts. **Post-POC only**: D-006 excludes real IAP and D-007 puts monetization after the feed POC.

1. **Live gifts and tips (about 40% of revenue).** Viewers buy a coin pack, then spend coins on animated gifts during a live broadcast. This is the highest-margin behavior in this audience, since live gifting is well established on TikTok LIVE and similar apps. Coins are bought through Apple and Google in-app purchase, which is the compliant path on both stores. Expect the stores to take 15% to 30% **[VERIFY]**, so price coins with that in mind.
2. **Subscription, "ODI+" (about 30%).** Ad-free feed, early access to live shows, a badge in live chat, and a monthly coin allowance. Target price 3 to 5 USD per month **[ASSUMPTION]**. Subscriptions give predictable income and are 15% store fee after year one on both stores **[VERIFY]**.
3. **Native sponsored posts and live sponsor reads (about 25%).** Brands that want young audiences pay for clearly labeled sponsored cards in the feed and read-outs on streams. Label them "Sponsored" in the UI. Ad rules apply (FTC disclosure in the US).
4. **Programmatic ads (about 5%).** A light layer of ads in the free tier. Lowest priority because it is low-yield and annoys this audience.

Why not ads first: ad income per user is small until the audience is large, while gifts and subscriptions pay from the first thousand engaged users.

### Store fee rules, as understood **[VERIFY all of this]**

- Apple: digital gifts, tips and coins consumed inside the app must use Apple in-app purchase under App Review Guideline 3.1.1. Commission is 30%, or 15% under the Small Business Program for developers under 1M USD per year. A US court order in 2025 allows linking out to external payment in the US, but Apple's terms and the fee on those link-outs were still moving. Do not build the business on link-outs.
- Google Play: Play billing is required for digital goods. Service fee is 15% on the first 1M USD per year and 30% above that, and 15% on subscriptions. A US court ruling also loosened external offers for the US. Same advice.
- Real-money donations to a registered charity are treated differently from tips to a creator. ODI gifts are tips to a media company, so treat them as in-app purchases.
- Payouts to outside guest streamers, if added later, need a payout provider (for example Stripe Connect) and tax forms.

## 4. MVP feature scope

### A. News feed (build first)

- Vertical scroll of short cards: headline, 1 to 3 lines of meme-voice summary, image or short video, source link.
- Source transparency on every card: original reporting link and a "plain version" toggle that shows the straight-news wording.
- Save, share and react. Topic filters (tech, gaming, politics, culture, internet drama).
- Push notifications for breaking items.
- Backend CMS where editors write and schedule cards.

### B. Live broadcast

- Viewers watch a live stream with chat. ODI staff host.
- Gifts: coin store (in-app purchase), gift picker, on-screen gift animation, leaderboard of top supporters.
- Moderation: chat filters, report button, mod tools, slow mode.
- Recording saved as replay.

### C. Accounts and payments

- Sign in with Apple and Google, plus email.
- Age gate at signup. Block purchases for under 18 accounts without a spending cap. **Rule decided by D-006** for the POC; the original `[ASSUMPTION]` marker is removed.
- Wallet ledger for coins, with purchase receipts verified server-side. **Post-POC**; the POC keeps only the data-model interface (D-006).

### Later

ODI+ subscription, sponsor tooling, guest streamers and payouts, clips, personalization.

## 5. Suggested technical approach (decision for the engineers)

**Decided by D-004:** React Native + Expo + TypeScript, Supabase, Supabase-table CMS, simulated POC coins. The alternatives below are retained as historical evaluation.

- **App:** React Native with Expo, or Flutter. Either gives one codebase for iOS and Android. If the team wants maximum live-video quality, go fully native (Swift and Kotlin) at 2x the work. Recommendation: React Native **[ASSUMPTION]**.
- **Live video:** a managed service such as LiveKit, Agora or Mux. Do not build streaming infrastructure.
- **Backend:** Supabase (Postgres, auth, realtime chat) or a small Node service.
- **Payments:** RevenueCat on top of Apple and Google billing to handle receipts, coins and subscriptions.
- **Analytics:** PostHog or Amplitude.

## 6. Risks

- **Misinformation.** A meme voice can drift from accuracy. Keep the "plain version" and a correction policy.
- **Minors and spending.** Live gifting to young users draws regulatory attention. Caps, parental controls and an age gate are required, not optional.
- **Platform dependence.** Store rules and fees can change. Keep the coin ledger provider-agnostic.
- **Moderation cost.** Live chat needs tooling and staff from day one.
- **Copyright** on images and clips in news cards.

## 7. Success metrics

- Feed: daily active users, cards per session, day-7 retention.
- Live: concurrent viewers, share of viewers who buy a gift (payer rate), average revenue per paying user.
- Revenue: monthly recurring revenue from ODI+, gift revenue per live hour.
