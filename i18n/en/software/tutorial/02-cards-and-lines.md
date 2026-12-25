---
source: software/tutorial/02-cards-and-lines.md
source_sha: c74e98ae2f5a
---

# 2. Break down tasks and open lines

**What this step decides**: which few things to do this round, how far each must go to count as done, and who works on which branch (a separate copy of the code for one line of work). The PM (project manager) decides what to pick. The agents make the current state clear and write the suggestions clearly.

## What happened on Kestrel at this step

Week 2, Monday. Three weeks to alpha. The PM first wrote down this round's goal in one sentence:

> At alpha in week 4, 3 internal users can install Kestrel and see the cost and landed status of each of their sessions from last month.

Then the PM sent out 5 **read-only review agents**, one per area: data reading, cost calculation, interface, install and update, docs. Each agent had the same task: compare this area against the product definition and acceptance criteria, find what is missing, and hand back 4–5 suggestions. Each suggestion states the problem, the evidence, the suggested change, and an estimate of its size. (We keep two words apart here. A review agent does an **upfront review**: it looks at the current state before work starts. A **PR review** looks at a PR (pull request: a line's changes, handed in for review) after it is handed back.)

Half a day later, 23 suggestions came back (illustrative number). A few typical ones:

- **Data reading**: the skeleton the developers built in week 1 recognizes the record format of only one type of agent, but users use 2–6 agents at the same time. Evidence: there is only one parser (code that reads a record format) under `ingest/`, and the test data has only one format.
- **Cost calculation**: unit prices are written directly into the code, but the product definition says the user enters them in settings. Evidence: the price constants in `core/pricing/`.
- **Install and update**: there is no signing step yet. The signing certificate was applied for in week 1 and is expected in week 5.
- **UI**: suggests adding a "group by project" chart. Well written; both developers wanted to build it.
- **Docs**: suggests restructuring the README (the introduction page of the repository).

The PM read them all in one hour. There was only one rule for picking: **does it move us toward this round's one-sentence goal?** The group-by-project chart and the README rewrite are both good suggestions, but they do not bring alpha closer. They went onto the Issue board, marked "candidate". In the end the PM picked 8 and wrote them as 8 task cards. The other 15 went onto the board. None were lost. "Hard-coded unit price" is one of these 15, but it was marked "must be done before beta": alpha has only 3 internal users, and the public prices written in the code are good enough for them. Outside users all have different unit prices, so its card opens right after alpha.

| Line | Card title (named by its result) | Scope | In the first batch? |
|---|---|---|---|
| L1 | Read session records from two more types of agent; a dropped and reconnected session counts as one session | `ingest/` | Yes |
| L2 | Exported monthly cost matches the app (export reconciliation) | `export/` | Yes |
| L3 | Flat-rate subscribers see the equivalent pay-as-you-go cost, marked "estimate" (subscription estimate) | `core/pricing/` | Yes |
| L4 | Link sessions to commits and decide whether they landed within 7 days | `core/landing/` | Yes |
| L5 | First-use guide: see the first cost within 10 minutes | `ui/` | Yes |
| L6 | Installer signing and auto-update pipeline | `build/` | No: the first batch is full, so open after L2 merges; the signing part waits for the certificate |
| L7 | Convert when the unit price and bill are in different currencies (multi-currency) | `core/pricing/` | No: same area as L3, waits until L3 has merged |
| L8 | Empty-state text (what a screen shows when there is no data yet) | `ui/` | No: same area as L5, waits until L5 has merged |

One line = one card = one branch = one PR. When it is merged, the line ends. It is not a production line that stays open for a long time. The L3 card looks like this (excerpt):

!!! example "L3 task card (excerpt)"
    **Goal**: let flat-rate subscribers also see what each of their sessions "would have cost", so they can judge whether the subscription is worth it.

    **Completion criteria**:

    - For flat-rate subscribers, each session shows the equivalent pay-as-you-go cost, using the definition in the "Cost" section of the product definition (covered by new tests)
    - These numbers carry an "estimate" label
    - All existing tests pass; no tests are skipped or deleted

    **Scope**: change only `core/pricing/`.

    **Do not touch**: `ingest/` (L1 is changing it), the CI (continuous integration) configuration, the dependency manifest (the list of outside software packages the product uses), the column names and order of the export file.

    **Stop and ask**: billing cases the product definition does not cover; any need to change the session data structure.

## What the PM does

1. **Write this round's one-sentence goal.** Write it at the top of the queue table. Picking suggestions, setting the order, deciding whether to open one more line: all go back to this goal.
2. **Send out read-only review agents**, one per area. Copy what to say from the [review agent prompt](../reference/task-card-template.md#reviewer). Before you send out the first one, make sure the [permission test](01-define.md#before-agents) from step 1 has passed and that a "read-only" agent really cannot write files. Read-only means several agents can run at once without getting in each other's way, and the picking stays in the PM's hands. Every suggestion must carry evidence (file location, command output). Suggestions without evidence are not accepted.
3. **Read all the suggestions before picking.** Pick by "does it move us toward this round's goal?", not by "is it a good suggestion?". What is not picked goes onto the Issue board.
4. **Write each one as a task card**: goal, completion criteria, scope, what not to touch, when to stop and ask. For how to write one, see [Write a task card for an AI agent](../how-to/write-agent-task-card.md), and copy the [task card template](../reference/task-card-template.md). If one job changes two folders, split it into two cards.
5. **Check for overlapping scope.** If two cards change the same folder, the second waits until the first has merged. Write this in the queue table. It is the same table as the line status table in step 3; copy the [blank table](../how-to/run-a-swarm.md#line-table).
    - **Queued = no branch, no agent.** When the line in front has merged, start from the latest main branch. It does not mean "write it now, hand it in later". Everyone has their own copy of the code, so when two sides change it at the same time nobody notices, and they only collide at the merge. Kestrel's table left this sentence out, and it caused trouble later: see the case [Two agents change one file](../cases/two-agents-one-file.md).
    - Work that developers do themselves also goes into the table. It takes up an area just the same.
6. **Decide how many lines to open in the first batch.** The number of lines running at once should not be more than the number of PRs you can review properly in one day. On Kestrel, the PM and the two developers all review. Together they can review about 5 PRs properly in a day (illustrative), so the first batch opened 5 lines, not 8.
    - **The first time you do this, open 3 lines.** After two weeks, look at what really happens: if fewer PRs come back each day than you can review in a day, add one line; if more, take one away. The number to compare is how many PRs come back each day, not how many agents you have.

## Deliverables

- [ ] This round's one-sentence goal
- [ ] Summary of review suggestions (each with evidence)
- [ ] This round's task cards (Kestrel: 8)
- [ ] Queue table: who is changing which area, and who is waiting
- [ ] New candidate items on the Issue board (suggestions not picked)

## Check yourself

1. What is the rule for picking suggestions this round? Why not pick by "is the suggestion good?"
2. What four things must each suggestion from a review agent state?
3. L3 and L7 both change `core/pricing/`. How do you handle this when opening lines?
4. Kestrel has 8 cards. Why does the first batch open only 5 lines?

**Next**: [3. Parallel development](03-parallel.md)

On the hardware line, the counterpart is [Design review and DFM](../../hardware/tutorial/02-design-review.md) (DFM = design for manufacturing). Before spending money to build, review the current state and the concept item by item, and give a conclusion with its basis for each key point. Review agents hand back suggestions with evidence, and the PM decides which to do: it is the same thing.
