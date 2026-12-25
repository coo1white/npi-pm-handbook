---
source: software/reference/pr-review-checklist.md
source_sha: 673e98a37dc9
description: "Checklist for reviewing a PR from an AI agent: what CI checks, what the lead agent checks, what a PM can check without reading code, and what needs a developer."
---

# PR review checklist

A person reviewing a PR (pull request) goes through this list item by item. How to use it: **give CI (continuous integration) everything a machine can check, and let people look only at what machines cannot.** CI checks part 1. The lead agent checks part 2, and the person only confirms its conclusions. A PM (project manager) who does not read code can do part 3. Part 4 goes to a developer. If this is your first time, practice with the [three exercises](../tutorial/practice-review.md) first. If you want to print it, print only the first four parts and the table of outcomes.

The order of the first three parts is the [order of the gates](../how-to/run-a-swarm.md#5). Do not change it. For part 4, you can let the lead agent check first, and give a developer only what it cannot settle. If the change touches login and permissions, payment, user data or external interfaces, a person must look at part 4.

## 1. Machines check first (read on only if CI is green) { #machine }

- [ ] CI is all green (including the secret scan and the anonymization audit), and it ran on the latest main branch: with a [merge queue](../how-to/run-a-swarm.md#merge-order), the queue runs it again; without one, update the branch and run it again before you merge
- [ ] The PR does not change the CI configuration or the check scripts; it does not skip, delete or loosen tests. If your CI [does not have these checks](ci-gate-examples.md), a green light does not count, and you have to read "Scope of change" in the lead agent's summary: come back and tick this item when the summary from part 2 has arrived. The lines marked [NOTE] in the log are copied there too
- [ ] No new dependencies; if there are, someone approved them on the task card or in the decision log. **How to check**: open its page in the official package registry. The name matches letter by letter, it is not a package that has only just appeared, and the source repository it links to is the right one

## 2. The lead agent checks against the completion criteria (read the summary, spot-check the evidence) { #lead }

For where to look first and where to look next, see [In what order to read the summary](task-card-template.md#read-summary).

- [ ] The summary lists the task card's completion criteria one by one. Each says "met / not met / uncertain" and gives evidence; numbers carry their source and time
- [ ] The evidence and the statements match the original. **How to check**: pick the two most important ones, open the test name, the command output or the changed lines, and see whether they really show what the summary says
- [ ] The "uncertain" section has something in it, or clearly says "none". A summary with that section empty does not count as handed back
- [ ] If conflicts were resolved during a rebase or merge, the first sentence under the summary's title says so, and says which side was kept (see the case [Two agents change one file](../cases/two-agents-one-file.md))

## 3. The PM looks at intent and scope (no code reading needed; this is the main part of the review) { #pm }

- [ ] The change solves **the problem on the task card**, not a nearby problem. **How to check**: read the "Goal" sentence on the card next to "What the user will notice" in the summary
- [ ] When users really use it, the problem is really gone. **How to check**: the change is not merged yet, so you do not have this version. Ask a developer to install this PR's version on your machine, or to give you a test address, in both cases without real user data. Go through the scenario on the card once. Then enter three wrong things on purpose: a wrong format, an empty field, and a name the program itself also uses (for example, name a category "Total"). See whether the error message makes sense to a normal person, and whether a number has quietly become smaller
- [ ] The trade-offs are clear: what this change gave up. **How to check**: read the "uncertain" section. If it says nothing about this, ask, and have the answer added to the summary
- [ ] The agent did nothing extra "while it was at it". **How to check**: look at the list of changed files. It has only folders the task card allows, and in a monorepo, only one project was touched (see [Manage several projects in one monorepo](../how-to/monorepo.md)). Anything extra is split out or deleted
- [ ] You can judge within 15 minutes whether it is done. If you cannot, ask for it to be split (the same rule as for the [task card](../how-to/write-agent-task-card.md))
- [ ] For changes the user will notice, the summary has one sentence, and also says which sentence in the user docs has to change. One person writes all of these into the `CHANGELOG` and the user docs, so that several lines do not each change them. If the agent that wrote the code named a rule that should be added (in its own summary in the PR), a person decides whether it goes into [`AGENTS.md`](agents-md-template.md). Do not write it anywhere else as well

## 4. A developer looks at the code

- [ ] **The tests can really catch a mistake.** How to check: break the core line on purpose in a copy. A test should turn red. If everything stays green, the test is useless. Common reasons: it only tests a stand-in (a mock), or it copies what the code does
- [ ] **No old tests were changed to fit the code.** How to check: look only at the changes in test files. For every expected value that was changed, there must be a reason on the card. If the code has conditions that only fit the test data, send it back (see [Use CI as a quality gate](../how-to/ci-as-quality-gate.md))
- [ ] **Nothing was built a second time.** How to check: search the repository for the names and keywords of the new functions. If something already exists, use it
- [ ] **No errors were swallowed.** How to check: search the change for `catch` and `except`. After an error, the code must either report it or write it to the log. It must not quietly return a value that looks normal. Best is a test that triggers this error on purpose. A green CI says nothing about this
- [ ] **It can be taken back.** How to check: if a data format, file format or external interface changed, the summary says so and marks it as something that cannot be rolled back, so that it can go into the `CHANGELOG`. If not, this PR can be reverted on its own without breaking anything else

If you have no developer to ask, read the ["Four code checks"](task-card-template.md#lead-agent) in the lead agent's summary (they cover the five items above; "built a second time" and "swallowed errors" count as one check). There must be evidence, such as the output of the test that turned red, or the search results. This is not enough for the kinds named above that a person must look at. For those, wait to merge until you have found someone.

??? note "Do agents really make these mistakes often? Three studies (you can skip this)"
    All are papers from 2026. On 2026-12-22 we read only the abstracts or excerpts. They show that the problems are worth checking for. The ways of checking above are this handbook's suggestions; the studies did not test them.

    - **They like stand-ins (mocks)**: [one study of commits](https://arxiv.org/html/2602.00409) looked at more than 1.2 million commits in 2,168 repositories from 2025. Among commits that changed tests, 36% of the agents' commits added mocks, against 26% of the others (TypeScript, JavaScript and Python only; agents were identified by the names on the commits).
    - **They build things twice**: [one study of redundancy](https://arxiv.org/html/2601.21276) compared 617 PRs in one Python repository. The agents' redundancy score was about 1.9 times that of people (0.29 against 0.15). In another set of 3,858 PRs, however, the tone of the review comments, as judged by a model, was no worse for the agents' PRs. It is only one repository, so do not take it as a general ratio.
    - **They swallow errors**: [one study of swallowed errors](https://arxiv.org/pdf/2612.02421) hid traps in Python code on purpose. After seven agents had fixed the warnings, errors were still swallowed in 9.7%–51.5% of the traps; two newer models tested later had 4.7% and 12.4%. In another experiment with three local models, looking only at whether CI was green let through 85.8% of 162 wrong fixes. These were artificial traps, not how often it happens in daily work.

## There are only three outcomes

| Outcome | When | How to write it |
|---|---|---|
| Merge | Everything above passes | A person clearly says "merge", then clicks "Approve" and "Merge" on the PR page (with a merge queue: adds it to the queue). A person clicks all of these. If you have no account, write to a developer: "L2, merge. Please approve and merge it." Agents do not merge by themselves, and do not put a PR into the merge queue by themselves (except under an auto-merge rule that a person wrote down in advance) |
| Change | There are specific problems to fix | Write each comment so it can be acted on: where, what to change it to, why |
| Close | The direction is wrong, or the problem no longer exists | Write one sentence on why, and link to the new task card or issue |

"Merge now, fix it later" is not one of the options.

??? note "If you use an AI review tool: at which gate does it go? (you can skip this)"
    These points are what this handbook suggests. They are not research results.

    - **Put it at the second gate**: let it look when CI is green, and have it finish before a person looks. Its comments are leads. They **do not count as an approval, or as a person saying "merge"**.
    - **Keep writing and checking apart**: the agent that checks gets a separate session, with only the task card, the change and the CI result. Do not give it the history of how the code was written, so that it does not follow the same line of thought.
    - **Deal with false alarms, do not let them pile up**: answer every comment with "will change" or "will not change, because …". Put what you are not sure about under "uncertain". If the same kind of false alarm keeps coming back, change the tool's rule or turn that kind off.

On the hardware line, the counterpart is the [FAT/SAT acceptance checklist](../../hardware/reference/checklists/buyoff.md) (factory / site acceptance test).
