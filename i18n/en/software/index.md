---
source: software/index.md
source_sha: a03433173b8e
---

# Software delivery line

This line is about **how to take a software product from an idea to general release**. It focuses on one new way of working: one PM (project manager), with a few people, runs several AI coding agents in parallel. Some tools call these parallel agents "agent teams" or a "swarm".

**The conclusion first**: the tools have changed, but the skeleton of project management has not. Definitions, acceptance criteria, the issue list, stage gates and project reviews: the same set of methods used on the hardware line works here too. What has changed is where the bottleneck is. Writing code has become cheap. **Judging "did we build it right?" is now the most expensive step.**

## How this line relates to the hardware line

The two lines share one set of core methods, kept in the [shared core](../core/index.md):

- [How to set up stage gates](../core/explanation/stage-gates.md): the gates on both lines use the same structure
- [How people and AI agents split the work](../core/explanation/humans-and-agents.md): what you can hand over, and what you cannot
- [Hardware ↔ software crosswalk](../core/reference/crosswalk.md): what matches EVT (Engineering Verification Test), what matches an ECN (engineering change notice), and so on. You do not need to read it first. Look things up when you want the match for one word.
- [Run a MIL meeting and close issues](../core/how-to/run-mil.md), [Write a FACA report](../core/how-to/write-faca.md) and [Manage a change](../core/how-to/change-control.md): the issue list, root-cause analysis and changes work the same on both sides (MIL = master issue list; FACA = failure analysis and corrective action)

If repository, branch, PR and CI are new words for you, first spend two minutes on the [short word list on the tutorial overview page](tutorial/index.md#words). If you are taking over a product that is already running, follow the first-week reading plan at the end of the [tutorial overview](tutorial/index.md).

## Sections

The tutorial takes one product from start to finish. How **one round** of work runs is in [Run a swarm](how-to/run-a-swarm.md).

- [Tutorial](tutorial/index.md): follow the fictional project Kestrel through all 7 steps, from the product definition to the project review, plus one [review exercise](tutorial/practice-review.md)
- [How-to guides](how-to/index.md): [prepare the repository](how-to/prepare-repo.md), [set permissions](how-to/agent-permissions.md), set up CI as a quality gate, [write task cards](how-to/write-agent-task-card.md), [run a swarm](how-to/run-a-swarm.md), control the cost, write progress reports that can be checked, [release and roll back](how-to/release-and-rollback.md), [handle production incidents](how-to/handle-incident.md), several projects in one repository (only if you have that)
- [Reference](reference/index.md): [product definition template](reference/product-definition-template.md), AGENTS.md template, CI quality gate examples, [task card template](reference/task-card-template.md), [PR (pull request) review checklist](reference/pr-review-checklist.md), handoff note template, release readiness checklist, delivery metrics (read this one after you have shipped a few versions)
- [Explanation](explanation/index.md): why the bottleneck moved from writing code to acceptance
- [Cases](cases/index.md): the progress report was wrong, two agents changed one file at the same time, the same rule in five places, a hidden message in an attachment

On the hardware line, the counterpart is the [hardware NPI tutorial: walk through NPI with the Falcon line](../hardware/tutorial/index.md).
