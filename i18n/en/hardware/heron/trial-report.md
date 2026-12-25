---
source: hardware/heron/trial-report.md
source_sha: 75291a5fb573
---

# Heron trial build report (PVT1 and PVT2)

This report answers one question: are the production line and the molds ready for the preparation of mass production? In other words, can we pass G4 (trial build exit)? It is written for the project sponsor, who makes the decision. The project team and production also need to read it.

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

| Item | Details |
|---|---|
| Version and date | Version 1, 2026-06-26 (the day of G4) |
| Scope | Two trial builds for the Production Validation Test (PVT): PVT1 with 500 units and PVT2 with 300 units. PVT2 used the rerun window in the schedule |
| Prepared by / approved by | Project manager / project sponsor |

## 1. Conclusion and recommendation

**We recommend passing G4 with 3 conditions.** PVT1 missed the targets. We found the causes and made the changes, and PVT2 met the targets. All the G4 conditions in the [project charter](charter.md) are met:

| G4 condition | Requirement | PVT1 | PVT2 | Now |
|---|---|---|---|---|
| FPY (First Pass Yield) | ≥ 97.0% | 91.0% | 97.7% | Met |
| Good-unit UPH (Units Per Hour, counting good units only) | ≥ 70 | 50.6 | 73.3 | Met |
| GR&R of the groove depth gauge (the error of the gauge itself), as % of tolerance | ≤ 10% | 41.2% | 8.8% | Met |
| Initial capability of the groove depth, Ppk, cavity 1 / cavity 2 (the mold makes two parts per shot, one in each cavity) | ≥ 1.67 | 2.16 / **-0.83** | 2.03 / 1.98 | Met |
| Class A issues | All closed | 2 opened: leaks, MIL-013; first-article inspection measured only one cavity, MIL-019 | No new ones | All closed |
| Line and people | Production line, regular operators | Yes | Yes | Met |

**The conditions for passing the gate** must all be done before the start of mass production, G5 (planned for 2026-07-20):

| Condition | Protection until it is done | Owner | Due |
|---|---|---|---|
| 1. Decide how often the gasket of the leak-test fixture is replaced (MIL-020, class B) | Check the gasket every shift before the line starts; retest leaking units on the other leak tester | Process engineer | 2026-07-17 |
| 2. Every shift, before the line starts, check the equipment at ST4 (leak test) and ST5 (functional test) with reference good and reference bad units | None of the 800 trial units is shipped | ST4: process engineer; ST5: electronics engineer | 2026-07-17 |
| 3. Find out why the sealing ring was not fully seated, and write the ring-pressing step and a self-check into the work instruction | ST4 leak-tests every unit | Process engineer | 2026-07-17 |

**What the sponsor should know:** the leaks caused by the groove depth are solved, and the evidence is strong. For the other defects we can only say that the direction is good (section 7). PVT2 ran for only 4.0 h in a row, so it is not proven yet that the line can hold 73.3 units/h for a full shift.

## 2. Conditions and definitions

| Item | PVT1 | PVT2 |
|---|---|---|
| Date | June 8 to 10, 2026, 3 days | 2026-06-24, 1 day, run without a break at cycle time |
| Input | 500 units | 300 units |
| Net running time | 9.0 h | 4.0 h |
| People | One shift, 7 operators, plus 1 line leader who also refills material | Same |
| BOM and torque | Rev C, 0.45 ± 0.05 N·m. Supplier S confirmed that these PCBAs include the actions for MIL-010 and MIL-011 | Same |
| Molds | Upper housing and lower housing: 1 mold each, 2 cavities. **The groove in lower housing cavity 2 was too deep; nobody knew this at the start** | The insert of lower housing cavity 2 had been replaced (an insert is a small piece of the mold that can be replaced on its own; ECN-003) |
| Groove depth gauge | Digital caliper, later found not acceptable | Dedicated dial-gauge fixture, GR&R passed |

- **Net running time** deducts only breaks and the pre-shift meeting. It does not deduct stops, material changes or waiting for material. Time with no production scheduled is not counted.
- **"Good units" means only units that pass the first time, with no rework.** Units that pass after rework also become "accepted units", but they count only in the final yield.
- Units that fail the first time are reworked off the line and no longer count at later stations. So the input of a station equals the passed units of the station before it.

## 3. PVT1 result: targets missed

| Station | Input | First-pass defects | Passed | Station yield |
|---|---|---|---|---|
| ST1 Fit the sealing ring | 500 | 0 | 500 | 100.0% |
| ST2 Fit the PCBA and the battery | 500 | 0 | 500 | 100.0% |
| ST3 Close the housing, drive the screws | 500 | 6 | 494 | 98.8% |
| ST4 Leak test | 494 | **27** | 467 | **94.5%** |
| ST5 Functional test | 467 | 7 | 460 | 98.5% |
| ST6 Labels, appearance check | 460 | 5 | 455 | 98.9% |
| ST7 Packing | 455 | 0 | 455 | 100.0% |

| Metric | Calculation | Result |
|---|---|---|
| FPY | 455 ÷ 500 | 91.0%, target ≥ 97.0% |
| Final yield | 45 units reworked, 38 repaired, 7 scrapped; 493 ÷ 500 | 98.6% |
| Good-unit UPH | 455 ÷ 9.0 h | 50.6, target ≥ 70 |
| OEE (Overall Equipment Effectiveness) | 50.6 ÷ 90 | 56.2%, target 77.8% |

- 90 units/h is the theoretical speed. The slowest station, ST3, sets it: 3,600 ÷ 40 s = 90.
- **The largest loss is time, not defects.** In 9.0 h the line could in theory make 810 units. Only 500 were put in, which is 61.7%. Nobody recorded the stops by category, so we cannot split this further. Mass production has to add this.
- **Do not use 98.6% as a pass rate.** The 250 units with a cavity 2 lower housing are treated as nonconforming, even if they passed the leak test.

## 4. PVT1 defects: the largest first, then split by cavity

| Defect | Station | Units | Share | Cumulative | Category |
|---|---|---|---|---|---|
| Leak: groove depth out of tolerance | ST4 | 22 | 48.9% | 48.9% | Incoming material (mold) |
| Stripped screw (the thread is damaged and the screw does not tighten) | ST3 | 6 | 13.3% | 62.2% | Equipment parameter |
| Leak: fiber trapped under the sealing ring | ST4 | 5 | 11.1% | 73.3% | Work environment |
| Scratch | ST6 | 5 | 11.1% | 84.4% | Operation (handling between stations) |
| Low sound level | ST5 | 4 | 8.9% | 93.3% | Incoming material (burrs in the sound hole of the buzzer) |
| Sensing distance too short | ST5 | 3 | 6.7% | 100.0% | Incoming material (magnet polarity reversed) |
| Total | | 45 | 100.0% | | |

**Fixing only the groove depth is not enough.** Even if all those 22 units had passed the first time, the FPY would be (455 + 22) ÷ 500 = 95.4% at most. So the other 5 items also had to be improved before PVT2.

**All 22 groove depth units have a lower housing from cavity 2.** Each cavity gave 250 parts, and every part carries its cavity number. Cavity 1 had 3 leaks, all from trapped fibers. Cavity 2 had 24 leaks: 22 from the groove depth and 2 from trapped fibers. On 2026-06-16 we measured 50 parts from each cavity. In cavity 1, 0 were out of tolerance. In cavity 2, all 50 were out of tolerance, with an average of 2.0711 mm against an upper limit of 2.05. The cause: the groove-depth insert of cavity 2 was machined too deep.

For why only 22 units leaked, and why neither the first shots from the mold (T1) nor design verification (DVT) found the problem, see the [leak FACA](faca-leak.md). For the gauge and capability data, see the [measurement system and process capability report](msa-capability.md).

## 5. What changed between PVT1 and PVT2

| Date | What changed | Aimed at | No. |
|---|---|---|---|
| Approved June 15, replaced June 19, first articles of both cavities passed June 22, 2026 | New groove-depth insert for cavity 2 of the lower housing mold | Groove depth out of tolerance | ECN-003, MIL-013 |
| 2026-06-16 | Groove depth gauge changed to the dedicated dial-gauge fixture | Inaccurate measurement | MIL-018 |
| 2026-06-19 | Every cavity measured at first article; sample deliveries and builds must include every cavity | Both the first-article inspection and DVT missed cavity 2 | MIL-019 |
| 2026-06-22 | Ionized air blower added before ST1 (it removes static and blows off fibers) | Trapped fibers | MIL-013 |
| Before PVT2 started | Speed of the torque screwdriver (the power tool that drives the screws) reduced from 600 to 400 rpm | Stripped screws | MIL-014 |
| Before PVT2 started | Check for burrs in the sound hole added | Low sound level | MIL-015 |
| Before PVT2 started | Polarity mark added to incoming magnets | Sensing distance too short | MIL-016 |
| Before PVT2 started | Dividers added to the transfer trays | Scratches | MIL-017 |

- The pass/fail limits of the tests did not change. Several changes were made at the same time, so we cannot tell how much each one added to the higher UPH.
- The missing GR&R of the torque meter was done on 2026-06-16: 14.2% of tolerance, accepted with conditions. The meter is only used for the routine check of the torque screwdriver, not to accept single units.
- Money: RMB 9,500 for the ECN-003 mold modification and RMB 3,200 for the dedicated fixture, both from the contingency reserve. RMB 26,500 of the RMB 39,000 has been used, and RMB 12,500 is left.

## 6. PVT2 result: targets met

| Station | Input | First-pass defects | Passed | Station yield | Defect details |
|---|---|---|---|---|---|
| ST1 | 300 | 0 | 300 | 100.0% | |
| ST2 | 300 | 0 | 300 | 100.0% | |
| ST3 | 300 | 1 | 299 | 99.7% | Stripped screw 1 |
| ST4 | 299 | 3 | 296 | 99.0% | Sealing ring not fully seated 2, trapped fiber 1 |
| ST5 | 296 | 2 | 294 | 99.3% | Low sound level 1, sensing distance too short 1 |
| ST6 | 294 | 1 | 293 | 99.7% | Scratch 1 |
| ST7 | 293 | 0 | 293 | 100.0% | |

| Metric | Calculation | Result |
|---|---|---|
| FPY | 293 ÷ 300 | 97.7%, target ≥ 97.0% |
| Final yield | 7 units reworked, 6 repaired, 1 scrapped; 299 ÷ 300 | 99.7% |
| Good-unit UPH | 293 ÷ 4.0 h | 73.3, target ≥ 70 |
| OEE | 300 ÷ (90 × 4.0) × 97.7% | 81.4%, target 77.8% |

- **Leaks fell from 27 ÷ 494 = 5.5% to 3 ÷ 299 = 1.0%, and none was caused by the groove depth.** On 2026-06-25 we measured 100 parts from each cavity. 0 were out of tolerance, the averages were 2.0028 and 1.9968, and neither control chart has an out-of-control point.
- **The UPH margin is very thin.** About 11 more minutes of stops in these 4 hours, and we would have missed the target. The peak month needs 69.7 units/h.
- **We are still a little short of the mass production target.** The handover to mass production, G6, needs an FPY of ≥ 98.0% for 3 weeks in a row.

## 7. What these numbers can and cannot show

With small numbers, one unit more or less may just be luck. The 95% interval is the range in which the real defect rate probably lies (Clopper-Pearson method). The p-value is the chance of seeing a difference this large or larger by luck alone if there is really no difference between the two builds (Fisher's exact test, two-sided). Only a value below 0.05 is read as "does not look like luck".

| Defect | PVT1 | PVT2 | PVT2 95% interval | p-value |
|---|---|---|---|---|
| All first-pass defects | 45/500 = 9.0% | 7/300 = 2.3% | 0.9% to 4.7% | **< 0.001** |
| Leak, groove depth out of tolerance | 22/494 = 4.5% | 0/299 = 0% | 0% to 1.2% | **< 0.001** |
| Trapped fiber | 5/494 = 1.0% | 1/299 = 0.3% | 0.0% to 1.8% | 0.42 |
| Sealing ring not fully seated | 0/494 = 0% | 2/299 = 0.7% | 0.1% to 2.4% | 0.14 |
| Stripped screw | 6/500 = 1.2% | 1/300 = 0.3% | 0.0% to 1.8% | 0.27 |
| Low sound level | 4/467 = 0.9% | 1/296 = 0.3% | 0.0% to 1.9% | 0.65 |
| Sensing distance too short | 3/467 = 0.6% | 1/296 = 0.3% | 0.0% to 1.9% | 1.00 |
| Scratch | 5/460 = 1.1% | 1/294 = 0.3% | 0.0% to 1.9% | 0.41 |

**What they show:** there really are fewer first-pass defects and fewer leaks from the groove depth. For the groove depth, the dimension is the harder evidence: 0 out of tolerance in 100 parts from each cavity.

**What they do not show:**

- **We do not know yet whether the ionized air works.** Even if the rate of trapped fibers had not changed at all, the chance of seeing only 0 or 1 unit in 299 would be 19%.
- **The same goes for stripped screws, low sound level, sensing distance too short and scratches.** MIL-014 to MIL-017 were closed under the rule "each item ≤ 1 unit in PVT2". This does not prove that the actions work.
- **"Sealing ring not fully seated"** went from 0 to 2 units. We cannot say whether this is chance, and the cause is still being investigated.
- **97.7% does not mean that every later batch will pass 97.0%.** Its 95% interval is 95.3% to 99.1%.
- **We cannot draw conclusions about what was not tested.** 1 day does not show the effect of material changes or mold wear. The conclusions on low temperature, drop and vibration come from the [DVT report](dvt-report.md).
- **The question that DVT left to the trial builds, whether the housing closes tightly:** ST4 tested 494 + 299 = 793 units in total and 30 leaked. None of them showed signs of a loosely closed housing.

## 8. Open issues and monitoring in mass production

Only MIL-020 is still open on the issue list; it matches condition 1. "Sealing ring not fully seated" is followed under condition 3 and has no MIL number of its own. In the [PFMEA](pfmea.md) it is PF-04. After mass production starts, we watch the following, and it goes into the [control plan](control-plan.md):

| What to watch | How | When to act | Owner |
|---|---|---|---|
| Groove depth of the lower housing, each cavity separately | Measure every cavity at first article; one control chart per cavity | Any part out of tolerance, or any out-of-control point: quarantine the parts of that cavity and check the mold | Quality engineer |
| Trapped fiber | Its own defect code; recalculate after the first two weeks, about 1,600 units | More than 9 units: find out where the fibers come from | Process engineer |
| Sealing ring not fully seated | Its own defect code; calculate the rate every week | Higher than the 0.7% of PVT2: stop and look at the ring-pressing step | Process engineer |
| Stripped screws, scratches, low sound level, sensing distance too short | One code each; calculate the rate every week | Higher than the PVT1 rate: open the issue again | First two: process engineer; last two: electronics engineer |
| Good-unit UPH and stops | Record the time by category: breakdown, material change, waiting for material, slow running | Below 70 for a full shift: deal first with the category that took the most time | Production supervisor |

**Why the limit for trapped fiber is 9 units.** If the rate is still the 1.0% of PVT1, 1,600 units will give about 16, and the chance of getting 9 or fewer by luck is about 4%. If the rate really has come down to 0.3%, there will be about 5, and the chance of staying within 9 is 95%.

**The later dates** stay as in the [project schedule](schedule.md), with the first delivery of 1,500 units on July 31. The rerun window is used up. If G5 slips again, the first delivery is at risk.

| Role | Opinion | Date |
|---|---|---|
| Project manager (prepared) | Recommends passing G4 with 3 conditions | 2026-06-26 |
| Quality engineer, production supervisor | Confirm the defect and measurement data; confirm the output and time | 2026-06-26 |
| Project sponsor (approval) | Agrees to pass G4; the 3 conditions must be closed before G5 | 2026-06-26 |

## How to read this document

- **Read the conclusion and the conditions first, then the data.** The approver first asks whether we pass. For what to report every day during a trial build, see [Trial run validation](../tutorial/05-trial-run.md).
- **Give every metric with its calculation and its definition.** For the same batch, the FPY is 91.0% and the final yield is 98.6%. For definitions, see [Metrics quick reference](../reference/metrics.md).
- **Sort defects by size first, then split them by source.** Only the split by cavity shows that 24 units are on the same side. See [Quality tools quick reference](../reference/quality-tools.md).
- **Meeting the target does not prove that the action works.** When the numbers are small, give the denominator, and then write how mass production will keep watching it.
