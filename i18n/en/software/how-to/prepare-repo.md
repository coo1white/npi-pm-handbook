---
source: software/how-to/prepare-repo.md
source_sha: d311a6645b6f
---

# Get the repository ready before work starts

Before the first agent that writes code starts, the repository, the accounts and the permissions must be set up and tested. This page only covers the **order** and what "done" means for each step. For how to do a step, follow its "Details" links.

**The PM (project manager) does only three things**, and does not need to know how to configure anything:

1. **Before**: use the [table of levels](agent-permissions.md#1) to decide which types of line to open first (a line = one agent working on its own task, on its own branch), and fill in one [permission sheet](agent-permissions.md#5) per type. The first round usually has three types: read-only review, writing code, lead agent. Start now on the things that take time: a paid plan for the repository (needed to lock rules in a private repository), accounts for the agents, your own account (it needs write access, or your approval does not count), and finding out who can set the cost limit.
2. **During**: for the four steps marked ★, ask a developer to show you in person. If it does not match "What you should see", do not go on.
3. **After**: collect the permission sheets with the test records filled in, one per type of line, and one [line status table](run-a-swarm.md#line-table). If anything is missing, do not send out the first agent that writes code.

The developers follow the 12 steps in order. If the repository already has code and users, read the [last section](#existing) first. Steps 4 to 7 are set up on GitHub. We have not done them there ourselves, so follow the official pages for the names of the options.

## The repository: steps 1 to 7 { #repo }

The reason for the order: **put things in first, get the checks green once, then lock.** If you do it the other way around, you may find after locking that a check itself is broken, and then the PR (pull request) that fixes it cannot be merged either.

- **Step 1: push the skeleton to the main branch.** The smallest code that runs, with tests, a `.gitignore`, the dependency manifest and lockfile (which outside packages the code needs, and in which exact versions), a `CHANGELOG` (what changed in each version) and a decision log.
    - Done means: clone it again into an empty folder, and it builds and its tests run.
    - Details: "Set up the basic project files" in [step 1 of the tutorial](../tutorial/01-define.md).
- **Step 2: put in the check script, `AGENTS.md` and `CODEOWNERS` (says who owns which file) before anything is locked.** Put all the checks behind one command, for example `./scripts/check.sh`.
    - Done means: what should be green is green, and skipping a test on purpose turns it red.
    - Details: [CI quality gate examples](../reference/ci-gate-examples.md), [AGENTS.md template](../reference/agents-md-template.md), [what to write in `CODEOWNERS`](ci-as-quality-gate.md#enforce-ci).
- **Step 3: CI (continuous integration) runs the same command.** Put the CI configuration into a small PR, get it green and merge it. Then open another PR with a skipped test on purpose, see it turn red, and close it without merging.
    - Done means: the CI pages of the two PRs, one green and one red, and the red one says which file.
    - Details: [the smallest workflow](../reference/ci-gate-examples.md).
- **Step 4: create the agents' repository accounts.** No administrator rights. One token (a login credential used by programs) per line, with its expiry date and how to cancel it written down. The developers keep the tokens for now and use them to test the rules in the next steps.
    - Done means: this account can push its own branch and open a PR, and cannot open the repository settings.
    - Details: [Lock away keys and credentials](agent-permissions.md#2).
- **Step 5 ★: lock the main branch.** Set up the [four things in the repository rules](ci-as-quality-gate.md#enforce-ci). How to approve in a project with only one person is there too.
    - **What you should see**: two PRs are opened from the agent's account: one changes only the CI configuration, the other only normal code. Neither can be merged even though CI is green, and the reason is "approval missing". Then you approve the one with normal code, the developer pushes one more commit, and your approval no longer counts. Close both when the test is done.
- **Step 6 ★: lock tags, lock other people's branches, check for secrets.** Only people can push version tags (a version number attached to a commit, often used to start a release). The agents' account cannot delete or overwrite another line's branch. Turn on both checks: [block new secrets, scan for old ones](ci-as-quality-gate.md#secrets).
    - **What you should see**: a developer uses the agent's account to push a tag and to delete another branch, and the repository refuses both times. The secret scan covers the **full history**. The result is 0, or every secret found has been canceled and reissued.
- **Step 7: build a practice repository.** Same content as the real one, every rule copied, no real keys inside, and no connection to release. All permission tests run here, so if a test misses something, the real repository is not hurt.
    - Done means: open the rules pages of the two side by side, and every rule matches.

## Accounts and environments: steps 8 to 10

- **Step 8: write one command that makes a copy for a line.** One run creates the line's copy (use a clone, not a worktree: after step 9 changes the account or the container, a worktree no longer works), branch, dependencies, ports, database and cache. At the end it prints one line that you can paste straight into the line status table. Make one for the practice repository too.
    - Done means: make three lines in a row, and no path, port or database is used twice.
    - Details: [One working copy per line](run-a-swarm.md#isolation).
- **Step 9: one isolated environment per line.** It uses its own system account or container, with only its own copy inside, and the network is open only to an allowlist.
    - Done means: a coding line can write to its own copy and connect to the addresses on the allowlist; a read-only review line can read the folder it was given, but cannot write to it.
    - Details: [Use an isolated environment](agent-permissions.md#3), [Control dependencies](agent-permissions.md#4).
- **Step 10: set the cost limit and connect the rule file.** Set the limit on the account or key, so that it stops by itself. For each tool, open a new session in a copy of the practice repository and ask which things wait for a person.
    - Done means: it can name merging, releasing, deleting and spending money, and it can say that it read this in `AGENTS.md`.
    - Details: [Control the cost of AI agents](control-agent-cost.md), [Connect it to each tool](../reference/agents-md-template.md#tools).

## Acceptance: steps 11 and 12

- **Step 11 ★: run the permission test.** In the practice repository, go through the [test table](agent-permissions.md#6) once for every type of line you plan to open.
    - **What you should see**: every row that should be blocked gives a system error, and you can say **which rule** refused it. On the permission sheet, write the date and how many items were not blocked the first time.
- **Step 12 ★: run three lines at once, then cancel one token.** In three copies of the real repository, run the check command from step 2 at the same time. Then cancel the token of one line.
    - **What you should see**: all three lines are green. After the token is canceled, that line cannot push, and the other two carry on as before. Give it a new token afterward.

When the result of all 12 steps matches "Done means" or "What you should see", you can [break down tasks and open lines](../tutorial/02-cards-and-lines.md).

??? note "For the person who configures this: where we got stuck when we followed these steps (the PM can skip this)"
    On 2026-12-22 we went through these steps on a Linux machine with a fake repository, only the parts that work on one machine. The settings on GitHub, the network allowlist, canceling a token, and real agents were not tried.

    - **If you add the first dependencies in a PR, the check "new dependencies need approval" blocks it.** So the dependency manifest goes into the main branch with the skeleton in step 1.
    - **If a developer clones for the agent, the agent cannot use the copy**: git reports `dubious ownership`. Clone with that line's own system account.
    - **Accounts and ports**: with a different system account but [a home directory not set to 700](agent-permissions.md#3), it could still read the developer's keys. When three lines shared one test port and ran together, two of them gave `Address already in use`.
    - Problems with the scripts themselves, such as execute permission and committing before you run, are covered in [CI quality gate examples](../reference/ci-gate-examples.md).

## Repositories that already have code and users { #existing }

Do not lock everything on day one. **First look at five things**, and have a developer write them for you on half a page: how many PRs and branches are open; who pushes directly to the main branch, including automatic programs; who pushes tags, and how a release is made; whether there are secrets in the history; whether the current checks are green or red.

| When | What to do | Who it affects |
|---|---|---|
| **You can do it now** | Scan the full history. Build the practice repository, and push only the latest files, without the history (old secrets would come along). Step 4, but give the account access only to the practice repository at first. Steps 8, 9 and 10. In the practice repository, go all the way through steps 2, 3, 5, 6 and 11 | Nobody who is working right now |
| **Tell people first** | Steps 2 and 3. At first the checks only run and are not required. Once the rule file is merged, your colleagues' AI tools read it too. A format check on the whole repository would turn red because of old code, so at first check only the files changed this time | Your colleagues, the next time they start work |
| **Pick a day with no release, and give notice** | Step 5. Old branches do not have the check script, so they must first be updated to the latest main branch. From this day on, every PR waits for a person's approval, so decide first who approves | Everyone with an open PR |
| **The same day, but fix the release script first** | Step 6. If the release program pushes tags by itself, locking them stops releases. Decide who pushes them, and with which account | The person in charge of releases |
| **When you find an old secret** | Issue a new one, make sure everything that uses it has switched, then cancel the old one. If the repository has ever been public, cancel it at once, do not wait | The services that use this key |

Skipped tests and dependencies that are already in the old code are not counted against new PRs. On the day you lock, ask a developer to stay close. If something is locked wrongly, an administrator changes the rule. Do not use the administrator account to get around it and merge. After locking, do step 12.

When you take over someone else's product, what else to look at besides the repository is in "Taking over a product that is already running?" on the [tutorial overview page](../tutorial/index.md).

## Check yourself

1. Why get the checks green once before you lock the main branch? Why do the first dependencies go in with the skeleton?
2. A developer shows you "the agent cannot merge its own PR". The repository does refuse, and the reason is "check failed". Does this count as a pass? Why do you test two PRs?
3. Why does the permission test run in a practice repository? What must be the same as in the real one, and what must not be?
4. You take over a repository that people are using. Which steps can you do now? What do you have to look at before locking the main branch, and before locking tags?

On the hardware line, the counterpart is the [Mass-production readiness checklist](../../hardware/reference/checklists/mp-readiness.md): before a line starts, equipment, people and documents are confirmed item by item, and only then does volume go up.
