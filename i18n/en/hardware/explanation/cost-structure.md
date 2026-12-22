---
source: hardware/explanation/cost-structure.md
source_sha: 7ff8ad5e06d1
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

A small cost overrun takes away much more of the margin. Say the quote is 12.5 million yuan and the cost budget is 10 million, so the margin is 2.5 million (20%). If the cost runs 4% over, to 10.4 million, only 2.1 million of margin is left (16.8%): **16% less**.

The PM (project manager) can mainly control the first three: **record every change and assess its cost, write the acceptance criteria clearly at kickoff, and solve all the problems in the factory**.

## Cost-down priorities

The earlier, the cheaper. Cost-down in the design phase (simpler concepts, standardization) has the biggest effect. The purchasing phase comes second. Once you are on site, about the only thing left is to cut on-site person-days. For specific methods, see [Do cost analysis and cost-down](../how-to/cost-down.md).
