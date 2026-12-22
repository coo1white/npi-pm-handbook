---
source: software/tutorial/index.md
source_sha: 3c6946f01a6a
---

# Tutorial: walk through software delivery with Kestrel

This section uses one **fictional project** to tie software delivery together. The project, its features and its numbers are all made up, to show the method. It is written the same way as the Falcon line on the hardware side. Each step explains: the goal of the step, what the PM (project manager) does, and what must be delivered.

## Project background (fictional)

| Item | Details |
|---|---|
| Product | Kestrel, a small desktop app. It helps users see how much their AI coding agents cost, and whether the work they did really landed. |
| Users | Solo developers and small teams. Each person uses 2–6 AI coding agents at the same time. |
| Core features | Read the agent session records on the user's machine → work out the cost of each session → link sessions to commits (saved code changes) and PRs (pull requests: changes handed in for review) → show whether those changes were merged into the main branch (the official copy of the code) |
| Team | 1 PM (also the product owner), 2 developers, and 3–6 AI coding agents running at the same time |
| Platforms | The three main desktop operating systems. Installers must be signed. |
| Key milestones (illustrative) | Definition week 1 · enter alpha week 4 · enter beta week 7 · RC (release candidate) week 9 · GA (general availability) week 10 |

## A few words first { #words }

| Word | What it is | A way to remember it |
|---|---|---|
| Repository | The place that holds all the code and its full change history | A drawing library with complete revision records |
| Main branch (`main`) | The one copy of the code that everyone treats as official | The current controlled version |
| Branch, commit | A branch is a separate copy that you change on its own. A commit saves one change and says what was changed | A trial copy of a drawing; one line in the revision record |
| PR (pull request), merge | A PR asks to bring a branch into the main branch. Once it is approved, the merge makes it official | The changed drawing, sent for approval; once approved, the ECN (engineering change notice) takes effect |
| CI (continuous integration) | A set of checks that runs by itself every time something is sent in. It only checks what somebody has written a check for | In-line inspection |
| Lead agent | One agent you name to check work against the completion criteria and write a summary. It does not write code | The person who puts the inspection records together, not the person who releases the lot |

## Seven steps

1. [Define the product and acceptance criteria](01-define.md): turn "I want a tool to see the cost" into criteria that can be used for acceptance
2. [Break down tasks and open lines](02-cards-and-lines.md): read-only agents review the current state; the PM picks what to do this round and writes it up as task cards; one branch (a separate copy of the code) per line of work
3. [Parallel development](03-parallel.md): only one line changes a code area at a time; queue instead of merging afterward; watch the review queue
4. [CI gate and merge](04-gate-and-merge.md): CI → the lead agent checks against the completion criteria → a person reads the summary and decides whether to merge; the gate into alpha
5. [Alpha / beta trials](05-alpha-beta.md): trial from three angles; all issues go onto one board; the gate out of beta
6. [Release the RC and GA](06-release.md): validate the release pipeline and rollback, approve the release using the checklist, widen the rollout in stages
7. [Review](07-retro.md): a 5-line blameless postmortem; what you learned goes into `AGENTS.md`, the decision log and CI

The first time, read the steps in order to see the whole picture. After step 4, do the [exercise: can this PR be merged?](practice-review.md). If you do not know a word, look it up in the [glossary](../../core/reference/glossary.md). After that, go to the [how-to guides](../how-to/index.md) for the detailed way to do things (start with [Run a swarm](../how-to/run-a-swarm.md)), and copy templates from the [reference](../reference/index.md).

??? tip "Taking over a product that is already running? Read this way in week one, and do not send out agents that write code yet"
    1. **Day 1**: ask for three numbers: how many PRs are open, how many days the oldest one has been open, and how many PRs the team can review in a day. If the product already has users, ask a developer to show you one rollback to the previous version. Read the blank form in the [product definition template](../reference/product-definition-template.md) and [step 2](02-cards-and-lines.md). Write the current state on one page. For any blank you cannot fill, go and ask someone. If you are taking over from another person, see [Take over a project midway](../../core/how-to/take-over-project.md) for what to ask in the handover meeting and how to verify the status.
    2. **Day 2**: on the permissions page, read the [table of permission levels](../how-to/agent-permissions.md#1), the [permission sheet](../how-to/agent-permissions.md#5) and the [test table](../how-to/agent-permissions.md#6). Fill in one permission sheet for read-only review. When a developer has run the tests that a read-only line must pass, you can [send out review agents](../reference/task-card-template.md#reviewer) to look at the current state. Agents that write code wait until the [repository is ready](../how-to/prepare-repo.md#existing).
    3. **Day 3**: do the [exercise](practice-review.md) and read [part 3 of the review checklist](../reference/pr-review-checklist.md#pm).
    4. **Before day 4**: read the first three steps of [Handle a production incident](../how-to/handle-incident.md).

On the hardware line, the counterpart is [Walk through NPI with the Falcon line](../../hardware/tutorial/index.md).
