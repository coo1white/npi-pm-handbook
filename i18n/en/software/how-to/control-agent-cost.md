---
source: software/how-to/control-agent-cost.md
source_sha: 877e18ad310f
description: "How a project manager controls what AI agents cost: set three numbers before work starts, look at them every day and week, and choose the model for each job."
---

# Control the cost of AI agents

**Who should read this**: the PM (project manager) who looks after the cost. Before a line opens, read only the four things below and section 1. The rest can wait until week two.

**The conclusion first**: set three numbers, look at them once a day, and only then talk about cheaper models. When the cost goes over budget, first check whether work was done twice, or lines were opened and then closed. Do not start by blaming the unit price. How to calculate "cost" and "cache hit rate" (how much of the input the model reads from a stored copy, which is much cheaper) is defined in [Delivery metrics](../reference/delivery-metrics.md#cost). This page only covers how to manage them. All numbers are illustrative. They use the same unit as the weekly table on that page, and are not real prices.

**You have to look after three lines from tomorrow? Do four things first**:

1. Ask the developers: flat-rate or pay-as-you-go? Do several lines share one account?
2. Ask them to set the cost limit on the account first, and open lines after that. On a flat-rate plan, decide whether "switch to paid usage when the quota runs out" is on or off.
3. Of the three lines, run the medium-sized one first (your **sample line**). After it merges, use "Where to look" below to write down what it cost, and work out the three numbers.
4. Spend 5 minutes a day on it. Worry only when you see one of the signals in the table "Act when you see this".

## 1. Set three numbers before work starts { #1 }

The cost of the sample line runs from handing out the work to the merge, including rework and the lead agent's check. The example below uses a sample line that cost 4, and 8 lines in this round:

| Number | What it controls | How to set it the first time | Result |
|---|---|---|---|
| **Budget for this round** | The most the whole round may cost | Coding 8 × 4 = 32; upfront review 3, trial 5 (steps 2 and 6 of [Run a swarm](run-a-swarm.md)); keep 30% for rework, 40 × 30% = 12 | 32 + 8 + 12 = **52** |
| **Limit per line** | The most one line can lose | 2 times the sample line | 4 × 2 = **8** |
| **Stop opening new lines at** | Keeps enough money for the work in progress | The budget minus what finishing will cost: 3 lines running, each half done (3 × 2 = 6), plus trial 5, total 11 | 52 − 11 = **41**, about 80% |

- **One sample gives only a rough idea.** When lines differ a lot, it is normal for the real cost to reach more than twice the estimate, and a 30% reserve is often not enough. Approve money only for the first 3 lines. After they merge, calculate again with the **average**, then approve the rest. Do not use the median, because it does not see the expensive one. Say 3 lines cost 3, 4 and 8: the median is 4 and the average is 5. Over 8 lines that is a difference of 8. When lines are this different, split the remaining cards into large, medium and small, and estimate each group by itself.
- **You have no numbers for the upfront review and the trial the first time either.** Do the same: run one line of each first, write down the cost, then multiply by the number of lines.
- **You need both kinds of limit.** The limit per line stops one line from running away. The budget stops the whole round from going over: 8 lines that all reach their limit cost 64, more than the budget. Ask the developers to set both in the tool or the account. Written on a card, they are only a reminder. Put the number into the "Can spend" field of the [permission sheet](agent-permissions.md#5). A person decides to raise the budget. An agent never does it by itself.
- **On a flat-rate plan, use percentage points of the weekly quota as the unit.** Run the sample line alone, with nothing else on the account. Look at the quota bar before it starts and after it merges. The difference in points is its cost, and the method above works the same way.

??? note "For the person who configures this: where to set limits, and can they be exceeded; half price for batch work that is not urgent (you can skip this; read 2026-12-22, will change)"
    - **For one run**: [Claude Code's `--max-budget-usd`](https://code.claude.com/docs/en/cli-reference) stops when it reaches the number, and counts subagents too. It works only in non-interactive mode (`claude -p`). It decides by a local estimate and can go over, so leave some room. If you continue an earlier session, what that session spent is not counted, so add up the runs yourself. To limit the number of turns, use `--max-turns` (same page).
    - **For a group of keys**: a [workspace in the Claude API](https://platform.claude.com/docs/en/build-with-claude/workspaces) can have a monthly spend limit. It counts by month, not by round. Use a workspace you created yourself, because some usage is not covered by the limits of the default one. Give each line its own key, but keep them in the same workspace: caches are separate for each workspace, so with one workspace per line, every line has to build the shared beginning again. If no limit is set at all, pay-as-you-go may have [no hard stop](https://support.claude.com/en/articles/14552983-models-usage-and-limits-in-claude-code): you pay for whatever you use. Batch jobs may also go slightly over the workspace limit.
    - **Batch work that is not urgent can be scheduled on its own**, for example tidying up a few hundred records: [Claude's batch interface](https://platform.claude.com/docs/en/build-with-claude/batch-processing) charges half the standard price. Most jobs finish within 1 hour. What has not run within 24 hours is dropped and not charged. You need a script for it.

## 2. Is the cost too high? See where the money goes { #2 }

**Where to look.** This uses Claude Code as the example ([documentation](https://code.claude.com/docs/en/costs), read 2026-12-22, will change). For another tool, ask the developers to find the same fields:

| You want to know | Where | Which field |
|---|---|---|
| What one line cost | Type `/usage` in that line's session, and copy it down before you clear or close the session | `Estimated cost`: the cost; `Usage by model`: which models it used; `% of input tokens from cache` under `Prompt cache (main)`: the hit rate, without subagents |
| Pay-as-you-go: the total cost | The Cost page in the provider's console | The total for the dates of this round. Use this one for accounting. The row above is only an estimate |
| Flat rate: how much quota is left | Type `/usage` as well | The quota bar. On a flat rate, `Estimated cost` is not a bill. Use it only to compare which line used more |

**One line often has more than one session.** The cost in `/usage` covers only the current session. The lead agent does its check in a separate session, and a card that was sent back may have been given a new one. Copy the number from each session and add them up. Only the sum is the cost of the line.

Once a week, put it into one table, **one row per line**: line number, cost, model, hit rate, and whether it was merged in the end. For this to work, lines must not share a session, and every session name carries the line number. Start with the three most expensive lines:

| Where the money goes | What the record looks like | What to change |
|---|---|---|
| **Reading the same context again** | The hit rate is low; or a session has been open for a long time and every question is expensive (each request carries the whole conversation) | One session per card, do not restart it halfway, and do not use it for other work after the merge. For the three things to check when the hit rate is low, see [Delivery metrics](../reference/delivery-metrics.md#cost) |
| **Trying again and again** | The cost keeps rising with no new commits on the branch; the same command was run many times | Stop and read the error. Usually the card is unclear, or a permission or some data is missing. Change the card. Do not just try once more |
| **The task is too big** | The cost is two or three times that of other lines, and the session was compacted several times (the tool shortened the conversation because it had grown too long) | Split it into two cards; see [Write a task card for an AI agent](write-agent-task-card.md) |
| **Opened, then closed** | There is a cost, but no merged PR (pull request) | If you are not sure about the direction, ask for a plan first. When review is full, do not open new lines |
| **An expensive model does simple work** | A line that edits text or tidies formats also uses the most expensive model | Choose the model as described in the next section |

## 3. Which model for which work { #3 }

Look at two things: **can a machine find the mistake, and how expensive is the rework?** This is what this handbook suggests:

- **Use a strong model for**: cards that need a plan first, cards with difficult definitions, problems that come and go; anything that touches payment, permissions, user data or external interfaces; the lead agent's check against the completion criteria.
- **Use a cheap model for**: editing text, changing formats, renaming in bulk; looking things up from a list, summing up logs, collecting numbers for a report (each with its source); small changes whose completion criteria can all be judged by tests.
- **Before you switch to a cheaper model, try it on 3 cards of the same kind.** Compare the total cost up to the merge, rework included, and look at how much more time you spent on review.
- **If the same card is sent back twice, go back to the strong model**, in a new session. Do not change models in the middle of a session: the cache usually has to be built again from the start.

## 4. Flat rate and pay-as-you-go need different care { #4 }

- **Pay-as-you-go**: the biggest risk is that nobody is watching, and one night burns the money for a whole round. Set the limit first, then hand out work. For the cost per PR, just divide the bill.
- **Flat rate**: the biggest risk is that several lines share one quota and all stop halfway together. Every day, look at how much is left and **when it resets**. Start big work after a reset, and do not open new lines when the quota is nearly used up. For the cost per PR, spread the monthly fee over the weeks, add any extra payments, then divide. For your quota, go by the usage page of your own account.
- **Do not wait until the quota is gone to write the handoff. It will be too late.** When work starts, give the agent the [5-line short version of the handoff note](../reference/handoff-template.md#minimal), and have it update the note after every step. If automatic paid usage is on, the lines do not stop, but your flat rate has become pay-as-you-go, so set a separate monthly limit.

??? note "How two providers count the quota (you can skip this; read 2026-12-22, will change)"
    [Paid Claude subscriptions](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work) normally have two layers, every 5 hours and every week, shared by chat and coding. Verified Ultra accounts have no 5-hour layer. [Codex](https://learn.chatgpt.com/docs/pricing) depends on the plan, shared by local and cloud use.

## 5. Look once a day and once a week { #5 }

- **5 minutes a day, three things**, together with the [line status table](run-a-swarm.md#line-table): ① **spent so far + what the running lines still need**: is it over the budget (on a flat rate: will the quota last until the reset)? ② **the most expensive line**: how far is it from its limit, and does it have new commits today? ③ **lines that are merged or closed: is the session closed?** Scheduled tasks that stay open keep spending money.
- **20 minutes a week, four things**: total cost, cost per merged PR, cache hit rate, and what the unmerged lines cost. For the first three, look at the trend over 4 weeks. The last one shows waste best.

**Act when you see this** (illustrative numbers):

| Signal | What to do |
|---|---|
| The cost reaches the number for "stop opening new lines" | Open no new lines; the running ones go on |
| The cost reaches the budget for this round | Stop as described under "Stop conditions" in [Run a swarm](run-a-swarm.md). You decide whether to add money or cut the scope |
| One line reaches its limit | That line stops. Use the 5-line handoff it has been updating. You choose one of three: add money, split the card, or close it |
| The cost is rising, with no new commits for half a day | Ask where it is stuck. Do not wait until it reaches the limit |
| The cost per merged PR is 50% higher than last week, or the hit rate dropped by 10 points or more | Look for the cause the same day with the table in "See where the money goes". Do not jump to a conclusion |

**Do not save on these three.** It usually turns into rework: the lead agent's check against the completion criteria; writing tests; running the checks and the comparison again after a PR was sent back and changed. If you have to save, open fewer lines, write smaller and clearer cards, and close lines with a wrong direction early.

## Kestrel's example (illustrative) { #kestrel }

In the [weekly table in Delivery metrics](../reference/delivery-metrics.md#kestrel-week), the cost per merged PR of Kestrel, a fictional small desktop app, over three weeks is 4.1, 6.8 and 3.9. Each week 10 PRs were merged, so the total cost was 41, 68 and 39. Week 21 cost 27 more than the week before:

- **16 went into lines that were opened and then closed.** 6 lines ran at once, review piled up, and 4 of them waited until the main branch had changed and had to be closed.
- **11 went into reading the same context again.** The merged lines cost 52, against 41 the week before. The rule file changed several times in one week, every new session had to build its cache again, and the hit rate fell from 71% to 52%.

At that time there was only a limit of 8 per line, and no total budget. No line reached 8, and nobody noticed until the accounts were checked on Friday. In week 22 the team changed only three things: cut down to 3 lines at once; the stable part of the rule file goes first and the changing part last; look at the total cost once a day. No model was changed.

## Check yourself

1. The sample line cost 3. This round has 6 lines, upfront review and trial together cost 6, and 30% is kept for rework. What are the budget and the limit per line? After the first 3 lines merge, do you calculate again with the average or the median? Why?
2. No line reached its limit. Why can the whole round still go over?
3. One line's cost keeps rising, and there has been no new commit on its branch for half a day. Which kind of waste is most likely? What do you do first?
4. The flat-rate quota is nearly used up and 3 lines are still running. What do you do?
5. The budget is tight, and someone suggests dropping the lead agent's check first. What do you answer, and where do you save instead?

On the hardware line, the counterpart is [Do cost analysis and cost-down](../../hardware/how-to/cost-down.md): "spent so far + what the running lines still need" is the EAC (Estimate at Completion) on that page.
