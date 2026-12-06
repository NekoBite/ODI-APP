# ODI · Board field plan

**Status:** applied to the live board on 2026-12-06. P0 selection still needs OH confirmation (open question 8 in `docs/DECISIONS.md`).

The GitHub project board `NekoBite #3` had 14 open items with empty `Status`, `Priority`, `Size`, `Estimate` and date fields. This table is the deterministic field plan derived from D-001 to D-009. All 42 `Status` / `Priority` / `Size` values were written back through the GitHub API and verified by reading the board again.

`Estimate` and date fields remain empty: no numeric estimates or dates were decided. `TBD` is recorded here rather than invented in a date field.

## Field values

| #   | Task                                             | Status    | Priority | Size | Dates | Dependency / rationale                                                                                                    |
| --- | ------------------------------------------------ | --------- | -------- | ---- | ----- | ------------------------------------------------------------------------------------------------------------------------- |
| 7   | T0.1 Confirm stack, write `docs/DECISIONS.md`    | In review | P0       | S    | TBD   | Unblocks the whole plan; this PR.                                                                                         |
| 15  | T1.5 Editorial admin / CMS                       | Ready     | P0       | M    | TBD   | Decision baseline in D-010–D-014; owners recorded in D-002/D-011 (final OH ratification pending). See T1.5 scope section. |
| 16  | T1.6 Push notifications                          | Backlog   | P2       | M    | TBD   | Needs T2.1; behind the core feed (D-007).                                                                                 |
| 17  | T2.1 Sign in with Apple / Google / email         | Ready     | P1       | M    | TBD   | Email + Google in POC (D-007); Apple interface only, real account is a dependency.                                        |
| 18  | T2.2 Age gate at signup                          | Ready     | P0       | S    | TBD   | Under-18 rule decided globally in D-006.                                                                                  |
| 19  | T3.1 Live-video vendor spike                     | Backlog   | P2       | S    | TBD   | Phase two (D-007); comparison is cheap but not urgent.                                                                    |
| 20  | T3.2 Host / watch a stream                       | Backlog   | P2       | L    | TBD   | Blocked on T3.1 and a vendor account.                                                                                     |
| 21  | T3.3 Chat: slow mode, report, banned-word filter | Backlog   | P2       | L    | TBD   | Blocked on T3.2; banned-word rules need Thai native review (D-002).                                                       |
| 22  | T3.4 Replay of finished streams                  | Backlog   | P2       | M    | TBD   | Blocked on T3.2.                                                                                                          |
| 23  | T4.1 Coin wallet ledger                          | Backlog   | P2       | M    | TBD   | **Not** the next task: real coins are excluded from POC (D-006). Retain interface only.                                   |
| 24  | T4.2 Coin packs via IAP + receipt checks         | Backlog   | P2       | L    | TBD   | Store accounts + T4.1; excluded from POC.                                                                                 |
| 25  | T4.3 Gift picker + animations, spend coins       | Backlog   | P2       | L    | TBD   | Blocked on T3.2 and T4.1; excluded from POC.                                                                              |
| 26  | T4.4 Minor spending caps + purchase history      | Backlog   | P2       | M    | TBD   | Blocked on T2.2 and T4.1; real spending excluded from POC.                                                                |
| 27  | T4.5 Verify Apple/Google fees and policies       | Backlog   | P2       | S    | TBD   | Do before any real payment work; all store facts are `[VERIFY]`.                                                          |

Closed work from PR #2 to #6 is not on the board and is tracked in `passdown.md`.

## Verification method

The board is private, so a public link cannot prove the field values. Reproduce the check with a token that has the `project` scope:

```
gh api graphql -f query='query { user(login: "NekoBite") { projectV2(number: 3) { id fields(first: 50) { nodes { __typename ... on ProjectV2FieldCommon { id name } ... on ProjectV2SingleSelectField { options { id name } } } } } } }'
```

Project id: `PVT_kwHOArhLkc4Bus3R`. Status field: `PVTSSF_lAHOArhLkc4Bus3RzhswEvQ`; Priority: `PVTSSF_lAHOArhLkc4Bus3RzhswE-k`; Size: `PVTSSF_lAHOArhLkc4Bus3RzhswE-s`. Item ids for issues #7 and #15–#27 are `PVTI_lAHOArhLkc4Bus3RzhOqQVw` and `PVTI_lAHOArhLkc4Bus3RzhOqQV4` through `PVTI_lAHOArhLkc4Bus3RzhOqQY8`. All 42 field values were written with `updateProjectV2ItemFieldValue` and re-read successfully on 2026-12-06.

## T1.5 scope baseline

Decision baseline: D-010 (build on Supabase), D-011 (roles), D-012 (state machine), D-013 (interaction persistence), D-014 (`story_id` cross-language association). D-011 to D-014 are proposed and await OH ratification; implementation must not begin until they are confirmed.

- **Size:** M. Split into a decision PR (this change) and a separate implementation PR.
- **Depends on:** T0.1 merged (done), D-011–D-014 ratified.
- **In scope:** editor create/update/schedule, language and author/reviewer fields, state machine from D-012, AI-draft import with human-review gate, `story_id` link.
- **Out of scope:** third-party CMS procurement, real IAP, push notifications, live video, production Supabase writes by WorkBuddy.
- **Acceptance:** every card has meme + plain versions; every state transition is representable; save/share/react/plain-view events can be persisted per D-013; Thai cards cannot publish without Heidi's review.

## Proposed P0 set for the next two weeks

1. T0.1 — decision record and stale-doc cleanup (this PR).
2. T2.2 — age gate, because the rule is decided and it is small.
3. T1.5 — editorial admin; per-language owners are already named in D-002.

Everything in T3 and T4 stays P2 until the three-language feed shows traction.

## ID conflict

The Obsidian task board uses a different T3/T4 numbering (`T4.1` = metrics, `T4.2` = content SOP, `T4.3` = investor material). This plan follows the GitHub issue IDs. Rename the Obsidian aliases before dependency work begins.
