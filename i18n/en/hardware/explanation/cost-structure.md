---
source: hardware/explanation/cost-structure.md
source_sha: a07b294043e6
---

# The cost structure of an equipment project

## Where the money goes

The cost of a custom automation equipment project roughly splits into the blocks below. The shares are common ranges from industry experience; they vary a lot from project to project.

| Cost block | Rough share (rule of thumb) | Notes |
|---|---|---|
| Materials (standard parts + machined parts) | 50–65% | The easiest to estimate correctly when quoting |
| Design labor | 8–15% | Higher when the concept is newer and there are more changes |
| Assembly and debug labor | 8–15% | Higher when there are more problems in the factory |
| Site (travel, on-site team) | 5–15% | **The most likely to get out of control** |
| Other (shipping, packaging, warranty reserve) | 3–8% | |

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
- **Warranty issues**: the cost of handling problems after mass production was not reserved.

What a PM (project manager) can mainly control is the first three: **record every change and assess its cost, write the acceptance criteria clearly at kickoff, and solve the problems in the factory**.

## Cost-down priorities

The earlier, the cheaper. Cost-down in the design phase (simpler concepts, standardization) has the biggest effect. The purchasing phase comes second. Once you are on site, about the only thing left is to shorten the on-site stay. For specific methods, see [Do a cost analysis and cost-down](https://coo1white.github.io/npi-pm-handbook/hardware/how-to/cost-down/) (in Chinese).
