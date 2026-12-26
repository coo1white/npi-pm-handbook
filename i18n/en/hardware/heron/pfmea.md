---
source: hardware/heron/pfmea.md
source_sha: c3fea11230cc
---

# Heron PFMEA

This document answers: how each station can go wrong, what prevents it and what finds it, and what still has to be added. It is for process, quality and production. For abbreviations, see the [index page](index.md).

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

| Item | Details |
|---|---|
| Document | Process Failure Mode and Effects Analysis (PFMEA) |
| Version and date | Rev D, 2026-08-28 (before G6, the handover to mass production) |
| Scope | ST1 to ST7. A problem with incoming material is listed at the first station that uses it |
| Prepared by | Process engineer, with the mechanical and electronics engineers and the production supervisor |
| Approved by | Quality engineer, project manager |

## 1. Conclusions

- There are 18 entries, 2 more than in Rev C. Before actions, the AP (Action Priority) is high for 12 and medium for 6. After actions it is high for 4, medium for 12 and low for 2.
- **O was rescored with mass production data for the 5 "high" entries of Rev C.** PF-04 and PF-12 drop to medium, but 2 more units would put them back to high. PF-03, 07 and 09 stay high.
- 2 new entries: adhesive pads coming off at low temperature (PF-17) is high, and rib height (PF-18) is medium. All actions are done. Each of the 4 "high" entries still has a gap; section 5.2 shows who watches it.

## 2. Version history

| Version | Date | What changed |
|---|---|---|
| Rev A | 2026-05-22 | First issue, 9 entries: PF-01, 04, 05, 06, 08, 10, 13, 15, 16 |
| Rev B | 2026-06-15 | 6 entries added after PVT1: PF-02, 03, 07, 09, 12, 14. The caliper failed its GR&R, so D of PF-01 changed from 6 to 8 |
| Rev C | 2026-06-26 | PF-11 added. O of PF-04 changed from 5 to 6 (2 units in PVT2) |
| Rev D | 2026-08-28 | PF-17 (MIL-023) and PF-18 added. PF-15 updated (MIL-021). O of the 5 "high" entries rescored |

Rev A assumed that both cavities were the same, so the error in cavity 2 was carried into PVT1. The rule since then: whenever there are several cavities, machines or fixtures, write a separate entry for "they differ from each other".

## 3. How we score

S is Severity, O is Occurrence and D is Detection. Each runs from 1 to 10, and higher is worse. AP follows the method of the AIAG-VDA FMEA handbook (2019) and is read from a published table. We don't use the RPN, which multiplies the three scores. High: you must define an action, or write down why the current controls are enough. Medium: you should define one. Low: optional.

| S | Effect |
|---|---|
| 8 | The alarm does not sound, or stops working after water gets in |
| 7 | Weak sound, unreliable sensing, or a battery life under 3 years |
| 6 | The main function works, but a label or accessory has to be sent later |
| 5 | Affects only the factory: a good unit is rejected |
| 4 | Appearance problem |

| O | At least this many per 1,000 units | O | At least this many per 1,000 units |
|---|---|---|---|
| 10 | 100 | 6 | 2 |
| 9 | 50 | 5 | 0.5 |
| 8 | 20 | 4 | 0.1 |
| 7 | 10 | 3 | 0.01 |

Entries with 0 cases are scored on how the problem is prevented: 5 if it depends on work instructions or sampling only, 4 if it depends on equipment settings or routine checks, 3 if there is capability data, 2 if there is mistake-proofing.

| D | Current check |
|---|---|
| 9 | It will hardly ever find the problem |
| 8 | A person looks or measures by hand, with no proof that the check is accurate |
| 6 | A person checks or measures by hand, and the check is proven to find the problem |
| 5 | Equipment judges every unit, but a person takes the rejects away |

D is only as good as the gauge behind it. Gauge error (GR&R) as a share of the tolerance: groove depth fixture 8.8%, leak test 9.2% and quiescent current 7.6% are accepted; torque 14.2% and sound level 17.5% are accepted with conditions. The conditions are in ST3-1 and ST5-4 of the [control plan](control-plan.md).

## 4. Analysis table (before actions)

| No. | Station | Failure mode (SC = special characteristic) | Effect | Cause | Current prevention; detection | S/O/D, AP |
|---|---|---|---|---|---|---|
| PF-01 | ST1 | Groove depth out of tolerance, both cavities off together (SC1) | Water gets in | Molding parameters drift | Parameter sheet; first articles measured with a caliper on cavity 1 only | 8/3/8, medium |
| PF-02 | ST1 | Groove depth out of tolerance, only one cavity off (SC1) | Water gets in | The cavity 2 insert was machined too deep | None; first articles measured on cavity 1 only | 8/10/9, **high** |
| PF-03 | ST1 | Fiber trapped under the sealing ring (SC3) | Water gets in | Fiber was not removed | Cleaning by eye; ST4 tests every unit | 8/7/5, **high** |
| PF-04 | ST1 | Sealing ring not fully seated (SC3) | Water gets in | The ring was not pressed all along the groove | The work instruction does not mention pressing the ring; ST4 tests every unit | 8/6/5, **high** |
| PF-05 | ST2 | Battery installed backward | The alarm does not sound | The operator puts it in the wrong way round | Mistake-proofing rib; ST5 tests every unit | 8/2/5, medium |
| PF-06 | ST2 | Quiescent current over the limit (SC5) | Battery life under 3 years | The PCBA was not cleaned properly and leaks current | Cleaning at Supplier S; ST5 tests every unit | 7/8/5, **high** |
| PF-07 | ST2 | Low sound level (SC4) | Hard to hear | A burr blocks the sound hole | None; ST5 tests every unit | 7/6/5, **high** |
| PF-08 | ST3 | Screw boss cracks at low temperature (SC2) | Water gets in | 0.50 N·m is rather high, and the root is thin | Torque setting; the boss can crack even when the torque check passes | 8/10/9, **high** |
| PF-09 | ST3 | Stripped screw (the thread is damaged and the screw spins freely) (SC2) | Not pressed tight, water gets in | The torque screwdriver runs too fast at 600 rpm | Torque setting; the operator notices the screw spinning | 8/7/6, **high** |
| PF-10 | ST4 | A leaking unit is judged good (SC3) | Water gets in | The settings were changed, or the tester drifted | Fixed parameters; no way to check the tester | 8/4/8, **high** |
| PF-11 | ST4 | A good unit is judged as leaking | Re-check off line | The gasket wears, and no service life was set | None; found only when the unit is taken apart | 5/5/8, medium |
| PF-12 | ST5 | Sensing distance too short | False alarm | Magnets arrive with reversed polarity | None; ST5 tests every unit | 7/6/5, **high** |
| PF-13 | ST5 | A unit with a sound level or current defect is judged good (SC4, SC5) | Hard to hear, or the battery does not last | Poor contact in the test fixture, or it drifts | Fixed parameters; no way to check the fixture | 7/4/8, **high** |
| PF-14 | ST6 | Scratched housing | The customer rejects it | Units touch each other in the transfer tray | None; by eye | 4/7/8, medium |
| PF-15 | ST6 | Label missing or crooked | The batch cannot be traced, a new label is needed | A new operator skips the step | Work instruction; by eye | 6/6/8, medium |
| PF-16 | ST7 | Magnet or manual left out | The customer cannot install it | The operator skips the step | Work instruction; by eye | 6/5/8, medium |
| PF-17 | ST6 | Adhesive pad comes off at low temperature | The alarm falls off, which is the same as having no alarm | A room-temperature pad was used | None; never tested on a freezer | 8/7/9, **high** |
| PF-18 | ST3 | Rib height of the upper housing out of tolerance | Water gets in | The inserts or parameters of the two cavities are off | Parameter sheet; no rule to measure every cavity | 8/5/9, **high** |

Where the O scores come from:

| No. | Basis | Per 1,000 units | O |
|---|---|---|---|
| PF-02 | PVT1, all 50 parts from cavity 2 out of tolerance; cavity 2 makes half of the lower housings | 500 | 10 |
| PF-03 | PVT1, 5 ÷ 494 | 10.1 | 7 |
| PF-04 | PVT2, 2 ÷ 299 | 6.7 | 6 |
| PF-06 | DVT, 1 ÷ 30 | 33.3 | 8 |
| PF-07 | PVT1, 4 ÷ 467 | 8.6 | 6 |
| PF-08 | DVT low-temperature drop test, 3 ÷ 15 | 200 | 10 |
| PF-09 | PVT1, 6 ÷ 500 | 12.0 | 7 |
| PF-12 | PVT1, 3 ÷ 467 | 6.4 | 6 |
| PF-14 | PVT1, 5 ÷ 460 | 10.9 | 7 |
| PF-15 | Mass production W29, 2 ÷ 600 | 3.3 | 6 |
| PF-17 | Customer B's trial installation, 3 ÷ 200 | 15.0 | 7 |

## 5. Action table (after actions)

### 5.1 Rescoring O for the five "high" entries

W32 to W34 started 2,000 + 2,400 + 2,500 = 6,900 units. The limit for an O of 6 is 2/1,000, which is 13.8 units. So **14 or more units score 6, and 13 or fewer score 5**.

| No. | PVT1, per 1,000 | PVT2, per 1,000 | Units in three weeks | Three weeks, per 1,000 | O | AP |
|---|---|---|---|---|---|---|
| PF-03 Trapped fiber | 10.1 | 3.3 | 7 + 7 + 6 = 20 | 20 ÷ 6.9 = 2.9 | 6, no change | High |
| PF-04 Not fully seated | 0.0 | 6.7 | 4 + 4 + 4 = 12 | 12 ÷ 6.9 = 1.7 | From 6 to 5 | From high to **medium** |
| PF-07 Low sound level | 8.6 | 3.4 | 5 + 5 + 5 = 15 | 15 ÷ 6.9 = 2.2 | 6, no change | High |
| PF-09 Stripped screw | 12.0 | 3.3 | 7 + 7 + 7 = 21 | 21 ÷ 6.9 = 3.0 | 6, no change | High |
| PF-12 Sensing distance too short | 6.4 | 3.4 | 4 + 4 + 4 = 12 | 12 ÷ 6.9 = 1.7 | From 6 to 5 | From high to **medium** |

- A lower score does not mean the risk is gone. Over all six weeks, "not fully seated" is 21 ÷ 10,000 = 2.1/1,000 and sensing distance is 22 ÷ 10,000 = 2.2/1,000, which would still be a 6. The first three weeks were ramp-up, so they do not count here.
- With the first-pass defects taken out of the denominator, 12 ÷ (6,900 - 121) = 1.8/1,000, still a 5.
- **If the total of the latest three weeks reaches 2.0/1,000, O goes back to 6.** The process engineer calculates it every Friday.

### 5.2 Actions, entry by entry

In the Owner column, "engineer" is left out.

| No. | Action | Owner | Done | S/O/D after actions, AP | Reason |
|---|---|---|---|---|---|
| PF-01 groove depth, both cavities | Switch to the dial-gauge fixture (MIL-018); measure every cavity at first article (MIL-019) | Quality | 2026-06-19 | 8/3/6, medium | The fixture is accepted; cavity 1 Ppk 1.94 |
| PF-02 groove depth, one cavity | Replace the cavity 2 insert (ECN-003); the other two as for PF-01 | Mechanical, quality | 2026-06-19 | 8/3/6, medium | Mass production, 75 parts per cavity, 0 out of tolerance, Ppk 1.94 and 1.95 |
| PF-03 trapped fiber | Add an ionized air blower before ST1 (MIL-013) | Process | 2026-06-22 | 8/6/5, **high** | 2.9/1,000, source of the fiber not found |
| PF-04 ring not fully seated | Add "press the ring all along the groove" to the work instruction | Process | 2026-07-17 | 8/5/5, medium | 1.7/1,000 |
| PF-05 battery backward | No further action | Process | Keep as is | 8/2/5, medium | The battery doesn't fit in backward |
| PF-06 current over limit | Add a sampling check for ionic residue at Supplier S (MIL-011) | Electronics | 2026-05-19 | 7/5/5, medium | Trial builds, 467 + 296 = 763 units, 0 over the limit |
| PF-07 low sound level | Check the sound hole for burrs before assembly (MIL-015) | Electronics | Before PVT2 | 7/6/5, **high** | 2.2/1,000 |
| PF-08 screw boss cracks | Thicken the screw bosses, change the torque to 0.45 ± 0.05 N·m (ECN-002) | Mechanical | 2026-05-22 | 8/5/6, medium | 15 units retested, 0 cracks, but few units |
| PF-09 stripped screw | Slow the torque screwdriver from 600 to 400 rpm (MIL-014) | Process | Before PVT2 | 8/6/6, **high** | 3.0/1,000 |
| PF-10 leak judged good | Check the leak tester with reference units every shift | Process | 2026-07-17 | 8/4/6, medium | A deviation is found within the shift |
| PF-11 good unit judged leaking | Replace the gasket every 20,000 cycles (MIL-020) | Process | 2026-07-17 | 5/4/6, low | Replaced when the count is reached |
| PF-12 sensing too short | Add a polarity mark to incoming magnets (MIL-016) | Electronics | Before PVT2 | 7/5/5, medium | 1.7/1,000 |
| PF-13 sound or current misjudged | Check the test fixture with reference units every shift | Electronics | 2026-07-17 | 7/4/6, medium | Same as PF-10 |
| PF-14 scratches | Add dividers to the transfer trays (MIL-017) | Process | Before PVT2 | 4/6/8, medium | 8 + 8 + 8 = 24 units, 24 ÷ 6.9 = 3.5/1,000 |
| PF-15 label missing | Add a barcode scan at ST7 (MIL-021) | Production supervisor | 2026-07-31 | 6/5/5, low | W30 to W34 started 9,400 units, 0 missing labels |
| PF-16 accessory left out | No further action | Production supervisor | Keep as is | 6/5/8, medium | Trial builds, 0 left out |
| PF-17 adhesive pad comes off | Change to low-temperature pads (ECN-004), clear out the old ones, check the carton labels | Process | 2026-08-17 | 8/5/8, **high** | 200 units tested at -25 °C, 0 came off, but no long-term data |
| PF-18 rib height | Measure every cavity at first article | Quality | 2026-06-22 | 8/4/6, medium | First articles of both cavities passed |

**Why the project can be handed over with 4 "high" entries.**

| No. | Why the current controls are enough | What is still missing | Who watches it, and when they act |
|---|---|---|---|
| PF-03 | ST4 tests every unit; all 34 units in mass production were stopped in the factory | The source of the fiber | Process; above 0.50% in a week, look for the source |
| PF-07 | ST5 tests every unit, with sampling at low temperature | The sound level gauge is only accepted with conditions | Electronics; above 0.9% in a week, reopen MIL-015 |
| PF-09 | ST3 checks every screw, and ST4 follows | It depends on a person noticing | Process; above 1.2% in a week, reopen MIL-014 |
| PF-17 | The old pads are cleared out, and the pads on all 4,900 shipped units have been replaced | No low-temperature test for each batch | Process; if the customer reports 1 unit, stop shipping that batch and reopen MIL-023 |

These 4 have no completion date; they are watched all the time. The process engineer works out the weekly numbers every Friday; see section 7 of the [control plan](control-plan.md) and section 1.2 of the [handover report](ramp-handover.md). The limits for stripped screws and low sound level are too loose, and the process engineer resets them by 2026-09-18.

After handover: the 5 defect types keep one code each. "Other" had 5 + 6 + 6 = 17 units in three weeks, 2.5/1,000, and has to be split up: the process engineer lists the causes separately every week, and any cause that reaches 3 units in a week gets its own code.

## 6. How this matches the other documents

- The 27 leaking units of MIL-013 = PF-02 groove depth 22 units + PF-03 trapped fiber 5 units. MIL-024 (dents on the color box) gets an entry once its root cause is known.
- Rev B of the [DFMEA](dfmea.md) asked the PFMEA to pick up 4 rows. Rib height (DF-01) became PF-18. Sensing distance (DF-05, 06) is covered by PF-12, and "door open" at 25 mm or more was verified on 2026-07-02. The terminal contacts (DF-10) and the label adhesive (DF-11) get no entry; the revision is checked at incoming inspection.

## How to read this document

- **Look at PF-02 first.** Replacing the insert lowers O. Measuring every cavity with the new fixture lowers D. You need both. See the [leak FACA](faca-leak.md).
- **Finishing an action does not always lower the AP.** PF-03 fell from 10.1 to 2.9 and its O from 7 to 6, but it is still high.
- **A PFMEA only covers what is written in it.** Rev C said nothing about the adhesive pads, and after mass production started they did come off. Only then was the entry added. See [Quality tools quick reference](../reference/quality-tools.md).
