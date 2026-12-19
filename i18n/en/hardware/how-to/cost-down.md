---
source: hardware/how-to/cost-down.md
source_sha: 78cdc60f3887
---

# Do cost analysis and cost-down

**Result**: you know where the money goes, where you can save, and whether saving will hurt delivery or quality.

## How to break down the cost

For the typical cost structure of an equipment project, see [Cost structure of an equipment project](https://coo1white.github.io/npi-pm-handbook/hardware/explanation/cost-structure/) (in Chinese). The PM (project manager) should break it down to at least this level:

| Category | Items |
|---|---|
| Materials | Standard parts (motors, air cylinders, cameras, PLCs (programmable logic controllers)), custom machined parts, bought-in modules |
| Labor | Design hours, assembly hours, debug hours |
| On site | Travel, hotels, on-site person-days, visas |
| Other | Shipping, packaging, certification, spare parts, warranty reserve |
| Risk reserve | Unknown issues, rework, exchange rates |

## Steps

1. **Set the budget baseline**: the cost breakdown from the quote is the baseline.
2. **Compare with actuals every two weeks**: actual cost so far + cost still expected = estimated total cost (EAC, Estimate at Completion). Compare it with the budget.
3. **Find the three biggest gaps** and analyze the cause: a design change? Rework? On-site work running over time?
4. **Find cost-down opportunities** (table below). For each, estimate the amount and the impact on delivery and quality.
5. **Decide and put it in place**: anything that affects the customer (such as changing the concept) needs the customer's agreement. Internal items are decided by the PM and the department heads.
6. **Review and feed back**: feed the causes of the gaps back into the quoting model, so the next project is quoted more accurately.

## Ways to cut cost

| Way | Example | Watch out |
|---|---|---|
| Simplify the concept | Replace robot-arm loading with a vibratory bowl feeder; replace fully automatic NG (no good) sorting with manual re-inspection | Needs the customer's agreement; affects UPH (units per hour) and headcount |
| Standardize | Use the same screw, air cylinder and sensor models; reuse proven modules | Must be done early in design; changing it late is expensive |
| Purchasing | Volume price negotiation, domestic substitutes, comparing several suppliers | Substitute parts must be validated; they must not hurt accuracy or life |
| Less rework | More thorough design reviews, DOE (design of experiments) on key processes early | The cheapest way to cut cost, but the one most often skipped |
| On site | Clear all issues in your own factory before shipping; train the customer to do their own maintenance, so on-site support is shorter | On-site person-days are often the biggest overspend |

!!! tip "The PM's view on cost"
    More cost-down is not always better. If the money saved makes FAT (factory acceptance test) one week late, or needs two more people on site, you may lose more than you saved. Every cost-down action must answer: **what is the impact on milestones and quality?**

## Check yourself

1. How do you calculate EAC?
2. Why is "less rework" the cheapest way to cut cost?
3. On-site costs are over budget. What are the common causes, and what can you do?
