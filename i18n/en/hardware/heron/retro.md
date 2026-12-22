---
source: hardware/heron/retro.md
source_sha: 829c6339b075
---

# Heron lessons learned review

This review answers: how much of what we promised was delivered, where the lost week was lost, and which documents the next project must change. The readers are the project sponsor, the project team and the next project manager.

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

| Item | Details |
|---|---|
| Version and date | 1.0, 2026-09-04. Mass production numbers up to 2026-08-28 |
| Prepared by | Project manager. The engineers, the buyer and the production supervisor took part and have no objection to the facts |
| Approved by | Project sponsor, agreed on 2026-09-04 |
| Distribution | Manufacturer H only. It contains cost figures, so it does not go to Customer B or to suppliers |

## 1. Conclusions

The first delivery of 1,500 units was made on time on 2026-07-31. Total unit cost is RMB 35.10 and the one-time investment is RMB 418,300, both within target. The handover to mass production was 7 days late. All 7 days were lost in May: the screw bosses cracked at low temperature, and we needed a mold modification and a retest.

Three problems cost us the most: cracked screw bosses, the seal groove in cavity 2 of the lower housing made too deep, and adhesive pads coming off at low temperature. They have one thing in common: **the warning was already in our own documents at the time, but it never became a task with an owner and a date.**

## 2. Targets and results

| Item | Target ([project charter](charter.md)) | Actual | Judgment |
|---|---|---|---|
| First delivery | 2026-07-31, 1,500 units | 2026-07-31, 1,500 units | Met |
| Handover to mass production G6 | 2026-08-21 | 2026-08-28 | **7 days late** |
| Total unit cost | ≤ RMB 36.00 | RMB 35.10 | Met |
| Of which material | ≤ RMB 29.00 | RMB 28.94 | Met, only RMB 0.06 left |
| One-time investment | ≤ RMB 429,000 | RMB 418,300 | Met, RMB 10,700 left |
| Trial build first pass yield | ≥ 97.0% | PVT1 91.0%, PVT2 97.7% | Met only in the second build |
| First pass yield before handover | ≥ 98.0% for 3 weeks in a row | 98.0%, 98.3%, 98.4% | Met |
| Good-unit UPH before handover | ≥ 70 for 2 weeks in a row | 70.4, 71.3 | Met |

First pass yield is the share of units that pass the first time, with no rework. Good-unit UPH is the number of units per hour that pass the first time.

The one-time investment is RMB 28,300 more than the budget subtotal of RMB 390,000. This used 72.6% of the contingency reserve:

| Cause | Amount (RMB) | Calculation |
|---|---|---|
| Groove depth of cavity 2 | 12,700 | Insert replacement 9,500 + dedicated fixture 3,200 |
| Cracked screw bosses | 11,000 | Mold modification 4,500 + retest 6,500 |
| Thicker sealing ring | 2,800 | Mold modification |
| Low-temperature adhesive pad | 1,800 | Verification |

Sending new adhesive pads cost RMB 4,116, booked separately as quality cost.

## 3. The lost week

Design verification (DVT) was planned to pass its gate on May 15, with no time before it for a retest. On May 6 we found the cracks. On May 8 the mold modification was approved (ECN-002, see the [change records](ecn.md)). On May 14 the new parts arrived, on May 21 the retest was finished, and on May 22 DVT passed its gate. When we found the problem, the planned gate date was only 9 days away. It actually took 16 days: 16 - 9 = 7 days.

The first delivery was not late, because we had kept 7 days of buffer before the start of mass production. They were all used at once. In June the first trial build (PVT1) missed its targets as well. The rerun window of 10 working days in the schedule and 300 extra sets of material caught this, and the 10 days were used up too. Without this material, we would have had to wait for the mass production material that arrived on July 8. The second trial build (PVT2) would have slipped from June 24 to July 13, 19 days later, and we would have missed the first delivery.

**We delivered on time, without a single day of buffer left.**

## 4. Three things we did not stop

### 4.1 Screw bosses: raised, not changed, and later they cracked

- **The signal at the time:** the [DFM report](dfm.md) of January 23 said that the root of the boss was thin and might crack at low temperature (DFM-02). The customer was worried that thicker bosses would cause sink marks, and decided not to change them for now and to verify them in DVT.
- **What we missed:** we did not tell the customer how many days we would lose and how much it would cost if the warning came true, and we prepared no fallback. The first shots from the mold were ready on April 10, but nobody froze a few and did a drop test. The cracks were found only on May 6, 26 days later.
- **Next time:** for every "not changed for now", write down what it would cost, which batch of parts can verify it first, and what we prepare now.

### 4.2 Cavity 2: too deep, and three checks did not stop it

PVT1 had 27 leaking units. On 22 of them, the seal groove of lower housing cavity 2 was made too deep, see the [leak FACA](faca-leak.md).

| Check | How it was missed | The signal at the time |
|---|---|---|
| First shots from the mold, April 10 | Only cavity 1 was measured at first article, and the parts were signed off as good | The project charter says "lower housing 1 mold with 2 cavities" |
| Gauge | The caliper's error takes up 41.2% of the tolerance; it was checked for the first time only on June 12 | The project charter requires ≤ 10%, but the schedule had no task for it |
| DVT, April 22 | All 100 lower housings were from cavity 1, and nobody asked | The [DVT report](dvt-report.md) itself says "cavity 1" |

- **What we missed:** nobody ever decided that "cavity 2 does not need to be measured". Everybody assumed that the two cavities were the same.
- **Next time:** use the first shots from the mold to do the GR&R of the gauge first (a study of the gauge error). Sign off the dimensions of the first shots only after the gauge passes, and measure every cavity. Every gate condition must have a task in the schedule.

### 4.3 Adhesive pads: we wrote "Customer B installs it", so nobody checked whether they would hold

- **The signal at the time:** the product must work at -25 °C, and the adhesive pad was a room-temperature type. On April 22 the edges of the nameplate label had already lifted at low temperature (MIL-008, see the [issue list](mil.md)). Nobody asked what else was stuck on.
- **Result:** on August 3 Customer B reported that it had installed 200 units as a trial, and 3 came off at -20 °C. With the new pads, each unit costs RMB 0.14 more, which is 0.14 × 120,000 = RMB 16,800 a year. The customer also had to replace the pads on 4,900 units before installation.
- **Next time:** for every step that the project charter gives to "someone else", answer: does it use our material? Who verifies it, and on which day do we get the result? More testing alone is not enough: with 3 ÷ 200 = 1.5% coming off, testing 15 units gives only a 1 - 0.985^15 = 20% chance of seeing it.

## 5. What we did right, and will do again

- **Test first, and prepare a fallback at the same time.** DFM-01 calculated that the sealing ring was not compressed enough. We tested the original design first, made thicker sample rings at the same time, and wrote in advance "if 1 unit leaks, we change it". EVT had 5/30 leaks, and tooling did not start one day late. This is exactly the step that was missing for the screw bosses.
- **Plan the rerun window from the start, and do not cut it, however short time gets.** Write three things together: the window, the material for it, and who may use it.
- **Report bad news in the same week.** Cracks on May 6; on May 8 the [weekly report](weekly-reports.md) said that we would be 7 days late. Red on June 12; on June 15 the mold modification was approved.

## 6. What was luck, and what is still not proven

- **It was luck that the adhesive pad problem was found before installation.** The customer did the trial installation on its own. We had not pointed out the risk.
- **It was also luck that cavity 2 was found in PVT1.** All 50 sampled parts were out of tolerance, but only 22 ÷ 250 = 8.8% leaked in the test. If the groove had been a little less deep, perhaps no unit would have leaked.
- **Cavity 2 lower housings were never tested for IP65, vibration or low-temperature drop.** The PPAP (the package the customer approves before mass production) reasons from the matching dimensions of the two cavities. Only 15 units with the thicker screw bosses went through the low-temperature drop test. 0 cracks only means, with 95% confidence, that the crack rate is no higher than 18.1%.
- **Risk R9 in the project charter was never settled.** We have no written agreement on who pays when the customer changes the design after tooling. It did not come up this time, so it cost nothing.

## 7. Action items

Do items 1, 2 and 3 first.

| No. | Action | Document to change | How we know that it was changed | Owner | Due |
|---|---|---|---|---|---|
| **1** | Add four fields for comments marked "not changed for now": how many days late, how much it costs, which batch can verify it first, what we prepare now | DFM report template | Filled in again for DFM-02; an outsider understands the cost | Mechanical engineer | 2026-09-11 |
| **2** | Add fixed tasks: GR&R with the first shots, rerun window, material for the rerun. Write a task number for every gate condition | Project schedule template | Checked against the Heron gate conditions line by line; no empty field | Project manager | 2026-09-11 |
| **3** | Add two fields for "someone else does it": does it use our material; who verifies it and on which day we get the result | Project charter template | Filled in again with Heron; it leads to the adhesive pad | Project manager | 2026-09-11 |
| 4 | Must be answered before an issue is closed: where else do we use the same material or method? | Issue list template | This field is filled in when MIL-024 is closed | Quality engineer | 2026-09-11 |
| 5 | Add a column "temperature range in which the part can be used" | BOM template and Heron BOM | For all 11 part numbers, the value can be found in a specification | Buyer | 2026-09-18 |
| 6 | Check by sampling whether the rules changed in June are still followed | [Control plan](control-plan.md), changed if something is missing | For any two days picked at random, the numbers for both cavities are there | Quality engineer | 2026-09-18 |
| 7 | Add "adhesive pad bonding at low temperature" | [DFMEA](dfmea.md), new Rev C | Rev C has this entry and names ECN-004 | Mechanical engineer | 2026-09-18 |
| 8 | Decide whether cavity 2 lower housings still need the IP65, vibration and low-temperature drop tests | Appendix to the DVT report | There is a result, or a "will not do" signed by the sponsor | Quality engineer | 2026-09-30 |

On 2026-09-30 the project manager looks at the evidence for each item and reports to the project sponsor. An item without evidence counts as not done.

## How to read this document

- **First ask "could we have seen it at the time?"** If you cannot name a signal, write only how to see it earlier next time.
- **"Nobody decided" is more common than "we decided wrongly".** Follow the root cause until you find the table in which a field was missing, see [Root-cause thinking](../../core/explanation/root-cause-thinking.md).
- **Write action items so that they can be checked.** Nobody can check "strengthen first-article management", see [Why issues never seem to close](../../core/explanation/closed-loop.md).
- For how to run a review, see the tutorial [Close-out and review](../tutorial/07-closeout.md).
