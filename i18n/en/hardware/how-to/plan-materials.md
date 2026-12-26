---
source: hardware/how-to/plan-materials.md
source_sha: 2f52003359c3
---

# Plan materials before there is an order

**Result**: for every part you must buy early, you know which zone it falls in, who pays if demand drops, and where that is written.

<div class="figure" data-figure="material-zones" markdown="1">

The blue line is one part’s lead time. If it reaches zone 3, get a written authorization first. Your contract sets the zones.

</div>

| Zone | What you hold | What you do |
|---|---|---|
| 1 Firm order | The customer's purchase order (PO) | Buy for the order. If demand drops, the customer pays under the cancellation terms |
| 2 Written authorization | A buying window in the contract, or a signed letter for named parts | Buy what it names, and nothing more |
| 3 Forecast only | A [forecast](../../core/reference/glossary.md#forecast), and nothing that lets you buy | Ask for zone 2, or ask your management |

Who usually pays, as the figure shows it, is the common pattern: the customer pays for material it authorized and later canceled, and the factory pays for what it bought without authorization.[^ncnr] **Your contract comes first.**

## 1 Find the two lines in your contract

Ask sales or purchasing for the clause, and put real dates on the timeline. The lines move from contract to contract:

- One public contract lets the factory buy for orders, for the next 90 days of forecast, and for long lead time parts. The customer is liable for all of it. Above a 120-day lead time, the factory needs a separate authorization first.[^bench]
- In another, the forecast itself authorizes buying, within the lead times.[^flex]
- One customer's manual gives a general 8 weeks of material release. Quantities beyond the release periods are non-binding.[^keen]

So "it's in the forecast" can mean zone 2 or zone 3. Check the contract.

## 2 Read the forecast as a change

Put each new forecast beside the last one and ask:

1. Which weeks moved, and by how much?
2. Which zone are those weeks in?
3. What have we already bought for them?

A drop in zone 2 means money: tell purchasing and sales the same day. For a rise, check lead times, then check that [the line can make it](plan-production.md), before anyone says yes.

## 3 Find the parts that cross a line

**Latest order date = the day the line needs the part − lead time − incoming inspection.** If that day comes before the PO does, the part needs zone 2. Check these first:

- **Long lead time parts**: the order date comes early.
- **[NCNR](../../core/reference/glossary.md#non_cancelable_non_returnable) parts** (non-cancelable, non-returnable): once the order is accepted, the risk of canceling moves from the supplier to the buyer.[^ncnr]
- **Minimum order quantity (MOQ)**: you need 2,000 and the reel holds 2,500. Someone pays for the other 500.

## 4 Get it in writing before anyone buys

The PM checks that it exists. The customer signs. "Go ahead" on a call isn't enough. It should name:

- part number, quantity (with the MOQ remainder) and price
- NCNR or not, and the lead time
- valid until which day
- who pays for what is left, and when
- the name of someone who may sign for the customer

**No signature?** Your management can still choose to buy at the company's own risk. Bring them the amount, the worst case, and what waiting costs. Get their yes in writing too.

## 5 Look at what is left, every month

**Excess** is usable material above current authorized demand. **Obsolete** is material no current or planned build can use.[^ncnr] Together: [E&O](../../core/reference/glossary.md#excess_and_obsolete). List both with quantity, value and zone. First cancel, return or use the parts elsewhere. Then claim what the contract allows, in time: one customer gives 30 days after a phase-out.[^astemo]

## When the customer chooses the supplier

These are [customer-directed sources](../../core/reference/glossary.md#customer_directed_source), or directed buy (IATF 16949, 8.4.1.3). The customer picks the source. The factory still has to monitor that supplier's performance, and act when it falls short.[^dqs] Before the first order, agree in writing: who negotiates the price, who pays for excess, and who steps in when parts are late or bad.

## Who decides what

| You decide | You recommend | Someone else decides |
|---|---|---|
| When to compare forecasts, which parts to flag, when to ask for a signature | Which parts to buy early, and how many | The customer: signs the authorization, chooses directed sources |
| Stopping a request that has no paper behind it, until someone with the right decides | Buying at our own risk, or waiting | Your management: buying at the company's risk. Sales or management: settling E&O with the customer |

Limits differ from company to company. See [what a PM can decide](../../core/reference/decision-rights.md).

??? note "Example"
    All numbers are made up. It is now week 1.

    Orders cover weeks 1 to 4. The contract authorizes buying for weeks 5 to 12. After that it is forecast only: 500 units a week. Chip A: one per unit, $4, NCNR, reels of 2,500, 18 weeks including inspection. Stock and open orders last until the end of week 18. The chips for weeks 13 to 18 were bought with an earlier signed letter.

    | Step | What happens |
    |---|---|
    | Find it | Chips for week 19 must be ordered now. Week 19 is in zone 3 |
    | Work it out | Weeks 19 to 22 need 4 × 500 = 2,000. One reel is 2,500, so $10,000 |
    | Get it in writing | The customer signs for 2,500 pieces, NCNR, and pays for any that can't be used |
    | The forecast drops | In week 6: 300 a week for weeks 19 to 22, then the product ends. Need: 1,200. Left: 1,300, or $5,200 |
    | Who pays | With the letter, the customer. Without it, probably your company |

??? note "What can go wrong"
    | What you see | What to do |
    |---|---|
    | "The customer said go ahead" | Ask for the paper. Until then it is zone 3 |
    | The letter names the part but not the MOQ remainder | Get it added before the order goes out |
    | Parts are short, so someone wants another source | See [materials and changes](../reference/materials-and-changes.md). An authorization to buy is not an approval of a new source |

## Check yourself

1. The customer's forecast shows 5,000 units for August. Can purchasing buy?
2. The customer won't sign, and waiting would miss the build. Who decides?
3. The customer chose the supplier, and the parts are bad. Is it only the customer's problem?

??? note "Answers"
    1. Not on that alone. Check if the contract lets you buy against the forecast, and how far ahead. If August is past that line, get a signed authorization first.
    2. Your management. You bring the amount, the worst case and the cost of waiting.
    3. No. Your factory still monitors the supplier and acts. Tell the customer early and work on it together.

??? note "Sources, and what is this handbook's advice"
    - From sources: who usually pays; what NCNR, excess and obsolete mean; the windows and deadlines in the contracts and manuals; directed-buy duties. Each contract or manual shows one company's terms, not a rule for all.
    - This handbook's advice: the three zones, the forecast questions, the order date formula, what the authorization names, the monthly list, and what to agree for directed parts.
    - This isn't legal advice. AI has checked it. No working PM has reviewed it yet.

## Next step

Take your longest lead time part. Find its latest order date, and the zone it falls in.

- The whole loop: [from forecast to payment](forecast-to-payment.md)
- Next, if a price changes: [price review](price-review.md)
- Next station: [plan production](plan-production.md)
- The supplier wants more money: [supplier price increase](../../core/how-to/supplier-price-hike.md)

[^ncnr]: CalcuQuote (Elisa Industriq), [What is NCNR in electronics?](https://www.elisaindustriq.com/resources/blog/ncnr-electronic-components-material-liability), November 2026.
[^bench]: Benchmark Electronics, [Manufacturing Services Agreement](https://contracts.justia.com/companies/sandbridge-acquisition-corp-11071/contract/170443/), section 7.1, October 2017.
[^flex]: Flex, [Manufacturing Services Agreement template](https://flex.com/downloads/corporate-manufacturing-services-agreement-msa), 2022, section 4.1.
[^keen]: Keenfinity, [Supplier Logistics Manual](https://www.keenfinity-group.com/media/pb/media/support_1/information_for_business_partners/keenfinity-logistics-supplier-manual.pdf), section 2.2.1, October 2025.
[^astemo]: Astemo Americas, [Production Control, Issue 10](https://www.am.astemo.com/sites/default/files/2025-09/Section%2003%20-%20Production%20Control%20-%20Issue%2010.pdf), read December 2026.
[^dqs]: DQS, [Expectations for IATF supply chain management, section 8.4](https://www.dqsglobal.com/en-us/blog/expectations-for-iatf-supply-chain-management-section-8.4), December 2019.
