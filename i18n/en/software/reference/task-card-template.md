---
source: software/reference/task-card-template.md
source_sha: 856eb4217dd7
description: "Copy-ready texts for AI agents: a task card, a brief for a read-only review agent, and a request for a summary against the completion criteria."
---

# Task card template for AI agents

Three texts you can copy directly, in the order you use them:

| When | Which text |
|---|---|
| Upfront review: look at the current state before work starts | [Send out a read-only review agent](#reviewer) |
| Handing out work: have an agent write code | [Task card](#template) |
| PR review: after the PR (pull request) is handed back | [Have the lead agent write a summary against the completion criteria](#lead-agent) |

Replace everything inside `< >` with your own content.

## Task card { #template }

One card = one line of work = one branch = one PR. For how to write it, see [Write a task card for an AI agent](../how-to/write-agent-task-card.md).

```markdown
# Task card: <one-line title, named after the result>

Line: L__        Branch: <line-__-short-name>        Owner (a person): ____
Plan first: <no / yes. Yes = first hand in only a plan: which files will change, how the work will be verified, what is not certain. Start only after a person agrees>
Wait for: <which line must be merged first; if none, write "none">

## Goal
<Whose problem it solves, and what problem. One sentence.>

## Completion criteria (each one can be answered yes / no)
- [ ] <A result, not an action. At least one can be checked automatically: which test, which command, what output is expected>
- [ ] Before handing back, run <the one command for local checks, for example ./scripts/check.sh> and everything passes; CI is green
- [ ] <...>

## Scope
Allowed to change: <one folder, for example export/; if tests are kept somewhere else, add the matching test files>

## Do not touch
- CI configuration; do not skip or delete tests
- Dependency manifest (need a new dependency → stop and ask)
- Rule files (AGENTS.md and so on; you think a rule should be added → write it in the summary, a person decides)
- <folders other lines are changing>
- <external interfaces, data formats, file column names> (need to change them → stop and ask)

## Background
- Related issue: <link>
- Definitions: <link to the matching section of the product definition; do not copy it; the agent must be able to open the link, so the safest place is inside the repository>
- Rules: before you start, open and follow: AGENTS.md, <this folder>/AGENTS.md
- Permission sheet: <link; lines of the same kind share one>
- Look at first: <files with a known problem, or an existing example to follow; delete this line if there is none>

## Stop and ask (do not decide these by yourself; if nobody answers, stop, and write in the summary where you are stuck, what you tried and what you suggest)
- One of the completion criteria cannot be met
- The problem is bigger than this card says
- The same error remains after two retries with a different approach; or the work has taken more than <time limit, for example 1 hour>
- <...>

## Hand back
- A PR
- A summary: what changed / how it was verified (the command run for each completion criterion and its result, or a screenshot) / what is left / what is uncertain
- What the user will notice: <one sentence, for the CHANGELOG; which sentence in the user docs has to change. If nothing, write "none">. Write these two only in the summary; do not change those files yourself
- Numbers in the summary carry their source and time; copy the time from the command output or the CI page, do not type it from memory
- After each step: commit and push first, then update the 5-line handoff note in the PR or issue: left to do / where the code is / tried and failed / next step / not sure about

## Always wait for a person to clearly say so
Merge, release, delete, spend money. Authorized in advance: <link; if none, write "none">
```

- **"Authorized in advance" is usually "none".** Fill it in only if a person wrote down an auto-merge rule beforehand; see [When you do not have to ask a person every time](../explanation/review-is-the-bottleneck.md#who-merges).
- **Write the check command directly on the card, and only that one command.** Do not copy the list of what it checks, and do not write "see `AGENTS.md`": the agent may not open it. Ask a developer to fill in the command once, and save it in your own copy of the template.
- **Write the "5-line handoff note" as in the [short version of the handoff note](handoff-template.md#minimal).** For a small card that can be finished in one go, delete this line.

## A completed example (Kestrel, fictional, using the current template) { #example }

??? example "Open to see a filled-in card: L2 export reconciliation"
    ```markdown
    # Task card: exported monthly cost matches the app

    Line: L2        Branch: line-2-export-reconcile        Owner (a person): PM
    Plan first: no
    Wait for: none

    ## Goal
    Make the monthly cost that users export match the cost shown in the app, so they can check it against their bills.

    ## Completion criteria
    - [ ] Export a CSV from the test data set; each monthly total = the total shown in the app (new test test_export_monthly_total)
    - [ ] Rows for flat-rate subscribers carry an "estimate" label
    - [ ] Before handing back, run ./scripts/check.sh and everything passes; CI is green

    ## Scope
    Allowed to change: export/ (the tests are in there too)

    ## Do not touch
    - CI configuration; do not skip or delete tests
    - Dependency manifest; rule files (AGENTS.md and so on)
    - core/pricing/ (L3 is changing it)
    - CSV column names and their order (users have scripts that read them; need to change them → stop and ask)

    ## Background
    - Related issue: #41
    - Definitions: the "Cost" section of the product definition
    - Rules: before you start, open and follow: AGENTS.md, export/AGENTS.md
    - Permission sheet: the one for lines that write code (shared by L1–L5)

    ## Stop and ask
    - If you find that the number shown in the app is the wrong one
    - One of the completion criteria cannot be met, or the problem is bigger than this card says
    - The same error remains after two retries with a different approach; or the work has taken more than 1 hour (illustrative)

    ## Hand back
    A PR + a summary (what changed, the command run for each completion criterion and its result, what the user will notice, what is left, what is uncertain; numbers carry their source and time, times are copied)
    After each step: commit and push first, then update the 5-line handoff note in the PR

    ## Always wait for a person to clearly say so
    Merge, release, delete, spend money. Authorized in advance: none
    ```

## Send out a read-only review agent { #reviewer }

Send one per area, each with this text. If you do not know how many areas there are, ask a developer for a list: folder, what it does, who has been changing it lately.

Before you send it out, have a developer set its permissions to read-only. The sentence "do not change files" alone does not stop it (see [Set permissions for AI agents](../how-to/agent-permissions.md)). Review lines have no line number. On the permission sheet, write "Review-<area name>".

```text
You are a read-only review agent. This line is called: Review-<area name>. Do not change any file, do not create a branch, do not open a PR.
Area: <one folder, for example ingest/; also say which area the files in the root belong to>
Goal of this round: <the one sentence for this round>
Compare with: the product definition at the end of this text, especially the key definitions and the acceptance criteria

See what this area still lacks for the goal of this round, and hand back 4–5 suggestions. If there are fewer, write fewer. Do not pad the list.
Write four things for each:
- Problem: what the user will run into
- Evidence: file and line number, or the command you ran and its output. If there is no evidence, do not write the item
- Suggestion: how to change it
- Estimated size: which files change, and about how many lines
Do not go into new features outside the product definition. If one is really worth a mention, write one line only, marked "out of scope".
End with one line: what in this area did you not look at, or could not verify?

<Paste the full product definition here. The agent has no network access, so a link will not open>
```

??? example "What a good handback looks like (Kestrel's `ingest/`, excerpt, illustrative)"
    > **1. The session records of only one kind of agent can be read**
    >
    > - Problem: people who use several kinds of agent see the cost of only one of them.
    > - Evidence: there is only 1 parser under `ingest/`; the test data has only 1 format.
    > - Suggestion: add one parser for each of the other two, with the same output structure.
    > - Estimated size: 2 new files, about 150 lines, plus tests.
    >
    > **Not looked at**: session records larger than 1 GB; the test data has none.

One that you send back to be rewritten: "Suggest improving the structure of the reading module." There is no evidence, and you cannot see what the user will run into.

## Have the lead agent write a summary against the completion criteria { #lead-agent }

Send this only when CI is green. Open a separate session, and give it only the task card, the PR, the CI result and a throwaway copy of the code (needed for item 4). Do not let the agent that wrote the code check itself. The summary an agent attaches to its PR is what it says about itself. This one has been checked by someone else. This is the one you read.

```text
You are the lead agent. Check one PR against its task card. Do not change this PR, do not merge it, do not add it to the merge queue.
Task card: <link or full text>
PR: <link>
CI result: <link>

Write the summary in this order:
1. Title: <line number and name> · checked against completion criteria (CI run number, time)
   If conflicts were resolved, write right after it: which file, and which side was kept. If there were none, leave this out.
2. Completion criteria: as many items as on the card. For each, write "met / not met / uncertain" and the evidence.
   Evidence is a test name, a command with its output, or a screenshot. Open it and check it yourself; do not copy what the PR says. If you cannot find evidence, write "uncertain".
3. Scope of change: read the PR's file list line by line. Does anything go beyond the task card? Were tests skipped, deleted or loosened? Are there new dependencies, or changes to the CI configuration or the check scripts? Copy the lines marked [NOTE] from the CI log.
   Copy the sentence "What the user will notice" from the PR and compare it with the change. If the agent that wrote the code named a rule that should be added, copy that too.
4. Four code checks, each with evidence: break the core line on purpose in the copy; did a test turn red? Were expected values in old tests changed, or does the code contain conditions that only fit the test data? Was something built a second time, or an error swallowed? Did a data format or external interface change, and can this PR be reverted on its own?
5. Uncertain: places where neither the task card nor the product definition is clear and the agent that wrote the code decided by itself. Also write here if it met one of the "Stop and ask" cases on the card and did not stop. If there is nothing, write "none".
Give every number its source and time; copy the time from the command output or the CI page, do not type it from memory.
```

??? example "What a good summary looks like (for the L2 card above, illustrative)"
    > **L2 export reconciliation · checked against completion criteria** (CI run 2, week 3, Monday 11:30)
    >
    > - Monthly total = the total shown in the app: **met**. Evidence: new test `test_export_monthly_total` passes; the totals are equal in each of the 3 months.
    > - Rows for flat-rate subscribers carry an "estimate" label: **uncertain**. Evidence: the test data has no flat-rate subscriber, so this code was never run.
    > - Local checks and CI: **met**. Evidence: `./scripts/check.sh` all passed (11:20), CI green (11:30).
    > - Scope of change: only `export/` was changed; no tests skipped, deleted or loosened; no new dependencies, CI configuration not changed.
    > - What the user will notice: the exported monthly total is now the same as in the app; the user docs do not have to change.
    > - Four code checks: broke the line that calculates the total on purpose, and `test_export_monthly_total` turned red (command output, 11:40); no expected values in old tests were changed; nothing was built twice, no errors swallowed; column names and format did not change, and the PR can be reverted on its own.
    > - **Uncertain**: in which month does a session count that runs across two months? Neither the card nor the product definition says. The agent used the day it started.

### In what order to read the summary { #read-summary }

Open the summary and the file list on the PR page side by side, and read in this order:

1. **File list**: did anything go beyond "Allowed to change"? Are there tests that only lose lines? If the line under the title says that conflicts were resolved, see which side was kept.
2. **Tick off the task card item by item**: the summary must have as many items as the card. If one is missing, send it back.
3. **"Not met"**: if there is one, send it back.
4. **"Uncertain"**: this is where most of your time goes. If something was not verified, have the agent add the evidence (in the L2 example above: add test data for a flat-rate subscriber). If a definition is missing, decide it on the spot, and write it into the decision log and the product definition.

When all of this is clear, go on with the [PR review checklist](pr-review-checklist.md).

On the hardware line, the counterpart is the [SOP (standard operating procedure) template](../../hardware/reference/templates/sop.md).
