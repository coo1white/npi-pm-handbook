---
source: software/how-to/index.md
source_sha: e032fceb0e3d
---

# How-to guides

How to do one thing. These pages assume you already know what the thing is and why it matters. They only give the **steps**. If you need the background, read the [tutorial](../tutorial/index.md) or the [explanation pages](../explanation/index.md) first.

The table follows the order in which you need things: before work starts, every day, release and incidents.

| I want to… | Read this page | Template to use |
|---|---|---|
| Turn an idea into a product definition with clear acceptance criteria | [Tutorial: Define the product and acceptance criteria](../tutorial/01-define.md) | [Product definition template](../reference/product-definition-template.md) |
| Get the repository, accounts and permissions ready before the first agent starts (for developers; you look at the results) | [Get the repository ready before work starts](prepare-repo.md) | — |
| Decide what each line of work may read, write and connect to | [Set permissions for AI agents](agent-permissions.md) | [Permission sheet](agent-permissions.md#5) |
| Let machines catch the obvious mistakes first | [Use CI as a quality gate](ci-as-quality-gate.md) | [CI quality gate examples](../reference/ci-gate-examples.md) |
| Hand a piece of work to an AI agent | [Write a task card for an AI agent](write-agent-task-card.md) | [Task card template for AI agents](../reference/task-card-template.md) |
| Run several AI agents at the same time | [Run a swarm](run-a-swarm.md) | [Blank line status table](run-a-swarm.md#line-table) |
| Judge whether a PR (pull request) can be merged | [Exercise: can this PR be merged?](../tutorial/practice-review.md) | [PR review checklist](../reference/pr-review-checklist.md) |
| Keep the cost of several agents under control | [Control the cost of AI agents](control-agent-cost.md) | [How to work out the three numbers](control-agent-cost.md#1) |
| Make a progress report that others can check | [Make progress reports verifiable](verifiable-progress-report.md) | The scheduled report template is on the same page; for the weekly report to stakeholders, use the [weekly report template](../../core/reference/templates/weekly-report.md) (shared core) |
| Hand an unfinished line to another agent or person | [How to accept a handoff note](../reference/handoff-template.md#accept) | [Handoff note template](../reference/handoff-template.md#template) |
| Get a pile of issues closed | [Run a MIL meeting and close issues](../../core/how-to/run-mil.md) (shared core) | [MIL template](../../core/reference/templates/mil.md) |
| Handle a request, midway, to add a feature or change an acceptance criterion or a public interface | [Manage a change](../../core/how-to/change-control.md) (shared core) | [Change request](../../core/reference/templates/change-request.md#example), with a Kestrel example |
| Ship a release, and be able to go back if it fails | [Ship a release you can roll back](release-and-rollback.md) | [Release readiness checklist](../reference/release-readiness.md) |
| Handle a production incident | [Handle a production incident](handle-incident.md) | [Blank 5-line postmortem](../tutorial/07-retro.md#five-lines) |
| Keep several projects in one repository (only if you have several) | [Manage several projects in one monorepo](monorepo.md) | [AGENTS.md template](../reference/agents-md-template.md) |

CI = continuous integration. MIL = master issue list.

On the hardware line, the counterpart is the [hardware how-to guides](../../hardware/how-to/index.md).
