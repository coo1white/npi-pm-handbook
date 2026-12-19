---
source: software/tutorial/03-parallel.md
source_sha: bd1acb651d36
---

# 3. Parallel development

**What this step decides**: each day, which lines move, which lines wait in the queue, and when to stop opening new lines. The PM (project manager) does not write code. The PM looks after two things: **no piece of code is changed by two lines at the same time**, and **the review queue does not pile up**.

## Inputs

- From step 2: the task cards, the queue table, this round's one sentence
- CI (continuous integration): in week 1 the developers already set up build, tests, format checks and secret scanning
- `AGENTS.md`: the general rules, including "merging, releasing, deleting and spending money wait for a person to say so clearly"

## What happened on Kestrel at this step

Weeks 2–4. The first batch of 5 lines (L1–L5) started.

**Week 2, Wednesday: L1 stops and asks.** L1's agent found that the easiest way to make a reconnected session count as one session was to change the parameters of a function in `core/pricing/`. The card said "do not touch `core/pricing/` (L3 is changing it)". The agent did not change it. It stopped and asked. The PM answered the same day: L1 does not change that function; it adapts the data inside `ingest/` instead. The function parameter change gets a new card, L9, queued after L3.

**Week 3, Monday: L4 stops and asks.** The product definition says "landed = enters the main branch within 7 days and is not reverted". The agent asked: after a squash merge, some changes are undone by hand, with no revert commit. Does that count as a revert? This is a question of definition, not a technical one. The PM decided: only revert commits and PRs (pull requests) with "Revert" in the title count. Other cases are not detected, and the interface says so. This went into the decision log, and L4's card links to it.

**Week 3, Wednesday: the PM did not open new lines.** Three agents were idle. Developer A wanted to open L6, L7 and L8 together. The PM first looked at the review queue:

| Line | Area | Status | Waiting for |
|---|---|---|---|
| L1 | `ingest/` | Waiting for review | 1 day |
| L2 | `export/` | Merged | — |
| L3 | `core/pricing/` | Running | — |
| L4 | `core/landing/` | Running (definition answered) | — |
| L5 | `ui/` | Waiting for review | 2 days |
| L6 | `build/` | Running (opened after L2 merged; doing the parts that do not need the certificate first) | — |
| L7 | `core/pricing/` | Queued: waiting for L3 | — |
| L8 | `ui/` | Queued: waiting for L5 | — |

(Status on Wednesday afternoon of week 3; illustrative numbers.)

The PRs waiting for review, plus those coming back that day, were already more than three people could review in a day. The oldest had waited 2 days. Opening more lines would only make the queue longer. Also, the areas for L7 and L8 were taken by other lines, so opening them would only cause clashes. The PM's decision: **no new lines today; the three people first finish reviewing L1 and L5**. L3 merged on Thursday, and L7 started the next day. L8 opened after L5 merged.

An idle agent is not waste. A pile of PRs that nobody reads is.

**Scheduled reports.** The reporting agent checks every 2 hours and reports only in three cases: a line is done, a line is stuck, or something needs a person to decide. One report from Monday of week 4:

> L6 stuck: signing certificate has not arrived; waiting on an outside party, 2 days so far (certificate application page, checked week 4 Monday 10:00). The unsigned build and auto-update are done and can be used for alpha.

By Friday of week 4, before alpha, L1–L5, L7 and L8 were merged into the main branch. L6's signing part waited for the certificate. The internal alpha used unsigned installers first.

## What the PM does

1. **Assign work by the queue table.** Only one line changes a code area at a time. Avoid conflicts by queuing, not by merging afterwards. For details, see [Run a swarm](https://coo1white.github.io/npi-pm-handbook/software/how-to/run-a-swarm/) (in Chinese).
2. **Look at four numbers every day**: how many lines are running, how many PRs are waiting for review, how many days the oldest PR has waited, and how many lines are stuck (and who each one is waiting for).
3. **When the review queue is more than one day of review, stop opening new lines.** Review first, open lines later. Merge one line, then open the next.
4. **Answer "stop and ask" questions the same day.** If you leave them, the agent is forced to guess, or the whole line just waits. If the answer is about a definition, write it in the decision log and link it from the card. Do not write a second copy in the card.
5. **Guard "do not touch".** When an agent needs to touch another line's area, the right move is to stop and ask, then open a new card and queue it — not to change it on the way.
6. **Report only the three cases**, and every number carries its source and time.

Where is the bottleneck? In review. Agents can hand back more PRs in a day than three people can read properly in a day. Adding agents does not add review capacity. See [Why the bottleneck moved from writing code to acceptance](../explanation/review-is-the-bottleneck.md). So in step 4, everything a machine can check goes to CI and the lead agent, and people read only the summary.

## Deliverables

- [ ] Daily line status table (running / waiting for review / stuck / merged)
- [ ] Queue table, updated as lines merge
- [ ] New definition decisions in the decision log (Kestrel: how reverts are detected)
- [ ] New task cards (Kestrel: L9)
- [ ] PRs merged into the main branch before alpha

## Where it most often goes wrong

!!! warning "Common traps"
    - **Two lines change one area at the same time, planning to merge at the end**: merging afterwards means understanding the intent of both lines at once. It is the most expensive work in review.
    - **Giving work to an agent just because it is idle**: the number of lines is set by review capacity, not by the number of agents.
    - **Watching only "how many are running", not "how many are waiting for review"**: many running lines look busy. Many PRs waiting for review means a jam is coming.
    - **Leaving "stop and ask" questions for days**: the agent finds a way around, or just waits. Both cost more than answering the same day.
    - **Reporting when nothing changed**: one "all fine" every 2 hours, and the one message that really needs a decision gets buried.

## Check yourself

1. In week 3 on Kestrel, some agents were idle and a developer wanted to open the remaining three lines. Why did the PM say no? Which number did the PM look at?
2. L1's agent found that the easiest way was to change a function in `core/pricing/`. What is the right way to handle this?
3. During parallel development, what four numbers does the PM look at every day?
4. After answering an agent's "stop and ask" question about a definition, where do you write the answer? Why?
5. Why is an idle agent not waste?

On the other line, the match is: the hardware line's [Build and FAT](../../hardware/tutorial/03-build-fat.md). Debug tasks are split by station, the completion rate is checked every day, and issues go into the MIL (master issue list) and are reviewed daily. Stations do not compete for the same machine; software lines do not compete for the same piece of code.
