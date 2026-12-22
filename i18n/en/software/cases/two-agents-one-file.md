---
source: software/cases/two-agents-one-file.md
source_sha: 0ef4c1ffa870
description: "Case: two AI agents change the same file on two branches. Both PRs pass CI, but together they are wrong. What the PM changed about queued work."
---

# Two agents change one file: both PRs were green, but together they were wrong

> Tags: parallel work · merge conflicts · rollback · fictional project Kestrel (numbers are illustrative)

## Situation

Week 3 of Kestrel, one week before alpha. The first 5 lines of work had not all merged yet. The queue table had existed since week 2. It said that L7 and L3 both change `core/pricing/`, and that L7 opens only after L3 merges. But the table did not say what "queued" means.

On Wednesday, Developer A wanted to open more lines. The PM (project manager) said to review first and open no new lines (see the tutorial, [Parallel development](../tutorial/03-parallel.md)). Developer A took this to mean "just do not open a PR (pull request)", and let L7's agent start writing on its own branch, to hand in after L3 merged. So two lines were changing `core/pricing/rates.py` at the same time. This file holds a table of unit prices and some calculation logic:

- **L3, "subscription estimate"**: calculates an "equivalent pay-as-you-go cost" for flat-rate subscribers. It changed the subscription rows in the price table, and added an estimate function with tests.
- **L7, "multiple currencies"**: lets the price table support several currencies. It changed the whole price table to a new structure.

The PRs that the two lines handed in later were each green in CI (continuous integration), and the lead agent's summary for each said "all completion criteria met".

On Thursday afternoon, the PM merged L3. On Friday, L7's agent rebased its branch (moved its changes on top of the new main branch), hit a conflict (both lines had changed the same rows), resolved it by itself, and ran CI again. It was still green. The PM thought L7 had been opened from the new main branch only that morning, read the summary, and merged L7.

On Monday morning of week 4, a trial line opened early, ahead of alpha, reported: "Costs for flat-rate subscribers show as 0 again, the same as before L3 merged."

## Decision

The PM looked at L7's changes first. The cause was found quickly. When the agent resolved the conflict, it kept its own side's new structure for the price table. The subscription rows that L3 had changed were completely overwritten. L3's estimate function was still there, and so were its tests. But the tests used unit prices made up inside the test, and did not read the real price table. So CI was still green.

The summary did in fact say "resolved 1 conflict during rebase". It was item 6, and the PM missed it.

Possible options:

1. **Let L7's agent keep fixing it**: tell it to put the subscription rows back. Fastest.
2. **Revert L7 (undo its merge) and redo it on the latest main branch**: the main branch goes back to the state after L3 merged, and L7 is redone from that state.
3. **The PM merges it by hand**: open the file and piece the two sides' changes together.

We chose 2. The problem with option 1 is that L7's agent had just made a mistake in the same place, and it did not understand L3's intent. If it guessed again, the risk would still be there. And a fix stacked on a mistake makes the history hard to read later. Option 3 could work, but the PM would have to understand both lines' intent at the same time. That is the most expensive kind of review, and a manual merge this time would have no check behind it. Option 2 was the cleanest: go back to a known-good state, and the conflict itself no longer exists.

## What we did

1. **Revert L7's merge.** The main branch went back to the state after L3 merged. The trial line checked again: subscription costs were back to normal.
2. **Reopen L7**: redo it on the new main branch. The task card now said "the subscription rows in the price table are defined by L3; when you change the structure, keep their values". Redoing it took half a day, and it was merged the next day.
3. **Add a test**: read the real price table directly, and check that the estimate for flat-rate subscribers is not 0. This test fails on the old, wrong version.
4. **Make the queueing rule explicit**: one code area is changed by only one line at a time. A queued line gets no branch and no agent. A line counts as open only when the line before it has merged and its branch is created from the latest main branch. See the "Run in parallel" step of [Run a swarm](../how-to/run-a-swarm.md).
5. **Change "stop and ask"**: add one rule to `AGENTS.md` in the root: "If a conflict appears during a rebase or merge, stop and report. Do not resolve it yourself." (We searched first: there was no similar rule.)
6. **Change the summary format**: for a PR that resolved conflicts, the first sentence under the summary's title says where the conflict was and which side was kept. This went into the [PR review checklist](../reference/pr-review-checklist.md).

## Result

- There were no external users yet, so none were affected. Alpha started on the original date.
- Over the next 6 weeks, no line started early again, and no two lines changed the same area at the same time. There were 0 conflicts in code files.
- Documentation files had 2 rebase conflicts. Both times the agent stopped and reported under the new rule, and the PM decided how to handle it. Each took under 10 minutes.

## Lessons learned

In the [5-line format](../tutorial/07-retro.md#five-lines):

```
Date: Week 4, Monday
What happened: L7's merge overwrote L3's subscription prices; costs for flat-rate subscribers showed as 0; the trial line found it
Cause (one sentence): L7 started while it was still queued, so two lines changed the same file at once; the agent resolved the conflict itself and kept its own side; the tests did not read the real price table, so CI did not catch it
How it was fixed: reverted L7's merge; L7 was redone on the new main branch
How to prevent it next time: no branch and no agent for a queued line + "stop and ask on conflicts" in AGENTS.md + a test that reads the real price table; PM; same day
```

- **What we did right**: we did not keep stacking fixes on a mistake. We went back to a known-good state first.
- **What we would do differently**: on the day the queue table is created, write down that "queued = no branch, no agent". A table that only lists the order does not stop a well-meant early start.
- **Principle**: **avoid conflicts by queueing, not by merging after the fact.** Two green PRs are not always green together. Only checks that run on the merged state, and read the real data, can prove that they are.

On the hardware line, the counterpart is two engineers changing the parameters or program of the same machine at the same time, without going through the change process, so the later change overwrites the earlier one. The fix is the same: queue changes to the same machine, go through an ECN (engineering change notice), and when something goes wrong, first look for what changed (see [Materials and change management quick reference](../../hardware/reference/materials-and-changes.md) and [Handle an abnormality on the line](../../hardware/how-to/handle-line-abnormality.md)).
