---
source: hardware/heron/dvt-report.md
source_sha: 2be1260bf691
---

# Heron design verification report (DVT)

This report answers one question: is the Heron design ready for trial builds? It is written for Customer B's representative, who makes the G3 decision.

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

| Item | Details |
|---|---|
| Document | Design Verification Test (DVT) report |
| Version | V1.0, 2026-05-22, DVT exit (G3) |
| Prepared by / approved by | Quality engineer of Manufacturer H / Customer B's representative |
| Samples | The 100 units built on 2026-04-22, plus 15 units newly built after ECN-002 (thicker screw bosses) |

## 1. Conclusions

- **G3 is passed, with 1 open class C issue (the least serious class):** [MIL-012](mil.md), the user manual does not give the mounting distance for the magnet. Planned close date: 2026-05-29.
- The tests on the 100 units found 3 problems, and all are verified and closed: screw bosses cracked after the low-temperature drop, 3/15; alarm sound level too low at -25 °C, 2/15; quiescent current over the limit, 1/30.
- **The evidence that "it will not crack again" is still weak.** We retested 15 units and 0 cracked. This only shows, with 95% confidence, that the crack rate is no higher than 18.1%.
- **The 3-year battery life is calculated, not measured.** The margin is 1.29 times, and self-discharge has not been deducted.
- G3 is 7 days later than the baseline of 2026-05-15, because of the mold modification and the retest. The first delivery date, 2026-07-31, does not change; see the [project schedule](schedule.md).

## 2. How the 100 units were split

Specification test 30, IP65 20, low temperature 15, low-temperature drop 15, vibration 10, and 10 retained samples that are not tested. Each unit goes into one group only, so a result stands only for the number of units in that group.

- The 100 units were built to [BOM](bom.md) Rev B, with a housing screw torque of 0.50 N·m.
- IP65 and vibration were first planned for May 11 to 14, 2026. Because of ECN-002 they were moved to May 15 to 21. We fitted the new upper housings, closed them at 0.45 N·m, and then tested.
- The 15 units for the low-temperature drop retest are newly built Rev C units. They are not part of the 100.

## 3. What we test, and what counts as a pass

The conditions are Q2 in the [project charter](charter.md), which Customer B answered in writing on 2026-01-23. If a unit fails any one item, it counts as defective.

| Group | Conditions | Pass criteria |
|---|---|---|
| Specification test | All items at room temperature; alarm sound level and quiescent current also at 40 °C | See section 4.1 |
| IP65 | Dust first, then water jets | No dust and no water inside when opened |
| Low temperature | 24 h at -25 °C, then tested without taking the unit out | The alarm works; sound level ≥ 75 dB; quiescent current ≤ 12 µA |
| Low-temperature drop | 24 h at -25 °C, all drops finished within 1 minute after taking the unit out; 1.0 m, hard floor, 1 drop on each of the 6 faces | No cracks; the alarm works; leak test passed |
| Vibration | 10 to 55 Hz, amplitude 0.35 mm, 2 h in each of 3 directions | Leak test passed; functions normal; battery holder not loose |

## 4. Results

### 4.1 Specification test, 30 units

| Item | Pass criteria | Defective |
|---|---|---|
| Alarm condition | Sounds when the door is open for more than 60 seconds; silent when the door is closed | 0 |
| Sensing distance | Magnet within 12 mm is read as "door closed" | 0 |
| Airtightness of the complete unit (SC3) | Fill with air to 10 kPa, pressure drop ≤ 80 Pa in 10 s | 0 |
| Alarm sound level (SC4) | ≥ 75 dB at 1 m | 0 |
| Quiescent current (SC5) | ≤ 12 µA | **1** (MIL-011) |

Two other special characteristics: for the seal groove depth (SC1), we refer to the first-article record of the first shots from the new mold: cavity 1, digital caliper, passed. The housing screw torque (SC2) passed the routine check every shift.

### 4.2 Reliability tests

| Group | Input | Defective | Notes |
|---|---|---|---|
| IP65 | 20 | 0 | New upper housing |
| Low temperature | 15 | **2** | Sound level below 75 dB (MIL-010) |
| Low-temperature drop | 15 | **3** | Cracks at the root of the screw bosses (MIL-009) |
| Vibration | 10 | 0 | New upper housing |
| Low-temperature drop, retest after ECN-002 | 15 | 0 | May 15 to 21, 2026 |

Outside the 100 units, the edges of the nameplate label lifted at low temperature on 4/15 samples that had been assembled in advance (MIL-008, class C). After we changed the label adhesive, the retest gave 0/15. Closed on 2026-05-15.

### 4.3 Did the engineering verification (EVT) problems come back?

No. Leaks (MIL-001) went from 5/30 to 0/30, false alarms (MIL-002) from 4/30 to 0/30, and battery holders loose after vibration (MIL-003) were 0/10.

## 5. How the battery life is calculated

The battery is a 1/2AA lithium thionyl chloride cell, rated at 1,200 mAh.

| Item | Calculation | mAh |
|---|---|---|
| Usable capacity | 1,200 × 60% (-25 °C) | 720 |
| Quiescent use | 12 µA × 24 h × 365 days × 3 years ÷ 1,000 | 315 |
| Alarm use | 8 mA × (10 times × 10 s ÷ 3,600) × 365 days × 3 years | 243 |
| Use over 3 years | 315.4 + 243.3 | 559 |

**Margin = 720 ÷ 559 = 1.29 times. This meets the requirement of ≥ 3 years.**

- **Self-discharge is not included.** A battery loses some charge every year even when nobody uses it. If this loss reaches (720 - 559) ÷ 1,200 ÷ 3 = 4.5% per year, the margin is used up. We do not have Supplier D's data yet.
- 10 alarms a day, 10 s each, was question Q1 in the project charter. Customer B confirmed it in writing on 2026-01-23. Above (720 - 315.4) ÷ 243.3 × 10 = 16.6 times a day, the battery will not last 3 years, even without self-discharge.

## 6. The three defects

| Item | MIL-009 cracks 3/15, class A | MIL-010 low sound level 2/15, class A | MIL-011 quiescent current over the limit 1/30, class B |
|---|---|---|---|
| Found | 2026-05-06 | 2026-05-06 | 2026-05-08 |
| Cause | The root of the boss is too thin and stays under stress once the screw is tightened. The plastic turns brittle at low temperature, and then a drop cracks it | At low temperature, the drive frequency no longer matches the buzzer | The PCBA (circuit board) was not cleaned well enough, and residue leaked current |
| Action | ECN-002: thicker screw bosses, torque changed to 0.45 N·m | Change the drive frequency | Supplier S adds a sampling check for ionic residue |
| Verification | 15 newly built units, 0 cracked, leak test passed; no new sink marks | 30 units retested at -25 °C (the 15 of the low-temperature group, and the 15 new units before their drop), all ≥ 75 dB | Passed after it was cleaned again. There is only one batch of sampling records, so we still have to look at the next few batches |
| Closed | 2026-05-22 | 2026-05-20 | 2026-05-19 |

## 7. 15 units retested, 0 cracked: what does this prove?

Assume that the real crack rate is p. Then the probability that none of the 15 units cracks is (1 - p) to the power of 15. Set it equal to 5%, and you get the one-sided 95% upper limit:

```text
p = 1 - 0.05^(1/15) = 0.181 = 18.1%
```

**What it shows:** it is possible to get through this drop condition without a crack. Both changes reduce the stress on the boss, so the direction is right.

**What it does not prove:**

- **That the crack rate is below 5% or 1%.** You need 59 units without a crack to say "no higher than 5%", and 299 units for 1%.
- **That the changes really work.** Even if they did nothing, the chance of seeing a difference as large as 3/15 against 0/15, or larger, by luck is 22% (Fisher's exact test, two-sided).
- Whether the thicker boss or the lower torque made the difference. Both were changed together, so we cannot take back only one of them.

One-sided 95% upper limits for the other "0 defects" results: leaks and false alarms in the specification group, and low-temperature sound level after the frequency change, 0/30, 9.5%; IP65 0/20, 13.9%; vibration 0/10, 25.9%.

## 8. What is not covered

| Item | What we know now | Who takes it from here |
|---|---|---|
| Whether the housing closes tightly at 0.45 in volume production | Only 15 + 20 + 10 = 45 units with the new upper housing were tested, all at 0.45. The upper and lower limits were not tried | Process engineer; every unit is leak-tested in PVT1 (the first trial build) |
| All three actions on the same unit | No unit had all three and went through every test | Electronics engineer; confirms the PCBAs for PVT with Supplier S by 2026-05-26 |
| How far away the magnet must be before the product has to read "door open" | Not in the specification | Electronics engineer; writes it into the specification by 2026-07-03, see DF-06 in the [DFMEA](dfmea.md) |
| Differences between batches | The 100 units are one batch | Quality engineer, in PVT1 |
| Battery self-discharge | Not calculated and not tested | Electronics engineer; gets the data before the PPAP (the package the customer approves before mass production) is submitted, and recalculates |
| Repeated freezing and thawing, and aging | Not in the Q2 conditions | Out of scope this time |
| How it behaves once mounted on a freezer | Customer B does the installation | Out of scope this time |
| Certification | Tested separately | Electronics engineer, from 2026-05-25 |

## 9. What we promised the customer

| Promise | Result |
|---|---|
| Alarm when the door is open for more than 60 seconds | Met |
| IP65 | Met, with the new upper housing |
| Operating temperature -25 °C to 40 °C | Met after the drive frequency change |
| Battery life ≥ 3 years | Met by calculation, self-discharge not deducted |
| DFM-01 (see the [DFM report](dfm.md)): use EVT to decide the cord diameter | Changed to 1.60 mm in ECN-001; DVT leaks 0/30 |
| DFM-02: do not thicken for now; raise it again if even 1 unit cracks | 3 units cracked; thickened in ECN-002 |
| DFM-03: check the strength of the upper housing after the rib was made thinner | No cracks except at the screw bosses |
| DFM-08: keep the light pipe and make sure it is waterproof | No water in any unit of the IP65 group |

**For Customer B to confirm:** the housing screw torque (SC2) changes from 0.50 ± 0.05 to 0.45 ± 0.05 N·m, see ECN-002 in the [change records](ecn.md).

## 10. G3 decision

| Gate condition in the project charter | Result |
|---|---|
| All 100 units tested as planned | Met. 90 units tested, 10 units retained |
| Specification, low temperature, drop and vibration all passed | Met. All 3 problems were verified after the changes |
| First shots from the molds pass inspection against the drawings | Met. MIL-006 and 007 were closed on 2026-04-17 |
| All class A issues closed | Met. MIL-009 and MIL-010 are closed |

MIL-012 stays open: the project manager owns it and plans to complete the user manual by 2026-05-29. If the magnet is mounted too far away, there will be false alarms, so today we told Customer B in writing to mount it within 12 mm. Only the manual changes, and the trial build is not affected.

| Role | Decision | Date |
|---|---|---|
| Quality engineer | Submitted | 2026-05-22 |
| Project manager, mechanical engineer, electronics engineer | Reviewed and agreed | 2026-05-22 |
| Customer B's representative | Agrees to pass G3; agrees to carry MIL-012; confirms the change of SC2 to 0.45; has read sections 7 and 8 | 2026-05-22 |

Next step: PVT1 trial build, 500 units, planned to finish on 2026-06-10.

## How to read this document

- **Look at the number of units first, then at "passed".** "0 defects" in 15 units and "0 defects" in 299 units are not the same thing.
- **Keep calculated results and measured results apart.** The battery life is calculated, so also write down what the calculation leaves out.
- **Write down what was not tested before anyone asks.** For each line, ask whether somebody is taking it on.
- **Whether you can pass a gate with an open issue depends on whether it affects the next stage.** See [How to set up stage gates](../../core/explanation/stage-gates.md).
