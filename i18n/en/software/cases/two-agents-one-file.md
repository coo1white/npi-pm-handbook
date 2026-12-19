---
source: software/cases/two-agents-one-file.md
source_sha: a00f6362696f
---

# Two agents change one file: both PRs were green, but together they were wrong

> Tags: parallel work · merge conflicts · rollback · fictional project Kestrel (numbers are illustrative)

## Situation

Week 3 of Kestrel, one week before alpha. For the first time, the PM (project manager) had opened 5 lines of work at once. There was no rule yet that "one area is changed by only one line at a time".

Two of the lines both touched `core/pricing/rates.py`. This file holds a table of unit prices and some calculation logic:

- **Line 3, "subscription estimate"**: calculates an "equivalent pay-as-you-go cost" for subscription users. It changed the subscription rows in the price table, and added an estimate function with tests.
- **Line 7, "multiple currencies"**: lets the price table support several currencies. It changed the whole price table to a new structure.

Each line's PR (pull request) was green in CI (continuous integration), and the lead agent's summary for each said "all done criteria met".

On Tuesday morning, the PM merged line 3 first. In the afternoon, line 7's agent rebased its branch onto the new main branch, hit a conflict, resolved it by itself, and ran CI again. It was still green. The PM read the summary and merged line 7.

On Wednesday morning, the agent on the trial line reported: "Costs for subscription users show as 0 again, the same as last week."

## Decision

The PM looked at line 7's changes first. The cause was found quickly. When the agent resolved the conflict, it kept its own side's new structure for the price table. The subscription rows that line 3 had changed were overwritten as a whole. Line 3's estimate function was still there, and so were its tests. But the tests used unit prices made up inside the test, and did not read the real price table. So CI was still green.

The summary did in fact say "resolved 1 conflict during rebase". It was item 6, and the PM missed it.

Possible options:

1. **Let line 7's agent keep fixing it**: tell it to put the subscription rows back. Fastest.
2. **Take back line 7 and redo it on the latest main branch**: the main branch goes back to the state after line 3 merged, and line 7 is redone from that state.
3. **The PM merges it by hand**: open the file and piece the two sides' changes together.

We chose 2. The problem with 1: line 7's agent had just made a mistake in the same place. It did not understand line 3's intent. Letting it guess again kept the risk. And a fix stacked on a mistake makes the history hard to read later. 3 could work, but the PM would have to understand both lines' intent at the same time. That is the most expensive kind of review, and a manual merge this time would have no check behind it. 2 was cleanest: go back to a known-good state, and the conflict itself no longer exists.

Luckily this was before alpha. There was only an internal trial, and no outside users were affected.

## What we did

1. **Revert line 7's merge.** The main branch went back to the state after line 3 merged. The trial line checked again: subscription costs were back to normal.
2. **Reopen line 7**: redo it on the new main branch. The task card now said "the subscription rows in the price table are defined by line 3; when you change the structure, keep their values". The redo took half a day, and it merged the next day.
3. **Add a test**: read the real price table directly, and check that the estimate for subscription users is not 0. This test fails on the old, wrong version.
4. **Add a queueing rule**: create an area queue table. One code area is changed by only one line at a time. The second line waits until the first one has merged. See step 4 of [Run a swarm](../how-to/run-a-swarm.md).
5. **Change "stop and ask"**: add one rule to `AGENTS.md` in the root: "If a conflict appears during a rebase or merge, stop and report. Do not resolve it yourself." (We searched first: there was no similar rule.)
6. **Change the summary format**: for a PR that resolved conflicts, the first line of the summary says where the conflict was and which side was kept. This went into the [PR review checklist](../reference/pr-review-checklist.md).

## Result

- No outside users were affected. Alpha started on the original date.
- Over the next 6 weeks, no two lines changed the same area at the same time again. Conflicts fell from 3–4 a week to 0.
- Twice, an agent hit a conflict during a rebase (both times in documentation files). Both times it stopped and reported under the new rule, and the PM decided how to handle it. Each took under 10 minutes.

## Lessons learned

In the 5-line format ([example](https://github.com/coo1white/npi-pm-handbook/blob/main/project/lessons.md), in Chinese):

```
Date: Week 3, Wednesday
What happened: after line 7 merged, it overwrote line 3's subscription prices; costs for subscription users showed as 0; the trial line found it
Cause (one sentence): two lines changed the same file at once; the agent resolved the conflict itself and kept its own side; the tests did not read the real price table, so CI did not catch it
How it was fixed: reverted line 7's merge; line 7 was redone on the new main branch
How to prevent it next time: area queue table + "stop and ask on conflicts" in AGENTS.md + a test that reads the real price table; PM; same day
```

- **What we did right**: we did not keep stacking fixes on a mistake. We went back to a known-good state first.
- **What we would do differently**: when opening lines, check them folder by folder. If two cards touch the same area, the second one goes straight into the queue.
- **Principle**: **avoid conflicts by queueing, not by merging after the fact.** Two green PRs are not always green together. Only a check that runs on the merged state can prove it.

On the hardware line, the counterpart is two engineers changing the parameters or program of the same machine at the same time, without going through the change process, so the later change overwrites the earlier one. The fix is the same: queue changes to the same machine, go through an ECN (engineering change notice), and when something goes wrong, find what changed first (see [Materials and changes](https://coo1white.github.io/npi-pm-handbook/hardware/reference/materials-and-changes/) and [Handle a line abnormality](https://coo1white.github.io/npi-pm-handbook/hardware/how-to/handle-line-abnormality/), both in Chinese).
