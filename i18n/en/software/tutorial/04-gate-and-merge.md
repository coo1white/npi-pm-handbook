---
source: software/tutorial/04-gate-and-merge.md
source_sha: 3e0a6868ce52
---

# 4. CI gate and merge

**What this step decides**: whether a PR (pull request: changes handed in for review) can enter the main branch (the official copy of the code); and, in week 4, whether Kestrel can enter the internal alpha trial.

Every PR passes three gates, and the order cannot be reversed:

1. **CI (continuous integration)**: machines first catch failed tests, failed builds, format problems and secrets.
2. **The lead agent checks against the completion criteria**: this is the agent you name to do the checking; it does not write code. For each item it writes "met / not met / uncertain" with evidence.
3. **A person reads the summary and decides whether to merge**: read in a [fixed order](../reference/task-card-template.md#read-summary), and look at intent and trade-offs.

The three gates are for one PR, and you pass them every day. A **stage gate** is for the whole version, and you pass one only every few weeks. "Quality gate" means the first gate, CI.

**Merging, releasing, deleting and spending money all wait for a person to clearly say "do it".** An agent can prepare everything, but it does not press these four buttons. The only exception is an authorization that a person has written down in advance (see [Why not just let the agents merge on their own?](../explanation/review-is-the-bottleneck.md#who-merges)). Kestrel handles user data, so it does not allow auto-merge.

## What happened on Kestrel at this step

**The PR for L3, subscription estimate, week 3, Thursday.**

First commit: CI was red (a check had failed). The failure was in a test about rounding. The agent made a second commit, and CI turned green (all checks passed). When the lead agent checked against the card, it found that CI was green because that test had been marked "skipped". The card's completion criteria said "no tests are skipped or deleted". The lead agent marked this item **not met** and sent the PR back.

With the third commit, the agent found the real cause: the equivalent cost was rounded per day and then added up, which differed by a few cents from calculating per month. After the fix, CI was green, and the lead agent gave the PM (project manager) this summary (excerpt):

> **L3 subscription estimate · checked against completion criteria** (CI run 3, week 3 Thursday 15:20)
>
> - Flat-rate subscribers see the equivalent pay-as-you-go cost: **met**. Evidence: 6 new tests, all passing.
> - Carries the "estimate" label: **met**. Evidence: 2 interface screenshots.
> - All existing tests pass, none skipped: **met**. The previous version skipped 1 test; it was sent back, and this version fixes the root cause.
> - Scope of change: only `core/pricing/` was changed.
> - Four code checks: on purpose, broke the line of code that does the monthly conversion, and 2 of the new tests turned red (command output, 15:35); no expected values in old tests were changed; nothing was built twice and no errors are swallowed; the data format did not change, and this PR can be reverted on its own.
> - **Uncertain**: for a user who switches from pay-as-you-go to a flat-rate plan in the middle of the month, how is that month calculated? Neither the card nor the product definition says. The agent implemented "count the days of each plan separately".

The PM spent 5 minutes reading this, mostly on the last item. This is a question of definition. The PM decided: split by day, which matches the agent's implementation. This went into the decision log, and one sentence was added to the "Cost" section of the product definition. Then the PM replied "merge" in the PR, clicked "Approve", and clicked "Merge".

**The same day, the lead agent raised two more things.** First, it suggested deleting the remote branches (the copies on the server) of 4 lines that were already merged. Second, macOS signing for L6 needed a paid build machine. One is a deletion; one is spending money. The lead agent only listed them and did not act. The PM checked that the 4 branches really were merged and replied "delete". The paid build machine would wait until the certificate arrived; the PM would give the go-ahead then.

**The gate into alpha, week 4, Friday.** Only after this gate does the installer go to internal people to use every day. The PM gave evidence for each criterion written in step 1 (illustrative numbers):

| Criterion for entering alpha | Result | Evidence (source, time) |
|---|---|---|
| Session records from all three types of agent can be read | Pass | Test data set + real records from 3 internal users (week 4 Thursday) |
| Cost error against 3 internal users' bills for last month ≤ 5% (tightened to 3% for beta) | Pass, max 4.1% | Reconciliation sheet (week 4 Thursday) |
| First use: 2 new people see their first cost within 10 minutes | Pass, 6 min and 9 min | Screen recordings (week 4 Friday) |
| Zero blocker issues | Pass | Issue board export (week 4 Friday 16:00) |

The installer was not yet signed. That item must be ready before beta starts. It does not block alpha. As the decision maker, the PM wrote: "Ready to enter alpha. Open item: signing, owner Developer B, before week 6. Close it when the signed package installs on a machine that never had it."

## What the PM does

1. **If CI is not green, do not go further.** Red means stop the line: fix first, then go on. No "merge it now and fix it later". Green may also mean that a test was skipped, so ask the developers to add a [check](../reference/ci-gate-examples.md): more skipped tests than before turns CI red. For how to set up CI, see [Use CI as a quality gate](../how-to/ci-as-quality-gate.md).
2. **Have the lead agent write a check summary.** Copy what to say from the [lead agent prompt](../reference/task-card-template.md#lead-agent). A summary with no "uncertain" section is sent back to be rewritten.
3. **Read the summary in a fixed order**: the file list first, "uncertain" last, and spend most of your time there. The four steps are in [the order for reading a summary](../reference/task-card-template.md#read-summary). Do not re-read line by line what the machine already checked. A person looks at: does it solve the problem on the card, did it go outside its scope, are the trade-offs right? To go through it item by item, use the [PR review checklist](../reference/pr-review-checklist.md).
4. **Merge only when someone clearly says "merge".** "Looks good" or "thanks, nice work" is not a merge instruction. After someone says "merge", a person clicks "Approve" and "Merge" on the PR page. If you have no account, write to a developer: "L3: merge. Please approve and merge it." Deleting, releasing and spending money also wait for clear words. Write this rule in `AGENTS.md`.
5. **When the summary raises a definition question, decide it on the spot, and write it in the decision log and the product definition.** The next card links to it.
6. **At a stage gate, give evidence for each criterion as written.** For anything that did not pass, write the open item, owner, date and closure criteria. The decision maker decides in writing. A blocker cannot be carried forward.

## Deliverables

- [ ] Merged PRs, each with the lead agent's check summary
- [ ] Record of PRs sent back (and why)
- [ ] New definition decisions in the decision log
- [ ] Conclusion for entering alpha: evidence for each item, open items, owners, dates

## Check yourself

1. L3's agent marked the failing test as "skipped", and CI turned green. At which gate was this PR stopped? What stopped it?
2. In the lead agent's check summary, what is written for each completion criterion? When a person reads the summary, what comes first and what comes last?
3. Which four kinds of action must wait for a person to clearly say "do it"? Does "looks good" count as a merge instruction?
4. When the summary raises a definition question that neither the card nor the product definition covers, what does the PM do?

Want to practice? [Can this PR be merged?](practice-review.md) has three exercises. You only need to read the summaries.

**Next**: [5. Alpha / beta trials](05-alpha-beta.md)

On the hardware line, the counterpart is [Site installation and site acceptance test (SAT)](../../hardware/tutorial/04-install-sat.md). The equipment proves again, under the customer's conditions, that it meets the targets. The evidence is all ready, and the customer is the one who signs. In software, CI and the lead agent get the evidence ready, and a person is the one who says "merge".
