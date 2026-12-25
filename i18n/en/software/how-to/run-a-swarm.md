---
source: software/how-to/run-a-swarm.md
source_sha: e760ff74d28d
---

# Run a swarm

Here, a "swarm" means one PM (project manager) running several AI coding agents at the same time, each working in parallel along its own line of work. The aim is that the work does **not get messy, does not collide, and does not pile up**.

**Result**: at the end of one round, every line has either merged into the main branch (the official copy of the code), or it is clearly stuck at a known point and waiting for a known person to decide. No agent is working on something that nobody can explain. No PR (pull request: changes handed in for review) sits unread.

## Before you start

- The product definition and the acceptance criteria are written (see the [product definition template](../reference/product-definition-template.md)). Starting a swarm without a definition means letting several agents each guess what you want.
- The repository, `AGENTS.md`, CI (continuous integration), accounts and permissions are set up and tested as described in [Get the repository ready before work starts](prepare-repo.md). If you only send out read-only review agents, it is enough that this type has passed the [permission test](agent-permissions.md#6).
- Count **how many PRs you can carefully review in one day**. That number decides how many lines you open, not the number of agents you could start. [Here is why](../explanation/review-is-the-bottleneck.md).

## Seven steps

### 1. Define { #1 }

The PM puts what this round must answer into one sentence, for example: "By the end of this round, we can demonstrate every criterion for entering alpha." This step is not handed to anyone.

### 2. Upfront review { #2 }

Look at the current state before work starts. Send out a few **read-only** agents, one per area. Each hands back 4–5 suggestions with evidence. Copy what to say from the [review agent prompt](../reference/task-card-template.md#reviewer). The PM reads them all and then picks: **only what moves you toward this round's one-sentence goal**. The rest goes to the Issue board.

### 3. Open lines { #3 }

Turn each picked suggestion into a [task card](../reference/task-card-template.md#template); for how to write one, see [Write a task card for an AI agent](write-agent-task-card.md). **One line = one card = one branch = one PR** (a branch is a separate copy of the code for one line's changes). When it is merged, the line ends.

### 4. Run in parallel { #4 }

In the first round, ask a developer to give the cards to the agents and watch them run, while you sit next to them and see it once. The key rule: **one code area is changed by only one line at a time.**

If two cards both need to change `core/pricing/`, the second one waits until the first one has merged. Resolving a conflict afterward means that someone has to understand the intent of both lines at the same time. That is the most expensive work in review.

**A queued line gets no branch and no agent. When the line in front has merged, start from the latest main branch.** "Write it now, hand it in later" is not queueing. See the case [Two agents change one file](../cases/two-agents-one-file.md).

**Even when the areas do not collide, a line may have to wait.** If the completion criteria of the later card need the result of the earlier one, wait until the earlier one has merged.

#### Line status table (it is also the queue table) { #line-table }

The status and the queue are kept in this one table only. Copy it and update it every day:

```markdown
This round's one-sentence goal: ____
Queued = no branch, no agent. The area is taken, a line it needs has not merged, or review is full: all of these mean queued.

| Line | Area | Status | Since when | What it is waiting for | Copy path and branch |
|---|---|---|---|---|---|
| L__ <title> | <one folder> | <running / waiting for review / stuck / queued / merged> | <date> | <which line to merge, who to answer; if nothing, write "nothing"> | <empty while queued> |
```

??? example "A completed example (Kestrel, week 3 Wednesday, excerpt, illustrative)"
    | Line | Area | Status | Since when | What it is waiting for | Copy path and branch |
    |---|---|---|---|---|---|
    | L3 subscription estimate | `core/pricing/` | Running | Week 2 Tuesday | Nothing | `wt/L3`, `line-3-plan-estimate` |
    | L5 first-use guide | `ui/` | Waiting for review | Week 3 Monday | A person to review it | `wt/L5`, `line-5-first-run` |
    | L7 multiple currencies | `core/pricing/` | Queued | Week 2 Tuesday | L3 to merge | |
    | L8 empty-state text | `ui/` | Queued | Week 2 Tuesday | L5 to merge | |

**The first time, open 3 lines.** After two weeks, look at what really happens: if fewer PRs come back each day than you can review in a day, add one line; if more, take one away. A card that says "plan first" also takes up a place while it waits for you to read the plan.

??? note "Could you skip queueing and let the agents resolve conflicts themselves? Public research and other ways of working (you can skip this)"
    Read 2026-12-22.

    - **In favor of splitting by area and queueing**: one study took agent PRs in the same repository that overlapped in time and tried merging them in pairs. About 20% of pairs from the same agent had text conflicts, and about 42% of pairs from different agents ([Xu et al.](https://arxiv.org/abs/2607.04697)). Letting agents talk to each other does not replace queueing: [CooperBench](https://arxiv.org/html/2601.13295) made two features overlap in the code on purpose. When the agents could send each other messages, most models had fewer conflicts, but the success rate did not clearly improve.
    - **A different conclusion**: [Cursor](https://cursor.com/blog/scaling-agents) has run several hundred agents at the same time. The agents resolved conflicts themselves. An "integrator" role that looked after quality and conflicts became the bottleneck instead, and was removed. [Anthropic had 16 agents write a compiler](https://www.anthropic.com/engineering/building-c-compiler), without a lead agent. It relied on tests to catch mistakes (the author says that the tests must be nearly perfect). Yet as soon as the agents met a big task that could not be split, they still overwrote each other's work.
    - **Starting with 3**: for agent teams, Claude Code's [starting advice](https://code.claude.com/docs/en/agent-teams) is 3–5 teammates.

    How to use these two conclusions (our inference): those teams relied on tests, and on the agents to sort things out among themselves. Neither article mentions a gate where a person approves every PR. You do have that gate, so review capacity limits your number of lines. If you want to open more, add checks first, then add agents. The lead agent only writes summaries, so that it does not become the new bottleneck.

### 5. Gate { #5 }

Every PR goes through three gates. The order cannot be reversed:

1. **CI**: if it is not green, the PR goes no further. What a machine can catch should not cost a person's time.
2. **The lead agent**: the agent that does the checking. It does not change code or resolve conflicts. It compares the PR with the task card and writes a summary. Copy what to say from the [lead agent prompt](../reference/task-card-template.md#lead-agent).
3. **A person**: reads the summary in [this order](../reference/task-card-template.md#read-summary), goes through the [PR review checklist](../reference/pr-review-checklist.md), and clearly says "merge". Agents do not merge by themselves, and do not add PRs to the merge queue by themselves.

There is only one exception: an auto-merge rule that a person has **written into the decision log** in advance; see [which repositories can do this](../explanation/review-is-the-bottleneck.md#who-merges). If nothing is written down, every PR waits for a person.

### 6. Trial { #6 }

Open a few separate **trial lines**. They write no code. They only use the product, from three angles:

| Angle | Who | What they look for |
|---|---|---|
| First use | A person who has never seen the code | Cannot install it, cannot understand it, cannot find where to start |
| Docs only | An AI agent given only the installer, the docs and the command line, not the source code | Docs that do not match what really happens; error messages that do not tell you what to do |
| Taking over | A person or agent who carries on with another line's half-done work. They need the source code, so give them the permissions of a coding line | Not enough handoff information; compare with the [handoff note template](../reference/handoff-template.md) |

Problems found in the trial go to the Issue board. They are scheduled into the next round by severity.

### 7. Report { #7 }

**Let events trigger reports. The schedule is only a safety net.** If the tool can send notifications by itself, use them. But a line that hangs, loses its connection, or runs on a computer that was shut down cannot send one. So keep a scheduled check (for example, every 2 hours; illustrative) that looks only for **lines that should have sent news but did not**.

**Report only in three situations**:

- A line is done (merged, or ready for review)
- A line is stuck (the same error remains after a different approach and two retries, it timed out, or it is waiting on someone outside)
- Something needs a person to decide (it hit a "stop and ask" condition on the card)

Every number carries **its source and time**, and you fetch the latest data before you report. For the template and how to check a report, see [Make progress reports verifiable](verifiable-progress-report.md). For what happens otherwise, see the case [The progress report was wrong](../cases/stale-progress-report.md).

## Isolation: one working copy per line { #isolation }

**Each line has its own working copy**: a separate copy of the code on disk, used by only one agent. Separate branches without separate folders are not enough. If several agents switch branches in **the same folder**, one agent's switch also carries the other agents' uncommitted changes along.

Ask the developers to set up the copies and the runtime environments. You check these points:

- **No two lines have the same copy path**: look at the last column of the [line status table](#line-table). Databases, ports and caches are separate too.
- **Read-only means read-only by permission**: review lines can write nothing in the repository, so several of them can run at once without getting in each other's way. Trial lines do not get the source code (except for the "taking over" angle), and can only write to their own temporary environment (they have to install software and export files). A sentence on the card that says "do not change anything" does not count.
- **Permissions are given per line**: what each type of line gets, and what it never gets, is in the [table of levels](agent-permissions.md#1).
- **When you close a line, its copy is deleted**: first confirm that the work has been merged or [handed over](../reference/handoff-template.md#accept), then a person says "delete".

??? note "For the person who configures this: how far your tool isolates, and what to watch for in git (you can skip this)"
    "Subagents", "agent teams" and "swarm" do not all work in the same way. First find out how far your tool isolates the agents for you. What it already does, you do not need to do by hand (read 2026-12-22, will change):

    | Form | Who coordinates | Does each agent have its own copy? |
    |---|---|---|
    | Subagents: helpers sent out by one session | The lead agent gives out the work and collects the results | Not by default. In [Claude Code](https://code.claude.com/docs/en/worktrees) you have to ask for worktrees or set `isolation: worktree` |
    | Agent teams | One leading agent; the members send each other messages | Not in [Claude Code](https://code.claude.com/docs/en/agent-teams), which asks you to divide the work by file. It is still an experimental feature and is off by default |
    | Background sessions, cloud agents | You do; each one runs on its own | Usually yes. A [Claude Code background session](https://code.claude.com/docs/en/agent-view) moves into a worktree automatically before it changes files, but a session that you started normally and then moved to the background keeps changing files where it was. The [Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent) gives each task a temporary environment and a branch |

    What the tool does not do, add yourself:

    - **Working copies**: if several agents share one system account, git worktrees (extra working folders linked to the same repository) are fine. But they share one set of git settings and hooks, so when one line changes them, the others are affected too. If each line has its own system account or container, **give each its own clone**; worktrees do not work there (tried 2026-12-22 with git 2.43). One copy holds only one branch. By default, git does not let two worktrees check out the same branch. Separate clones do not have this protection. Changes saved with `git stash` are shared by all the worktrees, so do not let agents use it to store things.
    - **Runtime environment**: a new worktree contains only committed files. Dependencies and `.env` do not come with it. Write a setup script: one command creates the copy, the branch, the dependency folder, the ports and the database, and at the end prints one line that you can paste straight into the [line status table](#line-table). Each line has its own local database, cache, temporary folder and test ports.
    - **Deleting copies**: git stops you if there are uncommitted changes, but ignored files such as `.env` or a local database are deleted without a warning.

## Merge order { #merge-order }

Two PRs that are each green are not always green together. So every PR must run CI again on **the latest main branch** before it merges.

- **If you have a merge queue, use it**, and leave both the re-run and the merge to the machine. Whether you can use one, and how to turn it on, is in the folded block at the end of this section; ask the developers to look. **Adding a PR to the queue is the same as saying "merge"**: once the checks pass, it merges automatically and nobody is asked again. So a person does this step.
- **Without a merge queue**, merge one at a time: after one merges, update the next one to the latest main branch, wait until CI has run again and is green, then merge it.

**Who updates it**: normally the agent that works on this line. If its permissions are locked to one folder, it cannot do the update, because new changes in other folders cannot be written. Then a developer does it. If the agent meets a conflict during the update, it stops and reports, and a person decides which side to keep.

**Running CI again before the merge does not replace queueing.** It only re-runs the checks you already have. In the case [Two agents change one file](../cases/two-agents-one-file.md), the line that merged later did run CI again. It was still green, and the mistake still got into the main branch.

When several PRs have passed all three gates on the same day, merge them (or add them to the queue) in this order:

1. **PRs that fix the main branch go first.** If the main branch is red (its CI checks fail), the PR that repairs it comes first, and the others wait.
2. **Shared things go next.** Scripts in `tools/` and functions that several lines need are merged early, so that the later lines can build on them.
3. **Changes that cannot be rolled back are merged alone.** Do not put a PR that changes a data format or an external interface in the same batch as other PRs. After you merge it, watch it for a while. If you have a merge queue, wait until it is empty before you add this PR.
4. **Within the same area, follow the order in the queue table.**
5. **For the rest, small PRs and PRs that have waited a long time go first.** Small ones merge quickly. If the old ones wait any longer, the work will have to be redone.

??? note "For the person who configures this: how to turn on a merge queue (you can skip this)"
    A person adds a PR that has passed the three gates to the queue. [GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/managing-a-merge-queue) combines it with the latest main branch and the PRs ahead of it in the queue, and runs the required checks. If they are green, it merges automatically. If they are red or there is a conflict, the PR is removed from the queue, and the PRs behind it are combined and checked again. Look at two things before you use it (read 2026-12-22):

    - **Whether you can use it**: public repositories owned by an organization can. For private repositories, the organization must be on GitHub Enterprise Cloud ([where it is available](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/merging-a-pull-request-with-a-merge-queue)). Repositories owned by a personal account are not included.
    - **CI needs one more trigger**: with GitHub Actions, add `merge_group` next to `pull_request` under `on:` in the workflow. If you forget it, the checks do not run and the PR cannot merge.

## Stop conditions: when the whole swarm stops

The "stop and ask" conditions for a single line are on its task card. The whole swarm needs stop conditions too. Write them in advance, so that when something happens you only match it to a row (numbers are illustrative):

| What happens | What stops | When it starts again |
|---|---|---|
| CI on the main branch is red | All merges (including the merge queue) and new lines stop. Only fix the main branch | The main branch is green |
| The PRs waiting for review add up to more than one day of review work, or the oldest has waited 2 days or more | No new lines | The PRs waiting for review are back to one day of review work or less |
| Two lines are found changing the same area | The line that opened later stops and goes into the queue table | The line that opened first has merged |
| On one line, the same error remains after a different approach and two retries | That line stops and reports | A person has answered |
| Agent spending reaches this round's budget (how to set it: [Control the cost of AI agents](control-agent-cost.md)) | No new lines. Running lines finish the current step, then stop | A person decides to add budget or cut scope |
| A definition in the product definition is overturned | All affected lines stop | The definition is settled and the cards are updated |
| There is a production incident (level 1 or 2) | All releases and rollout steps stop, except on the line that fixes the incident | The "service restored" notice is out, **and** the change that caused it is fixed or reverted in the next version. You do not have to wait until the issue is closed; see [Handle a production incident](handle-incident.md) |

**When a condition is met, stop. Do not wait for someone to say so.** On a single line, the agent stops by itself. For the whole swarm, whoever sees it first stops it and tells the PM at once. Stopping only means not going further: no new lines, no merges, no releases, and any auto-merge authorized in advance stops too. **Starting again is for the PM to say** (after a production incident, for the incident lead). An agent does not start again by itself.

## Things that always wait for a person

**Merge (including adding a PR to the merge queue or turning on auto-merge), release (including sending messages outside the team), delete (branches, data, files), spend money (buy a service, add capacity, use a paid API).** For merging, the only exception is the one under "Gate" above. Write this into `AGENTS.md`; the [template](../reference/agents-md-template.md) already has it. For the reason, and for which other actions can be authorized in writing in advance, see [How people and AI agents split the work](../../core/explanation/humans-and-agents.md#pre-authorize).

## When a round ends

Lines that did not merge: either close them, or write a [handoff note](../reference/handoff-template.md) and decide who takes them over in the next round. For rules you learned and incidents you had, follow the step [Project review](../tutorial/07-retro.md).

## Check yourself

1. Why can review lines not write to the repository? What can trial lines write, and what do they not get?
2. Two lines both need to change the same folder. Can the later one create its branch and start writing already? Why is "each changes it, then we merge" not recommended? When do two lines have to go one after the other even though their areas do not collide?
3. What are the three gates? Why can the order not be reversed? With a merge queue, which action counts as a person saying "merge"? Which changes do not need to ask a person every time?
4. How many lines do you open the first time? After two weeks, which number tells you to add or take away?
5. In which three situations do you report? What must every number carry? If you already get notifications when work is done, why keep a scheduled check?

On the hardware line, the counterpart is many stations working in parallel with a daily MIL (master issue list) meeting: see [Run a MIL meeting and drive issues to closure](../../core/how-to/run-mil.md).
