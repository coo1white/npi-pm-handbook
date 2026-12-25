---
source: hardware/heron/charter.md
source_sha: db1c941048da
---

# Heron project charter

This document answers: why we do this project, what counts as success, how much we spend, when we deliver, and who is responsible. It is for the project team, management, and anyone who takes over later.

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

| Item | Details |
|---|---|
| Version and date | V1.0, 2026-01-05 (kickoff G0) |
| Prepared by / approved by | Project manager, Manufacturer H / project sponsor (the manager who approves this money) |
| Customer confirmation | Customer B's representative, sections 2, 3, 4, 7 and 8 only |
| Confidentiality | Internal document. The customer receives only sections 2, 3, 4, 7, 8 and 11 |

All amounts are in RMB, without tax and without freight.

## 1. Background and goals

When a freezer door is not fully closed, the temperature inside rises and the food may spoil. Customer B is a commercial freezer brand and wants a **door-open alarm**: battery-powered, using a magnet to sense the door, and sounding when the door has been open for more than 60 seconds. Manufacturer H is responsible for design and production.

The project succeeds only if it does all five of these:

1. Deliver the first 1,500 units on 2026-07-31.
2. Meet every specification in section 3.
3. Total unit cost ≤ RMB 36.00, of which material ≤ RMB 29.00.
4. One-time investment of no more than RMB 429,000 (including the contingency reserve).
5. Hand over to production on 2026-08-21. For the conditions to pass the gate, see G6 in section 8.

## 2. Scope

**In scope:** mechanical and electronic design; injection molds, sealing ring mold, test equipment, assembly fixtures and inspection fixtures; prototype builds, trial builds, reliability testing, certification; the approval package for mass production, ramp-up (raising output week by week to the full rate), and handover to production.

**Out of scope:** changes to the freezer or its door; a network connection or a phone app; a second color, size or model; a second set of molds or production line; installation on the freezer (Customer B installs it; we provide the manual).

To add anything from the out-of-scope list, raise a change first, work out the money and the time, and then decide.

## 3. Product specifications and special characteristics

| Item | Requirement |
|---|---|
| Alarm condition | Door open for more than 60 seconds |
| Sensing distance | Magnet within 12 mm is read as "door closed" |
| Protection rating | IP65 (keeps out dust and water jets) |
| Operating temperature | -25 °C to 40 °C |
| Battery life | ≥ 3 years |

If a special characteristic (SC) drifts, it affects sealing, the alarm or battery life. These are watched separately from the first build on:

| ID | Characteristic | Specification | How it is measured |
|---|---|---|---|
| SC1 | Seal groove depth, lower housing | 2.00 ± 0.05 mm | Digital caliper |
| SC2 | Housing screw torque | 0.50 ± 0.05 N·m | Torque meter, used every shift to check the torque screwdriver (the power tool that drives the screws) |
| SC3 | Airtightness of the complete unit | Fill with air to 10 kPa, pressure drop ≤ 80 Pa in 10 s | Every unit |
| SC4 | Alarm sound level | ≥ 75 dB (1 m, -25 °C to 40 °C) | Every unit at room temperature, sampling at low temperature |
| SC5 | Quiescent current (what the unit draws when the alarm is not sounding) | ≤ 12 µA | Every unit |

Two design values have only been calculated. They will be checked later with measured data:

- **Sealing ring cord diameter 1.50 mm.** Gap = groove depth 2.00 - rib height on the upper housing 0.80 = 1.20 mm. Nominal compression ratio (how much the ring is squashed) = (1.50 - 1.20) ÷ 1.50 = 20.0%; the requirement is 15% to 35%. The smallest and largest values after tolerance stack-up (the allowed deviations of all the parts added up) are not calculated yet. This must be done before G1.
- **1/2AA lithium thionyl chloride battery, 1,200 mAh.** At -25 °C we count 60% as usable, which is 720 mAh. Use over 3 years = quiescent 315.4 (12 µA) + alarm 243.3 (8 mA, 100 s a day) = 559 mAh. Margin 720 ÷ 559 = 1.29 times, without subtracting the charge the battery loses on its own (self-discharge).

## 4. Quantity and price

| Item | Value |
|---|---|
| Yearly demand | 120,000 units, 10,000 a month on average |
| Peak | 11,500 units a month |
| First delivery | 1,500 units, on 2026-07-31 |
| Selling price | RMB 46.00/unit |

One shift is 22 days a month × 7.5 h of net running time = 165 h. The peak needs 11,500 ÷ 165 = 69.7 units/h. So the line target is ≥ 70 good units per hour (UPH, units per hour). A good unit is one that passes the first time, with no rework.

## 5. Cost targets and kickoff estimate

| Cost item | How it is calculated | RMB/unit |
|---|---|---|
| Material | Total of the [BOM](bom.md) (bill of materials), Rev A | 28.75 |
| Labor | 8 people × 8 h × RMB 36 ÷ (70 units/h × 7.5 h) | 4.39 |
| Manufacturing overhead | Allocated per unit | 1.60 |
| Scrap | Material 28.75 × 1% | 0.29 |
| **Total unit cost** | 28.75 + 4.39 + 1.60 + 0.29 | **35.03** |

- The margin is very small: total cost 36.00 - 35.03 = RMB 0.97, material 29.00 - 28.75 = RMB 0.25. Gross profit = 46.00 - 35.03 = RMB 10.97/unit, or 23.8% of the selling price.
- 8 people = 1 at each of the 7 stations + 1 line leader who also refills material. Stations: ST1 fit the sealing ring in the lower housing, ST2 fit the PCBA (the circuit board with its components mounted) and the battery, ST3 close the housing and drive the screws, ST4 leak test, ST5 functional test, ST6 apply the label and the adhesive pads and inspect by eye, ST7 packing.

## 6. One-time investment budget

One-time investment (NRE, non-recurring engineering) is spent only once.

| Item | Budget (RMB) |
|---|---|
| Injection molds (upper housing 1 mold with 2 cavities, lower housing 1 mold with 2 cavities, including the light pipe insert) | 164,000 |
| Sealing ring mold | 12,000 |
| Leak testers, 2 | 76,000 |
| Functional test fixture | 45,000 |
| Assembly fixtures and inspection fixtures | 18,000 |
| Reliability testing | 32,000 |
| Certification | 28,000 |
| Samples and prototype material (EVT, DVT) | 15,000 |
| Subtotal | 390,000 |
| Contingency reserve 10% | 39,000 |
| **Total** | **429,000** |

- 1 mold with 2 cavities: one mold makes 2 parts per shot, and each position is called a cavity. An insert is a small piece of the mold that can be replaced on its own.
- PVT material is paid from production start-up expenses and is not in the total: at most 800 units × 28.75 = RMB 23,000.
- Mold modifications and retests are paid from the contingency reserve. For who approves, see section 9.
- **Until G2 is passed, the injection mold order is not placed.**
- If the whole budget is spent, we break even at 429,000 ÷ 10.97 ≈ 39,107 units, about 3.9 months at the average monthly demand.

## 7. Milestone baseline

The baseline is the set of dates fixed today, used for comparison later. Week 1 (W1) starts on 2026-01-05. The plan at task level goes into the [project schedule](schedule.md).

| Milestone | Baseline | Week |
|---|---|---|
| Kickoff G0 | 2026-01-05 | W1 |
| DFM review complete G1 | 2026-01-23 | W3 |
| EVT build, 30 units | 2026-02-06 | W5 |
| EVT exit G2 | 2026-03-06 | W9 |
| Tooling start | 2026-03-09 | W10 |
| First shots from the molds T1 | 2026-04-10 | W14 |
| DVT build, 100 units | 2026-04-22 | W16 |
| DVT exit G3 | 2026-05-15 | W19 |
| PVT1 trial build, 500 units (last day) | 2026-06-03 | W22 |
| PVT rerun window | 2026-06-17 | W24 |
| PVT exit G4 | 2026-06-19 | W24 |
| PPAP submission | 2026-06-26 | W25 |
| PPAP approval | 2026-07-08 | W27 |
| Mass production start G5 | 2026-07-13 | W28 |
| **First delivery, 1,500 units (fixed customer date)** | **2026-07-31** | **W30** |
| Handover to mass production G6 | 2026-08-21 | W33 |
| Lessons learned review | 2026-08-28 | W34 |

- DFM (Design for Manufacturing) review: before tooling, the factory and the suppliers look for places on the drawings that are hard to make.
- EVT, DVT, PVT (Engineering / Design Verification Test, Production Validation Test): engineering verification, design verification and production validation.
- PPAP (Production Part Approval Process): the package the customer approves before mass production.
- **The PVT rerun window is a deliberate buffer.** If the first trial build (PVT1) misses its targets, we fix things here and run again without moving the later dates.

## 8. Stage gates and exit conditions

Each gate has only one decision maker. Everyone else provides evidence and opinions.

| Gate | Decision maker | Evidence needed to pass |
|---|---|---|
| G0 Kickoff | Project sponsor | This document |
| G1 DFM review complete | Customer B's representative | Every [DFM comment](dfm.md) has a decision; the seal tolerance stack-up is calculated; the customer has answered Q1 and Q2 in section 11 in writing |
| G2 EVT exit | Project sponsor | 30 units have finished functional and leak testing; every failure has a cause and an action; all class A issues are closed; the drawings can be released for tooling |
| G3 DVT exit | Customer B's representative | 100 units are tested as planned; the specifications in section 3, low temperature, drop and vibration all pass; the first shots pass inspection against the drawings; all class A issues are closed |
| G4 PVT exit | Project sponsor | Real production line, regular operators; first pass yield (FPY, the share of units that pass the first time) ≥ 97.0%; good-unit UPH ≥ 70; for SC1, GR&R ≤ 10% and Ppk ≥ 1.67; all class A issues are closed |
| G5 Mass production start | Project sponsor | Customer B has approved the PPAP; work instructions and the control plan are released; all material has arrived; operators are trained and qualified |
| G6 Handover to mass production | Production supervisor | FPY ≥ 98.0% for 3 weeks in a row; good-unit UPH ≥ 70 for 2 weeks in a row; all class A issues are closed, and every other open issue has an owner and a date; control plan, work instructions and spare parts are handed over; the first delivery went out on time; the production supervisor signs |

- GR&R (gage repeatability and reproducibility) is how much of the tolerance band is taken up by error from the gauge and the people measuring. Above 10% and up to 30%, it can be accepted only with conditions, with the use and the reason written down. Above 30% is not accepted.
- Ppk is the initial process capability, also called the process performance index. It shows how much room the data has before the upper and lower specification limits. Larger is better.
- Issues are divided into classes A, B and C. Class A is the most serious. They are recorded in the [issue list](mil.md).
- **Conditional exit:** if only class B and C issues are open, the project can pass with them. Each one needs a temporary action, an owner, a close date and the decision maker's written agreement. An issue that would affect what the next stage has to verify cannot be carried over.

## 9. Roles

| Job | Owner | Support |
|---|---|---|
| Schedule, budget, weekly reports, issue list, customer communication | Project manager | All roles |
| Housing, sealing, drawings, technical requirements for the molds | Mechanical engineer | Process engineer, Supplier M (injection molding), Supplier G (sealing ring) |
| PCBA, sensing, sound level, battery use, certification | Electronics engineer | Supplier S (PCBA), Supplier D (battery), quality engineer |
| Process, stations, fixtures, work instructions | Process engineer | Production supervisor |
| Inspection, measurement system, reliability testing, PPAP package | Quality engineer | All engineers |
| Supplier lead times, material prices | Buyer | Project manager |
| People, training, line planning, taking over after mass production starts | Production supervisor | Process engineer, quality engineer |

The project manager can decide anything that does not change a specification, move the baseline or use the contingency reserve. Anything beyond that needs the project sponsor's approval. Changes to appearance, performance specifications, installation method or selling price also need Customer B's written agreement.

## 10. Main risks

The project manager rates the risks again every week and before each gate.

| ID | Risk | Likelihood / impact | Action | Owner |
|---|---|---|---|---|
| R1 | With tolerance stack-up the sealing ring is not pressed tightly enough, and the leak test or IP65 fails | Medium / high | Finish the stack-up before G1; leak-test all 30 EVT units | Mechanical engineer |
| R2 | At -25 °C plastic gets brittle, the alarm gets quieter and battery capacity falls | Medium / high | Include low temperature, low-temperature drop and low-temperature sound level in DVT | Quality engineer |
| R3 | Door gaps differ between freezers, causing false alarms or missed alarms | Medium / medium | Test for false alarms already in EVT; confirm the installation conditions with Customer B | Electronics engineer |
| R4 | Batteries or PCBAs are ordered late and there is no material (lead times 8 weeks and 6 weeks) | High / high | Manage by the latest order dates, checked once a week | Buyer |
| R5 | Only 32 days from tooling start to first shots. If the molds are late, DVT is late too | Medium / high | Agree the mold schedule before G2; check progress every week after tooling starts | Buyer |
| R6 | The Spring Festival shutdown (2026-02-14 to 02-24) falls in the middle of EVT | Medium / medium | Finish the build before the holiday; plan the tests for after the restart | Project manager |
| R7 | The line target is 70 units/h and the peak needs 69.7, so there is almost no margin | Medium / medium | Run the trial build continuously and measure the real UPH; if it is not enough, work overtime first | Process engineer |
| R8 | Material is only RMB 0.25 below its target | Medium / medium | Recalculate the cost at every material change; lock in prices for the main parts first | Buyer |
| R9 | The yearly demand is a forecast, not an order. If the customer changes the design after tooling, nobody has agreed to cover it | Medium / high | Agree in writing: customer changes after tooling are quoted separately and get their own lead time | Project manager |

- The method and the full table for the latest order dates go into section 6 of the [project schedule](schedule.md). The first order is the DVT batteries, on 2026-02-13.
- EVT cannot wait for normal lead times: the batteries come from stock and the PCBAs from a prototype run.
- Three orders for PVT and mass production material must be placed before G3: PVT batteries 2026-04-01, PVT PCBAs 2026-04-15, batteries for the first mass production order 2026-05-13. If the design changes, this material may be scrapped, so the project sponsor approves each one separately before its order date.

## 11. Still to be decided

| ID | Question | Who must answer | Latest date |
|---|---|---|---|
| Q1 | Is the assumption of 10 alarms a day, 10 s each, right? | Customer B's representative | 2026-01-23 (G1) |
| Q2 | Conditions and pass criteria for the drop, vibration and low-temperature tests | Customer B's representative | 2026-01-23 (G1) |
| Q3 | Which documents the PPAP must contain, and at which level | Customer B's representative | 2026-05-15 (G3) |

## 12. Approval

| Role | What they confirm | Decision | Date |
|---|---|---|---|
| Project manager (prepared) | Whole document | Submitted | 2026-01-05 |
| Project sponsor (approval) | Goals, budget of RMB 429,000, milestone baseline | Project approved | 2026-01-05 |
| Customer B's representative (confirmation) | Sections 2, 3, 4, 7 and 8 | Confirmed | 2026-01-05 |

After approval, any change to the goals, the budget or the baseline goes through the change process, with the reason, the impact and the approver written down.

## How to read this document

- **The numbers stop at kickoff day.** The cord diameter and the torque were changed later. This page was not edited afterwards. For what changed, see the [change records](ecn.md).
- **Write the exit conditions at the start.** If you wait for the data before you set the pass limit, the limit drifts toward the data. See [How to set up stage gates](../../core/explanation/stage-gates.md).
- **What you don't do matters as much as what you do.** Anything not written down clearly often ends up as work nobody pays for. See the tutorial, [Kickoff and requirements](../tutorial/01-kickoff.md).
