---
source: software/tutorial/index.md
source_sha: e53e9f4b7f38
---

# Tutorial: walk through software delivery with Kestrel

This section uses one **fictional project** to tie software delivery together. It is written the same way as the Falcon line on the hardware side. Each step explains: the goal of the step, what the PM (project manager) does, what must be delivered, and where things most often go wrong.

## Project background (fictional)

| Item | Details |
|---|---|
| Project name | Kestrel |
| Product | A small desktop app. It helps users see how much their AI coding agents cost, and whether the work they did really landed. |
| Users | Solo developers and small teams. Each person uses 2–6 AI coding agents at the same time. |
| Core features | Read the agent session records on the user's machine → work out the cost of each session → link sessions to commits and PRs (pull requests) → show whether those changes were merged into the main branch |
| Team | 1 PM (also the product owner), 2 developers, and 3–6 AI coding agents running at the same time |
| Platforms | The three main desktop systems. Installers must be signed. |
| Key milestones (illustrative) | Definition week 1 · alpha week 4 · beta week 7 · RC (release candidate) week 9 · GA (general availability) week 10 |

!!! note
    The project, features and numbers are all fictional. They are here to show the method.

## Seven steps

1. [Define the product and acceptance criteria](01-define.md): turn "I want a tool to see the cost" into criteria you can accept against
2. [Break down tasks and open lines](02-cards-and-lines.md): read-only agents review the current state; the PM picks what to do this round, writes task cards, one line per branch
3. [Parallel development](03-parallel.md): only one line changes a code area at a time; queue instead of merging afterwards; watch the review queue
4. [CI gate and merge](04-gate-and-merge.md): CI (continuous integration) → the lead agent checks against the completion criteria → a person reads the summary and decides to merge; the alpha stage gate
5. [Alpha / beta trials](05-alpha-beta.md): trial from three angles; all issues go onto one board; the beta stage gate
6. [Release the RC and GA](06-release.md): validate the release pipeline and rollback, release against the checklist, widen the rollout in stages
7. [Review](07-retro.md): a 5-line blameless review; what you learned goes into `AGENTS.md`, the decision log and CI

For the detailed way to do each step, read the how-to guide [Run a swarm](https://coo1white.github.io/npi-pm-handbook/software/how-to/run-a-swarm/) (in Chinese) alongside.

!!! tip "How to read this"
    Read it in order the first time, to see the whole picture. After that, jump to the [how-to guides](https://coo1white.github.io/npi-pm-handbook/software/how-to/) (in Chinese) when you need to know how to do something, and go to the [reference](https://coo1white.github.io/npi-pm-handbook/software/reference/) (in Chinese) to copy templates.

On the other line, the match is: [Walk through NPI with the Falcon line](../../hardware/tutorial/index.md).
