---
source: hardware/how-to/forecast-to-payment.md
source_sha: a03d40ba4a20
---

# Delivery and payment: from the forecast to the money

**Result**: for every open order, you can say which station it is at, who has it, and what could stop it next.

**A delivery is finished when the money arrives.** There are seven stations, from the forecast to the payment.

<div class="figure" data-figure="payment-loop" markdown="1">

Seven stations. The blue line: the payment helps buy the next materials, so one stop reaches the others.

</div>

## The seven stations

| Station | What comes in | What goes out | Who usually does it | First sign of trouble | Page to open |
|---|---|---|---|---|---|
| 1 [Forecast](../../core/reference/glossary.md#forecast) | The quantities the customer expects to need | A demand plan by week or month | The customer's planner or buyer gives it. Your planning team takes it | The number changes after you've started buying | [Plan materials](plan-materials.md) |
| 2 Materials | Demand plan, bill of materials (BOM), stock | All parts ready for the build | Purchasing and material control | One part arrives after the build date | [Plan materials](plan-materials.md) |
| 3 Build | Parts, line, people | [Finished goods](../../core/reference/glossary.md#finished_goods) that quality has released | Planning, production, quality | Output is behind plan, or goods are on hold | [Plan production](plan-production.md), [handle a line problem](handle-line-abnormality.md) |
| 4 Ship | Finished goods, the promised date | Goods on the truck, with the right papers | Warehouse and logistics | No truck or unloading time is booked | [Delivery plan](delivery-plan.md) |
| 5 Receipt | Goods at the customer's dock | A signed [proof of delivery](../../core/reference/glossary.md#proof_of_delivery), and a [goods receipt](../../core/reference/glossary.md#goods_receipt) in the customer's system | The customer's warehouse. On your side: customer service, sales or the PM checks | Signed for, but nothing in the system | [From receipt to payment](receipt-to-payment.md) |
| 6 Invoice | The order. The contract says when you may invoice: on shipment, on receipt or after acceptance | An [invoice](../../core/reference/glossary.md#invoice) that matches the order and the receipt | Your finance team | The customer's system shows a mismatch | [From receipt to payment](receipt-to-payment.md) |
| 7 Payment | A matched invoice and its due date | Money in your account | The customer's finance team pays. Your finance and sales teams follow up | The due date is close and nobody can give a payment date | [From receipt to payment](receipt-to-payment.md) |

**Who does each step differs by company.** Write one name next to each station. If a station has no name, start there.

Two departments may call the same step by different names. APQC, a nonprofit, publishes official ones, such as *create materials plan*, *operate outbound transportation*, *invoice customer* and *process [accounts receivable](../../core/reference/glossary.md#accounts_receivable)*.[^apqc]

## How to use it: once a week

1. **List every open order** and write its station number, one name, and the next date.
2. **Start at 7 and go back to 1.** Once the goods have left, an order is easy to forget.
3. **At each station, ask one question**: "What could stop this before the next date?"
4. **Open the page for that station.** If the owner doesn't report to you and nothing moves, see [get people who don't report to you to deliver](../../core/how-to/get-others-to-deliver.md).

## Who decides what

| You decide | You recommend | Someone else decides |
|---|---|---|
| Which order to look at first, who to ask, when to escalate | Buying early, paying for faster freight, shipping part of an order | Management, or sales with the customer: anything that costs money or changes a promise |

Limits differ by company. See [what a PM can decide](../../core/reference/decision-rights.md).

??? note "Example"
    The names, orders and dates are made up. It's Monday morning.

    | Order | Station | Who has it, next date | What could stop it | What the PM does |
    |---|---|---|---|---|
    | A, 500 pcs | 7 Payment | Lin, finance, Friday | The customer hasn't given a payment date | Asks Lin to call the customer today |
    | B, 800 pcs | 5 Receipt | Omar, customer service, today | Signed for last Thursday, but not in the customer's system | Sends Omar the signed copy for the customer's warehouse |
    | C, 800 pcs | 2 Materials | Mei, purchasing, Wednesday | One connector arrives two days after the build starts | Asks planning if another order can be built first |

    Order B looked finished, because the goods had arrived. Without a receipt in the system, its invoice couldn't be matched.

??? note "What can go wrong"
    | What you see | What to do |
    |---|---|
    | Everyone stops looking once the truck has left | Keep the order on your list until finance confirms the money |
    | A station's owner is a department | Ask for one name |
    | The same station stops every month | Fix the cause at that station. Put it on the [issue list](../../core/how-to/run-mil.md) |

## Check yourself

1. The customer signed for the goods yesterday. Is the order finished?
2. Why does the arrow go from payment back to materials?
3. The build is on plan, but no unloading time is booked at the customer. Which station is in trouble, and which page do you open?

??? note "Answers"
    1. No. It's at station 5. Without a receipt in the customer's system the invoice can't be matched or paid. The contract says when you may invoice.
    2. This money helps buy the next parts. A late payment can become a late delivery.
    3. Station 4, Ship. Open the delivery plan page.

??? note "Sources, and what is this handbook's advice"
    - From a source: the official step names.
    - This handbook's advice: the seven stations as a loop, the first signs of trouble, who usually does what, and the weekly check from 7 back to 1.
    - This page is a reference to help you decide. AI has checked it. No working PM has reviewed it yet.

## Next step

Take your oldest open order. Write its station, one name and one date.

- The customer's line stops because of our product: [how fast do we respond](line-down-response.md)
- Something about a deal feels wrong: [spot a gray area](grey-areas.md)

[^apqc]: APQC, Process Classification Framework, Cross-Industry, version 7.4, August 2024: items 4.1.3, 4.4.4, 9.2.2 and 9.2.3. It is an open standard developed by APQC. We read the [full PDF in a copy on the website of the International Federation of Red Cross and Red Crescent Societies](https://solutions.ifrc.org/sites/default/files/2024-10/K014750_APQC%20Process%20Classification%20Framework%20(PCF)%20-%20Cross%20Industry%20-%20PDF%20Version%207.4.pdf). APQC's own page for this version is [here](https://www.apqc.org/resource-library/resource-listing/apqc-process-classification-framework-pcf-cross-industry-pdf-12).
