# ODI

News for the extremely online. ODI is a native iOS and Android app that pairs a scrolling, meme-fluent news feed with live news broadcasts that viewers can support with gifts and donations.

> Status: planning. No app code yet. See [docs/SPEC.md](docs/SPEC.md) for the full spec and [passdown.md](passdown.md) for the starting task list.

## What it does

- **News feed.** Short vertical cards with a headline, a quick meme-voice summary, and a link to the source. Every card has a "plain version" so readers can see the straight facts.
- **Live broadcasts.** Watch ODI hosts cover news live, chat, and send gifts bought with in-app coins.
- **ODI+ (later).** Ad-free reading, a live chat badge and a monthly coin allowance.

## How ODI makes money

1. Live gifts and tips, sold as coin packs through Apple and Google in-app purchase.
2. ODI+ subscription.
3. Clearly labeled sponsored cards and live sponsor reads.
4. A light layer of ads on the free tier.

Details, fee rules and assumptions are in [docs/SPEC.md](docs/SPEC.md).

## Assumptions to confirm

Target age (assumed 16 to 24), country and language (assumed US, English), and tone (assumed chaotic voice, accurate facts) are not confirmed yet. They are marked as assumptions in the spec.

## Planned stack

React Native (Expo) app, managed live-video provider (LiveKit, Agora or Mux), Supabase backend, RevenueCat for purchases. These are recommendations, not final decisions.

## Repo layout

```
README.md        this file
passdown.md      handoff and task list for collaborators
docs/SPEC.md     product and monetization spec
```

App code will be added under `app/` and backend code under `backend/` once the stack is confirmed.
