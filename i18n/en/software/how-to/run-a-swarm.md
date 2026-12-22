---
source: software/how-to/run-a-swarm.md
source_sha: 852785f19019
---

# Run a swarm

Here, a "swarm" means one PM (project manager) running several AI coding agents at the same time. Each agent works in parallel along its own line of work. Tools use names such as "subagents", "agent teams" and "swarm". These do not work in the same way, and they do not isolate the agents to the same degree (see [Isolation](#isolation)). The name does not matter. What matters is that after you go parallel, the work does **not get messy, does not collide, and does not pile up**.

**Result**: at the end of one round, every line has either merged into the main branch (the official copy of the code), or it is clearly stuck at a known point and waiting for a known person to decide. No agent is working on something that nobody can explain. No PR (pull request: changes handed in for review) sits unread.

## Before you start

- The product definition and the acceptance criteria are written (see [tutorial step 1](../tutorial/01-define.md)). Starting a swarm without a definition means letting several agents each guess what you want.
- The repository has an `AGENTS.md` file with the general rules.
- CI (continuous integration) can already catch the obvious mistakes (see [Use CI as a quality gate](ci-as-quality-gate.md)).
- Decide **how many PRs you can carefully review in one day**. That number decides how many lines you open, not the number of agents you could start. See [Why the bottleneck moved from writing code to acceptance](../explanation/review-is-the-bottleneck.md).

## Seven steps

### 1. Define

The PM writes the product definition and the acceptance criteria for this round. This step is not handed to anyone.

At the very top, put this round's goal in one sentence. For example: "By the end of this round, all four criteria for entering alpha can be demonstrated."

### 2. Review

Send out a few **read-only** review agents, one per area, to look at the current state. Give each agent one area (for example: data reading, cost calculation, user interface, install and update, documentation). Its task is to:

- Compare the area with the product definition and the acceptance criteria, and find what is missing
- Hand back 4–5 suggestions. Each one says: the problem, the evidence (file and line number, command output), the suggested change, and a size estimate

Read-only is important. Review agents do not change code. They only hand back suggestions. So several of them can run at the same time without getting in each other's way.

The PM reads all the suggestions and picks the ones for this round. **The test for picking is whether it moves you toward this round's one-sentence goal**, not whether the suggestion is good. Suggestions you do not pick go to the Issue board. They are not lost.

### 3. Open lines

Turn each picked suggestion into a task card (see [Write a task card for an AI agent](write-agent-task-card.md)). The rules:

- **One line = one card = one branch = one PR.** (A branch is a separate copy of the code for one line's changes.)
- Each card states its scope (the folder it may change) and what it must not touch.

### 4. Work in parallel

Start giving out the work. The key rule: **one code area is changed by only one line at a time.**

Avoid conflicts by queueing. Do not plan to fix them later by merging. If two cards both need to change `core/pricing/`, the second one waits until the first one has merged. A merge conflict (two lines changed the same place in different ways) costs a lot to fix afterwards: someone has to understand the intent of both lines at the same time. That is exactly the most expensive part of review.

Use a simple table to manage the queue:

| Area | Line changing it now | Waiting |
|---|---|---|
| `core/pricing/` | Line 3: subscription estimate | Line 7: multiple currencies |
| `export/` | Line 2: export reconciliation | — |
| `ui/` | Line 5: first-use guide | Line 8: empty-state text |

How many lines should you open? A rule of thumb: **the lines running at the same time should not be more than the number of PRs you can review in a day.** If a line hands back more than one PR a day, count the PRs handed back per day instead. A line whose card says "plan first" also takes up a place while a person reads the plan. For your first swarm, start with 3 lines (for agent teams, Claude Code's [starting advice](https://code.claude.com/docs/en/agent-teams) is 3–5 teammates).

What published experience says (read 2026-12-22):

- **In favor of splitting by area and queueing**: one study took agent PRs in the same repository that overlapped in time and tried merging them in pairs. About 20% of pairs from the same agent had text conflicts, and about 42% of pairs from different agents ([Xu et al.](https://arxiv.org/abs/2607.04697)). Letting agents talk to each other does not replace queueing: [CooperBench](https://arxiv.org/html/2601.13295) made two features overlap in the code on purpose. When the agents could send each other messages, most models had fewer conflicts, but the success rate did not clearly improve.
- **A different conclusion**: [Cursor](https://cursor.com/blog/scaling-agents) has run several hundred agents at the same time. The agents resolved conflicts themselves. An "integrator" role that looked after quality and conflicts became the bottleneck instead, and was removed. [Anthropic had 16 agents write a compiler](https://www.anthropic.com/engineering/building-c-compiler), without a lead agent. It relied on tests to catch mistakes (the author says that the tests must be nearly perfect). Yet as soon as the agents met a big task that could not be split, they still overwrote each other's work.

How to use these two conclusions (our inference): those teams relied on tests, and on the agents to sort things out among themselves. Neither article mentions a gate where a person approves every PR. You do have that gate, so review capacity limits your number of lines. If you want to open more, add checks first, then add agents. The lead agent only writes summaries. It does not change code or resolve conflicts for the lines, so that it does not become the new bottleneck.

### 5. Gate

When a line hands back a PR, it goes through three gates. The order cannot be reversed:

1. **CI**: machines first catch failed tests, failed builds, format problems and sensitive information. If CI is not green, the PR goes no further.
2. **The lead agent checks against the completion criteria**: one agent that coordinates the work goes through the completion criteria on the task card one by one. It writes a summary: whether each criterion is met, what the evidence is, and what is uncertain.
3. **A person reads the summary and decides whether to merge.** The person focuses on the "uncertain" part of the summary and on the intent of the change. They do not need to re-read, line by line, what the machines have already checked.

A person clearly says "merge". Agents do not merge by themselves, and they do not add PRs to the merge queue by themselves (see [Merge order](#merge-order)). The exception is an auto-merge rule that a person has written down in advance; see [Why not just let the agents merge on their own?](../explanation/review-is-the-bottleneck.md#who-merges).

### 6. Try it out

Open a few separate **trial lines**. They write no code. They only use the product, from three angles:

| Angle | Who | What they look for |
|---|---|---|
| First-time user | A person who has never seen the code | Cannot install it, cannot understand it, cannot find where to start |
| An agent that only sees command-line output and docs | An AI agent given only the installer, the docs and the command line, not the source code | Docs that do not match what really happens; error messages you cannot act on |
| Taking over | A person or agent who takes over half-done work from another line | Not enough handover information: how far it got, why it was done this way, what comes next |

Problems found in the trial go to the Issue board. They are scheduled into the next round by severity.

### 7. Report

**Let events trigger reports. The schedule is only a safety net.** When an agent finishes, stops to wait for a person, or gets a CI result, use notifications if the tool can send them. Do not keep asking every few minutes. But a line that hangs, loses its connection, or runs on a computer that was shut down cannot send a notification. So keep a scheduled check (for example, every 2 hours; illustrative) that looks only for **lines that should have sent news but did not**.

Whatever triggers it, **report only in three situations**:

- A line is done (merged, or ready for review)
- A line is stuck (the same error remains after two retries, it timed out, or it is waiting on someone outside)
- Something needs a person to decide (it hit a "stop and ask" condition on the card)

If none of the three has happened, do not report. In every report, every number carries **its source and time**:

> Line 3 has opened a PR, CI is green (CI page, 14:05). The main branch has 23 new commits this week (remote main branch, fetched at 14:10). Line 6 is stuck: the signing certificate has not arrived; waiting on someone outside, for 2 days now.

Before reporting, **fetch the latest data first**. Do not use an old local copy. If the result contradicts what you know, check it before you report. See the case [The progress report was wrong](../cases/stale-progress-report.md).

## Isolation: one working copy per line { #isolation }

"One line, one branch" is not enough. If several agents switch branches in **the same directory**, one agent's switch also carries the other agents' uncommitted changes (edits not yet saved to a branch) to the new branch.

First find out how far your tool isolates the agents for you. What it already does, you do not need to do by hand (read 2026-12-22; this will change):

| Form | Who coordinates | Does each agent have its own copy? |
|---|---|---|
| Subagents: helpers sent out by one session | The lead agent gives out the work and collects the results | Not by default. In [Claude Code](https://code.claude.com/docs/en/worktrees) you have to ask for worktrees or set `isolation: worktree` |
| Agent teams | One leading agent; the members send each other messages | Not in [Claude Code](https://code.claude.com/docs/en/agent-teams), which asks you to divide the work by file. It is still an experimental feature and is off by default |
| Background sessions, cloud agents | You do; each one runs on its own | Usually yes. A [Claude Code background session](https://code.claude.com/docs/en/agent-view) moves into a worktree automatically before it changes files, but a session that you started normally and then moved to the background keeps changing files where it was. The [Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent) gives each task a temporary environment and a branch |

What the tool does not do, add yourself:

- **Each line has its own working copy**: a separate clone (a full copy of the repository), or a git worktree (an extra working folder linked to the same repository). One copy holds only one branch and is used by only one agent. By default, git does not let two worktrees check out the same branch. Separate clones do not have this protection. Changes saved with `git stash` are shared by all the worktrees, so do not let agents use it to store things.
- **Each line has its own runtime environment**: a new worktree contains only committed files. Dependencies and `.env` do not come with it, so write a setup script. Each line uses its own local database, cache, temporary directory and test ports. None of these are shared.
- **Read-only agents are read-only by permission**: review lines and trial lines get no write access. A sentence on the card that says "do not change anything" is not enough.
- **Permissions are given per line**: an agent gets only the permissions that its line needs. Credentials for releases, paid accounts and production data are never kept where an agent can read them. For how to set and test them, see [Set permissions for AI agents](agent-permissions.md).
- **Everything is in the line status table**: the path of each line's working copy, the branch name, and who is using it. When you close a line, delete its copy too, but first confirm that the work has been merged or handed over, and wait for a person to say "delete". Git stops you if there are uncommitted changes, but ignored files such as `.env` or a local database are deleted without a warning.

## Merge order { #merge-order }

Two PRs that are each green are not always green together. So every PR must run CI again on **the latest main branch** before it merges.

**If you can use a merge queue, use it**, and leave this step to the machine. A person adds a PR that has passed the three gates to the queue. [GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue) combines it with the latest main branch and the PRs ahead of it in the queue, and runs the required checks. If they are green, it merges automatically. If they are red or there is a conflict, the PR is removed from the queue, and the PRs behind it are combined and checked again. Look at three things before you use it (read 2026-12-22):

- **Whether you can use it**: public repositories owned by an organization can. For private repositories, the organization must be on GitHub Enterprise Cloud ([where it is available](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/merging-a-pull-request-with-a-merge-queue)). Repositories owned by a personal account are not included.
- **CI needs one more trigger**: with GitHub Actions, add `merge_group` next to `pull_request` under `on:` in the workflow. If you forget it, the checks do not run and the PR cannot merge.
- **Adding a PR to the queue is the same as saying "merge"**: once the checks pass, it merges automatically and nobody is asked again. So a person does this step.

**Without a merge queue**, merge one at a time: after one merges, update the next one to the latest main branch, wait until CI has run again and is green, then merge it.

Both ways only re-run **the checks you already have**. In the case [Two agents change one file](../cases/two-agents-one-file.md), the line that merged later did run CI again. It was still green, and the mistake still got into the main branch. So you cannot skip splitting by area and queueing.

When several PRs have passed all three gates on the same day, merge them (or add them to the queue) in this order:

1. **PRs that fix the main branch go first.** If the main branch is red (its CI checks fail), the PR that repairs it comes first, and the others wait.
2. **Shared things go next.** Scripts in `tools/` and functions that several lines need are merged early, so that the later lines can build on them.
3. **Changes that cannot be rolled back are merged alone.** Do not put a PR that changes a data format or an external interface in the same batch as other PRs. After you merge it, watch it for a while. If you have a merge queue, wait until it is empty before you add this PR.
4. **Within the same area, follow the order in the queue table.**
5. **For the rest, small PRs and PRs that have waited a long time go first.** Small ones merge quickly. If the old ones wait any longer, the work will have to be redone.

## Stop conditions: when the whole swarm stops

The "stop and ask" conditions for a single line are on its task card. The whole swarm needs stop conditions too. Write them in advance, so that when something happens you only match it to a row (numbers are illustrative):

| What happens | What stops | When it starts again |
|---|---|---|
| CI on the main branch is red | All merges (including the merge queue) and new lines stop. Only fix the main branch | The main branch is green |
| The PRs waiting for review add up to more than one day of review work, or the oldest has waited 2 days or more | No new lines | The queue is back to one day of review work or less |
| Two lines are found changing the same area | The line that opened later stops and goes into the queue table | The line that opened first has merged |
| On one line, the same error remains after two retries | That line stops and reports | A person has answered |
| Agent spending reaches this round's budget | No new lines. Running lines finish the current step, then stop | A person decides to add budget or cut scope |
| A definition in the product definition is overturned | All affected lines stop | The definition is settled and the cards are updated |
| There is a production incident | All releases stop, except on the line that fixes the incident | The incident is closed; see [Handle a production incident](handle-incident.md) |

When a single line hits a condition, the agent first stops by itself, then reports. Stopping the whole swarm is for the PM to say. Starting again is always for the PM to say. An agent does not start again by itself.

## Things that always wait for a person

At any step, these actions wait until a person clearly says "do it": **merge (including adding a PR to the merge queue or turning on auto-merge), release, delete (branches, data, files), spend money (buy a service, add capacity, use a paid API)**. Write this sentence into `AGENTS.md`. There is only one exception: an authorization that a person has written down in advance. It says which kind of change it covers and when it stops being valid. Anything it does not cover still waits for a person. For the reason, see [How people and AI agents split the work](../../core/explanation/humans-and-agents.md).

## When a round ends

- Lines that did not merge: either close them, or write down where they are stuck and who takes them over in the next round.
- Lines you close: deleting a working copy or a branch also counts as deleting. The agent first lists what it wants to delete, and deletes only after a person says "delete".
- Rules learned this round: write them into `AGENTS.md` or into the rule file of the matching folder. Search first. If the rule exists, change that one. Only add a new one if it does not.
- If there was an incident: write a 5-line postmortem ([format](https://github.com/coo1white/npi-pm-handbook/blob/main/project/lessons.md), in Chinese). Do not blame anyone.

## Check yourself

1. Why are review agents set to read-only?
2. Two lines both need to change the same folder. What is the right way? Why is "each changes it, then we merge" not recommended?
3. What are the three gates? Why can the order not be reversed? With a merge queue, which action counts as a person saying "merge"?
4. From which three angles do trial lines use the product?
5. In which three situations do you report? What must every number carry? If you already get notifications when work is done, why keep a scheduled check?

On the hardware line, the counterpart is many stations working in parallel with a daily MIL (master issue list) meeting: see [Run a MIL meeting and drive issues to closure](../../core/how-to/run-mil.md), and the "one owner per station, set priority by the bottleneck" approach in [Mass-production ramp-up](../../hardware/tutorial/06-ramp.md).
