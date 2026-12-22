---
source: hardware/explanation/cost-structure.md
source_sha: c082bab07e9d
description: "Where the money goes in a custom automation equipment project: five cost blocks with rough shares, why site cost runs over, and how the margin gets eaten."
---

# The cost structure of an equipment project

## Where the money goes

The cost of a custom automation equipment project roughly splits into the five blocks below. The shares are shares of the **total cost**, not of the quoted price, and they do not include profit or the risk reserve:

| Cost block | Rough share (rule of thumb) | Falcon line (example) | Notes |
|---|---|---|---|
| Materials (standard parts + machined parts) | 50–65% | 58% | The easiest to estimate correctly when quoting |
| Design labor | 8–15% | 12% | Higher when the concept is newer and there are more changes |
| Assembly and debug labor | 8–15% | 12% | Higher when there are more problems in the factory |
| Site (travel, on-site team) | 5–15% | 10% | **The most likely to get out of control** |
| Other (shipping, packaging, warranty reserve) | 3–8% | 8% | The warranty reserve is the item most often left out of the quote |
| Total | Cannot simply be added | 100% | |

The ranges are the common range for each block on its own. The lower ends add up to only 74% and the upper ends to 118%, so you cannot take the same end for all of them. When you break down your own project, the five blocks must add up to exactly 100%: when materials take a bigger share, the other blocks must be smaller.

These shares are rules of thumb for a single project. We found no public data by project. The cost shares in a listed company's annual report cover the whole company and cannot be applied directly to one project.

## Why the site is a black hole for cost

1. **High unit cost**: one person-day on an overseas site (travel, hotel, allowance, visa) costs several times as much as the same day of work in the factory.
2. **Duration you cannot control**: differences in site conditions, a delayed customer build, open issues. Each one keeps the on-site team there longer.
3. **Expensive rework**: changing a part in the factory takes a day. Changing it on site means shipping the part, customs clearance, and waiting with the line stopped.

So "clear every problem in the factory before shipping" is not only a quality rule. It is also a cost rule.

## How the margin gets eaten

The margin in an equipment project's quote is often eaten by these things:

- **Design changes not charged**: the customer changes the product, the equipment changes with it, but nobody issues a change quote.
- **Unclear acceptance criteria**: at acceptance, the customer adds requirements, and you do them to get the signature.
- **Long on-site stays**: ramp-up gets stuck, and the people cannot come back.
- **Warranty issues**: no money was set aside for handling problems after mass production starts.

A small cost overrun takes away much more of the margin. Say the quote is RMB 12.5 million and the cost budget is 10 million, so the margin is 2.5 million (20%). If the cost runs 4% over, to 10.4 million, only 2.1 million of margin is left (16.8%): **16% less**.

The PM (project manager) can mainly control the first three: **record every change and assess its cost, write the acceptance criteria clearly at kickoff, and solve all the problems in the factory**.

Two more items are often left out of the quote. Give each its own line, not hidden in another block:

- **Inspection items at the edge of accuracy limits**: keep an upgrade budget, for example for a camera one step higher
- **On-site support after full output**: people × weeks, as part of the site cost, for example 1 more week after full output

The Falcon line listed neither. Of the [4% overspend](../how-to/cost-down.md#eac), the camera is 1.5%, the week of support after full output is 1.25%, and the other 1.25% is because full output came 1 week late.

## Builds at a contract manufacturer: who pays for NRE and scrap {#nre-scrap}

Everything above is about equipment projects. When a contract manufacturer runs an NPI (New Product Introduction) build for a customer, two more costs must be clear from the start:

- **NRE (Non-Recurring Engineering)**: costs you pay only once, such as development, fixtures and trial runs. Quote them separately from the unit price.
- **Scrap**: almost every NPI build has some. In the quote, state three things: how big the scrap allowance is, whether it is in the build price or in the NRE, and how scrap above the allowance is handled.

When nobody wrote down how to handle the extra scrap, common practice is to split it by root cause: the customer pays for what the product design caused, and the factory pays for what the process caused. So **keep a failure analysis record for every scrapped unit**. Without records, nobody can tell which is which.

Example: a build of 500 units, with a 5% scrap allowance in the contract, or 25 units. The build scraps 75. The 25 within the allowance are already in the price, so the talk is about the other 50. Nobody can say which 50 are the "extra" ones, so look at the failure analysis of all 75: 45 were design problems and 30 were process problems, or 3 to 2. The extra 50 are then split as 30 for the customer and 20 for the factory. (The numbers are fictional. Contracts differ, and the contract decides.)

## Cost-down priorities

The earlier, the cheaper. Cost-down in the design phase (simpler concepts, standardization) has the biggest effect. The purchasing phase comes second. Once you are on site, about the only thing left is to cut on-site person-days. For specific methods, see [Do cost analysis and cost-down](../how-to/cost-down.md).
