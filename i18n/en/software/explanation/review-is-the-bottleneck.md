---
source: software/explanation/review-is-the-bottleneck.md
source_sha: a6e8256552c4
---

# Why the bottleneck moved from writing code to acceptance

**The conclusion first**: AI coding agents have made "writing" many times faster, but the speed of "judging whether it was written right" has hardly changed. The output of a whole line is set by its slowest station. So today the bottleneck is **acceptance** — a person reads, a person judges, a person decides to merge. Adding agents without adding review capacity only piles up PRs (pull requests) that nobody reads.

## Look at it like a production line

If you have worked on a production line, this is nothing new. The CT (cycle time) of a line equals the CT of its slowest station (see [Metrics](https://coo1white.github.io/npi-pm-handbook/hardware/reference/metrics/), in Chinese). However fast the stations before it are, what they make just waits in line in front of the bottleneck station.

Draw software delivery as a line too:

```mermaid
flowchart LR
  A[Define<br>person] --> B[Write code<br>agents, very fast]
  B --> C[CI<br>machine, very fast]
  C --> D[Check against completion criteria<br>lead agent, fast]
  D --> E[Review and merge<br>person, slow]
  E --> F[Release]
```

Before, "write code" was the slowest station, and review could keep up. Now the code-writing station is many times faster, and review has become the bottleneck.

## A set of illustrative numbers

(The numbers are illustrative. They show the relationship and are not real measurements.)

| | Before | With 6 agents added |
|---|---|---|
| PRs produced per day | 3 | 18 |
| PRs a person can review properly per day | 8 | 8 |
| New backlog per day | 0 | 10 |
| Backlog after one week | 0 | 50 |

The cost of a backlog is not only "slow":

- **PRs go stale.** The main branch keeps changing, and a PR that waited three days often has to be redone.
- **Review quality drops.** When the backlog grows, people start to skim and click merge. At that point there is no check left besides CI (continuous integration).
- **WIP (work in progress) hides problems.** 50 open PRs look busy, but not one of them has been delivered to a user.

## So what do you do?

The same as on a production line, in two directions: **raise the capacity of the bottleneck station**, and **limit the WIP that goes into the bottleneck**.

### Raise review capacity

- **Hand all mechanical checks to CI.** People should not spend time on formatting, or on whether the tests ran. See [Use CI as a quality gate](https://coo1white.github.io/npi-pm-handbook/software/how-to/ci-as-quality-gate/) (in Chinese).
- **The lead agent checks against the completion criteria first** and gives the person a summary: whether each criterion is met, the evidence, and what is unsure. The person starts reading from the "unsure" part of the summary.
- **Keep PRs small.** One card, one job, one folder. Review time for a small PR does not just shrink in proportion; it drops by a lot.
- **Write the completion criteria up front.** The most expensive part of review is "guessing what the author wanted to do". If the task card says it clearly, that step disappears. So how well the [definition](../tutorial/01-define.md) and the [task card](https://coo1white.github.io/npi-pm-handbook/software/how-to/write-agent-task-card/) (in Chinese) are written directly decides how long review takes.

### Limit WIP

- **The number of lines running at once is no more than what you can review in a day.**
- **Only one line changes a code area at a time.** Avoid conflicts by queuing, not by merging afterwards (see [Run a swarm](https://coo1white.github.io/npi-pm-handbook/software/how-to/run-a-swarm/), in Chinese). Merging afterwards means understanding the intent of two lines at once. It is the most expensive work in review.
- **Finish merging before opening new ones.** When one line is merged, open the next — instead of opening all the lines first.

## Why not just let the agents merge on their own?

You can let agents take on more and more of the checking, but the decision "merge or not" must stay with a person. There are two reasons:

1. After a merge, a person carries the consequences. The agent does not.
2. "Solved the problem on the card" and "solved the user's problem" are not the same thing. An agent can check the first. The second needs you to know who the user is and where the product is going.

There is one exception. For a repository with very low risk, where changes are easy to undo, a person can **make one decision** — merge automatically when CI is all green — and write that decision down. This handbook's repository works this way. It is still a human decision; it was just made once and written down, instead of being made every time. See [How humans and AI agents split the work](https://coo1white.github.io/npi-pm-handbook/core/explanation/humans-and-agents/) (in Chinese).

## A way to check

Look at your project and ask three questions:

1. How many PRs are open right now? How many days has the oldest one been open?
2. How many did you actually review in a day?
3. How many lines are you running at once?

If the third number is clearly bigger than the second, you are piling WIP in front of the bottleneck.

On the other line, the match is: the hardware line's bottleneck station and line balancing — CT and the balance rate in [Metrics](https://coo1white.github.io/npi-pm-handbook/hardware/reference/metrics/) (in Chinese), and [Mass-production ramp-up](../../hardware/tutorial/06-ramp.md).
