---
source: hardware/how-to/delivery-plan.md
source_sha: ff06b6973601
---

# Make the delivery plan

**Result**: one page per delivery, with a latest finish date and one name for each step. You know today if the promised day still works.

**Start at the customer's dock and count back to today.** At each step, subtract the working days it takes.

<div class="figure" data-figure="delivery-count-back" markdown="1">

Follow 1 to 6. The gray words are the time you subtract. If a step isn’t done and its latest date has passed, the date doesn’t work.

</div>

| Count back | Who usually does it |
|---|---|
| 1 At the customer's dock | The PM or sales agrees on the date and place. Logistics books the unloading time |
| 2 Truck leaves | Logistics |
| 3 Packed, in [finished goods](../../core/reference/glossary.md#finished_goods) stock | Warehouse |
| 4 Built and released | Production builds ([can it?](plan-production.md)), then [quality releases](../reference/quality-decisions.md) |
| 5 Materials complete: [clear to build](../../core/reference/glossary.md#clear_to_build) | Material control |
| 6 Purchase order (PO) received, or a written sample request | Sales or PM |

**If a step isn't done and its latest date has passed, the date doesn't work.** Say so now, with options. For float and buffers, see [build a schedule](../../core/how-to/build-schedule.md).

## 1 Agree on the date and the receiving rules

"Delivered on the 18th" can mean two things. One customer's manual measures the dispatch date under FCA terms, and the arrival date under DAP or DDP.[^keen] Another counts a delivery as on time only if the day and the quantity both match: zero days late, zero days early.[^astemo] [On time in full](../../core/reference/glossary.md#on_time_in_full) (OTIF) has no standard definition,[^otif] so ask the customer for theirs.

Get these in writing before the first shipment:

- which date counts, and at which address
- how to book unloading time, and how early
- labels, packing and papers
- whether you may split a delivery

## 2 Book the dock

A dock has its own calendar, with working days, holidays and shifts.[^ibm] One site gives 30-minute slots, to be booked by 1 pm the working day before. Trucks without a slot can be refused.[^magna]

## 3 Check clear to build

Clear to build (CTB) compares what the build needs with the parts you have and the dates suppliers have promised. The scarcest part usually sets how many you can build.[^ctb] Leave out parts on quality hold.

Check when the order arrives, and again while there is still time to act. A part is late? See [when a supplier is late](../../english/supplier-delay.md).

## 4 Make every count the same

The count can happen in two steps. At one site, the dock confirms the number of packages, and checks items and quantities against the delivery note later.[^magna] So the [advance ship notice](../../core/reference/glossary.md#advance_ship_notice) (ASN), packing slip, box label and real quantity must agree. One customer issues a discrepancy report, with a charge, when they don't.[^adient]

The signature and what follows are on the next page: [from receipt to payment](receipt-to-payment.md).

## Samples first, then every shipment

Use the same count back from the first sample. A few things differ:

| What differs | Samples in NPI | Mass production shipment |
|---|---|---|
| Starts from | A written request: how many, which revision, what for | A PO or the customer's delivery schedule |
| Goes to | Often one named engineer. Ask who signs | The dock, at a booked time |
| Before it leaves | Marked as samples, with revision and test data | Customer approval where the contract asks for it, and quality release |

## When the day is at risk

First ask the customer how many they need on that day. Then bring options:

- **[Partial shipment](../../core/reference/glossary.md#partial_shipment)**: send what is released, and the rest on a named date. The customer must accept the split.
- **Premium freight**: a faster, more expensive way to send it. In one manual, the side that caused it pays, and the customer pays only if it agreed in writing first.[^keen] Get approval **before** the truck is booked.
- **A new date**: see [report a delay](../../english/report-a-delay.md).

## Who decides what

| You decide | You recommend | Someone else decides |
|---|---|---|
| The count back, who to chase first, when to check | Partial shipment, premium freight, a new date | Management or sales, with the customer: who pays premium freight, any changed promise. Quality: release. Customer: a split |

??? note "Example"
    Dates and numbers are made up. 1,000 units are due at the dock on Thursday, March 18, 2027. The line builds 250 a day, Monday to Friday.

    | Count back | Time needed | Latest |
    |---|---|---|
    | At the dock | | Thu March 18, 10 am |
    | Truck leaves | 2 days on the road | Mon March 15, evening |
    | Packed, in stock | 1 day | Mon March 15 |
    | Built and released | 4 days to build, 1 to inspect | Fri March 12 |
    | Materials complete | | Fri March 5, end of day |

    On March 3, the supplier says 200 housings will come on March 11. Inspect them on the 12th, build on the 15th, release on the 16th, pack on the 17th: those 200 units reach the dock on Monday the 22nd.

    | Option | At the dock on March 18 | Extra cost |
    |---|---|---|
    | A Split: 800, then 200 on March 22 | 800 | $300 for a second truck |
    | B Split, with an overnight truck for the 200 | 1,000, with no time to spare | $900 |

    The customer needs 600 on the 18th. The PM recommends A. Sales gets the customer's yes in writing, and logistics books two slots.

??? note "What can go wrong"
    | What you see | What to do |
    |---|---|
    | "It's finished", but quality hasn't released it | Count it as not done. Ask what is missing |
    | The truck is there, and the customer has no slot for it | Book the slot when you book the truck |
    | Someone books air freight to save the day | Stop until the person who can approve the cost has said yes |

## Check yourself

1. Goods must be at the dock on Friday at 10 am. The truck leaves in the evening and is on the road for two working days. Packing takes one day. When must quality release them?
2. You are short of 200 parts. What do you ask the customer first?
3. The supplier was late. Can you book premium freight today?

??? note "Answers"
    1. By the end of Monday. Pack on Tuesday, and the truck leaves that evening. Wednesday and Thursday are on the road.
    2. How many they need on that day. Then offer a split, faster freight or a new date.
    3. Only if you have the right to approve that cost. Otherwise recommend it, with the cost and who should pay, and get a yes first.

??? note "Sources, and what is this handbook's advice"
    - From sources: which date counts, the unloading slot rules, what clear to build means, how counts are compared, who pays for special transport. Each manual shows one company's rules. Ask for your customer's.
    - This handbook's advice: the six steps, when to check, the sample table, and the options when the day is at risk.
    - AI has checked it. No working PM has reviewed it yet.

## Next step

Take your next delivery. Write the dock date at the top and count back to today.

- Before this: [plan production](plan-production.md)
- The whole loop: [from forecast to payment](forecast-to-payment.md)

[^keen]: Keenfinity, [Supplier Logistics Manual](https://www.keenfinity-group.com/media/pb/media/support_1/information_for_business_partners/keenfinity-logistics-supplier-manual.pdf), sections 2.1, 5.1 and 6.3, October 2025.
[^astemo]: Astemo Americas, [Production Control, Issue 10](https://www.am.astemo.com/sites/default/files/2025-09/Section%2003%20-%20Production%20Control%20-%20Issue%2010.pdf), read December 2026.
[^otif]: McKinsey, [Defining on-time, in-full in the consumer sector](https://www.mckinsey.com/capabilities/operations/our-insights/defining-on-time-in-full-in-the-consumer-sector), June 2019. It covers consumer goods.
[^ibm]: IBM, [Scheduling dock appointments](https://www.ibm.com/docs/en/SS73R8_9.4.0/com.ibm.help.wms.user.doc/c_SchedulingDockAppointments.html), read December 2026.
[^magna]: Magna, [Supply Chain Guideline, ACTS](https://www.magna.com/docs/default-source/magna-steyr/telemotive/supply-chain-guideline-acts.pdf), August 2021.
[^ctb]: SourceDay, [Clear to build](https://sourceday.com/blog/clear-to-build-and-your-supply-chain-what-you-need-to-know/), updated November 2026. A software seller's article.
[^adient]: Adient, [Global Supplier Standards Manual, Supply Chain Management](https://www.adient.com/wp-content/uploads/2023/04/Adient-Global-Supplier-Standards-Manual-Supply-Chain-Management.pdf), section 4.8 and appendix, read December 2026.
