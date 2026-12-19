---
source: software/tutorial/02-cards-and-lines.md
source_sha: f90b4cce8741
---

# 2. Break down tasks and open lines

**What this step decides**: which few things to do this round, how far each must go to count as done, and who works on which branch. The PM (project manager) decides what to pick. The agents make the current state clear and write the suggestions clearly.

## Inputs

- From step 1: the product definition, key definitions, acceptance criteria, alpha exit criteria
- The current repository: the skeleton the developers built in week 1. It can read only one agent's session records, and the interface has only one table.
- The issue board and the first `AGENTS.md`

## What happened on Kestrel at this step

Week 2, Monday. Three weeks to alpha. The PM first wrote down the one sentence for this round:

> At alpha in week 4, 3 internal users can install Kestrel and see the cost and landed status of each of their sessions from last month.

Then the PM sent out 5 **read-only reviewer agents**, one per area: data reading, cost calculation, interface, install and update, docs. Each agent had the same task: compare this area against the product definition and acceptance criteria, find what is missing, and hand back 4–5 suggestions. Each suggestion states the problem, the evidence, the suggested change, and an estimate of its size.

Half a day later, 23 suggestions came back (illustrative number). A few typical ones:

- **Data reading**: the skeleton reads only one agent's record format, but users use 2–6 agents at the same time. Evidence: there is only one parser under `ingest/`, and the test data has only one format.
- **Cost calculation**: unit prices are hard-coded, but the product definition says the user enters them in settings. Evidence: the price constants in `core/pricing/`.
- **Install and update**: there is no signing step yet. The signing certificate was applied for in week 1 and is expected in week 5.
- **Interface**: suggests adding a "group by project" chart. Well written; both developers wanted to build it.
- **Docs**: suggests restructuring the README.

The PM read them all in one hour. There was only one rule for picking: **does it move this round's one sentence forward?** The group-by-project chart and the README rewrite are both good suggestions, but they do not move alpha forward. They went onto the issue board, marked "candidate". In the end the PM picked 8 and wrote them as 8 task cards. The other 15 went onto the board. None were lost.

| Line | Card title (named by its result) | Scope | In the first batch? |
|---|---|---|---|
| L1 | Read session records from two more agents; a dropped and reconnected session counts as one session | `ingest/` | Yes |
| L2 | Exported monthly cost matches the interface (export reconciliation) | `export/` | Yes |
| L3 | Flat-rate subscribers see the equivalent pay-as-you-go cost, marked "estimate" (subscription estimate) | `core/pricing/` | Yes |
| L4 | Link sessions to commits and decide whether they landed within 7 days | `core/landing/` | Yes |
| L5 | First-use guide: see the first cost within 10 minutes | `ui/` | Yes |
| L6 | Installer signing and auto-update pipeline | `build/` | No: open after L2 merges; the signing part waits for the certificate |
| L7 | Convert when the unit price and bill are in different currencies (multi-currency) | `core/pricing/` | No: same area as L3, queued after L3 merges |
| L8 | Empty-state text | `ui/` | No: same area as L5, queued after L5 merges |

One line = one card = one branch = one PR (pull request). The L3 card looks like this (excerpt):

!!! example "L3 task card (excerpt)"
    **Goal**: let flat-rate subscribers also see "about how much" each session cost, so they can judge whether the subscription is worth it.

    **Completion criteria**:

    - For flat-rate subscribers, each session shows the equivalent pay-as-you-go cost, using the definition in the "Cost" section of the product definition (covered by new tests)
    - These numbers carry an "estimate" label
    - All existing tests pass; no tests are skipped or deleted

    **Scope**: change only `core/pricing/`.

    **Do not touch**: `ingest/` (L1 is changing it), the CI configuration, the dependency list, the column names and order of the export file.

    **Stop and ask**: billing cases the product definition does not cover; any need to change the session data structure.

## What the PM does

1. **Write this round's one sentence.** Put it at the top of every task card. Picking suggestions, setting the order, deciding whether to open one more line: all go back to this sentence.
2. **Send out read-only reviewer agents**, one per area. Read-only means several agents can run at once without getting in each other's way, and the picking stays in the PM's hands. Every suggestion must carry evidence (file location, command output). Suggestions without evidence are not accepted.
3. **Read all the suggestions before picking.** Pick by "does it move this round's sentence forward?", not by "is it a good suggestion?". What is not picked goes onto the issue board.
4. **Write each one as a task card**: goal, completion criteria, scope, what not to touch, when to stop and ask. For how to write one, see [Write a task card for an AI agent](https://coo1white.github.io/npi-pm-handbook/software/how-to/write-agent-task-card/) (in Chinese), and copy the [task card template](https://coo1white.github.io/npi-pm-handbook/software/reference/task-card-template/) (in Chinese). If one job changes two folders, split it into two cards.
5. **Check for overlapping scope.** If two cards change the same folder, queue the second after the first one merges. Write this in the queue table (used in step 3).
6. **Decide how many lines to open in the first batch.** The number of lines running at once should not be more than the number of PRs you can review properly in one day. On Kestrel, the PM plus two developers can review about 5 PRs properly in a day (illustrative), so the first batch opened 5 lines, not 8.

## Deliverables

- [ ] This round's one sentence
- [ ] Summary of review suggestions (each with evidence)
- [ ] This round's task cards (Kestrel: 8)
- [ ] Queue table: who is changing which area, and who is waiting
- [ ] New candidate items on the issue board (suggestions not picked)

## Where it most often goes wrong

!!! warning "Common traps"
    - **Reviewer agents can change code**: several agents change things at once and overwrite each other. Worse, they do the picking for you.
    - **Picking by "is it good?"**: there are always more good suggestions than time. If you pick ones that do not move this round's sentence forward, you will have nothing to demo at alpha.
    - **Throwing away what was not picked**: next round someone suggests it again, and it is reviewed again. Put it on the board, marked "candidate".
    - **One card, two folders**: hard to review, and it will clash with other lines. Split it and set an order.
    - **Opening lines by the number of agents**: you can run any number of agents, but there are only so many reviewers. Every line you open ends up piled in front of review.

## Check yourself

1. What is the rule for picking suggestions this round? Why not pick by "is the suggestion good?"
2. What four things must each suggestion from a reviewer agent state?
3. L3 and L7 both change `core/pricing/`. How do you handle this when opening lines?
4. Kestrel has 8 cards. Why does the first batch open only 5 lines?

On the other line, the match is: the hardware line's [Design review and DFM](../../hardware/tutorial/02-design-review.md). Before spending money to build, review the current state and the concept item by item, and give a conclusion with its basis for each key point. Reviewer agents hand back suggestions with evidence and the PM decides which to do: it is the same thing.
