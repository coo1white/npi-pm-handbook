---
source: software/tutorial/04-gate-and-merge.md
source_sha: 900c5e02945a
---

# 4. CI gate and merge

**What this step decides**: whether a PR (pull request: changes handed in for review) can enter the main branch (the official copy of the code); and, in week 4, whether Kestrel can enter the internal alpha trial.

Every PR passes three gates, and the order cannot be reversed:

1. **CI (continuous integration)**: machines first catch failed tests, failed builds, format problems and secrets.
2. **The lead agent checks against the completion criteria**: this is the agent that coordinates the others. For each item it writes "met / not met / uncertain" with evidence.
3. **A person reads the summary and decides whether to merge**: start reading from "uncertain", and look at intent and trade-offs.

**Merging, releasing, deleting and spending money all wait for a person to clearly say "do it".** An agent can prepare everything, but it does not press these four buttons. The only exception is an authorization that a person has written down in advance, for example auto-merge when CI is all green in a low-risk repository (see [Why not just let the agents merge on their own?](../explanation/review-is-the-bottleneck.md#who-merges)). Kestrel handles user data, so it gives no such authorization.

## Inputs

- The PR an agent hands back, with its summary (what changed, how it was verified, what is left)
- The task card (completion criteria, scope, what not to touch)
- CI results
- The product definition and the decision log
- The criteria for entering alpha (written in step 1)

## What happened on Kestrel at this step

**The PR for L3, subscription estimate, week 3, Thursday.**

First commit: CI was red (a check had failed). The failure was in a test about rounding. The agent made a second commit, and CI turned green (all checks passed). When the lead agent checked against the card, it found that CI was green because that test had been marked "skipped". The card's completion criteria said "no tests are skipped or deleted". The lead agent marked this item **not met** and sent the PR back.

With the third commit, the agent found the real cause: the equivalent cost was rounded per day and then added up, which differed by a few cents from calculating per month. After the fix, CI was green, and the lead agent gave the PM (project manager) this summary:

> **L3 subscription estimate · checked against completion criteria** (CI run 3, week 3 Thursday 15:20)
>
> - Cost for pay-as-you-go users uses the unit price in settings: **met**. Evidence: a test changes the unit price, and the cost changes with it.
> - Flat-rate subscribers see the equivalent pay-as-you-go cost: **met**. Evidence: 6 new tests, all passing.
> - Carries the "estimate" label: **met**. Evidence: 2 interface screenshots.
> - All existing tests pass, none skipped: **met**. The previous version skipped 1 test; it was sent back, and this version fixes the root cause.
> - Scope of change: only `core/pricing/` was changed.
> - **Uncertain**: for a user who switches from pay-as-you-go to a flat-rate plan in the middle of the month, how is that month calculated? Neither the card nor the product definition says. The agent implemented "count the days of each plan separately".

The PM spent 5 minutes reading this, mostly on the last item. This is a question of definition. The PM decided: split by day, which matches the agent's implementation. This went into the decision log, and one sentence was added to the "Cost" section of the product definition. Then the PM replied "merge" in the PR, and L3 was merged.

**The same day, the lead agent raised two more things.** First, it suggested deleting the remote branches (the copies on the server) of 4 lines that were already merged. Second, macOS signing for L6 needed a paid build machine. One is a deletion; one is spending money. The lead agent only listed them and did not act. The PM checked that the 4 branches really were merged and replied "delete". The paid build machine would wait until the certificate arrived; the PM would give the go-ahead then.

**The stage gate for entering alpha, week 4, Friday.** The PM gave evidence for each criterion written in step 1 (illustrative numbers):

| Must be proved before alpha | Result | Evidence (source, time) |
|---|---|---|
| Session records from all three types of agent can be read | Pass | Test data set + real records from 3 internal users (week 4 Thursday) |
| Cost error against 3 internal users' bills for last month ≤ 5% (tightened to 3% for beta) | Pass, max 4.1% | Reconciliation sheet (week 4 Thursday) |
| First use: 2 new people see their first cost within 10 minutes | Pass, 6 min and 9 min | Screen recordings (week 4 Friday) |
| Zero blocker issues | Pass | Issue board export (week 4 Friday 16:00) |

The installer was not yet signed. That item is a beta entry criterion and does not block alpha. As the decision maker, the PM wrote: "Ready to enter alpha. Open item: signing, owner Developer B, before week 6."

## What the PM does

1. **If CI is not green, do not go further.** Red means stop the line: fix first, then go on. No "merge it now and fix it later". For how to set up CI, see [Use CI as a quality gate](../how-to/ci-as-quality-gate.md).
2. **Have the lead agent write a check summary.** For each completion criterion, write met / not met / uncertain, each with evidence. At the end, write the scope of change and what is uncertain. A summary with no "uncertain" section is sent back to be rewritten.
3. **Start reading from "uncertain".** Do not re-read line by line what the machine already checked. A person looks at: does it solve the problem on the card, did it go outside its scope, are the trade-offs right?
4. **Merge only when someone clearly says "merge".** "Looks good" or "thanks, nice work" is not a merge instruction. The same goes for deleting, releasing and spending money. Write this rule in `AGENTS.md`.
5. **When the summary raises a definition question, decide it on the spot, and write it in the decision log and the product definition.** The next card links to it.
6. **At a stage gate, give evidence for each exit criterion as written.** For anything that did not pass, write the open item, owner and date. The decision maker decides in writing.

## Deliverables

- [ ] Merged PRs, each with the lead agent's check summary
- [ ] Record of PRs sent back (and why)
- [ ] New definition decisions in the decision log
- [ ] Alpha stage-gate conclusion: evidence for each item, open items, owners, dates

## Where it most often goes wrong

!!! warning "Common traps"
    - **Merging first and fixing CI later**: once the main branch is red, every line is working on top of a broken branch, and the problem keeps growing.
    - **An agent skips or deletes tests to get green**: CI only sees green or red. You also need the rule written on the card, a check by the lead agent and, ideally, one more machine check.
    - **People re-read line by line what the machine already checked**: the summary was written for nothing, and review is the bottleneck again.
    - **A summary that says "met" for everything**: no "uncertain" usually means it was not checked carefully, not that there really is nothing uncertain.
    - **Taking polite words as instructions**: an agent takes "looks good" to mean it can merge, or cleans up branches or turns on a paid service along the way. The four kinds of action need a clear instruction.

## Check yourself

1. L3's agent marked the failing test as "skipped", and CI turned green. At which gate was this PR stopped? What stopped it?
2. In the lead agent's check summary, what is written for each completion criterion? Which part does a person start reading from?
3. Which four kinds of action must wait for a person to clearly say "do it"? Does "looks good" count as a merge instruction?
4. When the summary raises a definition question that neither the card nor the product definition covers, what does the PM do?

On the hardware line, the counterpart is [Site installation and site acceptance test (SAT)](../../hardware/tutorial/04-install-sat.md). The equipment proves again, under the customer's conditions, that it meets the targets. The evidence is all ready, and the customer is the one who signs. In software, CI and the lead agent get the evidence ready, and a person is the one who says "merge".
