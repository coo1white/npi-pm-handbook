---
source: software/how-to/run-a-swarm.md
source_sha: e48ed1166bb2
---

# Run a swarm

Here, a "swarm" means one PM (project manager) running several AI coding agents at the same time. Each agent works in parallel along its own line of work. Some tools call this "agent teams" or a "swarm". The name does not matter. What matters is that after you go parallel, the work does **not get messy, does not collide, and does not pile up**.

**Result**: at the end of one round, every line has either merged into the main branch, or it is clearly stuck at a known point and waiting for a known person to decide. No agent is "doing who knows what". No PR (pull request) sits unread.

## Before you start

- The product definition and the acceptance criteria are written (see [tutorial step 1](https://coo1white.github.io/npi-pm-handbook/software/tutorial/01-define/), in Chinese). Starting a swarm without a definition means letting several agents each guess what you want.
- The repository has an `AGENTS.md` file with the general rules.
- CI (continuous integration) can already catch the obvious mistakes (see [Use CI as a quality gate](ci-as-quality-gate.md)).
- Decide **how many PRs you can carefully review in one day**. That number decides how many lines you open, not the number of agents you could start. See [Why the bottleneck moved from writing code to acceptance](https://coo1white.github.io/npi-pm-handbook/software/explanation/review-is-the-bottleneck/) (in Chinese).

## Seven steps

### 1. Define

The PM writes the product definition and the acceptance criteria for this round. This step is not handed to anyone.

Put the question for this round at the very top, in one sentence. For example: "By the end of this round, all five alpha acceptance criteria can be demonstrated."

### 2. Review

Send out a few **read-only** review agents, one per area, to look at the current state. Give each agent one area (for example: data reading, cost calculation, user interface, install and update, documentation). Its task is to:

- Compare the area with the product definition and the acceptance criteria, and find what is missing
- Hand back 4–5 suggestions. Each one says: the problem, the evidence (file and line number, command output), the suggested change, and a size estimate

Read-only is important. Review agents do not change code. They only hand back suggestions. So several of them can run at the same time without getting in each other's way.

The PM reads all the suggestions and picks the ones for this round. **The test for picking is whether it moves this round's one sentence forward**, not whether the suggestion is good. Suggestions you do not pick go to the Issue board. They are not lost.

### 3. Open lines

Turn each picked suggestion into a task card (see [Write a task card for an AI agent](write-agent-task-card.md)). The rules:

- **One line = one card = one branch = one PR.**
- Each card states its scope (the folder it may change) and what it must not touch.

### 4. Work in parallel

Start giving out the work. The key rule: **one code area is changed by only one line at a time.**

Avoid conflicts by queueing. Do not plan to fix them later by merging. If two cards both need to change `core/pricing/`, the second one waits until the first one has merged. A merge conflict after the fact costs a lot: someone has to understand the intent of both lines at the same time. That is exactly the most expensive part of review.

Use a simple table to manage the queue:

| Area | Line changing it now | Waiting |
|---|---|---|
| `core/pricing/` | Line 3: subscription estimate | Line 7: multiple currencies |
| `export/` | Line 2: export reconciliation | — |
| `ui/` | Line 5: first-use guide | Line 8: empty-state text |

How many lines should you open? A rule of thumb: **the lines running at the same time should not be more than the number of PRs you can review in a day.**

### 5. Gate

When a line hands back a PR, it goes through three gates. The order cannot be reversed:

1. **CI**: machines first catch failed tests, failed builds, format problems and sensitive information. If CI is not green, the PR goes no further.
2. **The lead agent checks against the done criteria**: one agent that coordinates the work goes through the done criteria on the task card one by one. It writes a summary: whether each criterion is met, what the evidence is, and what is uncertain.
3. **A person reads the summary and decides whether to merge.** The person focuses on the "uncertain" part of the summary and on the intent of the change. They do not need to re-read, line by line, what the machines have already checked.

A person clearly says "merge". Agents do not merge by themselves.

### 6. Try it out

Open a few separate **trial lines**. They write no code. They only use the product, from three angles:

| Angle | Who | What they look for |
|---|---|---|
| First-time user | A person who has never seen the code | Cannot install it, cannot understand it, cannot find where to start |
| An agent that only sees command-line output and docs | An AI agent given only the installer, the docs and the command line, not the source code | Docs that do not match what really happens; error messages you cannot act on |
| Taking over | A person or agent who takes over half-done work from another line | Not enough handover information: how far it got, why it was done this way, what comes next |

Problems found in trial go to the Issue board. They are sorted by severity into the next round.

### 7. Report

Set a scheduled check (for example, every 2 hours). But **report only in three situations**:

- A line is done (merged, or ready for review)
- A line is stuck (the same error still fails after two retries, a timeout, or waiting on someone outside)
- Something needs a person to decide (it hit a "stop and ask" condition on the card)

If none of the three has happened, do not report. In every report, every number carries **its source and time**:

> Line 3 has opened a PR, CI is green (CI page, 14:05). The main branch has 23 new commits this week (remote main branch, fetched at 14:10). Line 6 is stuck: the signing certificate has not arrived; waiting on someone outside, for 2 days now.

Before reporting, **fetch the latest data first**. Do not use an old local copy. If the result contradicts what you know, check it before you report. See the case [The progress report was wrong](../cases/stale-progress-report.md).

## Things that always wait for a person

At any step, these actions wait until a person clearly says "do it": **merge, release, delete (branches, data, files), spend money (buy a service, add capacity, use a paid API)**. Write this sentence into `AGENTS.md`. For the reason, see [How humans and AI agents split the work](https://coo1white.github.io/npi-pm-handbook/core/explanation/humans-and-agents/) (in Chinese).

## When a round ends

- Lines that did not merge: either close them, or write down where they are stuck and who takes them over in the next round.
- Rules learned this round: write them into `AGENTS.md` or into the rule file of the matching folder. Search first. If the rule exists, change that one. Only add a new one if it does not.
- If there was an incident: write a 5-line postmortem ([example](https://github.com/coo1white/npi-pm-handbook/blob/main/project/lessons.md), in Chinese). Do not blame anyone.

## Check yourself

1. Why are review agents set to read-only?
2. Two lines both need to change the same folder. What is the right way? Why is "each changes it, then we merge" not recommended?
3. What are the three gates? Why can the order not be reversed?
4. From which three angles do trial lines use the product?
5. In which three situations does the scheduled report go out? What must every number carry?

On the hardware line, the counterpart is many stations working in parallel with a daily MIL (Master Issue List) meeting: see [Run a MIL meeting and close issues](../../core/how-to/run-mil.md), and the "one owner per station, set priority by the bottleneck" approach in [Mass-production ramp-up](../../hardware/tutorial/06-ramp.md).
