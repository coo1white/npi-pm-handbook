---
source: hardware/how-to/plan-spare-parts.md
source_sha: 861626fbd7c1
---

# Decide how many spare parts and wear parts to stock

With too few spare parts, one broken part stops a line. With too many, money sits on the shelf. This page shows how to decide **what to stock and how many**.

**Result**: a spare parts list where every line can say why it is this number. The customer signs for it, and someone on site looks after it.

First separate two kinds of parts. They are calculated in different ways:

| What to compare | Wear parts | Critical spare parts |
|---|---|---|
| Examples | Screwdriver bits, dispensing needles, suction nozzles | Sensors, servo motors, cameras |
| How they fail | Replaced at the end of their life; you **can calculate it** | At random; you **can only calculate a probability** |
| How to set the quantity | Usage × lead time, see [step 2](#wear) | Poisson distribution, see [step 3](#poisson) |

## 1. Grade first: what happens if it breaks, and how soon can you buy one { #grade }

Go through the electrical and mechanical BOM (bill of materials) line by line and ask two questions:

| What happens if it breaks | Can get one on site within 1 day | Cannot |
|---|---|---|
| **The whole line stops**, or a safety device fails | Stock 1 | **A: must stock; calculate the quantity in step 3** |
| The line slows down, or there is a workaround | None; write down where to buy it | B: stock 1 |
| No effect on production | None | None; write down the model and lead time |

- **Count the lead time from the order to the part in your hands on site**: supplier lead time + international shipping + customs. If you write only the days the supplier gives, you are short.
- **Look for single points**: if there is only one on the whole line and no way around it (for example the AOI (automated optical inspection) camera), treat it as A first.
- **Look at custom-made parts separately**: you cannot buy them on the market, so hand over the drawings and the name of the workshop too.

## 2. Wear parts: calculate usage from the life { #wear }

> Actions per day for each one = parts per day × actions per part ÷ how many share the work
>
> Usage per day = number in use × actions per day for each one ÷ life in actions
>
> Reorder point = usage per day × lead time in days × 1.2 (margin, a rule of thumb)

Order when the stock (including what is ordered but not yet here) falls to the reorder point. Do not wait until it is used up.

**Worked example**: the first 4 lines of the Falcon project (the fictional project in the [tutorial](../tutorial/index.md)). Each line makes 600 parts/h × 20 h = 12,000 parts a day, at full output every day. New parts take 14 days to reach the site. The screw station has two bits. We assume 2 screws per part, 1 for each bit, so each bit drives 12,000 × 2 ÷ 2 = 12,000 screws a day. A bit must be changed at 20,000 screws, the same limit as in [tutorial step 5](../tutorial/05-trial-run.md); the other numbers are examples.

| Part | In use | Life | Usage per day | Usage in 14 days | Reorder point |
|---|---|---|---|---|---|
| Screwdriver bit | 4 lines × 2 = 8 | 20,000 screws | 8 × 12,000 ÷ 20,000 = 4.8 | 67.2 | 67.2 × 1.2, rounded up to **81** |
| Dispensing needle | 4 lines × 1 = 4 | 8,000 parts | 4 × 12,000 ÷ 8,000 = 6 | 84 | 84 × 1.2, rounded up to **101** |

The first time, stock "reorder point + one refill". For example, if you refill bits every two weeks, 68 at a time, there must be 81 + 68 = 149 on the shelf when the line starts.

**Count actions, not parts.** If the same two bits must drive 4 screws per part, each bit does 24,000 a day, and the usage doubles to 9.6 bits a day.

**Use a life that has been proven on site, not the one in the catalog.** Say the catalog gives 50,000 screws and you stock for that, but on site the bits have to be changed at 20,000. Your stock then lasts only 40% of the time you planned.

## 3. Critical spare parts: how many may fail during the lead time { #poisson }

> m = number in use × running hours per day × lead time in days ÷ MTBF

m is the **average** number of failures during the lead time. MTBF is the mean time between failures.

The average is not enough, because failures come in clusters. If failures are random and the failure rate does not change, the number of failures during the lead time follows a Poisson distribution[^poisson].

**Think about the stock S like this**: one part fails. You use 1 spare at once and order a new one the same day. The other S − 1 must last until the new one arrives. So:

> Probability that the stock is enough = probability of no more than S − 1 further failures during the lead time
>
> Excel: `=POISSON.DIST(S-1, m, TRUE)`[^excel]

For class A parts the target is often 95%, or 99% where a line stop costs a lot (both are rules of thumb).

Before you compare numbers with someone else, ask how they count. Some sources use "no more than S failures"[^conv]. That leaves out the part that has just failed, so for the same 95% you would stock 1 too few.

**Worked example**: the same 4 lines, 20 h a day. The number in use and the MTBF are example values; the lead times already include shipping and customs.

| Part | In use | MTBF | Lead time | m |
|---|---|---|---|---|
| Sensor (one model) | 4 × 30 = 120 | 100,000 h | 28 days | 120 × 20 × 28 ÷ 100,000 = 0.67 |
| Servo motor (one model) | 4 × 6 = 24 | 50,000 h | 42 days | 24 × 20 × 42 ÷ 50,000 = 0.40 |

| Stock | Enough sensors | Enough servo motors |
|---|---|---|
| 1 | 51% | 67% |
| 2 | 85% | 94% |
| **3** | **97%** | **99%** |
| 4 | 99.5% | 99.9% |

For a target of 95%, stock **3** of each.

With 2 servo motors you get 94%, only just short. Is one more motor worth the money? It is easier to discuss as "how often will we have none?" The 24 motors have about 3.5 failures a year. With 1 in stock, you are caught without one about once a year; with 2, once in four or five years; with 3, once in more than thirty years. Compare the cost of a line stop of several weeks with the price of 1 motor.

### Three things worth remembering

- **When the lead time changes, calculate again.** With a servo lead time of 4 weeks, 2 in stock give 97%. When it goes to 6 weeks (this really happened on the Falcon line), the same 2 give only 94%, and you need 3.
- **One model for all lines, stocked together, saves a lot.** For 24 servo motors of one model, 3 in stock are enough. If each of the 4 lines keeps its own, each one needs 2 to pass 95%, which makes 8.
- **MTBF is not a lifetime.** An MTBF of 100,000 h does not mean "it runs for 11 years without a break". With 120 of them running 20 h a day, one fails every 42 days on average.

### When you cannot use this method

- **Crashes, water, wrong installation**: these are not random failures, and you cannot calculate a probability. For parts that are easily hit (such as dispensing valves or camera brackets), stock at least 1.
- **Parts that wear out**: the longer they run, the more easily they fail. Use step 2.
- **The first few weeks after installation**: early failures are common, and the failure rate is not constant. For parts that fail in the first weeks, check assembly and selection first. Do not calculate MTBF from them.
- **An MTBF with nothing behind it**: suppliers usually give a number for ideal conditions. Correct it with your own repair records: total running hours ÷ number of failures. Without records, start with the supplier's number, mark it "not verified" on the list, and look again after half a year. An MTBF from only one or two failures is very inaccurate, so do not cut the stock because of it.

## 4. Write the list and give it an owner { #handover }

One row for each part, ten columns: part number and model, station, class, in use, life or MTBF, lead time (to site), latest order date, reorder point or stock, on hand, who orders.

**Latest order date = line start − lead time (to site).** For the servo motors, with a lead time of 42 days, order at least 42 days before the line starts, or the shelf will be empty on that day. If the date has already passed, say so the same day, and agree on what to do if one fails before the parts arrive.

- [ ] Every line can show how the quantity was calculated
- [ ] The customer has reviewed the list, agreed to it and signed it, with name and date
- [ ] The contract says who replaces the spare parts used during the warranty, and who pays
- [ ] Check parts when they arrive: model and version match; if you can try the part on the machine, do it
- [ ] For parts that need parameters (servo drives, cameras, PLCs), the program and parameter backup is kept with them, and people know how to load it
- [ ] Parts with a shelf life (glue, seals) carry the date; first in, first out
- [ ] The suggested stock is also in section 5 of the [mass-production risk report template](../../core/reference/templates/risk-report.md)

**When to calculate again**: the lead time changed; a line was added; the part at the same position failed 2 or more times in a month (find the cause first, then talk about more stock). Count by position, not by model: with the 120 sensors above, there is a chance of about 16% that 2 or more fail in a month even when nothing is wrong.

## Common traps

- **"One of each"**: it looks complete, but there are too few of the parts that really stop the line, and a pile of parts that do not matter.
- **The spare part is there, but nobody can change it**: it is on the shelf, nobody on the night shift knows how, and the line stops anyway. Put part changes into the [skill matrix](../../core/reference/templates/skill-matrix.md). Every shift needs someone who can do them alone.
- **Taking a part from this line to save that one**: fine in an emergency, but order a new one the same day. Otherwise neither line has a spare.

## Check yourself

1. Why are the quantities of wear parts and critical spare parts calculated in different ways?
2. 24 servo motors, 20 h a day, lead time 42 days, MTBF 50,000 h: how many fail on average during the lead time? With 2 in stock, what is the probability that it is enough?
3. 120 sensors with an MTBF of 100,000 h run 20 h a day. About how often does one fail?

??? note "Answers"
    1. Wear parts are changed at the end of their life, so usage × lead time gives the number. Critical parts fail at random, so you can only calculate the probability that the stock is enough, with the Poisson distribution.
    2. m = 24 × 20 × 42 ÷ 50,000 = 0.40 motors. With 2 in stock, the probability that it is enough is about 94%.
    3. 100,000 ÷ (120 × 20) ≈ 42 days for one failure.

## Next step

In the electrical and mechanical BOM, find the parts that stop the line and that you cannot get on site within one day. Calculate those first.

- Put the quantities in section 5 of the [mass-production risk report template](../../core/reference/templates/risk-report.md)

[^poisson]: NIST Engineering Statistics Handbook, [section 8.1.7.1](https://itl.nist.gov/div898/handbook/apr/section1/apr171.htm): with a constant failure rate λ, the number of failures up to time T follows a Poisson distribution with mean λT, and MTBF = 1/λ. This model only fits the flat middle part of the "bathtub curve". The m on this page is the λT of all the parts in use together.
[^excel]: With `TRUE` as the third argument you get the cumulative probability of 0 to x events, x included; see Microsoft's page on the [POISSON.DIST function](https://support.microsoft.com/en-US/excel/functions/poisson-dist-function).
[^conv]: For example, the formula in [Spare Parts Math](https://mathscinotes.com/2012/02/spare-parts-math) adds up from 0 to S.
