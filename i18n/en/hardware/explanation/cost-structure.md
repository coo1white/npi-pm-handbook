---
source: hardware/explanation/cost-structure.md
source_sha: 32fce1a0f76a
description: "Where the money goes in a custom automation equipment project: five cost blocks with a worked example, why site cost runs over, and how the margin gets eaten."
---

# The cost structure of an equipment project

## Where the money goes

The cost of a custom automation equipment project can be split into the five blocks below (this handbook's way of splitting it). The Falcon line is a fictional project. Its shares are shares of the **total cost**, not of the quoted price, and they do not include profit or the risk reserve:

| Cost block | Falcon line (example) | Notes |
|---|---|---|
| Materials (standard parts + machined parts) | 58% | You have a parts list and supplier quotes, so it is the easiest to estimate correctly |
| Design labor | 12% | Higher when the concept is newer and there are more changes |
| Assembly and debug labor | 12% | Higher when there are more problems in the factory |
| Site (travel, on-site team) | 10% | **The most likely to get out of control** |
| Other (shipping, packaging, warranty reserve) | 8% | The warranty reserve is easy to leave out of the quote |
| Total | 100% | |

**This column is not an industry average. Do not copy it.** We found no public data by project, and the public figures we did find do not agree with each other. One machine builder puts purchased components at 25–35% of the project budget, and design plus controls at 30–50%. One integrator puts labor at about 40% of the price.[^split] Each uses its own way of counting and its own kind of machine, so you cannot compare them directly.

**Which numbers to use**: take your own company's last few closed projects and sort their costs into these five blocks. The five blocks must add up to exactly 100%: when materials take a bigger share, the other blocks must be smaller.

## Why the site is a black hole for cost

1. **High unit cost**: for one person-day on an overseas site, you pay for travel, hotel, allowance and visa on top of the working hours. Use your own company's rates to work out how much more it costs.
2. **Duration you cannot control**: differences in site conditions, a delayed customer build, open issues. Each one keeps the on-site team there longer.
3. **Expensive rework**: when you change a part in the factory, the people, the machine tools and the stock are close at hand. Changing it on site means shipping the part, customs clearance, and waiting with the line stopped.

So "clear every problem in the factory before shipping" is not only a quality rule. It is also a cost rule. The later a problem is found, the more it costs to fix, and public research supports this.[^late]

## How the margin gets eaten

Watch for these things, which eat the margin in an equipment project's quote:

- **Design changes not charged**: the customer changes the product, the equipment changes with it, but nobody issues a change quote. Scope that is not kept under control is common: in a 2018 PMI survey, 52% of projects had it[^creep].
- **Unclear acceptance criteria**: at acceptance, the customer adds requirements, and you do them to get the signature.
- **Long on-site stays**: ramp-up gets stuck, and the people cannot come back.
- **Warranty issues**: no money was set aside for handling problems after mass production starts.

A small cost overrun takes away much more of the margin. Say the quote is RMB 12.5 million and the cost budget is 10 million, so the margin is 2.5 million (20%). If the cost runs 4% over, to 10.4 million, only 2.1 million of margin is left (16.8%): **16% less**.

The PM (project manager) can mainly control the first three: **record every change and assess its cost, write the acceptance criteria clearly at kickoff, and solve all the problems in the factory**.

Two more items are easy to leave out of the quote (this handbook's reminder). Give each its own line, not hidden in another block:

- **Inspection items at the edge of accuracy limits**: keep an upgrade budget, for example for a camera one step higher
- **On-site support after full output**: people × weeks, as part of the site cost, for example 1 more week after full output

The Falcon line listed neither. Of the [4% overspend](../how-to/cost-down.md#eac), the camera is 1.5%, the week of support after full output is 1.25%, and the other 1.25% is because full output came 1 week late.

## Builds at a contract manufacturer: who pays for NRE and scrap {#nre-scrap}

Everything above is about equipment projects. When a contract manufacturer runs an NPI (New Product Introduction) build for a customer, two more costs must be clear from the start:

- **NRE (Non-Recurring Engineering)**: costs you pay only once, such as development, stencils, fixtures and machine programming. Whether trial runs are included differs from company to company, so state it in the quote. NRE can be a separate line in the quote or be spread into the unit price[^nre]. This handbook suggests a separate line, so that you do not have to split the price again when the quantity changes.
- **Scrap**: plan for it in every NPI build. In the quote, state three things: how big the scrap allowance is, whether it is in the build price or in the NRE, and how scrap above the allowance is handled.

When nobody wrote down how to handle the extra scrap, this handbook suggests splitting it by root cause (we found no public rule that everyone follows): the customer pays for what the product design caused, and the factory pays for what the process caused. So **keep a failure analysis record for every scrapped unit**. Without records, nobody can tell which is which.

Example: a build of 500 units, with a 5% scrap allowance in the contract, or 25 units. The build scraps 75. The 25 within the allowance are already in the price, so the talk is about the other 50. Nobody can say which 50 are the "extra" ones, so look at the failure analysis of all 75: 45 were design problems and 30 were process problems, or 3 to 2. The extra 50 are then split as 30 for the customer and 20 for the factory. (The numbers are fictional. Contracts differ, and the contract decides.)

## Cost-down priorities

The earlier you fix an error, the cheaper it is[^late], and the same idea works for cost-down. This handbook suggests looking in this order: first the design phase (simpler concepts, standardization), then the purchasing phase. Once you are on site, about the only thing left is to cut on-site person-days. The often-heard "design determines 70% of cost" is disputed, and one paper argues against it directly[^seventy]. Do not use that number to convince people. For specific methods, see [Do cost analysis and cost-down](../how-to/cost-down.md).

!!! note "What has a source, and what is this handbook's advice"
    - With a source: later changes cost more, how common scope creep is, and what NRE means. See the footnotes.
    - This handbook's advice: the five blocks and their "Notes" column, the list of things that eat the margin, splitting scrap by root cause, and the order for cost-down.
    - The Falcon line's shares, the amounts and the build example are all fictional.

## Next step

Take your last finished project. Sort what it really cost into these five blocks, and work out your own shares.

- Use the shares in a quotation: [price the job and hand it over](../how-to/quote-and-handover.md)
- When the cost runs over: [do cost analysis and cost-down](../how-to/cost-down.md)

[^split]: Both are vendors' own estimates, not survey data. They are here only to show how far apart the figures are: [machine builder Unique Electric](https://yqunique.com/how-evaluate-custom-development-costs-time-automatic-assembly-machines/) (share of the project budget) and [integrator Relling Systems](https://rellingsystems.com/resources/robot-cost/robot-integration-cost) (share of the price of a robot cell; labor covers design, programming, testing, installation, training and project management). Checked on 2026-12-26.
[^late]: A 2004 NASA study, [Error Cost Escalation Through the Project Life Cycle](https://ntrs.nasa.gov/citations/20100036670): if fixing a requirements error costs 1 unit in the requirements phase, the same error costs 3–8 units in design, 7–16 in manufacturing, 21–78 in integration and test, and from 29 to more than 1,500 in operations. The study is about hardware and software systems such as large spacecraft and military aircraft. It shows that later costs more. It does not give a factory-to-site ratio for a production line.
[^creep]: PMI's 2018 *Pulse of the Profession* survey: 52% of the projects completed in the past 12 months had scope creep, up from 43% five years earlier; see [PM Network: Scope Patrol](https://www.pmi.org/learning/library/scope-creep-rising-11308). The article does not say which industries it covers; it is not a figure for equipment projects.
[^nre]: For the definition and the two ways to quote it, see [ACDI: Why do contract electronics manufacturers charge NRE](https://www.acdi.com/contract-electronics-manufacturers-charge-non-recurring-engineering-nre/): NRE is a one-time charge for building a specific product for the first time. It can cover stencils, machine programming, fixtures and test development. It can be a separate line or part of the unit cost. This is one contract manufacturer's explanation.
[^seventy]: [Design determines 70% of cost? A review of implications for design evaluation](https://research.aston.ac.uk/en/publications/design-determines-70-of-cost-a-review-of-implications-for-design-/), Journal of Engineering Design, 2001. We read only the abstract.
