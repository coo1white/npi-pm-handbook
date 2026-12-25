---
source: software/tutorial/06-release.md
source_sha: 696e2d6de348
---

# 6. Release the RC and GA

**What this step decides**: whether the product can be given to all users, and how to pull it back if something goes wrong.

- **Release candidate** (RC): features are frozen. What it validates is the **release pipeline** — build, sign, distribute, roll back. This matches PVT (Production Validation Test) in hardware: it validates the delivery system, not the product.
- **General availability** (GA): the release goes to all users, but not all at once. It goes to some users first, you watch, and then you widen. This is called a staged rollout, and it matches the mass-production ramp-up in hardware.

## What happened on Kestrel at this step

**RC1, week 9.** Feature freeze: the RC only fixes blocker issues and adds no features. The PM (project manager) had Developer B verify each item in the "release pipeline" section of the checklist:

| Check | Result (illustrative) |
|---|---|
| Build twice from a clean environment; the outputs before signing are identical | Pass |
| Installer signatures are valid on all three systems | Pass |
| A machine with beta 2 installed auto-updates to RC1 | Pass |
| Rollback drill: release RC1, then go back to beta 2; user data is intact | **Fail** |

Why the rollback drill failed: the cold start fix at the end of beta added a column to the local database, and on first start RC1 upgraded the data structure. After going back to beta 2, beta 2 could not read the new structure and showed an error at startup. No data was lost, but users could not open the app.

Without this drill, the first person to find it would have been a user who needed the rollback.

There were three fixes: back up automatically before migrating (converting old data to the new structure); make the new column optional for old versions, so old versions can read the data; write the rollback steps into the runbook (the guide the person on call follows). **RC2, week 10**: the rollback drill passed.

GA was planned for week 10. The PM decided to delay it by one week rather than release with a data migration that cannot be rolled back. This went into the decision log.

**Release readiness checklist, week 10, Friday.** Most items were ticked with evidence. Two items were not ticked:

- A key dependency will stop being maintained within 9 months. This went into the open issues: an assessment of moving to a replacement, Developer A, before week 14.
- On-call for the second week after release had only one person. Accepted; the PM is the backup.

As the decision maker, the PM accepted these two risks in writing on the checklist.

**GA staged rollout plan** (illustrative numbers):

| Batch | Share of users | How long to watch | Widen when | Roll back at once when |
|---|---|---|---|---|
| 1 | 5% | 24 hours | Crash rate ≤ 0.5%, no data corruption reports | Crash rate > 1%, or any single case of data corruption |
| 2 | 25% | 48 hours | Same as above | Same as above |
| 3 | 100% | — | — | Same as above |

**Before you copy this table, count your machines.** Here, crash rate = machines that crashed ÷ machines in this batch. You cannot compare it directly with beta, which counted per launch. If your first batch has fewer than 300 machines, the crash rate cannot tell you much. Look at each case instead: see "Staged rollout" in [Ship a release you can roll back](../how-to/release-and-rollback.md#4).

Two rules are written in the plan: **widening to the next batch needs the PM to clearly say "go"**; when a rollback condition is met, the person on call follows the runbook and rolls back directly, without waiting for a meeting. The PM already approved the rollback action when approving this plan.

**Week 11, first batch at 5%.** Crash rate over 24 hours was 0.2% (2 of 1,000 machines), there was no data corruption, and no rollback condition was triggered. But 3 users reported that one type of agent had changed its record format the day before, and the cost for those sessions showed as 0. This was exactly the item written in the risk register in step 1.

No rollback condition was triggered, so by the plan the rollout could widen. The PM did not widen it, and did not roll back. The PM took a third path: **pause the widening**, fix the problem and release 1.0.1, let the first batch verify it for 24 hours, and then go to 25%. The rollout log records the reason for the pause.

## What the PM does

1. **Freeze features in the RC.** The RC only fixes blocker issues. Features you want go onto the board for the next version.
2. **Verify the release pipeline against the checklist**: build twice from a clean environment and the outputs before signing are identical, signatures are valid, updates get through the distribution channel, the rollback drill passes. The focus is rollback, and the part of rollback that most often goes wrong is **data migration**: hold it to the hardware standard and treat it as something that cannot be undone.
3. **Schedule external dependencies early.** Signing certificates and app store review are like long-lead parts in hardware. Kestrel applied for the certificate in week 1 and submitted for review in week 8.
4. **Go through the [release readiness checklist](../reference/release-readiness.md) item by item.** Each item is either ticked with evidence (numbers carry source and time), or written into the open issues with an owner, a date and closure criteria, and the decision maker accepts the risk in writing. A blocker has to be fixed before the release.
5. **Write the staged rollout plan**: the share for each batch, how long to watch, the widening conditions and the rollback conditions, all written before release. When the time comes, follow the conditions. Do not argue on the spot.
6. **Write the rollback plan**: trigger conditions, who can carry it out, the steps (stop sending out the new version → get updated machines back to the previous version → restore the pre-migration backup if needed), how to confirm user data is intact, and who to notify. For a desktop app, ask the developers one question: **"How does a machine that already has the new version go back? Show me."** There are three cases: see [Ship a release you can roll back](../how-to/release-and-rollback.md#2).
7. **A person clearly says when to release.** Every step to a larger batch waits for the PM to say "go". If no rollback condition is met but the numbers look wrong, pause the rollout first.

## Deliverables

- [ ] RC build and release pipeline verification record
- [ ] Rollback drill record
- [ ] Release readiness checklist: evidence for each item, or a risk accepted in writing
- [ ] Staged rollout plan (widening conditions, rollback conditions)
- [ ] Rollback plan and runbook
- [ ] `CHANGELOG` and release notes

## Check yourself

1. What does the RC mainly validate? Why does it match PVT in hardware?
2. What did Kestrel's rollback drill find? Why is it better to find it in a drill than with users?
3. What, at minimum, must a staged rollout plan state clearly?
4. In the first 5% batch, some costs showed as 0, but no rollback condition was triggered. What did the PM do?
5. If an item on the release readiness checklist is not ticked, what does it take to release with that item still open?

**Next**: [7. Review](07-retro.md)

On the hardware line, the counterpart is [Mass-production ramp-up](../../hardware/tutorial/06-ramp.md). Climb to full output step by step, following the plan, and look at the data at each step before going higher. The difference: when a software rollout goes wrong, you can roll back, but hardware that has shipped cannot be taken back. Data whose structure has changed, though, must be held to the hardware standard.
