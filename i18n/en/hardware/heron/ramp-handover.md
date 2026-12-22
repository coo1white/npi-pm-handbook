---
source: hardware/heron/ramp-handover.md
source_sha: bb256f8d99fa
---

# Heron ramp-up and handover report

This report answers: can the line be handed over to production, what is not finished yet, and who to call later. It is for the production supervisor and the project team.

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

Version 1.0, 2026-08-28, handover to mass production (G6), week 34 (W34). Prepared by the project manager, signed for by the production supervisor. For use inside Manufacturer H only; the groove depth control charts are sent to Customer B separately.

## 1. Conclusions

**All seven handover conditions are met. We recommend handing over today. From 2026-08-31 the production supervisor is responsible.**

- **The capacity margin is thin.** At the speed of W34, 71.3 × 165 h gives about 11,765 units a month. The peak month needs 11,500, so there is only 2.3% to spare. Stock is 140 units, less than half a day of demand.
- **We have been on target only for a short time.** Good units per hour (UPH) was above 70 only in the last two weeks, and W33 was only 14 units above the target (2,359 good units in 33.5 h; the target is 70 × 33.5 = 2,345).

### 1.1 Not finished yet

| # | What is not finished | When it counts as done | Owner | Date |
|---|---|---|---|---|
| 1 | MIL-024, dents on the color box | Root cause written down, and two batches in a row without dents | Buyer | 2026-09-11 |
| 2 | First replacement of the leak-test gasket | 1 more set is bought first; production replaces it themselves, and the check afterwards passes | Production supervisor | 2026-09-18 |
| 3 | We have not asked for the lead times of spare parts | "Minimum stock" set again | Buyer | 2026-09-11 |
| 4 | The control limits for the groove depth are still based on the trial build | Reviewed again once each cavity has 25 subgroups | Quality engineer | 2026-09-11 |
| 5 | The weekly limits for five defect types are too loose | Set again with mass production data | Process engineer | 2026-09-18 |
| 6 | No maintenance plan for the housing molds | We have the written plan | Buyer | 2026-09-18 |
| 7 | How to repair the ST5 test fixture is not written down | Common faults and their repair written down | Electronics engineer | 2026-09-18 |
| 8 | Cavity 2 lower housings were never tested for IP65, vibration or low-temperature drop | Decision made whether to add the tests | Quality engineer | Due date to be set at the lessons learned review on September 4 |
| 9 | The design FMEA does not include the change of adhesive pad | New revision issued | Mechanical engineer | Due date to be set at the lessons learned review on September 4 |

### 1.2 What we keep watching

| What to watch | When to act | Owner |
|---|---|---|
| Trapped fibers, source not known | Above 0.50% in one week: look for the source | Process engineer |
| "Other" defects, listed separately by cause | The same cause reaches 3 units in a week: give it its own code | Process engineer |
| Ring not fully seated, sensing distance too short | Three-week total reaches 2.0/1,000: change the priority back to "high" | Process engineer |
| New adhesive pads coming off at low temperature | The customer reports 1 unit: stop shipping the same batch and reopen MIL-023 | Process engineer |
| Battery stock, only one supplier | Less than 2 weeks: chase the supplier the same day | Buyer |

## 2. Six weeks of ramp-up

### 2.1 Output and speed

| Week | Input | First-pass defects | FPY | Scrap | Good-unit UPH | OEE |
|---|---|---|---|---|---|---|
| W29 | 600 | 23 | 96.2% | 6 | 48.1 | 53.4% |
| W30 | 1,000 | 31 | 96.9% | 9 | 55.4 | 61.5% |
| W31 | 1,500 | 39 | 97.4% | 11 | 60.9 | 67.6% |
| W32 | 2,000 | 40 | **98.0%** | 12 | 67.6 | 75.1% |
| W33 | 2,400 | 41 | **98.3%** | 11 | **70.4** | 78.2% |
| W34 | 2,500 | 40 | **98.4%** | 11 | **71.3** | 79.2% |
| Total | 10,000 | 214 | 97.9% | 60 | 65.0 | 72.2% |

- First pass yield (FPY) = passed the first time ÷ input. W34: 2,460 ÷ 2,500 = 98.4%. Good-unit UPH = passed the first time ÷ net running time: 2,460 ÷ 34.5 h = 71.3.
- Overall equipment effectiveness (OEE) = good-unit UPH ÷ 90. 90 is the theoretical speed of the bottleneck, ST3.
- Final yield = 9,940 ÷ 10,000 = 99.4%.

### 2.2 Groove depth

From W32 to W34 we sampled 75 parts from each cavity. 0 were out of tolerance, and the control charts show no out-of-control point. Ppk is 1.94 and 1.95, against a requirement of ≥ 1.67.

### 2.3 Causes of the defects

| Cause (units) | W29 | W30 | W31 | W32 | W33 | W34 |
|---|---|---|---|---|---|---|
| Scratch | 4 | 6 | 8 | 8 | 8 | 8 |
| Stripped screw | 4 | 5 | 7 | 7 | 7 | 7 |
| Trapped fiber | 3 | 5 | 6 | 7 | 7 | 6 |
| Low sound level | 3 | 4 | 5 | 5 | 5 | 5 |
| Sealing ring not fully seated | 2 | 3 | 4 | 4 | 4 | 4 |
| Sensing distance too short | 3 | 3 | 4 | 4 | 4 | 4 |
| Label missing | 2 | 0 | 0 | 0 | 0 | 0 |
| Other | 2 | 5 | 5 | 5 | 6 | 6 |
| **Per 1,000 units** | 38.3 | 31.0 | 26.0 | 20.0 | 17.1 | 16.0 |

- In the last three weeks, 6,900 units were put in and 121 were defective. The first three causes add up to 65 units, or 54%. We work on scratches and stripped screws first.
- Trapped fibers over six weeks: 34 ÷ 10,000 = 0.34%. The weekly rate fell from 0.50% to 0.24%.
- The 5 "high" entries in the [process FMEA (PFMEA)](pfmea.md) have been scored again, and 2 of them went down to "medium". With the new entry, adhesive pads coming off, there are still 4 "high" entries. No check is reduced.

## 3. Handover conditions, one by one

The conditions come from section 8 of the [project charter](charter.md).

| Condition | Actual | Judgment |
|---|---|---|
| FPY ≥ 98.0% for 3 weeks in a row | 98.0%, 98.3%, 98.4% | Met |
| Good-unit UPH ≥ 70 for 2 weeks in a row | 70.4, 71.3 | Met |
| All class A issues closed | All 6 closed | Met |
| Other open issues have an owner and a date | Only MIL-024 is left | Met |
| First delivery of 1,500 units on 2026-07-31 | On time | Met |
| Control plan, work instructions (SOPs) and spare parts handed over | Handed over, counted today | Met |
| Production supervisor signs | See section 9 | Met |

One more defect in W32 (97.95% before rounding), or about 12 more minutes of stops in W33, and we would have missed the targets. G6 is 7 days later than the baseline. The 7 days come from DVT exit.

## 4. Shipments and stock

| Date | Total into stock | Shipped that day | Total shipped | Stock after shipping |
|---|---|---|---|---|
| 2026-07-31 | 1,585 | 1,500 | 1,500 | 85 |
| 2026-08-14 | 5,062 | 3,400 | 4,900 | 162 |
| 2026-08-28 | 9,940 | 4,900 | 9,800 | **140** |

The first 4,900 units had old adhesive pads. Customer B replied today that all have been replaced, see ECN-004 in the [change records](ecn.md).

## 5. Main risks

| Risk | Likelihood × impact (1 to 5) | Prevention | If it happens |
|---|---|---|---|
| Thin capacity, little stock | 3 × 5 = 15, **high** (15 or more) | Every week, work on the type of stop that takes the most time | Work overtime the same day; if we cannot catch up, tell Customer B |
| Only one battery supplier, lead time 8 weeks | 3 × 4 = 12 | Keep 2 weeks of stock | Use the local warehouse, change the production plan |
| Only 1 mold for each housing | 2 × 5 = 10 | Maintenance on schedule | Run the cavity that still works, repair urgently |
| Only 1 test fixture | 2 × 5 = 10 | Check every shift, keep spare probes | Stop the line; test again only after the check passes |

**How MIL-024 is handed over:** the buyer finds the root cause. Until it is closed, every box is looked at before packing. If it cannot be closed on 2026-09-11, tell the project sponsor the same day. For the others, see the [issue list](mil.md).

**Two rules to keep:** do not replace the barcode scan at ST7 with a visual check. When adhesive pads arrive, look at the carton label first, because the old and the new pads look alike.

## 6. Spare parts and wear parts

| Name | When to replace | Stock | Minimum stock |
|---|---|---|---|
| ST4 gasket | 20,000 cycles | 2 sets | 2 sets |
| ST3 screwdriver bit | When the routine check finds wear | 5 | 3 |
| ST1 emitter needles (they make the ionized air) | Routine check every shift | 1 set | 1 set |
| ST5 probes (the contacts that touch the circuit board) | When the check fails | 1 set | 1 set |
| ST4 and ST5 reference units | Verified again every month | 2 good and 2 bad per station | Same |

**The first gasket replacement is set for after work on 2026-09-18.** The count so far is 10,000 units + 214 retests + 60 checks + 90 sampling tests (3 shipments × 20, plus 6 weeks × 5 low-temperature samples) = 10,364 cycles. After that it grows by about 2,569 a week (2,500 units, about 54 retests, 10 checks and 5 low-temperature samples), plus 40 for sampling two shipments, and will be about 18,111 on September 18. One more week would take it above 20,000. In average months, one gasket lasts about 1.9 months, so plan 7 sets per year. After this replacement only 1 set is left, below the minimum stock, so the buyer adds 1 set by September 18.

Before September 18, the line leader and the ST4 operator each practice twice on the spare tester.

## 7. Documents handed over

- **Production supervisor:** issue list, routine check sheets, first-article inspection sheet, spare parts record.
- **Quality engineer:** [control plan](control-plan.md) version 1.3, [gauge and capability report](msa-capability.md), [PPAP](ppap.md).
- **Process engineer:** SOPs, PFMEA Rev D, change records.
- **Mechanical engineer:** [DFMEA](dfmea.md), drawings, mold history.
- **Buyer:** [BOM](bom.md) Rev D.

## 8. Who takes over

### 8.1 Responsibilities

| Task | Before | From 2026-08-31 |
|---|---|---|
| Production planning, daily report, issue list, deliveries to Customer B | Project manager | Production supervisor |
| Quality feedback from Customer B | Project manager | Quality engineer |
| Raising and tracking changes | Project manager | Process engineer |

The control plan stays with the quality engineer, the SOPs with the process engineer and the suppliers with the buyer. For changes where Customer B must be asked first, follow section 10 of the PPAP.

### 8.2 Side-by-side support

From August 31 to September 18, 2026, the process engineer and the quality engineer go to the line every day and watch. This ends only when all three conditions are met. If one is missing, extend by one week.

1. From W35 to W37, FPY is ≥ 98.0% and good-unit UPH is ≥ 70 in every week.
2. Production has replaced the gasket themselves, and the check passed.
3. MIL-024 is closed.

### 8.3 When to call someone

Someone answers within 30 minutes and is on site within the same shift.

| What happens | Who to call |
|---|---|
| Groove depth out of tolerance or out of control; first quarantine the parts of that cavity | Quality engineer, mechanical engineer |
| In one week, trapped fibers above 0.50%, ring not fully seated above 0.7%, stripped screws above 1.2%, scratches above 1.1% | Process engineer |
| In one week, low sound level above 0.9%, sensing distance too short above 0.6% | Electronics engineer |
| The check with reference units fails; do not start the line | ST4: process engineer; ST5: electronics engineer |
| UPH below 70 for two weeks in a row | Process engineer |
| FPY below 98.0% for two weeks in a row, or below 97.0% in one week | Process engineer, quality engineer |

## 9. Sign-off

2026-08-28: submitted by the project manager; the engineers and the buyer take on their items in section 1. **The production supervisor accepts the handover and goes through the two tables in section 1 every Friday.**

## How to read this document

- **Read what is not finished first.** If you write a list of achievements, the person who takes over finds the loose ends only after signing.
- **When a target is met, also look at how much margin is left.** For definitions, see [Metrics quick reference](../reference/metrics.md).
- **Leave when the conditions are met, not when a date comes.** See [The on-site team left, and the line stopped](../cases/handover-after-site-exit.md).
