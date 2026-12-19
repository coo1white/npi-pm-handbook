---
source: software/reference/agents-md-template.md
source_sha: 79d7c2455be7
---

# AGENTS.md template

`AGENTS.md` is a rule file written for AI coding agents. In other words, it is **an SOP (standard operating procedure) for agents**. Agents read it before they start work. Global rules go in the repository root. Each folder has its own file for that folder's rules. For why to write it, and which things are not handed to agents, see [How humans and AI agents split the work](https://coo1white.github.io/npi-pm-handbook/core/explanation/humans-and-agents/) (in Chinese).

## How to write it

- **One rule lives in one place only. Everywhere else just links to it.** If two places each write it out, sooner or later they will disagree. For a counterexample, see the case [One rule in five places](../cases/rule-in-five-places.md).
- **Put it closest to what it governs.** Rules for the whole repository go in the root. Rules only for `export/` go in `export/AGENTS.md`. A folder's file only has what is special to that folder. It does not repeat the root.
- **Search before you write a new rule.** It very likely exists already, just in the wrong place. If it does, change that one, or move it.
- **Write actions, not attitudes.** "Fetch the latest data before reporting", not "be careful that the data is accurate".
- **If a rule came from an incident, link the postmortem.** If someone later wants to delete the rule, they first see why it was added.
- **Some tools only read their own file name**: put a single line in that file, "Rules: see `AGENTS.md`". Do not copy the rules into it.
- **Keep it short.** If the root file is longer than two screens, it usually means folder rules or operating steps have been stuffed in. Operating steps go in `CONTRIBUTING` or the runbook. Link to them from here.

## Root template

Copy the block below and fill in the blanks.

```markdown
# AGENTS.md (global rules)

This file holds the rules for AI coding agents. Each folder has its own AGENTS.md with only the rules special to that folder.
When rules conflict: folder rules win over this file; the task card wins over both, but a task card can never loosen "Always wait for a person to clearly say so".

## Always wait for a person to clearly say so
Merge, release, delete (branches, data, files), spend money (buy a service, add capacity, use a paid API).
"Looks fine" does not count as clearly saying so.

## Before you start
- Read the task card: goal, done criteria, scope, do not touch, stop and ask
- Change only the folders the task card allows
- How to run the local checks: see <the matching section of CONTRIBUTING, link> (do not copy the commands here)

## Do not touch (unless the task card says otherwise and a person approved it)
- CI configuration; do not skip, delete or loosen tests to turn CI green
- Dependency manifest (need a new dependency → stop and ask)
- <external interfaces, data formats>

## Stop and ask
- The same error still fails after two retries
- A conflict appears during a rebase or merge
- One of the done criteria cannot be met, or the problem is bigger than the task card says
- <...>

## Reporting
- Fetch the latest data before reporting; do not use an old local copy or a cache
- Write the source and the time taken for every number
- When the result contradicts what people know, check first; if you cannot, write "to be verified"
- Report only when done, stuck, or when a person needs to decide

## Writing rules
- One rule lives in one place only; everywhere else links to it
- Search before writing a new rule; if it exists, change that one
- Try it before saying whether it can be done; do not say "it can't be done" from memory

## Where the rules came from
- <date> <rule> ← <postmortem link>
```

## Folder template

```markdown
# <folder name>/AGENTS.md

Global rules: see AGENTS.md in the root. This file only has what is special to this folder.

## What this folder is
<One sentence. Owner (a person): ____>

## Definitions for this folder
- <link to the matching section of the product definition; do not copy it>

## Do not touch (special to this folder)
- <for example: CSV column names and their order (users have scripts that read them)>

## Checks special to this folder
- <for example: if you change the export logic, run all test_export_* tests>
```

## A filled-in example (Kestrel, fictional)

`export/AGENTS.md`:

```markdown
# export/AGENTS.md

Global rules: see AGENTS.md in the root. This file only has what is special to this folder.

## What this folder is
Exports session costs to CSV, so users can check them against their bills. Owner (a person): PM

## Definitions for this folder
- Cost and subscription estimate: see the "Cost" section of the product definition

## Do not touch (special to this folder)
- CSV column names and their order (users have scripts that read them). Need to change them → stop and ask

## Checks special to this folder
- If you change the export logic, run all test_export_* tests
- Each monthly total must equal the total shown in the app (test_export_monthly_total)

## Where the rules came from
- Week 3: column names must not change ← discussion in Issue #41
```

## Self-check

After you write or change a rule, ask three questions:

1. Is this rule also written anywhere else in the repository? (Search for the key words.)
2. Could a new agent that reads only this file follow it?
3. Could this rule become a CI (continuous integration) check? If so, make it a check, and leave only a one-line link here.

On the hardware line, the counterpart is the [SOP work instruction template](https://coo1white.github.io/npi-pm-handbook/hardware/reference/templates/sop/) (in Chinese): both write down "how to do it" for the side that does the work, and keep the judgment with the person who writes it. An SOP also has only one controlled version. The copies posted on the line are all copies of it.
