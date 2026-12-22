---
source: software/tutorial/03-parallel.md
source_sha: 5d45769dcd95
---

# 3. Parallel development

**What this step decides**: each day, which lines of work move, which ones wait in the queue, and when to stop opening new lines. The PM (project manager) does not write code. The PM looks after two things: **no piece of code is changed by two lines at the same time**, and **the review queue does not pile up**.

## What happened on Kestrel at this step

Weeks 2–4. The first batch of 5 lines (L1–L5) started.

**Week 2, Wednesday: L1 stops and asks.** L1's agent found that the easiest way to make a reconnected session count as one session was to change the parameters of a function in `core/pricing/`. The card said "do not touch `core/pricing/` (L3 is changing it)". The agent did not change it. It stopped and asked. The PM answered the same day: L1 does not change that function; it adapts the data inside `ingest/` instead. The function parameter change gets a new card, L9, queued after L3 and L7.

**Week 3, Monday: L4 stops and asks.** The product definition says "landed = enters the main branch within 7 days and is not reverted". The agent asked: some changes are undone by hand, with no revert commit (a commit that cancels an earlier one). Does that count as a revert? This is a question of definition, not a technical one. The PM decided: only revert commits and PRs (pull requests) with "Revert" in the title count. Other cases are not detected, and the interface says so. This went into the decision log, and L4's card links to it.

**Week 3, Wednesday: the PM did not open new lines.** Three agents were idle. Developer A wanted to open L6, L7 and L8 together. The PM first looked at the review queue:

| Line | Area | Status | Since when | What it is waiting for |
|---|---|---|---|---|
| L1 | `ingest/` | Waiting for review | Week 3 Tuesday | A person to review it |
| L2 | `export/` | Merged | — | — |
| L3 | `core/pricing/` | Running | Week 2 | Nothing |
| L4 | `core/landing/` | Running (definition question answered) | Week 2 | Nothing |
| L5 | `ui/` | Waiting for review | Week 3 Monday | A person to review it |
| L6 | `build/` | Queued | Week 2 | L2 has merged and the area is free, so it can be opened |
| L7 | `core/pricing/` | Queued | Week 2 | L3 to merge |
| L8 | `ui/` | Queued | Week 2 | L5 to merge |
| L9 | `core/pricing/` | Queued | Week 2 Wednesday | L3 and L7 to merge |
| 2 written by the developers themselves | `docs/`, `scripts/` | Waiting for review | Week 3 Wednesday | A person to review them |

(Status on Wednesday afternoon of week 3; illustrative numbers. One column, "copy path and branch", is left out here. The full [blank table](../how-to/run-a-swarm.md#line-table) is in the how-to guide.)

Four PRs were waiting for review: L1, L5, and 2 that the two developers had written themselves. L3 and L4 were expected to hand theirs back that day, which would make 6. That was more than the 5 or so that three people could review in a day, and the oldest had waited 2 days. Opening more lines would only make the queue longer. L6's area was free, but it still had to wait until the reviews were done. The areas for L7 and L8 were taken by other lines, so opening them would also cause clashes.

The PM's decision: **no new lines today; the three people first finish reviewing L1 and L5**. On Thursday L3 merged and the queue got shorter, so L6 started, beginning with the parts that do not need the certificate. L7 was scheduled for the next day. L8 opened after L5 merged. (In fact, L7's agent had already started on Wednesday, on the old main branch. This caused trouble later: see the case [Two agents change one file](../cases/two-agents-one-file.md).)

An idle agent is not waste. A pile of PRs that nobody reads is.

**Scheduled reports.** The reporting agent checks every 2 hours and reports only in three cases: a line is done, a line is stuck, or something needs a person to decide. One report from Monday of week 4:

> L6 stuck: signing certificate has not arrived; waiting on an outside party since last Friday (certificate application page, checked week 4 Monday 10:00). The unsigned build is done and can be used for alpha. Auto-update is written and will be verified after signing.

By Friday of week 4, before alpha, L1–L5, L7 and L8 were merged into the main branch. L9 does not block alpha, so it moved to the next round. L6's signing part waited for the certificate. The internal alpha used unsigned installers for now.

## What the PM does

1. **Assign work by the queue table.** Only one line changes a code area at a time. Avoid conflicts by queueing, not by merging afterward. For details, see [Run a swarm](../how-to/run-a-swarm.md).
2. **Look at four numbers every day**: how many lines are running, how many PRs are waiting for review, how many days the oldest PR has waited, and how many lines are stuck (and who each one is waiting for).
3. **When the review queue is longer than one day of review work, stop opening new lines.** Review first, open lines later. Merge one line, then open the next.
4. **Answer "stop and ask" questions the same day.** If you leave them, the agent is forced to guess, or the whole line just waits. If the answer is about a definition, write it in the decision log and link it from the card. Do not write a second copy in the card. If you change a card, send the full new card to that line again. Do not count on the agent to go and look.
5. **Guard "do not touch".** When an agent needs to touch another line's area, the right move is to stop and ask, then open a new card and queue it — not to change it along the way. If you have to change agents halfway through a line, write a [handoff note](../reference/handoff-template.md) first.
6. **Report only the three cases**, and every number carries its source and time.

Where is the bottleneck? In review. Agents can hand back more PRs in a day than three people can read properly in a day: see [Why the bottleneck moved from writing code to acceptance](../explanation/review-is-the-bottleneck.md). So in step 4, everything a machine can check goes to CI (continuous integration) and the lead agent, and people read only the summary.

## Deliverables

- [ ] Line status table, updated daily (running / waiting for review / stuck / queued / merged). The queue table is part of it
- [ ] New definition decisions in the decision log (Kestrel: how reverts are detected)
- [ ] New task cards (Kestrel: L9)
- [ ] PRs merged into the main branch before alpha

## Check yourself

1. In week 3 on Kestrel, some agents were idle and a developer wanted to open L6, L7 and L8 together. Why did the PM say no? Which number did the PM look at?
2. L1's agent found that the easiest way was to change a function in `core/pricing/`. What is the right way to handle this?
3. During parallel development, what four numbers does the PM look at every day?
4. After answering an agent's "stop and ask" question about a definition, where do you write the answer? Why?
5. Why is an idle agent not waste?

**Next**: [4. CI gate and merge](04-gate-and-merge.md)

On the hardware line, the counterpart is [Build and factory acceptance test (FAT)](../../hardware/tutorial/03-build-fat.md). Debug tasks are split by station, the completion rate is checked every day, and issues go into the MIL (master issue list) and are reviewed daily. Stations do not compete for the same machine; software lines do not compete for the same piece of code. The difference: when a machine is taken, a second person cannot use it. Everyone has their own copy of the code, so nobody can see that it is taken. That is why you need the queue table to hold the place.
