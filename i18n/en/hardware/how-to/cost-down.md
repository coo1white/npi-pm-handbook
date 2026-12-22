---
source: hardware/how-to/cost-down.md
source_sha: 77ae35b63507
---

# Do cost analysis and cost-down

**Result**: you know where the money goes, where you can save, and whether saving will hurt delivery or quality.

## How to break down the cost

For the typical cost structure of an equipment project, see [The cost structure of an equipment project](../explanation/cost-structure.md). The PM (project manager) needs to break it down to at least this level:

| Category | Items |
|---|---|
| Materials | Standard parts (motors, air cylinders, cameras, PLCs (programmable logic controllers)), custom machined parts, bought-in modules |
| Labor | Design hours, assembly hours, debug hours |
| On site | Travel, hotels, on-site person-days, visas |
| Other | Shipping, packaging, certification, spare parts, warranty reserve |
| Risk reserve | Unknown issues, rework, exchange rates. List it separately, and record what it was used for each time |

## Steps

1. **Set the budget baseline**: the cost breakdown from the quote is the baseline. For changes the customer pays for, move the budget too. For changes nobody pays for, leave the budget alone, so the overspend stays visible.
2. **Recalculate the EAC (Estimate at Completion) every two weeks**: actual cost so far + cost still to come. Compare it with the budget. For the method, see [below](#eac).
3. **Find the three biggest gaps** and analyze the cause: a design change? Rework? On-site work running longer than planned?
4. **Find cost-down opportunities** (table below). For each, estimate the amount and the impact on delivery and quality.
5. **Decide and put it in place**: anything that affects the customer (such as changing the concept) needs the customer's agreement. Internal items are decided by the PM and the department heads.
6. **Review and feed back**: feed the causes of the gaps back into the quoting model, so the next project is quoted more accurately.

## How to calculate the EAC {#eac}

| Term | What it is | In one sentence |
|---|---|---|
| BAC (Budget at Completion) | Total budget | How much we planned to spend in total |
| AC (Actual Cost) | Actual cost | How much we have spent up to today |
| ETC (Estimate to Complete) | Cost still to come | How much we will **still** spend from today to the end |
| EAC (Estimate at Completion) | Estimated total cost | How much the project will cost **in total** = AC + ETC |
| VAC (Variance at Completion) | Difference at completion | BAC − EAC; **a negative number is an overspend** |

### Worked example: the Falcon line in week 3 of the ramp-up

To keep the math simple, set the total budget at RMB 10 million, without the risk reserve. All amounts in this example are in units of RMB 10,000, so the budget is 1,000 and 1% = 10. The original site plan was 5 people for 8 weeks (weeks 13–20) at 2.5 per person per week, 100 in total.

Mass production starts at the end of week 16, so ramp-up week 1 is project week 17. It is now the end of week 19, which is ramp-up week 3. UPH (units per hour) is stuck at 480, and full output in week 4 is no longer possible. The PM and the site lead estimate again: full output moves to week 5, and the team stays one more week after that. That is 2 extra weeks on site.

| Cost block | Budget (BAC) | Spent (AC) | Still to come (ETC) | EAC | Overspend | Cause |
|---|---|---|---|---|---|---|
| Materials | 580 | 595 | 0 | 595 | 15 | Switched to a higher-grade AOI (automated optical inspection) camera; the customer did not pay, so the budget did not change |
| Design labor | 120 | 120 | 0 | 120 | 0 | |
| Assembly and debug labor | 120 | 120 | 0 | 120 | 0 | |
| Site | 100 | 87.5 | 37.5 | 125 | 25 | 5 people × 2 weeks × 2.5 |
| Other | 80 | 45 | 35 | 80 | 0 | What is left is the warranty reserve |
| **Total** | **1,000** | **967.5** | **72.5** | **1,040** | **40** | |

EAC = 967.5 + 72.5 = 1,040. VAC = 1,000 − 1,040 = −40. That is 4% over budget: 1.5% for the camera and 2.5% for the site. It matches the 104% in the [project review](../tutorial/07-closeout.md).

**Looking only at the money already spent is misleading**: 967.5 is still below 1,000, so it looks as if 32.5 were left. Only when you add the ETC do you see that the project is already over budget.

!!! warning "Two things the ETC most often misses"
    - **Ordered but not yet paid**: once the contract is signed, you have to pay. If it is not in the AC, it must be in the ETC. Do not count it in both.
    - **Writing the ETC simply as "budget − spent"**: then the EAC always equals the budget, and the calculation tells you nothing. For the ETC, ask the people who do the work to estimate again.

### How is this different from EAC = BAC ÷ CPI?

The earned value method uses formulas, so you do not estimate every item again. It adds one number, **earned value (EV)**: what the finished work was worth in the budget. The cost performance index (CPI) = EV ÷ AC. Below 1 means you spent more than budgeted for the work done.

In the example above, the site team spent 7 weeks of money but finished only the work planned for 6 weeks. Site EV = 75, and total EV = 580 + 120 + 120 + 75 + 45 = 940. CPI = 940 ÷ 967.5 ≈ 0.97. The three methods give different results[^eac]:

| Method | The assumption behind it | Result here | When to use it |
|---|---|---|---|
| AC + a newly estimated ETC | Each remaining item is estimated again | 1,040 | **The default for equipment projects.** There are not many work items, and you can ask the people who do the work |
| BAC ÷ CPI | The rest will run over just like the first part | About 1,029 | The cause of the overspend is still there (hours estimated too low everywhere, prices up everywhere); no time to estimate again and you need a rough number; as a check on the new estimate |
| AC + (BAC − EV) | The overspend happened once, and the rest goes back to the budget | 1,027.5 | You have confirmed a one-time cause that will not happen again |

- **Formulas only look back.** Both formulas are more than 10 too low (over RMB 100,000), because "one more week after full output" has not happened yet. Only a new estimate sees it.
- **Do not use CPI to multiply a one-time overspend.** Suppose at the end of week 8 the EV is 600 and the AC is 615, and the only overspend is the camera. BAC ÷ CPI = 1,025. But the camera is bought only once, so it should be 1,015.
- **Look at CPI block by block.** Materials are more than half of the total, so an overall CPI of 0.97 looks fine. For the site alone it is only 75 ÷ 87.5 ≈ 0.86.
- **If two methods give very different results, find out why**: did the new estimate miss something, or is the cause of the overspend already gone? You must be able to say which.

When an interview or PMP (Project Management Professional) exam question says "at the current efficiency", it wants BAC ÷ CPI.

## The customer says your labor cost per unit is too high: how to break it down {#labor-per-unit}

The usual way in a contract manufacturer's quote:

**Labor per unit = people on the line × cost per person per hour ÷ good units per hour**, where good units per hour = units started per hour × yield.

| | People on the line | Per person per hour | Started per hour | Yield | Good units per hour | Labor per unit |
|---|---|---|---|---|---|---|
| Our quote | 20 | RMB 30 | 100 | 95% | 95 | about RMB 6.32 |
| The quote the customer compares with | 17 | RMB 30 | 100 | 99% | 99 | about RMB 5.15 |

(The numbers are fictional.)

Change one item at a time to see where the gap is. With 17 people instead of 20, it drops to about RMB 5.37, or 0.95 less. Then with 99% yield instead of 95%, it drops to about RMB 5.15, or 0.22 less. Most of the gap is the number of people, so talk about that first: which stations can be combined or automated, and by when.

The customer usually will not give you the competitor's details. In that case, break down your own quote first and explain where each assumption comes from. Then ask the customer which item is far from what they expected.

Before you compare, make sure both sides count the same way. Otherwise the comparison means nothing:

- Does the cost per person per hour include overtime, social insurance and a share of management cost?
- Do the people on the line include repair, material handling and line leaders?
- Are the yield and the units started from the NPI phase, or from stable mass production?
- Is the test time the same? When testing is the bottleneck, it directly decides how many units you can start per hour.

## Ways to cut cost

| Way | Example | Watch out |
|---|---|---|
| Simplify the concept | Feed screws with a vibratory bowl feeder and a linear feeder instead of a robot arm; replace fully automatic NG (no good) sorting with a manual re-check | Needs the customer's agreement; affects UPH and headcount. Bowl feeders suit only small parts such as screws; mid-frames and other cosmetic parts would be scratched |
| Standardize | Use the same screw, air cylinder and sensor models; reuse proven modules | Must be done early in design; changing it late is expensive |
| Purchasing | Volume price negotiation, comparing several suppliers, changing brands (including Chinese-made substitutes for imported parts) | Verify a new brand first; see the [checklist below](#substitute) |
| Less rework | More thorough design reviews, DOE (design of experiments) on key processes early | The cheapest way to cut cost, but the one most often skipped |
| On site | Clear all issues in your own factory before shipping; train the customer to do their own maintenance, so on-site support is shorter | On-site person-days are often the biggest overspend |

### What to verify when you change brands (including Chinese-made substitutes) {#substitute}

"Same specifications, 30% cheaper" is not enough. If the cheap part fails once, the line stop and the trip to the site may cost more than you saved. Before you order, have written results for these items:

- [ ] **Does the contract allow it**: if the customer named the brand, get written agreement first
- [ ] **Specifications compared item by item**: accuracy, load, speed, service life, operating environment. Do not rely only on a cross-reference table of models
- [ ] **It fits and connects**: mounting dimensions, electrical interface, communication protocol, whether the program must change
- [ ] **Tested on the machine**: run it continuously at a real station. For parts that affect accuracy, measure Cpk (process capability index) and GR&R (gauge repeatability & reproducibility) again. For parts that measure, such as cameras and sensors, also check the bias with a reference part (see [quality tools](../reference/quality-tools.md#bias)). The report states the sample size and the running time
- [ ] **Supply and spare parts**: lead time, whether you can buy it in the country of the site, how fast a broken one can be replaced
- [ ] **Safety parts are reviewed separately**: for light curtains, safety relays and door locks, check the certification and safety level first, and have the person responsible for safety sign

First change it on one machine, at a station that is not critical. When it runs stably, roll it out to the other lines.

!!! tip "The PM's view on cost"
    More cost-down is not always better. If the money saved makes FAT (factory acceptance test) one week late and keeps two more people on site, you may lose more than you saved. Every cost-down action must answer: **what is the impact on milestones and quality?**

## Check yourself

1. How do you calculate EAC? When do you use it, and when do you use BAC ÷ CPI?
2. Why is "less rework" the cheapest way to cut cost?
3. On-site costs are over budget. What are the common causes, and what can you do?
4. Purchasing suggests replacing an imported part with a Chinese-made one that is 30% cheaper. Which written results do you need to see first?
5. 24 people on the line, RMB 35 per person per hour, 120 units started per hour, 90% yield. What is the labor cost per unit? With everything else the same, which saves more: only cutting to 20 people, or only raising yield to 96%?

[^eac]: For the assumption behind BAC ÷ CPI (past efficiency continues) and for VAC = BAC − EAC, see the [PMI paper on earned value analysis and forecasting](https://www.pmi.org/learning/library/earned-value-analysis-forecast-outcomes-7898); for when each of the three methods applies, see [4PMTI: Forecasting Projects in Progress With EAC](https://www.4pmti.com/learn/forecasting-projects-in-progress-with-eac-2/). That page uses a new estimate when the original one was simply wrong; "estimate again by default on equipment projects" is this handbook's advice from experience.
