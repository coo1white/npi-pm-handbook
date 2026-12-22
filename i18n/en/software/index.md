---
source: software/index.md
source_sha: 52fbaccf7fc7
---

# Software delivery line

This line is about **how to take a software product from an idea to general release**. It focuses on one new way of working: one PM (project manager), with a few people, runs several AI coding agents in parallel. Some tools call these parallel agents "agent teams" or a "swarm".

**The conclusion first**: the tools have changed, but the skeleton of project management has not. Definitions, acceptance criteria, the issue list, stage gates and project reviews: the same set of methods used on the hardware line works here too. What has changed is where the bottleneck is. Writing code has become cheap. **Judging "did we build it right?" is now the most expensive step.**

## How this line relates to the hardware line

The two lines share one set of core methods, kept in the shared core:

- [How to set up stage gates](../core/explanation/stage-gates.md): the gates on both lines use the same structure
- [How people and AI agents split the work](../core/explanation/humans-and-agents.md): what you can hand over, and what you cannot
- [Hardware ↔ software crosswalk](../core/reference/crosswalk.md): what matches EVT (Engineering Verification Test), what matches an ECN (engineering change notice), and so on, paired up by "what is being validated"
- [Run a MIL meeting and close issues](../core/how-to/run-mil.md) and [Write a FACA report](../core/how-to/write-faca.md): the issue list and root-cause analysis work the same on both sides (MIL = master issue list; FACA = failure analysis and corrective action)

If you know hardware NPI (New Product Introduction) well, read the crosswalk first, then this line.

## The seven-step method

One seven-step method comes up again and again on this line. Where each step is explained:

| Step | In one sentence | Explained in |
|---|---|---|
| 1. Define | The PM personally writes the product definition and acceptance criteria. This is not handed to anyone else. | [Tutorial step 1](tutorial/01-define.md) |
| 2. Review | Send out a few read-only review agents. Each looks at the current state of one area and hands back 4–5 suggestions. | [Run a swarm](how-to/run-a-swarm.md) |
| 3. Open lines | The PM picks the suggestions for this round and writes each one as a task card. One line of work, one branch (a separate copy of the code for that line's changes). | [Write a task card for an AI agent](how-to/write-agent-task-card.md) |
| 4. Run in parallel | Only one line changes a given code area at a time. Avoid conflicts by queueing, not by merging afterwards. | [Run a swarm](how-to/run-a-swarm.md) |
| 5. Gate | First CI (continuous integration) must pass. Then the lead agent (the agent that coordinates the others) checks against the completion criteria. Last, a person reads the summary and decides whether to merge. | [Use CI as a quality gate](how-to/ci-as-quality-gate.md) |
| 6. Trial | Use the product from three angles: a first-time user; an agent that only sees the command-line output and the docs; a person or agent who takes over someone else's work. | [Run a swarm](how-to/run-a-swarm.md) |
| 7. Report | Check on a schedule. Report only when something is done, stuck, or needs a decision. Every number carries its source and time. | [Case: the progress report was wrong](cases/stale-progress-report.md) |

## Sections

- [Tutorial](tutorial/index.md): follow the fictional project Kestrel through all 7 steps, from the product definition to the project review
- [How-to guides](how-to/index.md): write task cards, run a swarm, set permissions for AI agents, set up CI as a quality gate, release and roll back, handle production incidents, run several projects in one repository, write progress reports that can be checked
- [Reference](reference/index.md): product definition template, release readiness checklist, task card template, PR (pull request) review checklist, AGENTS.md template, delivery metrics
- [Explanation](explanation/index.md): why the bottleneck moved from writing code to acceptance
- [Cases](cases/index.md): the progress report was wrong, two agents changed one file at the same time, the same rule in five places

On the hardware line, the counterpart is the [hardware NPI tutorial: walk through NPI with the Falcon line](../hardware/tutorial/index.md).
