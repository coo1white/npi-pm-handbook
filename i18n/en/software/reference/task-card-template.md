---
source: software/reference/task-card-template.md
source_sha: 797864d572d8
---

# Task card template for AI agents

One card = one line of work = one branch = one PR (pull request). For how to write it, see [Write a task card for an AI agent](../how-to/write-agent-task-card.md).

## Template

Copy the block below and fill in the blanks.

```markdown
# Task card: <one-line title, named after the result>

Line: L__        Branch: <line-__-short-name>        Owner (a person): ____
Plan first: <no / yes. Yes = first hand in only a plan: which files will change, how the work will be verified, what is not certain. Start only after a person agrees>

## Goal
<Whose problem it solves, and what problem. One sentence.>

## Completion criteria (each one can be answered yes / no)
- [ ] <A result, not an action. At least one can be checked automatically: which test, which command, what output is expected>
- [ ] Before handing back, run <one command, for example ./scripts/check.sh> and everything passes; CI is green
- [ ] <...>

## Scope
May change: <one folder, for example export/>

## Do not touch
- CI configuration; do not skip or delete tests
- Dependency manifest (need a new dependency → stop and ask)
- <folders other lines are changing>
- <external interfaces, data formats, file column names>

## Background
- Related issue: <link>
- Definitions: <link to the matching section of the product definition; do not copy it>
- Rules: before you start, open and follow: AGENTS.md, <this folder>/AGENTS.md
- Look at first: <files with a known problem, or an existing example to follow; delete this line if there is none>

## Stop and ask (do not decide these by yourself; if nobody answers, stop, and write in the summary where you are stuck, what you tried and what you suggest)
- A data format or external interface needs to change
- One of the completion criteria cannot be met
- The problem is bigger than this card says
- The same error remains after two retries with a different approach; or the work has taken more than <time limit, for example 1 hour>
- <...>

## Hand back
- A PR
- A summary: what changed / how it was verified (the command run for each completion criterion and its result, or a screenshot) / what is left / what is uncertain
- Numbers in the summary carry their source and time

## Always wait for a person to clearly say so
Merge, release, delete, spend money. Authorized in advance: <link; if none, write "none">
```

For when to write "yes" for "Plan first", and how to set the limits, see [how to write a task card](../how-to/write-agent-task-card.md). Set the spending limit in the tool, not only on the card.

## A filled-in example (Kestrel, fictional) { #example }

```markdown
# Task card: exported monthly cost matches the app

Line: L2        Branch: line-2-export-reconcile        Owner (a person): PM
Plan first: no

## Goal
Make the monthly cost that users export match the cost shown in the app, so they can check it against their bills.

## Completion criteria
- [ ] Export a CSV from the test data set; each monthly total = the total shown in the app (new test test_export_monthly_total)
- [ ] Rows for flat-rate subscribers carry an "estimate" label
- [ ] Before handing back, run ./scripts/check.sh and everything passes; CI is green

## Scope
May change: export/

## Do not touch
- CI configuration; do not skip or delete tests
- Dependency manifest
- core/pricing/ (L3 is changing it)
- CSV column names and their order (users have scripts that read them)

## Background
- Related issue: #41
- Definitions: the "Cost" section of the product definition
- Rules: before you start, open and follow: AGENTS.md, export/AGENTS.md

## Stop and ask
- If you find that the number shown in the app is the wrong one
- If a column name or data format needs to change
- One of the completion criteria cannot be met, or the problem is bigger than this card says
- The same error remains after two retries with a different approach; or the work has taken more than 1 hour (illustrative)

## Hand back
A PR + a summary (what changed, the command run for each completion criterion and its result, what is left, what is uncertain; numbers carry their source and time)

## Always wait for a person to clearly say so
Merge, release, delete, spend money. Authorized in advance: none
```

On the hardware line, the counterpart is the [SOP (work instruction) template](../../hardware/reference/templates/sop.md). SOP = standard operating procedure.
