---
source: hardware/how-to/work-with-quality.md
source_sha: 4e7a61561b73
---

# Work with the quality team: what to bring, and when

**Bring quality in while the plan can still change, not when you need a signature.** Many hold-ups on shipping day can be seen weeks earlier, in a schedule that leaves no time for inspection.

Everything on this page is handbook advice, apart from standard names. Adapt it to your company.

## Do these three things this week

1. **Show quality your schedule.** Ask which checks have no time in it: first article, gauge check, reliability test, outgoing inspection, sorting and re-inspection.
2. **Agree on the table in [Who decides](../reference/quality-decisions.md).** Names, not departments.
3. **Set up 15 minutes a week with your quality contact.** Two questions only: what worries you most, and what do you need from me?

## What to bring, step by step

| When | Bring | Ask for | Mostly with |
|---|---|---|---|
| Kickoff | The customer's quality requirements, and what's new since the last product | Which customer rules apply, and how long the tests take | PQM or quality lead |
| Design review | The drawings, and last product's complaints | The biggest design risks, and how each key feature will be measured | DQE |
| Choosing suppliers | The parts list, with new suppliers and new tools marked | Audit dates and first-sample checks | SQE |
| First builds (EVT, DVT) | Quantity, versions, test plan | Sample size, pass limits, the line-stop rule, who can stop and who releases, **all written before the build** | DQE, PQE, PQM |
| Pilot run (PVT) | Process flow, control plan, open issues | The PPAP dates, and any change to the line-stop rule or the person who releases | PQE, PQM |
| Every shipment | One release request, see below | A release, or what's missing | OQC, release person |
| Any change | What changes, why, and from which lot | What must be checked again, and whether the customer must approve | PQE, SQE or CQE |
| A complaint | The customer's own words, photos, lot numbers | How many parts are at risk and where they are, and who talks to the customer | CQE |

## A release request that quality can answer quickly

Send it once, complete. If other lots may have the same problem, say whether any have already shipped: how many, and where they are. The example is made up and follows on from [Quality won't release today's shipment](../../scenes/quality-holds-shipment.md).

```text
Release request: router top cover, lot 0612
Needed by: today, 17:45. Truck leaves at 18:00.
Quantity: 1,150 of 1,169 sorted good (31 of 1,200 rejected)
What was wrong: front gap over the limit. Limit 0.30 mm. Worst part measured in the first sample: 0.36 mm.
What we did: checked all 1,200 with a go/no-go gauge. Gauge checked at 14:20.
Re-inspection: plan set by Mei before sorting, 80 pieces, 0 allowed. Result: 0.
Rejected parts: 31, red bin, counted and locked.
Still open: cause not confirmed. All 3 bad parts in the first sample of 80 came from fixture B.
Other lots: fixture B is stopped. Everything it made since its last good check is on hold: lots 0610 and 0611. Shipping records checked: none of it has shipped.
Customer: told at 14:25 that today's shipment is at risk and the cause is still open.
Decision needed: release 1,150 units, yes or no?
```

## Small habits that cost you trust

| What a PM does | What quality hears | Do this instead |
|---|---|---|
| Asks at 17:00 for a signature on the 18:00 truck | You planned this without us | Give inspection and release their own line in the schedule |
| "Can we let this one pass?" | Please bend the rule | "What would you need to see to release it?" |
| Writes "blocked by quality" in the weekly report | It's their fault | "Lot held: 3 of 80 over the gap limit. Sorting ends at 17:00" |
| Tells the customer the cause too early | Now we have to correct it in public | "We suspect the fixture. We'll confirm by Thursday" |
| Drops a check to save a day | The date matters more than the parts | "Which checks aren't required by the control plan, the customer or the law? Of those, which could be shorter, and what covers the risk?" |

You can ask for four things in return: a limit in numbers, a reason, a date, and what would change the answer.

## Say it in English

| You want to | Say |
|---|---|
| Ask what would release it | What would you need to see to release this lot? |
| Ask for the limit | What's the limit, and how far over are we? |
| Offer a smaller step | If we sort all 1,200 and you re-inspect, could we ship today? |
| Disagree politely | I see it differently. Let's put both views on one page and ask the plant manager for more people or a later truck. |
| Back a stop | You made the right call. Let's find out how many parts are affected. |

## Check yourself

1. When do pass limits have to be written, and why?
2. Rewrite "Shipment blocked by quality" so that it gives a fact, a number and a time.
3. You want to drop a check to save a day. What do you ask first?

??? note "Answers"
    1. Before the first build. If you set them after you see the result, they protect nobody.
    2. "On hold: 3 of 80 have the gap out of limits. Sorting is done at 17:00."
    3. "Which checks are not required by the control plan, the customer or the law?"

## Next step

Show quality your schedule today, ask which checks have no time in it, and add them to the plan. For who can sign what, see [Who decides](../reference/quality-decisions.md).
