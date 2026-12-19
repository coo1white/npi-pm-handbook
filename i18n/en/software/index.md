---
source: software/index.md
source_sha: 4d8c6346fdf8
---

# Software delivery line

This line is about **how to take a software product from an idea to general release**. It focuses on one new way of working: one PM (project manager), with a few people, runs several AI coding agents in parallel at the same time. Some tools call these parallel agents "agent teams" or a "swarm".

**The conclusion first**: the tools have changed, but the skeleton of project management has not. Definitions, acceptance criteria, the issue list, stage gates and reviews: the same set of methods used on the hardware line works here too. What has changed is where the bottleneck is. Writing code has become cheap. **Judging "did we build it right?" is now the most expensive step.**

## How this line relates to the hardware line

The two lines share one set of core methods, kept in the shared core:

- [How to set stage gates](https://coo1white.github.io/npi-pm-handbook/core/explanation/stage-gates/) (in Chinese): the gates on both lines use the same structure
- [How humans and AI agents split the work](https://coo1white.github.io/npi-pm-handbook/core/explanation/humans-and-agents/) (in Chinese): what you can hand over, and what you cannot
- [Hardware ↔ software crosswalk](../core/reference/crosswalk.md): what EVT matches, what ECN matches, paired up by "what is being validated"
- [Run a MIL meeting and close issues](../core/how-to/run-mil.md) and [Write a FACA report](../core/how-to/write-faca.md): the issue list and root-cause analysis work the same on both sides

If you know hardware NPI (New Product Introduction) well, read the crosswalk first, then this line.

## The seven-step method

One seven-step method comes up again and again on this line. Where each step is explained:

| Step | In one sentence | Explained in |
|---|---|---|
| 1. Define | The PM writes the product definition and acceptance criteria. This is not outsourced. | [Tutorial step 1](tutorial/01-define.md) |
| 2. Review | Send out a few read-only reviewer agents. Each looks at the current state of one area and hands back 4–5 suggestions. | [Run a swarm](https://coo1white.github.io/npi-pm-handbook/software/how-to/run-a-swarm/) (in Chinese) |
| 3. Open lines | Write each suggestion as one task card. One line, one branch. | [Write a task card for an AI agent](https://coo1white.github.io/npi-pm-handbook/software/how-to/write-agent-task-card/) (in Chinese) |
| 4. Run in parallel | Only one line changes a given code area at a time. Avoid conflicts by queuing, not by merging afterwards. | [Run a swarm](https://coo1white.github.io/npi-pm-handbook/software/how-to/run-a-swarm/) (in Chinese) |
| 5. Gate | First CI (continuous integration) must pass. Then the lead agent checks against the completion criteria. Last, a person reads the summary and decides whether to merge. | [Use CI as a quality gate](https://coo1white.github.io/npi-pm-handbook/software/how-to/ci-as-quality-gate/) (in Chinese) |
| 6. Trial | Use the product from three angles: a first-time user; an agent that only sees the command-line output and the docs; a person or agent who takes over someone else's work. | [Run a swarm](https://coo1white.github.io/npi-pm-handbook/software/how-to/run-a-swarm/) (in Chinese) |
| 7. Report | Check on a schedule. Report only when something is done, stuck, or needs a decision. Every number carries its source and time. | [Case: the progress report was wrong](https://coo1white.github.io/npi-pm-handbook/software/cases/stale-progress-report/) (in Chinese) |

## Sections

- [Tutorial](tutorial/index.md): follow the fictional project Kestrel through all 7 steps, from definition to review
- [How-to guides](https://coo1white.github.io/npi-pm-handbook/software/how-to/) (in Chinese): write task cards, run a swarm, set up CI as a quality gate, release and roll back, handle production incidents, run several projects in one repository, write progress reports that can be checked
- [Reference](https://coo1white.github.io/npi-pm-handbook/software/reference/) (in Chinese): release readiness checklist, task card template, PR (pull request) review checklist, AGENTS.md template, delivery metrics
- [Explanation](explanation/index.md): why the bottleneck moved from writing code to acceptance
- [Cases](https://coo1white.github.io/npi-pm-handbook/software/cases/) (in Chinese): the progress report was wrong, two agents changed one file at the same time, the same rule in five places

On the other line, the match is: [Hardware NPI tutorial: walk through it with the Falcon line](../hardware/tutorial/index.md).
