---
source: hardware/heron/dfmea.md
source_sha: d90eb5890a9d
---

# Heron DFMEA

This document answers: where the design itself may fall short, how we prevent it and prove it, and what is still not proven. It is for mechanical, electronics, process and quality engineers. For abbreviations, see the [index page](index.md).

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

| Item | Details |
|---|---|
| Document | Design Failure Mode and Effects Analysis (DFMEA) |
| Version and date | Rev B, 2026-05-22 (DVT exit G3) |
| Scope | The design of the alarm itself. Mistakes made on the line are in the [PFMEA](pfmea.md). Customer B installs the alarm on the freezer, so installation is out of scope |
| Prepared by | Mechanical engineer, electronics engineer |
| Approved by | Quality engineer, project manager |

## 1. Conclusions

- There are 11 entries. Before actions, the AP (Action Priority) was high for 9 and medium for 2. Today it is high for 2, medium for 8 and low for 1.
- **2 are still high, and both mean "not proven yet":** whether the housings are pressed tightly together (DF-02) waits for the 500 units of PVT1; battery self-discharge (DF-07) waits for data from Supplier D.
- **We found a gap in the specification (DF-06):** it does not say how far away the magnet must be before the alarm has to read "door open".

## 2. Version history

| Version | Date | What changed |
|---|---|---|
| Rev A | 2026-03-06 | First issue at the EVT exit, 8 entries: DF-01, 03, 04, 05, 07, 08, 09, 10 |
| Rev B | 2026-05-22 | 3 entries added at the DVT exit: DF-02, DF-06, DF-11. All entries rescored with the DVT results |

## 3. How we score

S is Severity, O is Occurrence and D is Detection. Each runs from 1 to 10, and higher is worse. AP follows the method of the AIAG-VDA FMEA handbook (2019) and is read from the same published table as in the PFMEA. The table is not printed here, so you cannot work out an AP from this page alone. **Testing every unit on the line stops bad units. It cannot be used to lower D here.**

| S | Effect | Entries |
|---|---|---|
| 8 | The alarm does not sound, or stops working after water gets in | DF-01, 02, 03, 06, 09, 10 |
| 7 | Weak sound, unreliable sensing, or a battery life under 3 years | DF-04, 05, 07, 08 |
| 6 | The main function works, but a label or accessory has to be sent later | DF-11 |

| O | Situation |
|---|---|
| 8 | Samples really failed, and the cause is in the design |
| 6 | The drawing already shows it will go wrong, or it was neither calculated nor tested |
| 5 | Changed, and no more samples failed, but fewer than 30 units; or one item is known to be missing from the calculation |
| 4 | 30 units or more without a failure, but the worst case was not calculated |
| 3 | The worst case is good enough and no sample failed; or it happens only under special conditions |
| 2 | The structure makes the mistake impossible |

| D | Situation |
|---|---|
| 8 | Never tested, or the samples cannot show this weakness |
| 6 | Tested, fewer than 30 units |
| 5 | Tested, 30 units or more |

All tests stop at the specification, so we don't know how far the units are from failing. That is why no D is below 5.

## 4. Analysis table (before actions)

| No. | Failure mode | Effect | Cause | Prevention in the design; verification | S/O/D, AP |
|---|---|---|---|---|---|
| DF-01 | The sealing ring is not compressed enough | Water gets in | Cord diameter 1.50 mm, worst-case compression ratio 10.3% | Tolerance stack-up; EVT leak test, 5/30 leaked | 8/8/5, **high** |
| DF-02 | The two housings do not meet tightly | Water gets in | Torque lowered to 0.45 N·m, so the clamping force is lower | Torque specification; 45 units passed, the lower limit of 0.40 was not tried | 8/4/8, **high** |
| DF-03 | The root of the screw boss cracks | Water gets in | The root is thin (DFM-02), and plastic gets brittle at low temperature | None; low-temperature drop test, 3/15 cracked | 8/8/6, **high** |
| DF-04 | Not loud enough at -25 °C | Hard to hear | The drive frequency was tuned at room temperature | None; DVT, 2/15 not loud enough | 7/8/6, **high** |
| DF-05 | The door is closed but is read as open | False alarm, drains the battery | The threshold of the Hall sensor (it senses the magnet) is too strict | None; EVT, 4/30 false alarms | 7/8/5, **high** |
| DF-06 | The door is open but is read as closed | No alarm | The threshold was relaxed; the specification gives no distance for "door open" | None; all 30 units sounded, but the distance was not recorded | 8/3/8, medium |
| DF-07 | The battery runs out early | Battery life under 3 years | Self-discharge was not subtracted | Calculated with 60% of the capacity, margin 1.29 times; no measurement | 7/5/8, **high** |
| DF-08 | Quiescent current over the limit | Battery life under 3 years | Not enough margin in the circuit | Calculated at the upper limit of 12 µA; DVT, 29/30 passed | 7/4/5, medium |
| DF-09 | Battery installed backward | The alarm does not sound | It fits in either way round (DFM-05) | None; checked on the drawing only | 8/6/8, **high** |
| DF-10 | The battery comes loose | Power is lost, the alarm does not sound | The terminal contacts are too weak | None; came loose after EVT vibration (MIL-003) | 8/8/6, **high** |
| DF-11 | The label lifts at the edges at low temperature | The batch cannot be traced, a new label is needed | The label adhesive hardens at low temperature | None; no test was planned for this, 4/15 found by chance | 6/8/8, **high** |

The calculation for DF-01. The requirement is 15% to 35%:

| Cord diameter (mm) | Smallest compression ratio, gap 1.30 | Largest compression ratio, gap 1.10 |
|---|---|---|
| 1.50 ± 0.05 | (1.45 - 1.30) ÷ 1.45 = 10.3% | (1.55 - 1.10) ÷ 1.55 = 29.0% |
| 1.60 ± 0.05 (ECN-001) | (1.55 - 1.30) ÷ 1.55 = **16.1%** | (1.65 - 1.10) ÷ 1.65 = 33.3% |

- **DF-08:** the 1 unit over the limit (MIL-011) had a PCBA that was not cleaned properly. It was not a circuit problem, so it belongs to PF-06 in the PFMEA.
- **DF-07:** 720 mAh are usable and 3 years use 559 mAh, which leaves 161 mAh. A self-discharge of 161 ÷ 1,200 ÷ 3 = 4.5% a year would use up exactly that.

## 5. Actions and results

We do not lower a score for an action that is not finished. The score we expect is written separately as "Expected".

| No. | Action | Owner | Status | S/O/D now, AP | Reason |
|---|---|---|---|---|---|
| DF-01 | Cord diameter changed to 1.60 mm (ECN-001) | Mechanical engineer | Approved 2026-03-04, done | 8/3/5, medium | Worst case 16.1%; DVT 0/30 leaked |
| DF-02 | Build 500 units in PVT1, leak-test every one, and take the leaking ones apart | Process engineer | Not done, planned 2026-06-10 | 8/4/8, **high**. Expected 8/4/5, medium | More units only lower D |
| DF-03 | Thicker screw bosses, torque changed to 0.45 ± 0.05 N·m (ECN-002) | Mechanical engineer | Done 2026-05-22 | 8/5/6, medium | 15 units retested, 0 cracks |
| DF-04 | Drive frequency changed (MIL-010) | Electronics engineer | Done 2026-05-20 | 7/4/5, medium | 30 units retested at -25 °C, all passed |
| DF-05 | ① Hall threshold changed (MIL-002) ② Magnet distance added to the manual (MIL-012) | ① Electronics engineer ② Project manager | ① Done 2026-03-05 ② Not done, due 2026-05-29 | 7/4/5, medium | DVT, 30 units, 0 false alarms |
| DF-06 | Measure the distance for "door open" and write it into the specification | Electronics engineer | Not done, due 2026-07-03 | 8/3/8, medium. Expected 8/3/5, medium | Happens only when the door is left slightly open. If O were 4, it would be high |
| DF-07 | Get self-discharge data and recalculate the battery life | Electronics engineer | Not done, planned by 2026-07-03 | 7/5/8, **high**. Expected 7/3/8, medium | No data yet, so the score stays |
| DF-08 | No further action | Electronics engineer | Keep as is | 7/4/5, medium | The problem is the cleaning |
| DF-09 | Mistake-proofing rib added to the battery holder (DFM-05) | Mechanical engineer | Drawing changed before EVT | 8/2/8, medium | The battery doesn't fit in backward |
| DF-10 | Terminal contacts replaced (MIL-003) | Electronics engineer | Done 2026-03-06 | 8/5/6, medium | DVT vibration, 10 units, 0 loose |
| DF-11 | Label adhesive changed (MIL-008) | Process engineer | Done 2026-05-15 | 6/5/6, low | 15 units retested, 0 lifted |

## 6. How this links to the PFMEA and the control plan

The DFMEA asks whether the drawing is right. The PFMEA asks whether the line will drift from it. The same effect must have the same S in both.

| What to pick up | From entry | PFMEA Rev A | Suggestion for the control plan |
|---|---|---|---|
| SC1 groove depth 2.00 ± 0.05 mm | DF-01 | PF-01 | First articles and sampling |
| SC2 torque 0.45 ± 0.05 N·m | DF-02, 03 | PF-08 | Check the torque screwdrivers every shift |
| SC3 leak test, pressure drop ≤ 80 Pa in 10 s | DF-01, 02 | PF-04, PF-10 | Test every unit |
| SC4 sound level ≥ 75 dB | DF-04 | PF-13 | Every unit at room temperature, sampling at low temperature |
| SC5 quiescent current ≤ 12 µA | DF-07, 08 | PF-06, PF-13 | Test every unit |
| Rib height 0.80 ± 0.05 mm | DF-01 | **None** | Measure the first articles of the upper housing |
| Sensing distance, "door closed" within 12 mm | DF-05, 06 | **None** | Test every unit |
| New terminal contacts | DF-10 | **None** | Check at incoming inspection |
| New label adhesive | DF-11 | **None** | Check at incoming inspection |
| Mistake-proofing rib | DF-09 | PF-05 | After a mold modification, try to fit a battery backward |

The process engineer decides on the 4 rows with "None" at the next PFMEA update.

## How to read this document

- **Read the scope first.** Rev B left installation on the freezer out of scope. So nobody checked whether the adhesive pads hold at low temperature, and after mass production started 3/200 came off (MIL-023). Installation can belong to the customer, but choosing the material still belongs to the design.
- **A DFMEA vouches for the drawing, not for the parts.** The worst case of 16.1% is true only if the groove depth is within tolerance. Cavity 2 of the lower housing was made at 2.07 mm, and the figure fell to 14.8%. See the [leak FACA](faca-leak.md).
- **Follow every "high" until there is data.** See the note below and [Quality tools quick reference](../reference/quality-tools.md).

## Note added 2026-09-04

The text above was not changed. These 4 items were not finished on the day:

| No. | What happened later | Rescored |
|---|---|---|
| DF-02 | All 27 units that leaked in PVT1 were taken apart. None leaked because the housings were not pressed tight. The lower limit of 0.40 has still not been tried | 8/4/5, medium |
| DF-05 | The manual was completed on 2026-05-29, and MIL-012 was closed | 7/4/5, medium |
| DF-06 | Added to the specification: at 25 mm or more the alarm must read "door open"; 12 to 25 mm is the transition zone, where either reading is acceptable. Verified on 2026-07-02 with 30 PVT2 units, all passed, closed | 8/3/5, medium |
| DF-07 | Self-discharge is no more than 2% a year, or 1,200 × 6% = 72 mAh over 3 years. Total use 559 + 72 = 631 mAh, margin 720 ÷ 631 = 1.14 times, see the [PPAP](ppap.md) | 7/3/8, medium |

- After rescoring, no entry is high.
- One entry is still missing: adhesive pad bonding at low temperature. It is listed in the [lessons learned review](retro.md).
