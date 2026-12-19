---
source: software/reference/delivery-metrics.md
source_sha: 7a6d5511cce5
---

# Delivery metrics

To measure the speed and stability of a software team's "delivery system", people often use the four DORA metrics. (DORA stands for DevOps Research and Assessment, a long-running research program on software delivery performance. See [dora.dev](https://dora.dev/).) Once AI agents do the work, add two cost metrics: **AI usage cost** and **cache hit rate**.

If you know production lines, think of it this way: the four metrics are software's UPH (units per hour), yield and MTTR (mean time to repair). Taken together they are like OEE (overall equipment effectiveness): **do not look at only one factor**.

## The four delivery metrics

| Metric | Definition | How to calculate | Where the data comes from |
|---|---|---|---|
| Deployment frequency | How often a new version reaches users | Number of releases to users per week | Release records, `CHANGELOG` |
| Lead time for changes | How long a change takes from commit until users can use it | For each change, "time it reached users − commit time"; take the median | Commit records + release records |
| Change failure rate | Of the versions shipped, how many needed a rollback or an urgent fix | Releases that needed a rollback or urgent fix ÷ total releases | Release records + incident records |
| Time to restore | When a production incident happens, how long until service is restored | For each incident, "time restored − time detected"; take the median | Incident records (see [Handle a production incident](../how-to/handle-incident.md)) |

Once you first settle the definitions, write them in the decision log. After that, calculate every week with the same definitions. For example, for a desktop app, Kestrel defines "released to users" as "the new version reaches the first batch of outside users". Internal batches do not count.

## Two cost metrics

| Metric | Definition | How to calculate | Where the data comes from |
|---|---|---|---|
| AI usage cost | How much the agents' work cost, spread over each delivered result | Total agent cost in a period ÷ PRs (pull requests) merged in the same period | Agent usage records, the provider's bill |
| Cache hit rate | Each time an agent calls a model, how much of the input comes straight from the cache | Cached input ÷ all input (counted in tokens) | Agent usage records |

- **Divide by merged PRs, not by opened PRs.** Lines that were opened and then closed still cost money. Only when you spread the cost over what was really delivered can you see the waste.
- **Why watch the cache hit rate**: many model providers charge a lower price for input that hits the cache (check your provider's price list for details). A low hit rate means paying full price again and again to re-read the same context. Common causes: sessions are restarted often; rule files sit at the start of the input and change often, so everything after them stops matching the cache; the gap between two calls is so long that the cache has expired.

## Compared with production line metrics

| Software metric | Hardware analogy | The question both sides ask |
|---|---|---|
| Deployment frequency | UPH | How fast is the delivery rhythm? |
| Lead time for changes | Production cycle time / how long WIP (work in progress) stays on the line | How long from input to output? |
| Change failure rate | 1 − FPY (first pass yield) | What share is done right the first time? |
| Time to restore | MTTR | When it breaks, how long until it is fixed? |
| All four together | OEE = availability × performance × quality | Watching only one factor sacrifices the others |
| AI cost per merged PR | Cost per unit | How much does each delivered result cost? |
| Cache hit rate | Material utilization (a loose, illustrative analogy) | Are we paying again and again for the same thing? |

For the definitions and formulas of the production line metrics, see the [metrics quick reference](https://coo1white.github.io/npi-pm-handbook/hardware/reference/metrics/) (in Chinese).

## How to read them

1. **Read speed and stability in pairs.** Deployment frequency and lead time are speed. Failure rate and time to restore are stability. If speed goes up and the failure rate goes up too, it is the same as UPH going up on a line while yield falls: you are not more efficient, you are pushing defects downstream.
2. **Look at trends, not at one week.** A single week's numbers jump around. Look at least 4 weeks. Compare with yourself. Do not rush to compare with other teams. The public DORA reports give reference bands; use the latest edition.
3. **Keep the definitions the same.** If you change a definition, the numbers before and after cannot be compared directly. Say so in the report. Every number carries its source and time (see [Make progress reports verifiable](../how-to/verifiable-progress-report.md)).
4. **Do not turn metrics into performance targets.** Once you judge people by deployment frequency, PRs get split smaller and smaller. Judge them by failure rate, and people become afraid to release. Agents in particular will optimize toward whatever you measure. Use metrics to find problems, not to rank people.
5. **After adding agents, watch for these signals**:
    - Deployment frequency does not rise, but lead time grows: PRs are queueing for review. The bottleneck is people. See [Why the bottleneck moved from writing code to acceptance](https://coo1white.github.io/npi-pm-handbook/software/explanation/review-is-the-bottleneck/) (in Chinese).
    - Failure rate rises: review cannot keep up, and people start merging after a quick look. First limit the number of lines running at the same time.
    - Cost per merged PR rises while the number of merges stays the same: there is more rework and retrying. First check whether the task cards' done criteria are clear.
    - Cache hit rate falls: someone recently changed the structure of the rule files, or the way sessions are managed changed.

## A weekly table for Kestrel (illustrative)

(The numbers are illustrative. They show how to read the table and do not come from any real measurement.)

| Week | Deployment frequency | Lead time (median) | Change failure rate | Time to restore (median) | AI cost per merged PR (illustrative units) | Cache hit rate |
|---|---|---|---|---|---|---|
| Week 5 | 2 | 1.5 days | 0% | — | 4.1 | 71% |
| Week 6 | 3 | 2.5 days | 33% | 40 minutes | 6.8 | 52% |
| Week 7 | 3 | 1.2 days | 0% | — | 3.9 | 74% |

How to read it: in week 6, six lines ran at the same time. Lead time grew, the failure rate went up (1 of 3 releases was rolled back), and cost went up too. The cause turned out to be a review backlog, plus a rule file rewrite that made most of the cache stop matching. In week 7, the team cut the lines running at the same time to 3, and changed the rule file so the start stays stable and the changing parts go at the end. The numbers went back to normal.

On the hardware line, the counterpart is the [metrics quick reference](https://coo1white.github.io/npi-pm-handbook/hardware/reference/metrics/) (in Chinese): UPH, yield, OEE, MTTR. The same idea holds: no matter how fast the cycle time, if yield falls, it is not an efficiency gain.
