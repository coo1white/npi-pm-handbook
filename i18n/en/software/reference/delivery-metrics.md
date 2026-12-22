---
source: software/reference/delivery-metrics.md
source_sha: c0e667676d30
---

# Delivery metrics

To measure how fast and how stable a software team's "delivery system" is, people often use the five DORA metrics. (DORA stands for DevOps Research and Assessment, a long-running research program on software delivery performance. See [dora.dev](https://dora.dev/).) Once AI agents do the work, add two cost metrics: **AI usage cost** and **cache hit rate**.

If you know production lines, think of it this way: read the five metrics together, like OEE (overall equipment effectiveness): **do not look at only one factor**. But the single metrics do not match production line metrics one to one. The comparison table below shows the differences.

## The five delivery metrics

They fall into two groups. The first three look at **throughput** (how fast changes flow). The last two look at **instability** (how often what you ship causes trouble). The definitions and groups follow the [metrics page on dora.dev](https://dora.dev/guides/dora-metrics/) (read 2026-12-22). "How to calculate" is this handbook's own working definition.

| Metric | Group | Definition | How to calculate | Where the data comes from |
|---|---|---|---|---|
| Lead time for changes (DORA now writes "change lead time") | Throughput | How long a change takes from commit until users can use it | For each change, "time it reached users − commit time"; take the median | Commit records + release records |
| Deployment frequency | Throughput | How often a new version reaches users | Number of releases to users per week | Release records, `CHANGELOG` |
| Failed deployment recovery time | Throughput | When a release causes a problem that must be handled at once, how long until recovery | For each case, "time restored − time detected"; take the median. Count only problems caused by a release. Record outside causes (such as a cloud provider outage) separately | Incident records (see [Handle a production incident](../how-to/handle-incident.md)) |
| Change failure rate (DORA now writes "change fail rate") | Instability | Of the versions shipped, how many needed an immediate rollback or an urgent fix | Releases that needed a rollback or urgent fix ÷ total releases | Release records + incident records |
| Deployment rework rate | Instability | How many releases were unplanned and shipped only to handle a production problem | Extra releases made to handle a production problem ÷ total releases | Release records + incident records |

!!! note "Four metrics in older material"
    Many articles and tools still talk about four metrics. They have no deployment rework rate. "Failed deployment recovery time" is called time to restore or MTTR (here, mean time to restore), and is counted on the stability side. In 2023, DORA renamed it and narrowed it to "failures caused by a change". In 2024, it added the rework rate ([history of the metrics](https://dora.dev/guides/dora-metrics/history/), read 2026-12-22). When you see an old name, match it this way. This handbook uses the five metrics throughout.

As soon as you settle a definition for the first time, write it in the decision log. After that, use the same definition every week. For example, for a desktop app, Kestrel defines "released to users" as "the new version reaches the first batch of external users". Internal batches do not count. A rollback only points the update channel back to the old version, so it does not count as a release. The fixed version shipped afterwards does count, and it also counts as rework.

## Two cost metrics

| Metric | Definition | How to calculate | Where the data comes from |
|---|---|---|---|
| AI usage cost | How much the agents' work cost, spread over each delivered result | Total agent cost in a period ÷ PRs (pull requests: changes handed in for review) merged in the same period | Agent usage records, the provider's bill |
| Cache hit rate | Each time an agent calls a model, how much of the input comes straight from the cache (a stored copy of input it has already processed) | Input read from the cache ÷ (input read from the cache + input written to the cache + input that did not use the cache), counted in tokens (the small units of text a model reads) | Agent usage records |

- **Divide by merged PRs, not by opened PRs.** Lines of work that were opened and then closed without merging still cost money. Only when you spread the cost over what was really delivered can you see the waste.
- **Cost ÷ number of PRs has a weakness: PRs come in different sizes.** Split one job into five PRs and this number looks better at once, although you saved nothing. So compare it only with your own past, and show the total cost and the PR size (median lines changed) next to it. If the way you split work changes, divide by completed task cards instead.
- **Why watch the cache hit rate**: input that hits the cache is much cheaper, so a low hit rate means paying full price again and again to re-read the same context. For example, with [Claude](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) and [OpenAI's newer models](https://developers.openai.com/api/docs/guides/prompt-caching/index.html), reading from the cache mostly costs 10% of the normal price or less, while writing to it costs 1.25 times the normal price or more (read December 2026; prices change).
- **Count the input written to the cache in the denominator.** It is input too, and it often costs more than the normal price. If you leave it out, the hit rate looks too high. Providers define their usage fields differently: Claude's `input_tokens` does not include cache reads and cache writes, so you add the three fields yourself. In the examples in OpenAI's documentation, `input_tokens` is already the total, so adding them again would count them twice.
- **Common causes of a low hit rate**:
    - The start of the input changed. The cache matches only input that is "exactly the same from the beginning". If you change one place near the start, everything after it stops matching. Rule files and tool lists are both at the start, so if they change often, the cache is rebuilt often. Some agents read the rule file only when a session starts. A change in the middle of a session does not reach that session until its context is cleared or compacted; new sessions read it from the start (for example, [Claude Code](https://code.claude.com/docs/en/prompt-caching), read 2026-12-22).
    - Sessions are restarted often, or the model is switched partway through.
    - The gap between two calls is too long, and the cache has expired. The time limit ranges from a few minutes to a day, depending on the provider and the settings.

## Compared with production line metrics

The analogy helps you remember what each metric asks. Do not copy the formulas across.

| Software metric | Closest hardware term | Where they differ |
|---|---|---|
| Lead time for changes | Production lead time (from input to output) | It starts when code is committed. The time spent defining requirements before that is not included |
| Deployment frequency | Shipping frequency | **Not UPH (units per hour).** UPH counts units. This counts batches: one release can hold 1 change or 20 |
| Failed deployment recovery time | MTTR (on a production line, mean time to repair) | It counts only failures caused by a release. Most of the time, recovery means a rollback that stops the damage, not a fix of the root cause |
| Change failure rate | Defects found only after shipping, counted by batch | **Not 1 − FPY (first pass yield).** FPY is measured inside the factory, before defects get out. This measures what has already reached users. The closest thing to FPY in software is "the share of PRs that pass CI (continuous integration) and review the first time" |
| Deployment rework rate | Extra replacement batches shipped to handle customer complaints | It counts how many extra times you shipped, not how many units were reworked |
| All five together | How you read OEE: watching only one factor sacrifices the others | The three OEE factors can be multiplied. These five cannot be multiplied into one total score |
| AI cost per merged PR | Cost per unit | "Units" on a line are all the same size. PRs are not |
| Cache hit rate | Machine setup at a changeover: if you keep making the same product, you do not need to set up again (a loose, illustrative analogy) | After a long gap the cache expires, which is like having to set up again |

For the definitions and formulas of the production line metrics, see the [metrics quick reference](../../hardware/reference/metrics.md).

## How to read them

1. **Read throughput and instability in pairs.** If deployment frequency goes up, and the failure rate and rework rate go up too, it is the same as a line that rushes shipments out while customer returns rise: you are not more efficient, you are pushing defects downstream.
2. **Look at trends, not at one week.** A single week's numbers jump around. Look at 4 weeks or more, count each application separately, and compare it with its own past. Stop looking for "elite / high / medium / low" bands to match yourself against: the [2025 DORA report](https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf) no longer uses them and describes seven team profiles instead. It still shows how the survey answers for each metric are spread (pages 20–21). Use that for a rough idea, not as a target (read 2026-12-22; the latest annual report at that time).
3. **Keep the definitions the same.** If you change a definition, the numbers before and after cannot be compared directly. Say so in the report. Every number carries its source and time (see [Make progress reports verifiable](../how-to/verifiable-progress-report.md)).
4. **Do not turn metrics into performance targets.** Once you judge people by deployment frequency, PRs get split smaller and smaller. Judge them by failure rate, and people become afraid to release, or do not record it when something goes wrong. Agents in particular will optimize toward whatever you measure. Use metrics to find problems, not to rank people.
5. **After adding agents, watch for these signals.** In DORA's 2025 survey, the more AI was adopted, the higher the throughput was, and the less stable delivery was too ([Google Cloud's announcement](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report); this is a correlation in survey data and does not prove cause). So "we release faster now" is not good news by itself. One of the measures DORA recommends is [small batches](https://dora.dev/capabilities/working-in-small-batches/): a small change is easier to review, and easier to investigate and fix when something goes wrong.
    - Deployment frequency does not rise, but lead time grows: PRs are queueing for review. The bottleneck is people. See [Why the bottleneck moved from writing code to acceptance](../explanation/review-is-the-bottleneck.md).
    - Deployment frequency rises, and the rework rate rises too: the extra releases are repairing earlier ones. Count the planned releases separately before you draw a conclusion.
    - Failure rate rises: review cannot keep up, and people start merging after a quick look. First limit the number of lines running at the same time.
    - Cost per merged PR rises while the number of merges and the PR size stay about the same: there is more rework and retrying. First check whether the task cards' completion criteria are clear.
    - Cache hit rate falls: first check whether the rule files and tool lists have been changing often lately. Then check whether there are more, shorter sessions with longer gaps between them.

## A weekly table for Kestrel (illustrative)

(The numbers are illustrative. They show how to read the table and do not come from any real measurement.)

| Week | Lead time (median) | Deployment frequency | Failed deployment recovery time (median) | Change failure rate | Deployment rework rate | AI cost per merged PR (illustrative units) | Cache hit rate |
|---|---|---|---|---|---|---|---|
| Week 20 | 1.5 days | 2 | — | 0% | 0% | 4.1 | 71% |
| Week 21 | 2.5 days | 3 | 40 minutes | 33% | 33% | 6.8 | 52% |
| Week 22 | 1.2 days | 3 | — | 0% | 0% | 3.9 | 74% |

How to read it: if you look only at deployment frequency, week 21 had one more release than week 20 and seems faster. But 1 of the 3 releases had a problem and was rolled back (failure rate 33%), and another 1 was the fixed version shipped because of it (rework rate 33%). There were still only 2 planned releases, so the team was not faster. In the same week, lead time grew and cost went up. The cause: 6 lines ran at the same time and reviews piled up. The rule file was also changed several times that week, and after each change every new session had to build its cache again. In week 22, the team cut the lines running at the same time to 3, and changed the rule file so the start stays stable and the changing parts go at the end. All 3 releases were planned, and the numbers went back to normal.

On the hardware line, the counterpart is the [metrics quick reference](../../hardware/reference/metrics.md): OEE, FPY, MTTR. The same idea holds: no matter how short the cycle time is, if yield falls, it is not an efficiency gain.
