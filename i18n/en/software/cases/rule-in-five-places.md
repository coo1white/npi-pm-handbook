---
source: software/cases/rule-in-five-places.md
source_sha: 422d6aa984de
description: "Case: one rule is written in five places and only two are updated, so AI agents keep following the old one and 11 PRs go red in CI for the same reason."
---

# One rule in five places: two were updated, and agents read the other three

> Tags: AGENTS.md · managing rules · CI · fictional project Kestrel (numbers are illustrative)

## Situation

Week 8 of Kestrel, one week before the RC (release candidate). CI (continuous integration) got a new check: a secret scan over the full history (a search for leaked passwords and keys in every past commit). The scan set up in week 1 only checks the current files. A developer added the new check to the CI configuration, and also updated the list of "checks to run locally before committing" in `CONTRIBUTING` (the guide for people who change the repository) and in the root `AGENTS.md`.

Over the next three days, 11 of the PRs (pull requests) that agents handed back went red in CI: all of them failed the new check, and all for the same reason. The tests needed sample session records, and the samples contained fake keys used for testing. The agents committed them, saw that the old check failed, deleted the keys and committed again. The keys were gone from the current files, but still in the history. Running the new check once locally before committing would have caught it, but in all 11 cases nobody ran it. For every red PR, the agent had to redo the work and CI had to run again. The review queue backed up badly.

The PM (project manager) had an agent find every place in the repository that said "which checks to run before committing". It found five:

| Place | Who reads it | Updated? |
|---|---|---|
| `CONTRIBUTING` | People | Yes |
| Root `AGENTS.md` | Agents | Yes |
| The "Development" section of the `README` | People, some agents | No |
| A special rule file that one agent tool reads by convention | Agents that use that tool | No |
| The "Completion criteria" section of the task card template | The agent on every card | No |

Agents using that tool read its special file first. The task card template also held a copy of the old list. The agents followed what they read. They did nothing wrong. The rules themselves did not agree. Worse, one agent noticed that the `README` and `AGENTS.md` said different things, and "helpfully" changed `AGENTS.md` back to match the `README`.

## Decision

Possible options:

1. **Update all five places to the new list**: fastest, fixed today.
2. **Add a rule: when you change the list, change all five places together.**
3. **Keep only one place. The other four stop copying the list and only point to it.**

We chose 3. Option 1 fixes the problem only this once. Next time a check is added, someone still has to remember to change five places, and this time nobody remembered. Option 2 still relies on people to remember, and gives them one more thing to remember. Option 3 makes this problem impossible: if there is only one copy, it cannot disagree with itself.

We also had to decide **which place to keep**. The real single source of truth for this list was the CI configuration itself. The PM decided: write a local script that runs exactly the checks CI runs; only `CONTRIBUTING` says how to use it; no other place copies the list.

## What we did

1. **First stop that agent's "correction"**: undo its change to `AGENTS.md`. Add one item to "do not touch" in the task card template: rule files are not changed by ordinary task cards.
2. **Write a local check script** that matches the CI check steps. Agents and people both run this one script before committing. Nobody has to remember a list any more.
3. **Keep only one description**: the "Local checks" section of `CONTRIBUTING`, which says how to run the script.
4. **The other four places no longer copy the list. They only point to it**:
    - Root `AGENTS.md`: gives the one command that runs the script (`./scripts/check.sh`), and does not list the checks. If it only said "see CONTRIBUTING", an agent might not open that file
    - `README`: "Local checks before committing: see the 'Local checks' section of CONTRIBUTING"
    - The tool's special rule file: if the tool can read `AGENTS.md` directly, delete this file. If it cannot, connect it to `AGENTS.md` with the tool's import syntax or configuration ([how to connect each tool](../reference/agents-md-template.md#tools)). A line that only says "Rules: see `AGENTS.md`" does not count as connected. After connecting it, open a new session and ask the agent which file it read the rules from
    - Task card template: same as `AGENTS.md`, it gives the one command that runs the script, and does not list the checks
5. **Add a rule about writing rules to `AGENTS.md`** (we searched first: there was none): "One rule lives in one place only; everywhere else links to it. Search before writing a new rule."
6. **Add a small check**: CI searches the repository. The list of checks may only appear in `CONTRIBUTING` and the local check script. If it appears anywhere else, CI warns. The one command that runs the script may appear in `AGENTS.md` and on task cards.

## Result

- In the two weeks after the change, no PR went red in CI because "a check was not run locally".
- In week 10, CI got another new check. Only the script had to change, in one place, and the same day every agent was running it.
- Along the way we found 3 more rules written in two or more places (for example, "Always wait for a person to clearly say so" was written in the root and again in two folders, with different wording). We moved each of them into one place in the same way.

## Lessons learned

In the [5-line format](../tutorial/07-retro.md#five-lines):

```
Date: Week 8
What happened: CI got a new check; in three days, 11 agent PRs went red because it was not run locally; one agent changed a rule file back to the old version
Cause (one sentence): "which checks to run before committing" was written in five places; only two were updated, and agents read the three that were not; no check would notice that the copies disagree
How it was fixed: wrote a local check script and kept one description in CONTRIBUTING; the other four places no longer copy the list
How to prevent it next time: "one rule, one place" in AGENTS.md + a CI check that the list of checks does not appear twice; PM; same week
```

- **What we did right**: we did not just update all five places and stop there. We made "disagreeing" impossible.
- **What we would do differently**: make "one rule, one place" a rule on the first day of the project, when writing `AGENTS.md`. Delete tool-specific rule files where possible.
- **Principle**: **one rule lives in one place only. Everywhere else just links to it.** If a rule can become a script or a check, let the script be that one place. For how to write rules, see the [AGENTS.md template](../reference/agents-md-template.md).

On the hardware line, the counterpart is SOP (standard operating procedure) version control: there is only one controlled SOP, and the copies posted on the line are all issued from it (see [Write an SOP (work instruction)](../../hardware/how-to/write-sop.md)). An old SOP posted on the line, with operators working from the old version, is the same problem as agents here working from the old list.
