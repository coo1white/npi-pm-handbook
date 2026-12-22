---
source: software/tutorial/07-retro.md
source_sha: 9af687f69269
---

# 7. Review

**What this step decides**: where to put what this project learned, so that the next project and the next agent do not make the same mistakes.

A review is not a summary filed away in a folder. What you learned must go into **places that are read every time work starts**: rules for agents go into `AGENTS.md`, decisions go into the decision log, and anything that can be written as a check goes into CI (continuous integration).

## Inputs

- Plan vs actual: milestones, quality, scope
- The Issue board, decision log, reports and rollout log
- The incidents, and the near misses, in this project

## What happened on Kestrel at this step

Week 13, one week after GA (general availability) reached 100%. The PM (project manager) held a one-hour review meeting with the two developers. Before the meeting, the PM had an agent build a timeline from the board, the decision log and the reports, with the source and time for every number. The meeting was only for discussion, not for digging up data again.

**Plan vs actual** (illustrative numbers):

| Item | Plan | Actual | Reason for the gap | What to do next time |
|---|---|---|---|---|
| Alpha | Week 4 | Week 4 | — | Keep the one-sentence goal for each round, and the limit on lines running at once |
| Beta | Week 7 | Week 7 | Nearly delayed in week 6 by a wrong report | Reports carry source and time; already written into `AGENTS.md` |
| RC (release candidate) | Week 9 | RC1 week 9, RC2 week 10 | The rollback drill found a data migration that could not go back | Cards that change the data structure add "old versions can read it" to the completion criteria |
| GA | Week 10 | Week 11 | Same as above | Do a rollback drill earlier, during beta |
| Cost error | ≤ 3% | 2.1% | — | — |

The 2.1% in the last row is recorded as "3 users' November bills, checked week 12 Wednesday", not "about 2%".

**One incident, one 5-line postmortem.** A blameless postmortem asks "where did the process make it easy for this to happen?", not "who made the mistake?". The same goes for mistakes made by agents: do not write "the agent is unreliable"; write what the rules were missing. This is the one for the RC1 rollback drill, written the same week RC2 passed:

```
Date: week 9 Thursday
What happened: in the RC1 rollback drill, after going back to beta 2, the app showed an error at startup and could not open local data (no data lost)
Cause (one sentence): the data migration that came with the cold start fix only considered upgrading forward; neither the task card nor the checklist required old versions to read the new structure
How it was fixed: automatic backup before migration + new column optional for old versions; RC2 drill passed (drill record, week 10 Tuesday)
How to prevent it next time: add "old versions can read it when the data structure changes" to the task card template; move the rollback drill forward to beta; PM, before week 12 Friday
```

**What was learned goes into four places:**

| Where | What goes there | What Kestrel put there this time |
|---|---|---|
| `AGENTS.md` | Rules to follow every time from now on, written for agents | Fetch the latest data before reporting, and write the source and time for every number; do not skip or delete tests to make CI green; when changing the data structure, write the migration, the backup and old-version compatibility tests together |
| Decision log | Why this choice was made this time, one line: date + one sentence + reason | Only revert commits and PRs (pull requests) with "Revert" in the title count as reverts; a mid-month switch of billing plan is split by day; GA delayed one week, because we do not release with a migration that cannot be rolled back |
| CI | Anything that can be written as a machine check | New check: the number of skipped tests can only go down, never up |
| Issue board | What is not finished, with an owner | Assessment of moving off the key dependency (Developer A, week 14); 15 candidate suggestions moved to the next version |

Before adding rules to `AGENTS.md`, the PM searched it first. "Merging, releasing, deleting and spending money wait for a person to say so clearly" had been there since week 1, so it was not added again. The rule about tests used to say only "do not delete tests". This time it was changed to "do not skip or delete tests". The existing rule was changed; no second rule was added.

## What the PM does

1. **Put together plan vs actual**, with the source and time for every number. Numbers from memory do not go into the review.
2. **Write a 5-line postmortem for every incident**: date, what happened, cause (one sentence), how it was fixed, how to prevent it next time (action, owner, date). For the format, see the [blank template](https://github.com/coo1white/npi-pm-handbook/blob/main/project/lessons.md) (in Chinese). Write one for near misses too.
3. **No blame.** Write what the process and rules were missing, not whose fault it was. If reviews assign blame, nobody tells the truth next time.
4. **Put what you learned in the right place**: rules go into `AGENTS.md`, decisions into the decision log, checks into CI, unfinished work onto the board. Agents do not read the review document itself. A rule written only in a review is as good as not written.
5. **Search before you add.** If `AGENTS.md` already has a similar rule, change that one; only add a new one if there is none. Each rule lives in one place only.
6. **Wrap up**: on the Issue board, every blocker and major issue is either closed or moved to the next version with a named owner; the `CHANGELOG` is written; every unmerged line is either closed or has a note on who picks it up in the next version.

## Deliverables

- [ ] Plan vs actual table (numbers with source and time)
- [ ] A 5-line postmortem for each incident
- [ ] Updates to `AGENTS.md` (which rules were added or changed)
- [ ] Decision log filled in
- [ ] New CI checks
- [ ] Issue board wrap-up: items moved to the next version, with owners

## Where it most often goes wrong

!!! warning "Common traps"
    - **The review turns into blame**: everyone starts explaining why it was not their fault, and nobody says the real cause.
    - **"How to prevent it next time" written as "improve communication"**: no action, owner or date means nothing was written.
    - **Rules written only in the review document**: when the next agent starts work, it reads `AGENTS.md`, not the review.
    - **`AGENTS.md` only grows, never changes**: it gets longer and contradicts itself, and agents do not know which rule to follow.
    - **Numbers from memory**: "we merged more than 60 PRs", "the error was about 2%". With no source and time, nobody can check them.
    - **Decisions kept only in chat**: three months later nobody remembers why that choice was made, and the same argument happens again.

## Check yourself

1. What are the five lines of a 5-line postmortem? How detailed must "how to prevent it next time" be?
2. In a blameless postmortem, how should you write a mistake made by an agent?
3. Of the things learned, which go into `AGENTS.md`, which into the decision log, and which into CI?
4. What must you do before adding a rule to `AGENTS.md`? Why?
5. What is missing from the sentence "this project merged more than 60 PRs"?

On the hardware line, the counterpart is [Close-out and review](../../hardware/tutorial/07-closeout.md). It is the same: plan vs actual, root cause, what to do next time, and then the lessons go into the lessons-learned library and the design standards. On the software side, the lessons-learned library is `AGENTS.md`, the decision log and CI.
