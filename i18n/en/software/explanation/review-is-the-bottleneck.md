---
source: software/explanation/review-is-the-bottleneck.md
source_sha: 16816e6fc8bb
---

# Why the bottleneck moved from writing code to acceptance

**The conclusion first**: AI coding agents make it very cheap to open a PR (pull request: changes handed in for review), and many can be opened at the same time. The people and the time that can carefully judge "was it written right?" have not grown with them. The output of a whole line is set by its slowest station. So when you add agents, the first place to get blocked is often **acceptance**: waiting for a person to read, to judge, and to decide to merge. Adding agents without adding review capacity only piles up PRs that nobody reads.

This is a common situation, not a law. The block can also be in requirements, testing or release. Measure your own project first (see [the check at the end](#check)).

## Look at it like a production line

If you have worked on a production line, this is nothing new. The CT (cycle time) of a line equals the CT of its slowest station (see the [metrics quick reference](../../hardware/reference/metrics.md)). However fast the stations before it are, what they make just waits in line in front of the bottleneck station.

Draw software delivery as a line too:

```mermaid
flowchart LR
  accTitle: Software delivery drawn as a line, with review as the bottleneck
  accDescr: Six stations from left to right: define, done by a person → write code, done by agents, very fast → CI, run by a machine, very fast → check against the completion criteria, done by the lead agent, fast → review and merge, done by a person, slow → release
  A[Define<br>person] --> B[Write code<br>agents, very fast]
  B --> C[CI<br>machine, very fast]
  C --> D[Check against completion criteria<br>lead agent, fast]
  D --> E[Review and merge<br>person, slow]
  E --> F[Release]
```

Before, PRs came out slowly, and review could mostly keep up. Now the stations before review can run many lines at once, but the review station still has the same few people, so the queue forms in front of them.

## A set of illustrative numbers

(The numbers are illustrative. They show the relationship and are not real measurements.)

| Measure | Before | With 6 agents added |
|---|---|---|
| PRs produced per day | 3 | 18 |
| PRs people can review properly per day | 8 | 8 |
| New backlog per day | 0 | 10 |
| Backlog after 5 working days | 0 | 50 |

Note that 6 agents is fewer than 8, so it looks fine. But the number to compare is not the number of agents. It is **how many PRs are handed back per day**: here each agent hands back 3 a day, 6 × 3 = 18, which is 10 more than 8.

The cost of a backlog is not only "slow":

- **PRs go stale.** The main branch keeps changing. The longer a PR waits, the more likely it is to conflict, and to need changes and another round of testing.
- **Review quality drops.** When the backlog grows, people start to skim and click merge. At that point there is no check left besides CI (continuous integration).
- **WIP (work in process) hides problems.** 50 open PRs look busy, but not one of them has been delivered to a user.

## What public data says

It points both ways. There really are more PRs, and they often queue at the point where they wait for a person. But no source proves that the bottleneck must be review, and some teams let low-risk PRs merge without a person reading them. So measure your own project first. What these numbers show is more PRs. That does not mean that each job gets done faster. For the effect on delivery as a whole, see [Delivery metrics](../reference/delivery-metrics.md).

??? note "Public data: which part is slow, where the block moves, how much faster agents really are (you can skip this; read 2026-12-22)"

    - **For: with more PRs, review gets slower.** The [Faros AI report for 2025](https://www.faros.ai/blog/ai-productivity-paradox-report-2025) looked at 1,255 teams. Teams that used AI more merged 98% more PRs, and their review time was 91% longer. At the level of the whole company, there was no significant correlation between using AI and improvement. Faros sells engineering data products. Its data only shows that two things happen together, and does not prove cause.
    - **Against: not every PR has to wait for a person.** [Vercel](https://vercel.com/blog/58-percent-of-prs-in-our-largest-monorepo-merge-without-human-review.md) has a model sort PRs by risk, while protected directories always go to a person. In its largest repository, 58% of PRs merge without human review, and nothing got visibly worse: of the 671 low-risk PRs passed automatically, none was rolled back; of the 513 that people reviewed, 2 were. The numbers are too small to say more. Vercel describes its own system, and it was not a randomized comparison. A [paper from Meta](https://arxiv.org/html/2605.30208) describes a similar approach with a similar result, also for its own system.
    - **The time goes into waiting, not always into reading.** [LinearB](https://linearb.io/blog/8-million-prs-engineering-productivity) (also a vendor) counted 8.1 million PRs. A PR generated by AI waited more than 16 hours on average before anyone started to read it. A PR written only by people waited about 200 minutes. The reading itself was faster for AI PRs, about 194 minutes against 252. LinearB sorts PRs into three kinds (no AI, AI-assisted, written entirely by an agent), but does not say which kinds these figures cover. The authors themselves say that faster reading may just mean less careful reading.
    - **Not known yet: if people check less at this station, where does the block move?** In the [Faros update of September 2026](https://www.faros.ai/blog/ai-speed-trap-takeaways), more PRs were merged without review, and among the main flow metrics, the one that got worse the most was the time spent in testing (QA), up about 300%.
    - **"Agents write code many times faster" is not settled.** In a [controlled experiment by METR](https://arxiv.org/pdf/2507.09089), 16 experienced developers using tools from early 2025 were 19% slower. A [later experiment](https://metr.org/blog/2026-02-24-uplift-update/) leans toward faster, but its authors say that the evidence is weak, and that the timing is not reliable when one person runs several agents at once.
    - **Smaller PRs do not merge faster by themselves.** [A study of more than 800,000 GitHub PRs](https://arxiv.org/abs/2203.05045) found only a weak link between the size of a PR and the time from opening to merging (correlation about 0.26).

## So what do you do?

As on a production line, there are two directions: **raise the capacity of the bottleneck station**, and **limit the WIP that goes into the bottleneck**.

### Raise review capacity

- **Hand all mechanical checks to CI.** People should not spend time on formatting, or on whether the tests ran. See [Use CI as a quality gate](../how-to/ci-as-quality-gate.md).
- **The lead agent (the agent you name to check work, not to write code) checks against the completion criteria first** and gives the person a summary: whether each criterion is met, the evidence, and what is uncertain. To read it, follow the [order for reading a summary](../reference/task-card-template.md#read-summary).
- **Keep PRs small.** One card, one job, one folder. A small PR fits into the gaps in a busy day more easily, and gets a more careful look ([Google's review guide](https://google.github.io/eng-practices/review/developer/small-cls.html)). Smaller PRs save reading effort. To shorten the queue, limit WIP as described below.
- **Write the completion criteria up front.** The most expensive part of review is "guessing what the author wanted to do". If the task card says it clearly, that step disappears. So how well the [definition](../tutorial/01-define.md) and the [task card](../how-to/write-agent-task-card.md) are written directly decides how long review takes.

### Limit WIP

- **Do not let more PRs come back per day than you can review in a day.** When a line hands back at most one PR a day, this is the same as "do not run more lines at once than the number of PRs you can review in a day". If one line can hand back three a day, divide the number of lines by three.
- **Only one line changes a code area at a time.** Avoid conflicts by queueing, not by merging afterward; see [Run a swarm](../how-to/run-a-swarm.md).
- **Finish merging before opening new ones.** When one line is merged, open the next — instead of opening all the lines first.

## Why not just let the agents merge on their own? { #who-merges }

You can let agents take on more and more of the checking, but the decision "merge or not" must stay with a person. There are two reasons:

1. After a merge, a person is responsible for the consequences. The agent is not.
2. "Solved the problem on the card" and "solved the user's problem" are not the same thing. An agent can check the first. The second needs you to know who the user is and where the product is going.

There is one exception. For a repository with very low risk, where changes are easy to undo, a person can **make one decision** — merge automatically when CI is all green. This handbook's repository used to work this way. Since 2026-12-22 it also needs an independent review first. It is still a human decision; it is just made once, and written down using the six items in [Authorizing in writing, in advance](../../core/explanation/humans-and-agents.md#pre-authorize). If a repository releases automatically after a merge, allowing auto-merge also allows the release. If nothing is written down, every PR waits for a person to say "merge".

## A way to check { #check }

Look at your project and ask three questions:

1. How many PRs are open right now? How many days has the oldest one been open?
2. How many do you actually review in a day?
3. How many new ones come back each day?

If the third number is bigger than the second for several days in a row, you are piling WIP in front of the bottleneck.

Then take the 10 most recently merged PRs and split the time of each into four parts: **waiting for a person, going back and forth on changes, waiting for CI and tests, waiting for release after the merge**. The longest part is your bottleneck. If it is "going back and forth", the task card was probably not clear enough. If it is one of the last two, adding reviewers does not help.

On the hardware line, the counterpart is the bottleneck station and line balancing: see CT and the line balance rate in the [metrics quick reference](../../hardware/reference/metrics.md), and [Mass-production ramp-up](../../hardware/tutorial/06-ramp.md).
