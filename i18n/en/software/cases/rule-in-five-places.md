---
source: software/cases/rule-in-five-places.md
source_sha: bec5e763601b
---

# One rule in five places: two were updated, and agents read the other three

> Tags: AGENTS.md · managing rules · CI · fictional project Kestrel (numbers are illustrative)

## Situation

Week 8 of Kestrel, one week before the RC (release candidate). CI (continuous integration) got a new check: a secret scan over the full history (a search for leaked passwords and keys in every past commit). The scan set up in week 1 only checks the current files. A developer added the new check to the CI configuration, and also updated the list of "checks to run locally before committing" in `CONTRIBUTING` (the guide for people who change the repository) and in the root `AGENTS.md`.

Over the next three days, 11 of the PRs (pull requests) that agents handed back went red in CI: all of them failed the new check, and none of the agents had run it locally before committing. In 9 of them, the test samples contained long strings that look like keys. In the other 2, a fake key used for testing had been committed and then deleted. It was gone from the current files, but still in the history. For every red PR, the agent had to redo the work and CI had to run again. The review queue backed up badly.

The PM (project manager) had an agent find every place in the repository that said "which checks to run before committing". It found five:

| Place | Who reads it | Updated? |
|---|---|---|
| `CONTRIBUTING` | People | Yes |
| Root `AGENTS.md` | Agents | Yes |
| The "Development" section of the `README` | People, some agents | No |
| A special rule file that one agent tool reads by convention | Agents that use that tool | No |
| The "Hand back" section of the task card template | The agent on every card | No |

Agents using that tool read its special file first. The task card template also held a copy of the old list. The agents followed what they read. They did nothing wrong. The rules themselves did not agree. Worse, one agent noticed that the `README` and `AGENTS.md` said different things, and "helpfully" changed `AGENTS.md` back to match the `README`.

## Decision

Possible options:

1. **Update all five places to the new list**: fastest, fixed today.
2. **Add a rule: when you change the list, change all five places together.**
3. **Keep only one place, and turn the other four into links.**

We chose 3. Option 1 fixes the problem only this once. Next time a check is added, someone still has to remember to change five places, and this time nobody remembered. Option 2 still relies on people to remember, and gives them one more thing to remember. Option 3 makes this problem impossible: if there is only one copy, it cannot disagree with itself.

We also had to decide **which place to keep**. The real single source of truth for this list was the CI configuration itself. The PM decided: write a local script that runs exactly the checks CI runs; `CONTRIBUTING` says how to use this script; every other place either gives only the one command that runs the script, or links to that section of `CONTRIBUTING`. No other place copies the list.

## What we did

1. **First stop that agent's "correction"**: undo its change to `AGENTS.md`. Add one item to "do not touch" on the task cards: rule files are not changed by ordinary task cards.
2. **Write a local check script** that matches the CI check steps. Agents and people both run this one script before committing. Nobody has to remember a list any more.
3. **Keep only one description**: the "Local checks" section of `CONTRIBUTING`, which says how to run the script.
4. **The other four places no longer copy the list. They only point to it**:
    - Root `AGENTS.md`: gives the one command that runs the script (`scripts/check.sh`), and does not list the checks. If it only said "see CONTRIBUTING", an agent might not open that file
    - `README`: "Local checks before committing: see the 'Local checks' section of CONTRIBUTING"
    - The tool's special rule file: if the tool can read `AGENTS.md` directly, delete this file. If it cannot, connect it to `AGENTS.md` with the tool's import syntax or configuration (for each tool, see the [AGENTS.md template](../reference/agents-md-template.md#tools)). A line that only says "Rules: see `AGENTS.md`" is not enough. After connecting it, open a new session and ask the agent which file it read the rules from
    - Task card template: "Run the local checks before handing back (for the command, see the root `AGENTS.md`)"
5. **Add a rule about writing rules to `AGENTS.md`** (we searched first: there was none): "One rule lives in one place only; everywhere else links to it. Search before writing a new rule."
6. **Add a small check**: CI searches the repository. The list of check commands may only appear in `CONTRIBUTING` and the local check script. If it appears anywhere else, CI warns.

## Result

- In the two weeks after the change, no PR went red in CI because "a check was not run locally".
- In week 10, CI got another new check. Only the script had to change, in one place, and the same day every agent was running it.
- Along the way we found 3 more rules written in two or more places (for example, "Always wait for a person to clearly say so" was written in the root and again in two folders, with different wording). We moved each of them into one place in the same way.

## Lessons learned

In the [5-line format](https://github.com/coo1white/npi-pm-handbook/blob/main/project/lessons.md) (in Chinese):

```
Date: Week 8
What happened: CI got a new check; in three days, 11 agent PRs went red because it was not run locally; one agent changed a rule file back to the old version
Cause (one sentence): "which checks to run before committing" was written in five places; only two were updated, and agents read the three that were not
How it was fixed: wrote a local check script and kept one description in CONTRIBUTING; the other four places no longer copy the list
How to prevent it next time: "one rule, one place" in AGENTS.md + a CI check that the list of checks does not appear twice; PM; same week
```

- **What we did right**: we did not just update all five places and stop there. We made "disagreeing" impossible.
- **What we would do differently**: make "one rule, one place" a rule on the first day of the project, when writing `AGENTS.md`. Delete tool-specific rule files where possible. If one has to stay, connect it to `AGENTS.md` with import syntax or configuration from the very start.
- **Principle**: **one rule lives in one place only. Everywhere else just links to it.** If a rule can become a script or a check, let the script be that one place. For how to write rules, see the [AGENTS.md template](../reference/agents-md-template.md).

On the hardware line, the counterpart is SOP (standard operating procedure) version control: there is only one controlled SOP, and the copies posted on the line are all issued from it. When an ECN (engineering change notice) goes into effect, you must ask "have the related documents been updated too?" (see [Write an SOP (work instruction)](../../hardware/how-to/write-sop.md) and [Materials and change management quick reference](../../hardware/reference/materials-and-changes.md)). An old SOP posted on the line, with operators working from the old version, is the same problem as agents here working from the old list.
