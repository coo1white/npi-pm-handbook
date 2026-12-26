---
source: hardware/heron/weekly-reports.md
source_sha: 479903435a37
---

# Heron weekly reports (5 selected)

A weekly report answers: is the project green, yellow or red now; will we keep the customer's delivery date; and whose help do we need. The readers are the project sponsor and Customer B's representative.

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

| Item | Details |
|---|---|
| Prepared by | Project manager. Data as of the end of work on Friday; not changed after sending. These 5 reports were selected on 2026-09-04 |
| Sent to | Project sponsor, Customer B's representative, project team. Everyone inside and outside gets the same report, so it contains no amounts. No approval needed |
| 🟢 Green | We are following the latest approved plan |
| 🟡 Yellow | A milestone will be late or the buffer is used up, but there are actions with dates, and we can keep the customer's delivery date |
| 🔴 Red | A gate target was missed, or we may miss the delivery date, and the actions are not yet proven to work |

| Week | Date | Status | Open issues | Main event of the week |
|---|---|---|---|---|
| W18 | 2026-05-08 | 🟡 | 4 | Screw bosses cracked after the low-temperature drop test |
| W20 | 2026-05-22 | 🟡 | 1 | DVT passed its gate 7 days late; schedule replanned |
| W23 | 2026-06-12 | 🔴 | 7 | First trial build missed its targets |
| W25 | 2026-06-26 | 🟡 | 1 | Second trial build met its targets; PVT passed its gate |
| W33 | 2026-08-21 | 🟢 | 1 | Ramp-up; switched to a low-temperature adhesive pad |

This project judges the color by two things: whether the gate targets are met, and whether the customer's delivery date can be kept. The [weekly report template](../../core/reference/templates/weekly-report.md) is stricter: a forecast later than the baseline is red. Agree with the customer at the start which rule you use.

FPY (First Pass Yield) is the share of units that pass the first time, with no rework. Good-unit UPH (Units Per Hour) is the number of units per hour that pass the first time. OEE (Overall Equipment Effectiveness) = UPH ÷ 90, where 90 units/h is the theoretical speed of the slowest station. GR&R is the error of a gauge as a share of the tolerance. Ppk shows how far a dimension stays from its specification limits. The MIL is the [issue list](mil.md), and class A is the most serious. For other abbreviations, see the [index page](index.md). Dates without a year are in 2026.

## W18 weekly report (2026-05-08) 🟡

**1. Overall status: 🟡 Yellow**

- **Status:** Screw bosses cracked on 3/15 units after the low-temperature drop test. We need a mold modification and a retest. DVT exit is expected to be 7 days late.
- **Customer delivery date:** The first delivery on July 31 is not affected for now, but we expect to use up all 7 days of buffer before mass production. If even 1 more unit cracks in the retest, the first delivery is at risk, and we will tell Customer B the same day.
- **Support needed:** Project sponsor: approve the battery order for mass production by May 13. The lead time is 8 weeks, so we cannot wait for G3; if the design changes again, the batteries may be scrapped. Customer B's representative: by May 15, look at the appearance of the new parts and tell us in writing which PPAP documents to submit.

**2. Milestones** (estimated with a 7-day shift for now; we replan formally on the day we pass the gate)

| Milestone | Baseline | Forecast | Status |
|---|---|---|---|
| DVT exit G3 | May 15 | May 22 | 🟡 |
| PVT1 trial build, 500 units | June 3 | June 10 | 🟡 |
| PVT exit G4 | June 19 | June 26 | 🟡 |
| Mass production start G5 | July 13 | July 20 | 🟡 |
| **First delivery, 1,500 units** | July 31 | July 31 | 🟢 |

**3. Done this week**

- Three DVT groups have results: specification, low temperature and low-temperature drop. The leak testers were accepted today.
- ECN-002 was approved today: thicker screw bosses, and torque reduced from 0.50 to 0.45 N·m.

**4. Plan for next week**

- Receive the new parts on May 14, start the low-temperature drop retest of 15 units on May 15, and finish on May 21.
- Move IP65 and vibration to the same dates, with the new upper housing.
- Close MIL-008 (label edges lift at low temperature) on May 15.

**5. Key metrics:** 4 open MIL issues (2 class A); last time (W16) 1. Class A must be 0 before the gate.

**6. Main issues**

| Issue | Action | Owner | Date |
|---|---|---|---|
| MIL-009 screw bosses cracked, 3/15, class A | ECN-002; the retest must show 0 cracks | Mechanical engineer | May 21 |
| MIL-010 alarm sound level too low at -25 °C, 2/15, class A | Find the cause; give the action next week | Electronics engineer | May 20 |
| MIL-011 quiescent current over the limit, 1/30 | Found only today; take the unit apart first | Electronics engineer | May 19 |

## W20 weekly report (2026-05-22) 🟡

**1. Overall status: 🟡 Yellow**

- **Status:** DVT passed its gate today, 7 days late. All later internal milestones move by 7 days. There is no buffer left before mass production, so we stay yellow.
- **Customer delivery date:** July 31, no change. The plan for the first two weeks of mass production gives 1,584 accepted units, enough for 1,500.
- **Support needed:** Customer B's representative: confirm by May 29 that people are available to review the PPAP from July 6 to July 15. Production supervisor: arrange the people by July 3.

**2. Milestones** (schedule Rev B, approved today, see the [project schedule](schedule.md))

| Milestone | Baseline | Forecast or actual | Status |
|---|---|---|---|
| DVT exit G3 | May 15 | May 22 actual | ✅ 7 days late |
| PVT1 trial build, 500 units | June 3 | June 10 | 🟡 |
| PVT rerun, used only if targets are missed | June 17 | June 24 | 🟡 |
| PVT exit G4 | June 19 | June 26 | 🟡 |
| Mass production start G5 | July 13 | July 20 | 🟡 |
| **First delivery, 1,500 units** | July 31 | July 31 | 🟢 |

**3. Done this week**

- Low-temperature drop retest: 15 units, 0 cracks. MIL-009 was closed today. IP65 and vibration all passed.
- MIL-010: we changed the drive frequency and retested 30 units at -25 °C. All passed. Closed on May 20.
- MIL-011: the PCBA had not been cleaned well enough, and residue leaked current. Supplier S added a sampling check for ionic residue. Closed on May 19.

**4. Plan for next week**

- May 25: send units for certification testing and start to set up the line, to be finished on June 5.
- May 27: the batteries and PCBAs for PVT arrive; order the PCBAs for mass production.

**5. Key metrics:** 1 open MIL issue (0 class A); last week 4.

**6. Main issues**

| Issue | Action | Owner | Date |
|---|---|---|---|
| If G5 slips by 1 more day, the first delivery is at risk | Keep the rerun window of 10 working days | Project manager | Check weekly |
| The PCBAs for PVT were ordered early and may not include the actions for MIL-010 and MIL-011 | Confirm each action with Supplier S | Electronics engineer | May 26 |
| MIL-012 the user manual does not give the mounting distance for the magnet | Add a drawing and the dimension | Project manager | May 29 |

## W23 weekly report (2026-06-12) 🔴

**1. Overall status: 🔴 Red**

- **Status:** **PVT1 missed its targets, and we cannot pass G4 now.** FPY was 91.0% against a target of 97.0%. Good-unit UPH was 50.6 against a target of 70.
- **Customer delivery date:** We do not change July 31 today, but we have only one rerun left, on June 24. If we miss the targets again, the date is at risk. We will tell Customer B the rerun result the same day.
- **Support needed:** Project sponsor: decide on ECN-003 on June 15, the day it is reviewed.

**2. Milestones** (the rerun window has 10 working days; 2 are used)

| Milestone | Baseline | Forecast or actual | Status |
|---|---|---|---|
| PVT1 trial build, 500 units | June 3 | June 10 actual | 🔴 Targets missed |
| PVT rerun, 300 units | June 17 | June 24 | 🔴 |
| PVT exit G4 | June 19 | June 26 | 🔴 |
| Mass production start G5 | July 13 | July 20 | 🟡 |
| **First delivery, 1,500 units** | July 31 | July 31 | 🟡 At risk |

**3. Done this week**

- PVT1: 500 units put in, 455 passed the first time. 45 defective units: 27 leaks, 6 stripped screws, 5 scratches, 4 with a low sound level, 3 with too short a sensing distance. All 500 units are quarantined and will not be shipped.
- Today we took 10 leaking units apart. All have a lower housing from cavity 2, and on all of them the seal groove is deeper than the upper limit of 2.05 mm.
- The caliper for the groove depth failed its GR&R. From today we use neither the caliper nor the existing cavity 2 lower housings.

**4. Plan for next week**

- June 15: review ECN-003, which replaces the groove-depth insert of cavity 2. **It is not approved yet.** Work starts as soon as it is approved, and the insert should be replaced by June 19.
- June 16: change to the dedicated fixture and repeat the GR&R. If it passes, measure 50 parts from each cavity.
- Take the other 17 units apart; we do not know their cause yet. Find out why DVT had no leaks.

**5. Key metrics**

| Metric | Target | This week (PVT1) | Last week |
|---|---|---|---|
| FPY | ≥ 97.0% | **91.0%** | No trial build |
| Good-unit UPH (OEE) | ≥ 70 (77.8%) | **50.6 (56.2%)** | No trial build |
| GR&R of the groove depth gauge | ≤ 10% | **41.2%** | Not done |
| Open MIL issues | 0 class A before the gate | 7 (2 class A) | 0 |

**6. Main issues**

| Issue | Action | Owner | Date |
|---|---|---|---|
| MIL-013 leaks, 27/500, class A | ECN-003 waiting for approval; take the other 17 units apart | Quality engineer | June 19 |
| MIL-018, the caliper failed, class B; MIL-019, first-article inspection measured only cavity 1, class A | Change the gauge; measure every cavity at first article | Quality engineer | June 19 |
| Fixing the leaks alone is not enough: FPY would be at most 96.4%, and even with zero defects UPH would be only 55.6 | Decide actions for MIL-014 to 017; run PVT2 without a break at cycle time | Process engineer coordinates | June 19 |

## W25 weekly report (2026-06-26) 🟡

**1. Overall status: 🟡 Yellow (from red to yellow)**

- **Status:** PVT2 met its targets, and G4 passed today with 3 conditions. There is still no buffer before mass production.
- **Customer delivery date:** July 31, no change. But if the PPAP approval is 1 day late, the first delivery is at risk.
- **Support needed:** Customer B's representative: review the PPAP from July 6 to July 15. Production supervisor: hand in the shift plan for mass production by July 3.

**2. Milestones** (all 10 working days of the rerun window are used)

| Milestone | Baseline | Forecast or actual | Status |
|---|---|---|---|
| PVT rerun (PVT2), 300 units | June 17 | June 24 actual | ✅ Targets met, 7 days late |
| PVT exit G4 | June 19 | June 26 actual | ✅ 7 days late |
| PPAP approval | July 8 | July 15 | 🟡 |
| Mass production start G5 | July 13 | July 20 | 🟡 |
| **First delivery, 1,500 units** | July 31 | July 31 | 🟢 |

**3. Done this week**

- June 22: with the new insert in the lower housing mold, first articles of both cavities passed. The ionized air blower was installed.
- June 24: we ran 300 units without a break, and 293 passed the first time. These units will not be shipped.
- MIL-013 to 017 were closed today, and the [leak FACA](faca-leak.md) was issued today.

**4. Plan for next week**

- Add the PVT2 data and the certification report to the PPAP documents, and submit on July 3.
- Check whether other multi-cavity molds and gauges have the same problem.

**5. Key metrics**

| Metric | Target | This week (PVT2) | Last time |
|---|---|---|---|
| FPY | ≥ 97.0% | 97.7% | 91.0% (PVT1) |
| Good-unit UPH (OEE) | ≥ 70 (77.8%) | 73.3 (81.4%) | 50.6 (56.2%) |
| Groove depth Ppk, cavity 1 / 2 | Both ≥ 1.67 | 2.03 / 1.98 | 2.16 / -0.83 |
| Open MIL issues | 0 class A before the gate | 1 (0 class A) | 5 (W24) |

**6. Main issues**

| Issue | Action | Owner | Date |
|---|---|---|---|
| G4 condition 1: MIL-020, no replacement interval set for the gasket of the leak-test fixture | Set the number of cycles | Process engineer | July 17 |
| G4 condition 2: not decided how to check the equipment at ST4 and ST5 | Check with reference units every shift | Process engineer, electronics engineer | July 17 |
| G4 condition 3: 3 units still leaked, 2 with the ring not fully seated and 1 with a trapped fiber | Add a step to the work instruction: press the ring in all along the groove | Process engineer | July 17 |

!!! note "W26 to W32, added when the reports were selected"
    The first delivery shipped on time on July 31. FPY rose from 96.2% in W29 to 98.0% in W32, and good-unit UPH rose from 48.1 to 67.6. Trapped fibers were 3, 5, 6 and 7 units per week. On August 3 Customer B reported that adhesive pads came off at low temperature, 3/200 (MIL-023, class A). On August 12 it agreed in writing to the new material (ECN-004), and also to shipping 3,400 units with the old pads on August 14.

## W33 weekly report (2026-08-21) 🟢

**1. Overall status: 🟢 Green**

- **Status:** FPY was 98.3% and good-unit UPH was 70.4. It is the first week in which both met their targets. The handover is still planned for August 28; only next week's data are missing.
- **Customer delivery date:** The next shipment, another 4,900 units, all with new pads, goes out on August 28.
- **Support needed:** Customer B's representative: replace the old adhesive pads on the 4,900 units that have already shipped (1,500 on July 31 and 3,400 on August 14) by August 28 and confirm it to us. Production supervisor: finish reading the handover documents by August 26.

**2. Milestones**

| Milestone | Baseline | Forecast or actual | Status |
|---|---|---|---|
| PPAP approval | July 8 | July 15 actual | ✅ 7 days late |
| Mass production start G5 | July 13 | July 20 actual | ✅ 7 days late |
| **First delivery, 1,500 units** | July 31 | July 31 actual | ✅ On time |
| Handover to mass production G6 | August 21 | August 28 | 🟢 |
| Lessons learned review | August 28 | September 4 | 🟢 |

**3. Done this week**

- Since August 17 we use the low-temperature adhesive pad (ECN-004), and MIL-023 was closed today. The 162 units in stock that had old pads now have new ones, and Customer B has received the 9,800 pads we sent.
- 2,389 accepted units went into stock, 7,451 in total.

**4. Plan for next week**

- Stock is 7,451 - 4,900 = 2,551 units. At least 2,349 more must go into stock so that we can ship on August 28.
- August 28: handover review.

**5. Key metrics**

| Metric | Target | This week | Last week (W32) |
|---|---|---|---|
| FPY | ≥ 98.0%, 3 weeks in a row | 98.3%, week 2 | 98.0%, week 1 |
| Good-unit UPH (OEE) | ≥ 70 (77.8%), 2 weeks in a row | 70.4 (78.2%), week 1 | 67.6 (75.1%) |
| Trapped fibers at ST4 | Going down | 7 units, 0.29% | 7 units, 0.35% |
| Open MIL issues | 0 class A | 1 (0 class A) | 1 (1 class A) |

**6. Main issues**

| Issue | Action | Owner | Date |
|---|---|---|---|
| UPH is only 0.4 above the target | Check it every day; if it is below 70, find the cause the same day | Production supervisor | August 28 |
| The customer has not replaced all old pads on its 4,900 units, and old pads come off at low temperature | Replace them before installation; check progress every day | Process engineer | August 28 |
| MIL-024 dents on the color box, class C | Look at every box before packing; root cause not known yet | Buyer | September 11 |

## How to read these weekly reports

- **For yellow, look at the buffer. For red, look at the evidence.** In W23 the forecast dates did not move by a single day, but the report still had to be red: the targets were missed, and the action was neither approved nor verified.
- **Meeting the target does not always mean green.** In W25 all metrics passed, but there was no buffer left, so the status only went to yellow. See [How to set up stage gates](../../core/explanation/stage-gates.md).
- **Write only what you know.** In W23 only 10 units had been taken apart. For the rest the report says "we do not know their cause yet". See [Make progress reports verifiable](../../software/how-to/verifiable-progress-report.md).
- For a blank form, see the [Weekly report template](../../core/reference/templates/weekly-report.md).
