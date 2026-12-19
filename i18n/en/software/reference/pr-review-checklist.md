---
source: software/reference/pr-review-checklist.md
source_sha: 8d20522a57b3
---

# PR review checklist

Go through this list item by item when a person reviews a PR (pull request). How to use it: **give CI (continuous integration) everything a machine can check, and let people look only at what machines cannot.** CI and the lead agent check the first two sections first, and the person only confirms their conclusions. The last three sections are for the person to look at themselves.

The order is the same as the gate order in [Run a swarm](../how-to/run-a-swarm.md): CI → the lead agent checks against the done criteria → a person. For why people's time should be used sparingly, see [Why the bottleneck moved from writing code to acceptance](https://coo1white.github.io/npi-pm-handbook/software/explanation/review-is-the-bottleneck/) (in Chinese).

## 1. Machines check first (read on only if CI is green)

- [ ] CI is all green, and it ran on the latest main branch
- [ ] The PR does not change the CI configuration; it does not skip, delete or loosen tests
- [ ] No new dependencies; if there are, someone approved them on the task card or in the decision log
- [ ] The secret scan and the anonymization audit pass

## 2. The lead agent checks against the done criteria (read the summary, spot-check the evidence)

- [ ] The summary lists the task card's done criteria one by one. Each says "met / not met" and gives evidence
- [ ] The evidence can be traced to the original: test name, command output, file and line number
- [ ] Numbers in the summary carry their source and time
- [ ] The "uncertain" section has something in it, or clearly says "none". A summary with that section empty does not count as handed back
- [ ] If conflicts were resolved during a rebase or merge, the first line of the summary says so, and says which side was kept (see the case [Two agents change one file](../cases/two-agents-one-file.md))

## 3. The person looks at intent (this is the main part of the review)

- [ ] The change solves **the problem on the task card**, not a nearby problem
- [ ] When users really use it, the problem is really gone (not just "the tests pass")
- [ ] The trade-offs are clear: what this change gave up or sacrificed
- [ ] No "extra work done on the way": changes outside the task card's scope are split out or deleted

## 4. The person looks at scope and impact

- [ ] Only the folders allowed by the task card changed; in a monorepo, only one project was touched (see [Manage several projects in one monorepo](../how-to/monorepo.md))
- [ ] Did a data format, external interface or file format change? If so, it is written in the `CHANGELOG` and marked as not reversible
- [ ] It can be rolled back on its own: taking back this PR does not break anything else
- [ ] You can read the gist of the PR on one screen; if you cannot, ask for it to be split

## 5. The person looks at the documents

- [ ] User docs match the behavior after the change
- [ ] The `CHANGELOG` is written (for user-facing changes)
- [ ] Newly learned rules are written into `AGENTS.md` or the matching folder's rule file, and not copied anywhere else (see the [AGENTS.md template](agents-md-template.md))

## There are only three outcomes

| Outcome | When | How to write it |
|---|---|---|
| Merge | Everything above passes | A person clearly says "merge". Agents do not merge by themselves |
| Change | There are specific problems to fix | Write each comment so it can be acted on: where, what to change it to, why |
| Close | The direction is wrong, or the problem no longer exists | Write one sentence on why, and link to the new task card or issue |

"Merge now, fix it later" is not one of the options.

## A real example

This handbook repository's [PR template](https://github.com/coo1white/npi-pm-handbook/blob/main/.github/pull_request_template.md) (in Chinese) has only three sections: what changed, which requirement it maps to, and a self-check (anonymization, number sources, nav and strict build, decision log). The four checks that a machine can do go to [CI](https://github.com/coo1white/npi-pm-handbook/blob/main/.github/workflows/ci.yml). This repository is low-risk and easy to roll back, so the maintainer made a decision: when CI is all green, the PR merges automatically. It is recorded in the [decision log](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md) (in Chinese). Auto-merge is itself a decision made by a person. It was just made once and written down.

On the hardware line, the counterpart is the [FAT/SAT (factory / site acceptance test) checklist](https://coo1white.github.io/npi-pm-handbook/hardware/reference/checklists/buyoff/) (in Chinese): both judge the deliverable item by item against criteria written in advance, and the one who decides "pass or not" is a person.
