---
source: hardware/heron/exercises.md
source_sha: 6291b981a6a8
---

# Practice with Heron

4 exercises. You use Heron's data to calculate and judge for yourself. They are for people who have read a few Heron documents and want to test themselves.

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

| Exercise | What you practice | Related document |
|---|---|---|
| 1 | Calculate first pass yield, good units per hour and OEE | [Trial build report](trial-report.md) |
| 2 | See what is wrong with a capability table | [Measurement system and process capability report](msa-capability.md) |
| 3 | Plan backward from the delivery date to the latest order date for the batteries | [Project schedule](schedule.md) |
| 4 | Find the mistakes in a badly written weekly report | [Weekly reports](weekly-reports.md) |

All the numbers you need are in the questions. Write down your own answer first, then open the answer and compare. The red boxes marked "For practice, contains errors" are wrong on purpose. Do not copy anything from them.

## Exercise 1: how good was the first trial build really?

The first trial build (PVT1) had an input of 500 units and a net running time of 9.0 hours. The slowest station needs 40 seconds per unit. The production supervisor says: "493 units are accepted. The pass rate is 98.6%, that's pretty good." The targets are a first pass yield of ≥ 97.0% and a good-unit UPH of ≥ 70.

First-pass defects: 6 units at ST3 (close the housing, drive the screws), 27 at ST4 (leak test), 7 at ST5 (functional test), 5 at ST6 (labels and appearance), and 0 at ST1, ST2 and ST7. Defective units are reworked off the line and do not go on to the later stations. After rework, 493 units were accepted and 7 were scrapped.

1. Fill in the input, the number passed and the yield for every station.
2. Calculate the first pass yield (FPY), the good-unit UPH (units per hour that pass the first time) and the OEE (good-unit UPH ÷ theoretical UPH).
3. What is wrong with "the pass rate is 98.6%"?
4. If none of these 27 units had leaked, would the targets be met? What if none of the 500 units had been defective?

??? note "Answer: exercise 1"

    **1. Numbers for each station.** The denominator for ST4 is 494, not 500, because 6 units were already taken out at ST3.

    | Station | Input | First-pass defects | Passed | Yield |
    |---|---|---|---|---|
    | ST1 | 500 | 0 | 500 | 100.0% |
    | ST2 | 500 | 0 | 500 | 100.0% |
    | ST3 | 500 | 6 | 494 | 98.8% |
    | ST4 | 494 | 27 | 467 | 94.5% |
    | ST5 | 467 | 7 | 460 | 98.5% |
    | ST6 | 460 | 5 | 455 | 98.9% |
    | ST7 | 455 | 0 | 455 | 100.0% |

    **2. FPY and UPH both missed their targets**

    - FPY = 455 ÷ 500 = 91.0%. Check: 98.8% × 94.5% × 98.5% × 98.9% = 91.0%.
    - UPH = 455 ÷ 9.0 = 50.6, counting only units that passed the first time. 493 ÷ 9.0 = 54.8 is wrong, because it includes reworked units.
    - OEE: the theoretical speed is 3,600 ÷ 40 = 90 units/h, and 50.6 ÷ 90 = 56.2%.

    **3. The name is wrong.** 493 ÷ 500 = 98.6% is the final yield after rework. It does not show that 45 units were not made right the first time. The target is for first pass yield, so compare it with 91.0%.

    **4. No, in both cases**

    - With none of the 27 leaking: FPY is at most (455 + 27) ÷ 500 = 96.4%, and UPH is at most 482 ÷ 9.0 = 53.6.
    - With zero defects: UPH is still only 500 ÷ 9.0 = 55.6. To meet the target, the line has to make 70 × 9.0 = 630 units, but only 500 were put in.
    - Split it up: 500 ÷ (90 × 9.0) = 61.7%. Multiply by the first pass yield: 61.73% × 91.0% = 56.2%. The largest loss is time, not defects. So also record stops and waiting for material by category.

    For the definitions of the metrics, see [Metrics quick reference](../reference/metrics.md).

## Exercise 2: what is wrong with this capability table?

A colleague measured the seal groove depth on 100 PVT1 lower housings and asks you to sign the table. The specification is 1.95 to 2.05 mm, and Ppk ≥ 1.67 is required. Ppk (initial process capability, also called the process performance index) = (distance from the average to the nearer specification limit) ÷ (3 × standard deviation). If the average is outside the specification, Ppk is negative. Pp looks only at the variation.

!!! danger "For practice, contains errors: the capability table from your colleague"

    | Parts | Average | Standard deviation | Min / max | Out of tolerance | Pp | Ppk |
    |---|---|---|---|---|---|---|
    | 100 | 2.0387 | 0.0334 | 1.992 / 2.097 | 50 | 0.50 | 0.11 |

    Conclusion: The average is 2.0387, still within the specification. The variation is too large, so adjust the molding parameters first. Overall the groove is 0.0387 mm too deep, so correct both cavities back together.

    (For practice, contains errors. End of the table.)

You ask for the raw readings and count the parts in steps of 0.02 mm:

| Groove depth (mm) | Parts |
|---|---|
| 1.98 to less than 2.00 | 9 |
| 2.00 to less than 2.02 | 40 |
| 2.02 to less than 2.04 | 1 |
| 2.04 to less than 2.06 | 2 |
| 2.06 to less than 2.08 | 41 |
| 2.08 to less than 2.10 | 7 |

The lower housing mold makes two parts per shot, one in each of its two cavities. Then you separate the readings by cavity:

| Cavity | Parts | Average | Standard deviation | Min / max |
|---|---|---|---|---|
| Cavity 1 | 50 | 2.0063 | 0.0067 | 1.992 / 2.021 |
| Cavity 2 | 50 | 2.0711 | 0.0085 | 2.054 / 2.097 |

1. Look only at the table with the parts per step. What do you see?
2. Calculate the Ppk of each cavity.
3. What is wrong with each of your colleague's three conclusions? What happens if you follow the third one?
4. What else is missing from this table that makes you unwilling to sign?

??? note "Answer: exercise 2"

    **1. There are two groups, with almost nothing in between.** First ask whether the parts come from two places: two cavities, two machines, two shifts or two batches of material.

    **2. Calculated by cavity**

    - Cavity 1: (2.05 - 2.0063) ÷ (3 × 0.0067) = 2.17; with unrounded numbers it is 2.16. It passes.
    - Cavity 2: (2.05 - 2.0711) ÷ (3 × 0.0085) = -0.83. All 50 parts are out of tolerance.

    **3. All three are wrong**

    - "The average is still within the specification": no single part looks like this. The average of the mix means nothing.
    - "The variation is too large": the variation within each cavity is very small. The 0.0334 comes mainly from the distance between the centers of the two cavities, 2.0711 - 2.0063 = 0.0648 mm.
    - "Correct both cavities together": only cavity 2 is off. If you subtract 2.0387 - 2.00 = 0.0387 from both, the average of cavity 1 becomes 2.0063 - 0.0387 = 1.9676, and its Ppk falls from 2.17 to 0.88. Cavity 2 becomes 2.0711 - 0.0387 = 2.0324, with a Ppk of only 0.69. You broke the good one, and you did not fix the bad one either.

    **4. The gauge, the date and the cavity number are missing.** If the gauge is not accurate, you cannot trust any number after it. The error of Heron's original caliper took up 41.2% of the tolerance, which is not acceptable. These 100 parts were measured only after we changed to the dedicated fixture (8.8%).

    The right thing to do: do not sign. Split the table into one row per cavity, quarantine the cavity 2 lower housings first, and then check the insert in the mold.

## Exercise 3: what is the latest day to order the batteries?

Customer B wants the first delivery of 1,500 units on 2026-07-31 (Friday). This date cannot move. The buyer asks you: what is the latest day to order the batteries for the first mass production order?

- 600 units are put in during week 1 and 1,000 in week 2. Assume 1% scrap.
- Every week starts on Monday. In week 2, production is finished on Thursday, and Friday is for inspection and shipping.
- Material must arrive 3 working days before production starts. For example, if production starts on Monday, the material must arrive on Wednesday of the week before.
- The battery lead time is 8 weeks, which is 56 calendar days. There are no holidays in July.

1. What is the latest day to start mass production?
2. What is the latest day for the batteries to arrive, and to order them? How many must the first order include at least?
3. What happens if you simply subtract 8 weeks from the delivery date?
4. Design verification exit (G3) is on 2026-05-22. Compare it with the order date you calculated. What does that mean?

??? note "Answer: exercise 3"

    **1. July 20 (Monday) at the latest.** One week only: 600 × 99% = 594 units, not enough. Two weeks: (600 + 1,000) × 99% = 1,584 units, which is 1,584 - 1,500 = 84 extra.

    **2. Arrive on July 15, order on May 20, at least 1,600 batteries**

    - 3 working days before July 20 is July 15 (Wednesday).
    - July 15 - 56 days = **May 20 (Wednesday)**, which is 2026-05-20.
    - The quantity follows the input: 600 + 1,000 = 1,600 batteries. If you buy only 1,500, you run out of material first.
    - The material for week 3 must be ordered as well: production starts on August 3, arrival July 29, order June 3.

    **3. You would be 16 days too late.** July 31 - 56 days = June 5. The batteries would arrive on the delivery day, and not one unit would have been made.

    **4. You must buy before design verification has passed.** May 20 is 2 days before May 22. If you order only after G3 has passed, you miss the first delivery. If the design changes again, these batteries may be scrapped, so ask the project sponsor to approve the order first.

    May 20 is the latest day, with no room for a single mistake. If the batteries are 2 days late, they arrive only on July 17 (Friday). That leaves 1 working day before production starts, not 3. Heron actually ordered on May 13 and so kept 7 more days. For the general method, see [Build a project schedule](../../core/how-to/build-schedule.md).

## Exercise 4: find 5 problems in this weekly report

Today is 2026-06-12 (Friday). A colleague wrote the weekly report for you, and it is about to go to the project sponsor and Customer B's representative. These are the facts you have:

- PVT1: input 500 units, 455 passed the first time, 493 accepted after rework, net running time 9.0 hours. Targets: FPY ≥ 97.0%, good-unit UPH ≥ 70.
- 27 units leaked. Only 10 have been taken apart today. All 10 are from cavity 2, with a groove depth out of tolerance. The other 17 have not been taken apart yet.
- ECN-003, the engineering change that replaces the insert, is not approved yet. First-article inspection measured only cavity 1.
- The baseline for G4 from the start of the project is June 19. The forecast is now June 26. There is no buffer before mass production, and only one rerun is left, on June 24.
- Colors: Green, we are following the plan. Yellow, something will be late, but there are actions with dates, and we can keep the delivery date. Red, a gate target was missed, and the actions are not yet proven to work.

!!! danger "For practice, contains errors: this is not a real Heron weekly report"

    **1. Overall status: 🟢 Green**

    PVT1 is mostly done and all work is moving forward in good order. The first delivery on July 31 is not affected.

    **2. Milestones**

    | Milestone | Baseline | Forecast or actual | Difference |
    |---|---|---|---|
    | PVT1 trial build, 500 units | 2026-06-03 | 2026-06-10 | +7 days |
    | PVT rerun, 300 units | 2026-06-17 | 2026-06-24 | +7 days |
    | PVT exit G4 | 2026-06-26 | 2026-06-26 | 0 days |
    | Mass production start G5 | 2026-07-13 | 2026-07-20 | +7 days |

    **3. Key metrics**

    | Metric | Target | This week | Judgment |
    |---|---|---|---|
    | FPY | ≥ 97.0% | 98.6% | Met |
    | Good-unit UPH | ≥ 70 | 50.6 | Not met |

    **4. Main issues**

    | Issue | Cause and action | Owner | Date |
    |---|---|---|---|
    | 27 leaking units | On all 27, the groove depth of cavity 2 is out of tolerance; review ECN-003 on June 15 | Quality engineer | June 19 |
    | First-article inspection measured only cavity 1 | Strengthen first-article management and keep monitoring | People concerned | As soon as possible |

    (For practice, contains errors. End of the weekly report.)

Find the 5 problems. For each one, write what is wrong and how to correct it.

??? note "Answer: exercise 4"

    | Problem | What is wrong | How to correct it |
    |---|---|---|
    | 1. Color | The gate targets were missed, and the action is neither approved nor verified. Only one rerun is left, so you cannot write "not affected" | 🔴 Red. "We do not change the first delivery on July 31 today, but it is at risk if the rerun misses the targets again" |
    | 2. Baseline of G4 | The baseline was replaced with the forecast date. The difference became 0, so nobody can ever see that it was late | Put the baseline back to 2026-06-19; the difference is +7 days |
    | 3. FPY | 493 ÷ 500 = 98.6% is the final yield, not the first pass yield | 455 ÷ 500 = 91.0%, not met |
    | 4. Cause of the leaks | Only 10 units have been taken apart. You cannot draw a conclusion for the other 17 | "10 units taken apart, all from cavity 2. We do not know the cause for the other 17 yet" |
    | 5. Action for the first articles | Nobody can check whether "strengthen" and "keep monitoring" were done, and there is no specific person or date | "Measure every cavity at first article; quality engineer; released by June 19" (any named owner and firm date is right) |

    UPH 50.6 looks suspicious, but it is correct: 455 ÷ 9.0 gives exactly this number.

    Three days later the other 17 units had been taken apart, and 5 of them had a fiber trapped under the sealing ring, which has nothing to do with the groove depth. If we had worked from "all 27 are groove depth", nobody would have dealt with the fibers.

When you are done, take your own latest weekly report and check it for these 5 problems.
