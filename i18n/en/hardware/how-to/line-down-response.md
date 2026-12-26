---
source: hardware/how-to/line-down-response.md
source_sha: 3e8482e8d180
---

# The customer's line is down: how fast do we respond?

**Result**: before the first call comes, the time limits are approved, written down and tested with one night call. When it comes, everyone knows what is due next, and who is told if it's late.

This page is for a supplier of parts or equipment. The customer calls because their line has stopped or may stop. If you found the problem on your own line, start with [handle an abnormality](handle-line-abnormality.md).

**One clock, five points.** The clock starts when the customer calls. Write that time down.

<div class="figure" data-figure="line-down-clock" markdown="1">

At 2 the customer can produce again. At 4 it is fixed. Both blue lines start at the call. Not to scale.

</div>

| Point | The clock stops when | Who usually does it | Have ready beforehand | At the limit |
|---|---|---|---|---|
| **1 Answer** | A person who can act has replied. An automatic reply doesn't count | Service or quality on duty | One phone number, a second name | Call the second name, then their manager |
| **2 Contain** | The customer can keep running safely: parts sorted or swapped, a spare fitted | Quality for parts, service for machines | Good stock, [spare parts](plan-spare-parts.md), people who can sort | Say what isn't safe to use yet. Send more parts or people |
| **3 Remote or on site** | Someone who can fix it is connected, or at the line | Service engineer | Tested remote access, visas, site passes | If remote doesn't work, send someone now |
| **4 Fix** | The line runs, the first parts are good, the customer confirms it | Service and the customer's technicians | Program backups, trained people on every shift | Bring in a second specialist. Get a decision on a replacement |
| **5 Report** | The customer has the facts, the cause if known, and next steps with dates | Quality or service writes, the PM sends | A one-page form | Send what you know, and a date for the rest |

Points 2 and 3 can swap places. If nothing can keep the line running safely, say so and go to 3. Never bypass a guard or use suspect parts to save time.

**If the problem is in the parts, point 2 also means: hold every suspect part and stop shipping them.** That covers parts at the customer, in transit, in your own stock and on your line. Use or ship only parts that were checked and found good, and that includes the replacements you send. To set the range, see [how to identify the suspect parts](handle-line-abnormality.md#suspect-parts).

After point 5, the work moves to an [8D](../../core/how-to/run-8d.md) or the [issue list (MIL)](../../core/how-to/run-mil.md), which has its own time limits by severity.

## A fast answer isn't a repair

**A promise to answer in N hours doesn't promise that the line runs again in N hours.** Write a separate time for each.

- **[Response time](../../core/reference/glossary.md#response_time)** depends on the contract. In one computer hardware maker's terms, on-site response ends when its representative arrives. "Call-to-repair" is a separate promise and ends when the hardware is repaired.[^hpe]
- **[Time to restoration](../../core/reference/glossary.md#time_to_restoration)** runs from the failure until the item works again.[^restore] This is closest to what the customer feels. It started before they called.

Two examples of what equipment makers offer. They aren't a norm:

| Published by | What it says |
|---|---|
| A maker of injection molding machines | Hotline response time: 2 h, in two of its three service packages[^engel] |
| A maker of separation machines | Help by phone or online: a response within 24 hours, Monday to Friday. A fixed-price option says 4 hours, Monday to Sunday[^andritz] |

Neither number says when the machine runs again. The days covered matter as much as the hours.

## Who promises a time, and where it is written

1. **Read what is already promised**: the contract, the service level agreement (SLA), the customer's supplier manual. One automotive customer wants containment actions in a first response within 24 hours of its problem report.[^nexteer] That is one company's rule.
2. **Ask what we can really do.** Service, quality and logistics each give a time for a working day, a night, a weekend and a holiday. For a [site abroad](overseas-site-delivery.md), add the time difference, travel, visas and customs.
3. **Propose** a limit for each point, with the hours covered, the time zone, the machines or parts, and the end date. If nobody can guarantee point 4, call it a target.
4. **Get it approved** by management or sales. Then tell the customer.
5. **Copy the same contact names and times** into the [handover list](../../core/reference/templates/handover-list.md).
6. **Test it once before mass production**, with a call at night. Agree on the week with the customer. Try the remote connection too. Fix what failed, then test again. Keep the result for the [readiness checklist](../reference/checklists/mp-readiness.md).

## When a limit is missed

**The limit triggers the next call.** Agree on the levels beforehand, for example:

| Level | Who is told next | What they can do |
|---|---|---|
| 1 | The second person on duty, and the PM | Take over the call |
| 2 | The service or quality manager | Move people, release spare parts |
| 3 | Management and sales | Approve travel, a replacement, extra cost |

**One contact on each side.** The customer hears which limit was missed, what is happening now, and when the next update comes. For the words, see [the first 30 minutes](../../english/line-stop-notice.md) and [when you don't have the answer yet](../../english/customer-concern-response.md).

## Who pays for the stop

Read the contract. Some customers charge for it: one glass maker lists line stoppages caused by the supplier, at actual cost.[^agc]

**The PM never admits liability or promises compensation.** That is for sales, legal and management. Record when the line stopped and restarted, what was affected, and who confirmed it. Don't hide a fact because it may cost money.

## Who decides what

| You decide | You recommend | Someone else decides |
|---|---|---|
| Who to call next, when to escalate, when the next update goes out | The limits, extra people, travel | Management or sales: every promised time, and the money |
| What goes on the timeline | A swap, or a way to keep running | Quality and the customer: if suspect parts can be used. The customer: when their line restarts |

??? note "Example"
    Everything here is made up. We supplied a screwdriving machine. Times are the customer's, on a Saturday. Limits from the call: answer 30 minutes, contain 2 hours, remote 2 hours, report 24 hours. The restart has no guaranteed time.

    | Time | What happens | Since the call | Limit |
    |---|---|---|---|
    | 02:05 | The machine stops with a drive alarm | Not started | None |
    | 02:10 | The customer calls. **The clock starts** | 0 | None |
    | 02:28 | **1** The engineer on duty calls back | 18 min | Kept |
    | 03:40 | **2** The product moves to Line 3, which has the same machine | 1 h 30 min | Kept |
    | 04:10 | No remote connection. The customer's IT must open it, and nobody has the night number. The PM, already on the call, asks the service manager to send someone, and tells the customer: "We've missed the two-hour limit. We need your IT to open the connection. Next update at 04:40" | 2 h | Reached |
    | 04:25 | **3** Connected | 2 h 15 min | Missed by 15 min |
    | 06:50 | **4** The customer's technician has fitted the spare drive. The first parts are good, and the shift leader confirms the restart | 4 h 40 min | None |
    | 18:00 | **5** The report goes out: the drive failed, the cause isn't known yet, next steps with dates | 15 h 50 min | Kept |

    The answer took 18 minutes. The machine was down for 4 hours 45 minutes, from 02:05 to 06:50. On Monday, the IT night number goes on the contact list.

??? note "What can go wrong"
    | What you see | What to do |
    |---|---|
    | "24/7 support", with no time | Ask what stops the clock, and in how many hours |
    | Someone answers but can't act | Point 1 is still open. Call the next name |
    | Sales promised a time that service never saw | Tell both the same day, and get one approved time |

## From practice, not a rule

A fast answer when the customer's machine or line has a problem is often what the customer remembers. This is experience. We have no numbers for it.

## Check yourself

1. The contract says "response within 4 hours". The customer expects the line to run in 4 hours. What do you do?
2. The remote limit is reached. The engineer says: "Ten more minutes." What do you do?
3. The customer asks: "Will you pay for the lost hours?"

??? note "Answers"
    1. Show what stops that clock. Then propose separate times for containment, remote or on site, and the fix, and get them approved.
    2. Make the next call now, and tell the customer. The engineer keeps working.
    3. Don't say yes or no. Say that you record the facts and that sales will answer the contract question. Give the time of the next update.

??? note "Sources, and what is this handbook's advice"
    - From sources: time to restoration; how one maker separates arriving from repairing; two service offers; one customer's 24-hour rule; one customer's charge for line stoppages. The company sources are each that company's own rule or offer.
    - This handbook's advice: the five points, what stops each clock, holding every suspect part when the problem is in the parts, the actions at the limit, the three levels, the six steps, the night test, one contact on each side, and who decides what.
    - Experience: customers often remember a fast answer.
    - This page isn't legal advice. AI has checked it. No working PM has reviewed it yet.

## Next step

Tell your support team, then call their number tonight. Write down when a person who can act answers.

- Nobody will commit to a time? [Get people who don't report to you to deliver](../../core/how-to/get-others-to-deliver.md)
- Not sure what you may promise? [What a PM can decide](../../core/reference/decision-rights.md)

[^hpe]: HPE, [HPE Tech Care Service](https://www.hpe.com/services/hpe/pdf/a00108652enw), 2026. Response can also end without a visit, if HPE decides none is needed. Only one service level includes the repair promise.
[^restore]: IEC Electropedia, [192-07-06, time to restoration](https://electropedia.org/iev/iev.nsf/IEVref_xref/en:192-07-06).
[^engel]: ENGEL, [Service level agreement](https://www.engelglobal.com/en/gb/engel-service/service-level-agreement), comparison table, read December 2026.
[^andritz]: ANDRITZ, [Service level agreements](https://www.andritz.com/resource/blob/488162/a785c19468f5d69537aef8a4989108d0/sb-service-level-agreements-en-web-data.pdf), January 2023.
[^nexteer]: Nexteer, [Supplier containment requirements](https://www.nexteer.com/wp-content/uploads/Supplier_Containment-1.pdf), section 6.1. It covers any problem report, not only a line stop.
[^agc]: AGC, [Automotive supplier requirements](https://www.agc-glass.eu/sites/default/files/2026-04/AGC-Automotive-Supplier-Requirements-R04.pdf), annex 1, February 2026.
