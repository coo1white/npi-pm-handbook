---
source: software/reference/task-card-template.md
source_sha: 6f76d2ebe483
---

# Task card template for AI agents

One card = one line of work = one branch = one PR (pull request). For how to write it, see [Write a task card for an AI agent](../how-to/write-agent-task-card.md).

## Template

Copy the block below and fill in the blanks.

```markdown
# Task card: <one-line title, named after the result>

Line: L__        Branch: <line-__-short-name>        Owner (a person): ____

## Goal
<Whose problem it solves, and what problem. One sentence.>

## Done criteria (each one can be answered yes / no)
- [ ] <A result, not an action. At least one can be checked automatically: which test, which command, what output is expected>
- [ ] All existing tests pass, CI is green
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
- Rules: follow the AGENTS.md in the repository root and in this folder

## Stop and ask (do not decide these by yourself)
- A data format or external interface needs to change
- One of the done criteria cannot be met
- The problem is bigger than this card says
- The same error still fails after two retries
- <...>

## Hand back
- A PR
- A summary: what changed / how it was verified (evidence for each done criterion) / what is left / what is uncertain
- Numbers in the summary carry their source and time

## Always wait for a person to clearly say so
Merge, release, delete, spend money.
```

## A filled-in example (Kestrel, fictional)

```markdown
# Task card: exported monthly cost matches the app

Line: L2        Branch: line-2-export-reconcile        Owner (a person): PM

## Goal
Make the monthly cost that users export match the cost shown in the app, so they can check it against their bills.

## Done criteria
- [ ] Export a CSV from the test data set; each monthly total = the total shown in the app (new test test_export_monthly_total)
- [ ] Rows for subscription users carry an "estimate" label
- [ ] All existing tests pass, CI is green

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
- Rules: AGENTS.md, export/AGENTS.md

## Stop and ask
- If you find that the number shown in the app is the wrong one
- If a column name needs to change
- If the same error still fails after two retries

## Hand back
A PR + a summary (evidence for each done criterion)

## Always wait for a person to clearly say so
Merge, release, delete, spend money.
```

On the hardware line, the counterpart is the [SOP (standard operating procedure) template](https://coo1white.github.io/npi-pm-handbook/hardware/reference/templates/sop/) (in Chinese).
