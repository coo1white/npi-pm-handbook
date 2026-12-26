---
source: hardware/how-to/quote-and-handover.md
source_sha: 849d19d9424d
---

# Price the job and hand it over

**Result**: a price where every block has an owner, one written decision by management, and a project team that knows what was promised.

**A quotation is a stack of blocks.** Each block has one owner who gives the number and stands behind it. Management looks at the whole stack and decides: quote, at what profit, or not at all.

<div class="figure" data-figure="quote-stack" markdown="1">

Each block has its owner beside it. Blue is the margin. The heights don’t show amounts. The management reserve on top is outside the price unless management adds it.

</div>

| Block | What is in it | Owner (one person from) |
|---|---|---|
| Materials | Every BOM line, freight in, minimum order quantities | Purchasing |
| Labor | People × time at each station, at a realistic yield | Manufacturing engineering |
| [Overhead](../../core/reference/glossary.md#manufacturing_overhead) | Machines, space, energy, support staff | Finance |
| Scrap | Parts and units you expect to lose | Quality, with engineering |
| One-time cost: NRE (non-recurring engineering) and tooling | Fixtures, stencils, test programs, molds, trial builds | Engineering |
| [Contingency reserve](../../core/reference/glossary.md#contingency_reserve) | Money for risks you can already see | The PM proposes it |
| [Margin](../../core/reference/glossary.md#margin) | What the company earns | Management |

A trade article names similar parts: materials, labor, overhead, risk and margin.[^blocks] The owners are our suggestion. More detail: [NRE and scrap](../explanation/cost-structure.md#nre-scrap), [labor per unit](cost-down.md#labor-per-unit).

## 1 Fill the stack

Give every owner the same file list, process flow and assumptions from [reading the RFQ](read-rfq.md). Ask for the number, what it's based on, and what would change it.

## 2 Protect the margin

NPI can find extra process steps. Each one costs people, time or a machine, and that eats the margin. Two things protect you: **the reserve** and **the written assumptions**.

| Reserve | For what | Who holds it |
|---|---|---|
| Contingency reserve | Risks already on your list ("known unknowns") | Typically the PM spends it and answers for it,[^reserve] within your written limit |
| [Management reserve](../../core/reference/glossary.md#management_reserve) | Things nobody saw ("unknown unknowns") | Upper management typically sets it[^reserve] |

Companies differ, so ask what you may spend. Management also decides if its own reserve is in the price.

The contingency reserve pays for risks already on the list. An assumption gives you a reason to talk about the price again. The contract sets how. One example: prices are reviewed every quarter, and go up only as far as costs really went up.[^faro] Another adjusts fees when the specification, the volume or the quotation's assumptions change.[^flex]

**Compare with others only by fair and lawful means.** Use public information and your own past quotes. Never ask for, accept or use another supplier's confidential quotation. Getting secret business information through a breach of confidence, or by getting someone else to breach it, counts as an unfair practice.[^wipo] If one lands in your inbox, don't pass it on. Tell your manager or legal.

## 3 Get one decision

Profitability analysis and internal approval come before the quotation goes out.[^apqc] Bring one page: the stack, the three biggest risks, the assumptions, and your recommendation.

| Decision | What must be in writing |
|---|---|
| Quote at the normal profit | Price, assumptions, [exclusions](../../core/reference/glossary.md#exclusion), how long the price is valid |
| Quote at a low profit or a loss, for a strategic customer | Who approved it, why, **the limit** (how much, for how many units or months), and the date to look again |
| Don't quote | The reason, and who tells the customer |

The PM's part is to see the risk early, write it down and tell people. Taking the loss is management's decision.

## 4 After the quotation goes out, before the award {#before-award}

The customer compares your quotation with others, and you may have to change it. A general process list has its own step for revising a quotation.[^apqc] Sales answers the customer, and the PM supplies the facts. **Until management approves again, nobody agrees to a new price, date or term on the spot.**

| The customer says | How to answer | Who decides |
|---|---|---|
| "The volume has changed" or "One line of the specification has changed" | Work out the affected blocks again, update the assumptions and exclusions, and send a new version | Each block's owner gives the number; management approves the new price |
| "Can you go lower?", and nothing else has changed | Say which block can get cheaper, and what has to change for that. If no block changes, the cut comes out of the margin | Management |
| Terms that differ from your last version: payment, delivery, liability | List every difference, line by line, with the extra cost and risk | Management, in writing, before you accept |

Put a version number, a date and an end date on every version, and say that the old one is no longer valid. After the award, compare with the last version.

## 5 After award: hand it over {#4-after-award-hand-it-over}

Compare the [award](../../core/reference/glossary.md#award) with your last quotation, line by line: price, volume, dates and terms may have moved. If one line is different, ask sales not to accept the award yet and to tell the customer so in writing, because management approved something else. Send the difference to sales and management in writing. Either management approves it in writing, or sales goes back to the customer. Once every line matches or is approved, sales and the PM go through this list together, before the kickoff.

| What the quotation hands over | Where it goes |
|---|---|
| Cost stack | The project budget |
| Assumptions, each with a check date and an owner | [Risk register](../../core/how-to/risk-register.md) |
| Exclusions | [Scope statement](../../core/how-to/scope-statement.md) |
| Open questions | [Q&A list](../reference/templates/qa-list.md), then the [issue list](../../core/how-to/run-mil.md) |
| Reserve: how much, for which risks, who may spend it | Budget and risk register |
| Promised dates, and who promised them | [Schedule](../../core/how-to/build-schedule.md) |
| File list with revisions | The baseline for [change control](../../core/how-to/change-control.md) |

If a promise can't be kept, say so now.

## Who decides what

| You decide | You recommend | Someone else decides |
|---|---|---|
| Which risks and assumptions go on the page | How big the contingency reserve should be | Management: price, profit, planned loss, quote or not |
| What you must receive before you accept the handover | A price review when an assumption proves false | Sales or management: what to agree with the customer |

??? note "Example"
    The fictional sensor from [reading the RFQ](read-rfq.md). All numbers are made up, per unit.

    | Block | Amount |
    |---|---|
    | Materials | 12.00 |
    | Labor | 2.10 |
    | Overhead | 1.90 |
    | Scrap | 0.40 |
    | Contingency reserve | 0.30 |
    | Margin | 1.30 |
    | **Unit price** | **18.00** |

    One-time cost, on its own line: 60,000.

    This is the price without a written assumption. The reserve covers one visible risk. The team sees a 30% chance that glue is needed, which would add 1.00: 30% × 1.00 = 0.30.

    During NPI, the customer decides to add glue. Cost goes up by 1.00.

    - **Without a written assumption**: the reserve pays 0.30. The other 0.70 comes from the margin, which falls from 1.30 to 0.60. More than half is gone, on every unit.
    - **With it**: the quotation says "gasket only; glue adds 1.00". The customer pays for glue, so the 0.30 comes out of the reserve and the unit price is 17.70. Sales opens the price talk with your facts. The customer may not accept all of it, but you have a basis.

    The reserve is an average, so it doesn't cover the full cost when the risk happens. You need both, but don't charge twice for the same risk: if an assumption says the customer pays, take that risk out of the reserve.

??? note "What can go wrong"
    | What you see | What to do |
    |---|---|
    | "Take 5% off everything" | Ask which block changes, and what makes it cheaper |
    | Each owner adds a hidden buffer | Ask for the honest number. Put the risk in the reserve, where everyone sees it |
    | "It's strategic", said in a meeting | Ask for the approval, the limit and the review date in writing |

## From practice, not a rule

- **A price has to last for both sides.** If a job loses money every month, in the end nobody builds the parts, and the customer's supply stops.
- **A first project may be taken at a low profit to earn trust.** That is management's choice, with a limit.

This is experience. We haven't found a study that measures it.

## Check yourself

1. A station is added in NPI that nobody saw. Is it the contingency reserve or the management reserve?
2. Sales says: "We'll lose money, but they're strategic." What do you ask for?
3. Someone offers you a competitor's quotation. What do you do?
4. Three days after the quotation went out, the customer says: "Take off 3% and you win the job today." Volume and specification are the same. How do you answer?

??? note "Answers"
    1. Management reserve, so ask management. First check if a written assumption lets sales talk to the customer.
    2. Written approval from management, with the reason, a limit in money and time, and a date to look again.
    3. Don't take it and don't use it. Tell your manager or legal.
    4. Don't agree on the spot. First check if any block can really get cheaper. If none can, the 3% comes out of the margin, so management decides. Sales tells the customer which day you will answer.

??? note "Sources, and what is this handbook's advice"
    - From sources: the parts of a price; the two reserves and who typically controls them; what two contracts say about price changes; profitability analysis and approval before the quotation goes out, and new versions after it; what counts as an unfair practice.
    - This handbook's advice: the owners, one decision on one page, a limit on every planned loss, how to answer the customer before the award, and the handover list. We found no standard name or list for this handover.
    - This page is a reference to help you decide. It isn't legal advice, and laws differ by country. AI has checked it. No working PM has reviewed it yet.

## Next step

Take your current project's quotation, and write one name beside each block.

- Find the gaps first: [read an RFQ](read-rfq.md)
- A material price changes in mass production: [price review](price-review.md)
- The customer wants a lower price later: [get a decision](price-down-brief.md)
- Know your limits: [who can decide what](../../core/reference/decision-rights.md)

[^blocks]: Chintan Sutaria, [Taking the process approach to RFQs in electronics contract manufacturing](https://iconnect007.com/article/102596/taking-the-process-approach-to-rfqs-in-electronics-contract-manufacturing/102599/smt), I-Connect007, February 2017.
[^reserve]: N. K. Shrivastava, [A model to develop and use risk contingency reserve](https://www.pmi.org/learning/library/model-risk-contingency-reserve-9310), PMI Global Congress, October 2014.
[^faro]: [Manufacturing services agreement between FARO Technologies and Sanmina](https://contracts.justia.com/companies/faro-technologies-inc-507/contract/205185/), July 2021, section 2.1. One contract, not a general rule.
[^flex]: Flex, [Manufacturing Services Agreement, template](https://flex.com/downloads/corporate-manufacturing-services-agreement-msa), 2022, section 3.4. One template, not a general rule.
[^wipo]: World Intellectual Property Organization, [Trade secrets: frequently asked questions](https://www.wipo.int/en/web/trade-secrets/tradesecrets_faqs), read December 2026.
[^apqc]: APQC, Process Classification Framework, cross-industry, version 8.0, steps 3.5.3.10 to 3.5.3.15, listed on [this APQC page](https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/business-entity-revenue-generated-b2b).
