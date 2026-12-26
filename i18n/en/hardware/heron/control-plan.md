---
source: hardware/heron/control-plan.md
source_sha: a24251499fb3
---

# Heron control plan (mass production)

This document answers: what each station controls, how it is measured, and what to do when it is out of limits. It is for the line, quality and process. For abbreviations, see the [index page](index.md).

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

| Item | Details |
|---|---|
| Version and date | Version 1.3, 2026-08-28 (handover to mass production, G6) |
| Scope | Incoming material, ST1 to ST7, shipping. Customer B installs the alarm on the freezer |
| Matching documents | [PFMEA](pfmea.md) Rev D, BOM Rev D |
| Prepared by / approved by | Quality engineer / project manager |
| Co-signed by | Process, electronics and mechanical engineers, production supervisor |

## 1. Version history

| Version | Date | What changed | Basis |
|---|---|---|---|
| Trial-build version | 2026-06-08 | First issue, for PVT1 | PFMEA Rev A |
| 1.0 | 2026-07-17 | First version for mass production. New fixture for groove depth, every cavity measured; the 3 conditions from G4 added: ST1-3, ST4-2 and ST5-4, ST4-3 | MIL-013 to 020 |
| 1.1 | 2026-07-31 | ST7-1 added | MIL-021 |
| 1.2 | 2026-08-17 | Incoming-4, ST6-3 and Shipping-3 added | ECN-004 |
| **1.3** | **2026-08-28** | Incoming-5 added (PF-18), ST5-4 tightened, three GR&R results added | PFMEA Rev D |

Version 1.3 only adds checks, so under the [PPAP](ppap.md) we send Customer B a copy.

## 2. Symbols

- **SC** is a special characteristic. Not one unit outside the specification may be released.
- **PF** is the entry number in the PFMEA. The 4 entries with "high" after the number (PF-03, 07, 09, 17) still have a high priority after actions.
- **ST** is a station: ST1 fit the sealing ring, ST2 fit the circuit board and battery, ST3 close the housing and drive the screws, ST4 leak test, ST5 functional test, ST6 labels and visual inspection, ST7 packing.
- **GR&R** is the gauge error as a share of the tolerance.

## 3. General rules

1. **Stop:** if the same defect appears on 3 units in a row or on 4 units within 1 hour, or a routine check fails, operators stop their own station right away. Leaks are counted together, whatever the cause. The limit of 4 units within 1 hour is Heron's own. It is stricter than the 5 units this handbook usually uses; on your line, use the number you agreed with the customer.
2. **Quarantine:** hang a red tag with the defect code, the cavity numbers of the upper and lower housings and the time the unit was started.
3. **Trace-back units:** all units that have gone through this station since the last routine check that passed, including those in the finished goods warehouse. If some may already have been shipped, tell the project manager and Customer B's representative within 30 minutes.
4. **Finished goods:** they can ship only after the check before the next line start has passed. If units must go out the same day, do ST3-1, ST4-2 and ST5-4 first.
5. **Rework:** for a stripped screw, replace the upper housing; don't raise the torque. A unit that was opened gets a new sealing ring. Both go through the line again from ST4. Rework a unit only once. If it fails again, scrap it.
6. **Restart:** only after the person who decides has signed. That person also watches the first 30 units.
7. **Records:** defects by code, routine checks on the check sheet, incoming material in the inspection record, shipping on the release form.

## 4. What we control

| No. | Characteristic and specification | How it is measured | How often | PF |
|---|---|---|---|---|
| Incoming-1 | **SC1** groove depth, lower housing, 2.00 ± 0.05 mm | First-article report, dial-gauge fixture | Every molding date; after a mold repair, 5 parts per cavity | 01, 02 |
| Incoming-2 | Ionic residue on the PCBA | Supplier S's report | Every batch | 06 |
| Incoming-3 | Magnet polarity | Compare with a reference magnet | Every part | 12 |
| Incoming-4 | Adhesive pads are the low-temperature type | Carton label, report | Every carton | 17 (high) |
| Incoming-5 | Rib height, upper housing, 0.80 ± 0.05 mm | First-article report, CMM (coordinate measuring machine) | Same as Incoming-1 | 18 |
| ST1-1 | **SC1** groove depth, lower housing, see section 6 | Dial-gauge fixture, GR&R 8.8% | Every shift and at a new molding date, 5 parts per cavity | 01, 02 |
| ST1-2 | No fiber in the groove or on the sealing ring | By eye; routine check of the ionized air | Every unit; every shift | 03 (high) |
| ST1-3 | Sealing ring pressed all along the groove | Pressed by hand, by eye | Every unit | 04 |
| ST2-1 | Battery direction | Mistake-proofing rib, by eye | Every unit; after a mold modification, try to fit a battery backward | 05 |
| ST2-2 | No burr at the sound hole | Compare with a limit sample (a part that shows the worst condition we still accept) | Every unit | 07 (high) |
| ST3-1 | **SC2** torque 0.45 ± 0.05 N·m | Torque meter, GR&R 14.2% | Every shift and after changing a torque screwdriver or bit, 5 readings per screwdriver | 08 |
| ST3-2 | Torque screwdriver speed 400 rpm | Read the controller | Every shift, after changing a torque screwdriver | 09 (high) |
| ST3-3 | None of the 4 screws spins freely | Look and listen, screw by screw | Every unit | 09 (high) |
| ST4-1 | **SC3** leak test at 10 kPa, pressure drop ≤ 80 Pa in 10 s | Leak tester, GR&R 9.2% | Every unit | 03 (high), 04, 10 |
| ST4-2 | The leak tester judges correctly, and its parameters have not been changed | Reference good unit, reference leaking unit | Every shift and after changing a gasket, including the spare tester | 10 |
| ST4-3 | Gasket replaced at 20,000 cycles | Read the count | Every shift | 11 |
| ST5-1 | **SC4** sound level ≥ 75 dB (1 m) | Functional test fixture, GR&R 17.5% | Every unit | 07 (high), 13 |
| ST5-2 | **SC5** quiescent current ≤ 12 µA | Functional test fixture, GR&R 7.6% | Every unit | 06, 13 |
| ST5-3 | Reads "door closed" with the magnet at 12 mm | Functional test fixture | Every unit | 12 |
| ST5-4 | The functional test fixture judges correctly | Reference good unit, reference bad unit | Every shift, after a repair | 12, 13 |
| ST5-5 | **SC4** sound level ≥ 75 dB at -25 °C | Tested after 24 h in the cold chamber | At least 5 units for each PCBA batch and each week | 13 |
| ST6-1 | Scratches on the housing | Compare with a limit sample; routine check of the dividers | Every unit; every shift | 14 |
| ST6-2 | Label present, straight, easy to read | By eye | Every unit | 15 |
| ST6-3 | 2 low-temperature adhesive pads | Carton label; count | Every carton; every unit | 17 (high) |
| ST7-1 | The barcode on the label can be scanned | Barcode scanner | Every unit; every shift, try a unit without a label | 15 |
| ST7-2 | Magnet and manual included | By eye | Every unit before the box is closed | 16 |
| Shipping-1 | Routine checks complete, quarantine tickets closed | Check the records | Every lot | 10, 13 |
| Shipping-2 | Leak test, functional test, label, accessories | Open the box and test again | 20 units per lot | 10, 13, 15, 16 |
| Shipping-3 | New adhesive pads on the 162 units of old stock | Look at every unit | One time only, done | 17 (high) |

- **ST3-1:** the gauge is accepted with conditions, so the routine check passes only at 0.41 to 0.49.
- **ST5-4:** sound level is accepted with conditions, so choose a reference bad unit just below 75 dB. For sensing distance, use a magnet with reversed polarity.
- **ST5-3:** 12 to 25 mm is the transition zone. Either reading is acceptable there.
- **ST4-3:** normally 1 tester is in use, so the gasket is replaced about every 2 months. The first time is planned for 2026-09-18.
- **Incoming material:** the terminal contacts (MIL-003) and the label adhesive (MIL-008) have had a specification change, so check the revision. Until MIL-024 is closed, look at every color box before packing.

## 5. What to do when it is out of limits

"If a stop applies" means that a stop condition in section 3 is met. If the mold has to be changed, open an [ECN](ecn.md) first, and the mechanical engineer decides together with the person named here.

| No. | Where to stop | What to quarantine | Who decides | How to restart |
|---|---|---|---|---|
| Incoming-1 | Reject parts from that cavity; if data for one cavity is missing, reject the whole batch | Same cavity and same date, including parts at Supplier M | Quality | 5 parts from each cavity pass |
| Incoming-2 | Does not enter the warehouse | This batch of PCBAs | Electronics | Clean again, complete the report |
| Incoming-3 | Stop issuing this box | This box; check the rest of the batch again | Electronics | Return the reversed ones |
| Incoming-4 | Does not enter the warehouse | This batch of adhesive pads | Process | Replace the material, complete the report |
| Incoming-5 | Same as Incoming-1 | Upper housings and complete units from the same cavity since it last passed | Quality | 5 parts from each cavity pass; replace the upper housings |
| ST1-1 outside the control limits | Stop issuing that cavity and date; check the fixture and the cavity number first | Lower housings not yet assembled | Quality | Measure 20 more parts, all pass |
| ST1-1 out of specification | Stop using that cavity | Lower housings and complete units from the same cavity since it last passed. **Quarantine them even if they passed the leak test** | Quality | 5 parts from each cavity pass; replace the lower housings |
| ST1-2 | If the ionized air fails, stop ST1 | Units not yet through ST4; test them as usual | Process | Repaired, routine check passes |
| ST1-3 | If a stop applies, stop ST1 | This unit; if a stop applies, also the units before ST4 | Process | Teach the step again, 10 units in a row pass |
| ST2-1 | If the battery fits in backward, stop ST2 | Battery holders of the same batch, trace-back units | Process | Change the parts; the battery doesn't fit in backward |
| ST2-2 | If a box has 3 parts with burrs, stop issuing it | This box | Electronics | Remove the burrs, check again |
| ST3-1 | Stop this torque screwdriver | If the reading is outside 0.40 to 0.50, quarantine the trace-back units | Process | Too low: tighten again. Too high: replace the upper housing |
| ST3-2 | Stop this torque screwdriver | Trace-back units; look at every screw again | Process | 5 trial units, no stripped screw |
| ST3-3 | If a stop applies, stop ST3 | This unit; if a stop applies, also the units before ST4 | Process | 5 trial units, no stripped screw |
| ST4-1 | If a stop applies, stop ST4 and do ST4-2 first | This unit. **Do not keep retesting it until it passes** | Process | Take it apart and act on the cause |
| ST4-2 a leaking unit is judged good | Stop this tester | Trace-back units | Process | Both reference units correct 3 times each; retest on the other tester |
| ST4-2 a good unit is judged as leaking | Stop this tester and look at the gasket | Units judged as leaking since it last passed | Process | Same as above |
| ST4-3 | Stop this fixture | Nothing to quarantine | Process | Replace the gasket, ST4-2 passes |
| ST5-1 | If a stop applies, stop ST5 | This unit; if a stop applies, also the same PCBA batch | Electronics | 5 trial units pass |
| ST5-2 | Take this unit off the line; at 2 units from the same batch, stop using the batch | PCBAs and complete units of the same batch | Electronics | Clean again or change the batch, retest |
| ST5-3 | Take this unit off the line, check the polarity | Magnets from the same box | Electronics | Replace the magnet, retest |
| ST5-4 | Stop ST5 and the stations before it | Trace-back units | Electronics | Both reference units correct 3 times each; retest |
| ST5-5 | If 1 unit is below 75 dB, stop using the batch | All units with this PCBA batch; don't ship before the result is in | Electronics | 30 units pass at -25 °C |
| ST6-1 | Take this unit off the line, check the dividers | The same transfer tray | Process | Repair the dividers, check again |
| ST6-2 | Send it back for a new label | Units before ST7 | Production supervisor | All checked again |
| ST6-3 | If you see an old pad, stop ST6 | Units fitted with pads since the last carton that passed | Process | Clear out the old material, fit new pads |
| ST7-1 | If the unit without a label is not stopped, stop ST7 | Trace-back units; open the boxes and look | Production supervisor | The unit without a label is stopped 3 times in a row |
| ST7-2 | Add the missing item at once | If found after the box is closed, open all boxes from this shift | Production supervisor | Everything complete |
| Shipping-1 | Do not load | The whole shipping lot | Quality | Records complete |
| Shipping-2 | If 1 unit is defective, don't ship the lot | The whole shipping lot | Quality | Check every unit, then sample 20 again |
| Shipping-3 | Don't store them together with new units | These 162 units | Process | All replaced |

Quality, process and electronics all mean the engineer. If ST4-1 finds a groove depth out of specification, follow ST1-1.

## 6. Groove depth control charts (SC1)

There is one chart for each cavity. Each subgroup has 5 parts. The control limits come from the 20 subgroups of PVT2, in mm.

| Chart | Formula | Lower limit | Center | Upper limit |
|---|---|---|---|---|
| Cavity 1, averages | 2.00281 ± 0.577 × 0.01845 | 1.9922 | 2.0028 | 2.0135 |
| Cavity 1, range | 2.114 × 0.01845 | 0 | 0.0185 | 0.0390 |
| Cavity 2, averages | 1.99679 ± 0.577 × 0.01875 | 1.9860 | 1.9968 | 2.0076 |
| Cavity 2, range | 2.114 × 0.01875 | 0 | 0.0188 | 0.0396 |

**Out of control:** one point outside the limits; or 7 averages in a row on the same side of the center line; or 7 subgroups in a row all rising or all falling.

Review of W32 to W34, one subgroup a day, 15 per cavity (W29 to W31 are left out because the line was still ramping up):

| Cavity | Average | Average range | Subgroup averages | Largest range |
|---|---|---|---|---|
| Cavity 1 | 2.0032 | 0.0180 | 1.9958 to 2.0096 | 0.029 |
| Cavity 2 | 1.9966 | 0.0182 | 1.9900 to 2.0014 | 0.032 |

No subgroup is outside the limits, so **the control limits stay the same.** On 2026-09-11, when 25 subgroups are planned to be complete, the quality engineer reviews them again. The same applies after a mold repair or a new fixture.

## 7. Limits checked every week

The process engineer calculates these every Friday. W29 to W34 started 600, 1,000, 1,500, 2,000, 2,400 and 2,500 units. No week was over a limit.

| PF | Code | Weekly rate above | What to do | W29 to W34 (units) |
|---|---|---|---|---|
| 03 (high) | Trapped fiber | 0.50% | Look for the source of the fiber | 3, 5, 6, 7, 7, 6 |
| 04 | Not fully seated | 0.7% | Stop ST1, look at how the ring is pressed | 2, 3, 4, 4, 4, 4 |
| 09 (high) | Stripped screw | 1.2% | Reopen MIL-014 | 4, 5, 7, 7, 7, 7 |
| 14 | Scratch | 1.1% | Reopen MIL-017 | 4, 6, 8, 8, 8, 8 |
| 07 (high) | Low sound level | 0.9% | Reopen MIL-015 | 3, 4, 5, 5, 5, 5 |
| 12 | Sensing distance too short | 0.6% | Reopen MIL-016 | 3, 3, 4, 4, 4, 4 |

The last five limits come from the trial builds and are rather loose. They will be set again by 2026-09-18. If PF-04 or PF-12 reaches 2.0/1,000 over the latest three weeks, we add "high" after its number again and set it back to "high" in the PFMEA. Each is at 1.7 now.

## 8. How to change this document

- Process parameters, manufacturing methods, inspection methods, sampling: raise the version of this document. Nothing may be reduced by word of mouth.
- If this changes a manufacturing or inspection method, reduces a check (such as sampling instead of 100% inspection), or moves a parameter outside the range in this document: first notify Customer B in writing, and switch only after it agrees in writing.
- If we only add checks, or adjust a parameter within the range in this document: there is no need to wait for agreement. Send Customer B a copy of the new version. This follows section 10 of the [PPAP](ppap.md).
- Design, material, molds, suppliers: open an [ECN](ecn.md) first, and here too, switch only after Customer B agrees in writing.

## How to read this document

- **Look at "What to quarantine" first.** With a check every shift, a problem means tracing back one shift at most. See [Handle an abnormality on the line](../how-to/handle-line-abnormality.md).
- **Checking every unit still leaves gaps.** Most units with a groove out of tolerance do not leak at the time, so SC1 is measured separately. See the [leak FACA](faca-leak.md).
- **Every PF has a line that controls it.** See [Quality tools quick reference](../reference/quality-tools.md).
