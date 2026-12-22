---
source: core/reference/english-phrases.md
source_sha: bb84f64c0459
---

# English phrases for customer communication

Grouped by situation. These are phrases people really use on site and in meetings: simple, direct and to the point.

For complete wording by situation, with common mistakes and practice, see [Workplace English](../../english/index.md).

When you need an answer by a deadline, say **which day, what time, and whose time**. Do not say *EOD* (end of day): when the two sides are in different time zones, nobody knows whose day it is.

FAT / SAT = factory / site acceptance test. FACA = failure analysis and corrective action. SQE = supplier quality engineer.

## Running a meeting

| Situation | English |
|---|---|
| Opening | *Let's get started. The goal of today's meeting is to …* |
| Confirming the agenda | *We have three items today: the schedule, the top issues, and one decision we need from you.* |
| Getting back on topic | *That's a good point. Can we take it offline and come back to the agenda?* |
| Putting a topic aside for later | *Let's park this for now and come back to it on Thursday.* |
| Managing time | *We have five minutes left, so let me go through the action items.* |
| Interrupting | *Sorry to jump in. Can I ask a quick question about that?* |
| You did not understand; asking them to slow down | *Sorry, I didn't catch that. Could you say it again, a bit more slowly?* |
| The line is bad in an online meeting | *Sorry, you're breaking up. Could you say that again, please?* |
| You still can't hear it; asking them to type | *Could you type that in the chat, please? I want to get it right.* |
| Closing | *To recap: … Did I miss anything?* |

When you *park* a topic, give it its own line in the minutes, with the day you will talk about it again, so that it does not get lost. This list is called a *parking lot*.

If you did not understand, do not say *yes* or *OK* first. The other side will think you agreed. For what to do when people talk at once or nobody speaks, see [Run a customer meeting in English](../how-to/english-customer-meeting.md).

## Reporting progress

| Situation | English |
|---|---|
| On track | *We're on track for FAT on July 17.* |
| At risk | *SAT is still planned for the 15th, but the date is at risk. The main reason is … Our mitigation plan is …* |
| Already late | *SAT will slip by three days, to the 18th. The cause is … We've added a second shift to hold the new date.* |
| Asking when it will be ready (ETA: estimated time of arrival or completion) | *Can you give me an ETA on the fixture?* |
| Data first | *Yield is 98.6% against a target of 99%. The gap is mainly due to glue overflow after pressure holding.* |

## Talking about issues and FACA

The example is the raised screws in the [FACA template](templates/faca.md#example). Give the root cause in two parts: why it happened, and why the machine did not stop it.

| Situation | English |
|---|---|
| Describing what you see (the screw is raised, not *loose*) | *We found a screw that wasn't fully seated on 12 out of 2,000 units. That's 0.6%, all from station 2.* |
| Containment | *We've quarantined the suspect lot and are doing 100% inspection.* |
| Root cause: why it happened | *The screwdriver bit was worn, so it slipped and didn't drive the screw all the way down. The machine had no bit-life counter, so nobody knew the bit was due for a change.* |
| Root cause: why nothing stopped it | *The machine didn't catch it because it only checked the final torque, not the torque curve. When the bit slips, the final torque can still look normal.* |
| Corrective action | *We made two changes. The machine now stops at 20,000 cycles until the bit is changed. It also checks the torque curve on every screw.* |
| Verification | *After the fix, we ran 5,000 units over three days and didn't see the problem again.* |
| No conclusion yet | *Our current hypothesis is X. We're verifying Y and will share the result by Thursday.* |

## Asking for resources or a decision

| Situation | English |
|---|---|
| Asking for the customer's support | *To meet the date, we need your help with two things: …* |
| Asking for a decision | *We need your decision, A or B, by noon on Friday, factory time. That's when we order the parts. If we don't have your decision by then, FAT will slip.* |
| Proposing options | *We see two options. Option A … Option B … We recommend A because …* |

## Clarifying and pushing back

| Situation | English |
|---|---|
| Checking you understood | *Just to make sure I understand, you'd like us to … Is that correct?* |
| Asking what matters most to them | *What's your main concern with this option: the cost or the lead time?* |
| They give only a conclusion, with no reason: ask what the concern is | *Which part is the concern: cycle time, cost, or floor space?* |
| Asking whether a date can be earlier | *Can we move the FAT date up by a week?* |
| Can't commit on the spot | *Let me check with the team and get back to you by noon tomorrow, your time.* |
| Can't do it; offering something else | *We can't start the build a full week earlier. We'd have to skip fixture validation. What we can do is ship 50 units four days early. Would that work for you?* |
| Out of scope | *This is outside the original scope, so we'd handle it as a change. We'll send you the cost and schedule impact by Wednesday. We'll start once you approve it in writing.* |
| The problem is in the incoming material (chosen or supplied by the customer) | *The data points to the incoming material. Let me show you what we found. Could your SQE team follow up with the supplier? In the meantime, we'll keep screening the parts.* |

Customers often say *pull in* for "make it earlier" and *push out* for "make it later". *Can you pull in the build by a week?* asks whether the build can be one week earlier. If you have not worked it out yet, use the sentence under "Can't commit on the spot". If you have, and it is not possible, use the one under "Can't do it; offering something else".

When something is out of scope, do not start with *We're happy to support it*. The customer will take it as a yes. Give the impact first, and start only after written approval. See [Manage a change](../how-to/change-control.md). If you bought the material yourself, chase the supplier yourself. Do not push it to the customer's SQE.

## Email

| Situation | English |
|---|---|
| Minutes | *Here are the minutes from today's meeting. Please send any corrections by Monday, 12:00 (factory time). After that, we'll work from this version.* |
| Items in the minutes that need written approval | *Please reply "Approved" or "Not approved". No reply means not approved.* |
| Chasing a reply | *Just following up on the item below. We need your input by noon on Wednesday (factory time) to stay on schedule.* |
| Warning early | *I want to flag a risk early: … Here's the impact, and here's our plan.* |
