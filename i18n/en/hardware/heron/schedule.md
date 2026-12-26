---
source: hardware/heron/schedule.md
source_sha: 3686aa43b30e
---

# Heron project schedule

This document answers: which day each task starts and ends, who owns it, and what a delay affects. It is for the project team and Customer B.

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

| Version | Date | Content | Approved by |
|---|---|---|---|
| Rev A (baseline) | 2026-01-09 | Sections 1 to 6 | Project sponsor; Customer B's representative confirms the milestones |
| Rev B (replan) | 2026-05-22 | Forecast after the DVT exit was 7 days late, section 7 | Project sponsor; Customer B's representative confirms the milestones |
| Added note | 2026-09-04 | Final actual dates, section 8 | No approval needed |

The project manager prepared all of them. The baseline is the version used for comparison. When dates change, you issue a new version and leave the baseline alone.

## 1. Planning backward from the customer's date

The first delivery of **1,500 units is due on 2026-07-31 (Friday)**. This day cannot move.

1. **How many weeks of output we need.** The plan is to start 600 units in week 1 and 1,000 units in week 2, with scrap at 1%: (600 + 1,000) × 99% = 1,584 units, 84 more than 1,500. Week 1 alone is not enough.
2. **The latest day mass production can start.** Counting back two weeks gives 2026-07-20. This works only if the 1,000 units of week 2 are finished by the end of work on Thursday, which is 250 units a day. At the target of 70 units/h that takes 3.6 hours. Even at 35 units/h it takes 7.1 hours. One shift has 7.5 hours of net running time, so it is enough.
3. **Work back from there.** From G3 to G5, every milestone is planned 7 days before its latest date: G5 latest 2026-07-20, planned 2026-07-13; G4 latest 2026-06-26, planned 2026-06-19; G3 latest 2026-05-22, planned 2026-05-15.

## 2. Milestones

The dates of all milestones are in section 7 of the [project charter](charter.md), and the conditions for each gate are in section 8.

- EVT, DVT, PVT (Engineering / Design Verification Test, Production Validation Test): engineering verification, design verification and production validation.
- PVT1 is the first trial build. If it misses its targets, we build again in the rerun window. This is called PVT2.
- DFM review: finding the places on the drawings that are hard to make, before tooling. T1: the first shots from the molds. PPAP (Production Part Approval Process): the package the customer approves before mass production.
- FPY (first pass yield): the share of units that pass the first time, with no rework. UPH (units per hour): good units per hour.

## 3. Task table

**These three tables show Rev A, the baseline.** The dates after the DVT exit were replanned on May 22, see section 7. All dates are in 2026. Tasks are planned from Monday to Friday. No tasks are planned on these days: Spring Festival shutdown February 14 to February 24, Qingming April 6, Labor Day May 1 to May 5. On June 19, the Dragon Boat Festival, the factory works overtime and the G4 review goes ahead.

Float is how many working days a task can be late without affecting what comes next. A float of 0 means the task is on the critical path. IDs starting with L under "Depends on" are the long-lead parts in section 6.

**Design and EVT**

| ID | Task | Depends on | Start | End | Float | Owner |
|---|---|---|---|---|---|---|
| T01 | Kickoff review, first version of the schedule | G0 | January 5 | January 9 | 2 | Project manager |
| T02 | Mechanical and circuit design, DFM review | G0 | January 5 | January 23 | 0 | Mechanical engineer |
| **G1** | DFM review complete | T02 |  | January 23 |  | Customer B's representative |
| T03 | EVT material: prototype PCBAs, battery samples, sealing ring mold and samples | T01 | January 12 | February 2 | 2 | Buyer |
| T04 | CNC housings, 30 sets | G1 | January 26 | February 4 | 0 | Mechanical engineer |
| T05 | EVT build, 30 units | T03, T04 | February 5 | February 6 | 0 | Process engineer |
| T06 | EVT tests and improvements (with an 11-day shutdown in the middle) | T05 | February 9 | March 5 | 0 | Electronics engineer |
| T07 | Injection mold design and review | G1 | February 9 | March 5 | 1 | Mechanical engineer |
| **G2** | EVT exit | T06 |  | March 6 |  | Project sponsor |

**Molds and DVT**

| ID | Task | Depends on | Start | End | Float | Owner |
|---|---|---|---|---|---|---|
| T08 | Build the injection molds, up to T1 | G2, T07 | March 9 | April 10 | 0 | Buyer |
| T09 | T1 dimension checks, mold repair | T08 | April 13 | April 17 | 0 | Mechanical engineer |
| T10 | Mold the DVT parts; build 100 units on April 22 | T09, L1, L2 | April 20 | April 22 | 0 | Process engineer |
| T11 | DVT tests and report | T10 | April 23 | May 14 | 0 | Quality engineer |
| T12 | Leak testers, functional test fixture, assembly fixtures: purchase and acceptance | G2 | March 9 | May 8 | 5 | Process engineer |
| **G3** | DVT exit | T11 |  | May 15 |  | Customer B's representative |

**PVT to handover**

| ID | Task | Depends on | Start | End | Float | Owner |
|---|---|---|---|---|---|---|
| T13 | Install and debug the line, work instructions, training | G3, T12 | May 18 | May 29 | 0 | Process engineer |
| T14 | Send samples for certification, receive the report | G3 | May 18 | June 18 | 1 | Electronics engineer |
| T15 | PVT1 trial build, 500 units | T13, L3, L4 | June 1 | June 3 | 0 | Production supervisor |
| T16 | PVT1 issue analysis and improvements (buffer) | T15 | June 4 | June 16 | 0 | Quality engineer |
| T17 | PVT rerun, organize the data (buffer) | T16 | June 17 | June 18 | 0 | Production supervisor |
| **G4** | PVT exit | T17 |  | June 19 |  | Project sponsor |
| T18 | PPAP package: the part that doesn't wait for rerun data | T15 | June 4 | June 18 | 1 | Quality engineer |
| T19 | PPAP package: add trial build data, internal review, submit | G4, T14, T18 | June 22 | June 26 | 0 | Quality engineer |
| T20 | Customer B reviews the PPAP | T19 | June 29 | July 8 | 0 | Project manager |
| T21 | Preparation for mass production: people in position, first material on the line | T20, L5, L6 | July 9 | July 10 | 0 | Production supervisor |
| **G5** | Mass production start | T21 |  | July 13 |  | Project sponsor |
| T22 | Ramp-up weeks 1 and 2, start 1,600 units | T21 | July 13 | July 24 | 0 | Production supervisor |
| T23 | Outgoing inspection and packing of the first 1,500 units | T22 | July 27 | July 27 | 4 | Quality engineer |
| **Delivery** | **First 1,500 units** | T23 |  | **July 31** |  | Set by Customer B |
| T24 | Ramp-up weeks 3 to 6 | T22 | July 27 | August 21 | 0 | Production supervisor |
| **G6** | Handover to mass production | T24 |  | August 21 |  | Production supervisor |
| T25 | Lessons learned review | T24 | August 24 | August 28 | 0 | Project manager |

- T03: EVT cannot wait for normal lead times. The PCBAs (circuit boards with their components mounted) come from a prototype run, and the batteries come from stock.
- T06, T11: the leak testers are not accepted until May 8. Before that, the tests are done under the same conditions in the lab of Supplier G, the sealing ring supplier.
- The float of T23 is measured against July 31.

## 4. Critical path

The critical path is the longest chain of tasks. If any task on it is 1 day late, everything after it is late too, unless you use the buffer:

T02 → T04 → T05 → T06 → T08 → T09 → T10 → T11 → T13 → T15 → T16 → T17 → T19 → T20 → T21 → T22 → T24 → T25

Every week, look at two tasks first. Building the injection molds (T08) takes the longest, 24 working days, and is in the hands of Supplier M. The DVT tests (T11) take 13 working days, and any problem they find means a fix and a retest. Watch T07, T14 and T18 just as closely, because they have only 1 day of float.

## 5. Where the buffer is

The buffer sits in two places only, written down where everyone can see it. No extra days are hidden inside single tasks.

- **PVT rerun window (T16, T17):** June 4 to June 17, 10 working days. June 18 is for putting the data together and does not count as part of the window. PVT1 is the first time 500 units are built in a row on the real production line, so new problems are most likely to appear here. If it misses its targets, we fix the problems here and run again.
- **Before mass production starts:** 7 days, used if anything earlier is late.
- If PVT1 meets its targets the first time, G4 can move from June 19 to June 5, 14 days earlier. But the PPAP has to wait for the certification report (T14), so submission can only move from June 26 to June 25.
- Material for 800 units is prepared for PVT: 500 for PVT1 and up to 300 for PVT2.
- The project manager decides when to use the buffer, and writes it in that week's [weekly report](weekly-reports.md).

## 6. Long-lead parts

The battery takes 8 weeks and the PCBA 6 weeks. **Latest order date = arrival date - lead time. Arrival date = 3 working days before the start of work.** If the result is not a working day, move it to the last working day before it.

| ID | Part and use | Arrival date | Calculation | Latest order | Depends on |
|---|---|---|---|---|---|
| L1 | Battery, DVT (work starts April 22) | April 17 | April 17 - 56 days = February 20, shutdown, so move it earlier | **February 13** | G1 |
| L2 | PCBA, DVT (work starts April 22) | April 17 | April 17 - 42 days = March 6 | **March 6** | G2 |
| L3 | Battery, PVT (work starts June 1) | May 27 | May 27 - 56 days = April 1 | **April 1** | G2 |
| L4 | PCBA, PVT (work starts June 1) | May 27 | May 27 - 42 days = April 15 | **April 15** | G2 |
| L5 | Battery, first mass production order (work starts July 13) | July 8 | July 8 - 56 days = May 13 | **May 13** | G2 |
| L6 | PCBA, first mass production order (work starts July 13) | July 8 | July 8 - 42 days = May 27 | **May 27** | G3 |

- **L1 crosses the Spring Festival.** If Supplier D adds the 11 shutdown days on top, the order must be placed by February 9. The buyer gets a written arrival date by February 6.
- **L3, L4 and L5 are ordered before G3. This is a risk purchase:** if the design changes, the material may be scrapped. The project sponsor approves each one separately before its order date.
- The first mass production order covers parts for at least 1,600 units. Week 3 starts on July 27, so its batteries must be ordered by May 27.
- All other parts take 3 weeks at most. Order by May 6 for PVT and by June 17 for mass production.

## 7. Rev B: replan of 2026-05-22

**What happened.** After the DVT low-temperature drop test, 3/15 units had cracked screw bosses ([issue list](mil.md) MIL-009, found on May 6). Engineering change [ECN-002](ecn.md) (thicker screw bosses) was approved on May 8. From May 15 to May 21, 15 units were retested, with 0 cracks. G3 is passed today, 7 days later than the baseline.

**How we replan.** Everything after G3 moves back by 7 days. **The first delivery date of July 31 does not change.** All dates after G3 are forecasts.

| Milestone | Rev A baseline | Rev B | Rev B week | Difference |
|---|---|---|---|---|
| DVT exit G3 | 2026-05-15 | 2026-05-22 | W20 | +7 days |
| PVT1 trial build, 500 units (last day) | 2026-06-03 | 2026-06-10 | W23 | +7 days |
| PVT rerun window | 2026-06-17 | 2026-06-24 | W25 | +7 days |
| PVT exit G4 | 2026-06-19 | 2026-06-26 | W25 | +7 days |
| PPAP submission | 2026-06-26 | 2026-07-03 | W26 | +7 days |
| PPAP approval | 2026-07-08 | 2026-07-15 | W28 | +7 days |
| Mass production start G5 | 2026-07-13 | 2026-07-20 | W29 | +7 days |
| **First delivery, 1,500 units** | **2026-07-31** | **2026-07-31** | W30 | **0 days** |
| Handover to mass production G6 | 2026-08-21 | 2026-08-28 | W34 | +7 days |
| Lessons learned review | 2026-08-28 | 2026-09-04 | W35 | +7 days |

At task level, T13 to T25 are all 7 days later than in Rev A, with two exceptions: T22 runs from July 20 to July 30, and T23 is on July 31. If we simply moved them back too, outgoing inspection would fall on August 3 and the first delivery would be late. So the 1,000 units of week 2 are now built from Monday to Thursday, 250 a day, and inspected, packed and shipped on July 31.

**How much buffer is left.**

- The 7 days before mass production are used up. If G5 slips by one more day, the first delivery is at risk.
- The PVT rerun window is still there: June 11 to June 24, 10 working days. If PVT1 meets its targets the first time, G4 can move up to June 12. But the certification report doesn't arrive until June 25, so the PPAP can be submitted on July 2 at the earliest, only 1 day earlier.
- We are not cutting the rerun window. It is the last buffer.

**Material.** The batteries and PCBAs for PVT are already ordered and arrive on May 27 as planned. The batteries for the first mass production order were ordered on May 13 and arrive on July 8, 7 days before the new need date of July 15. The PCBAs could wait until June 3, but we still order them on May 27.

| Action | Owner | Latest |
|---|---|---|
| Send the Rev B milestones to Customer B, explain the reason, and state that July 31 does not change | Project manager | May 22 |
| Confirm with Supplier S that this batch of PVT PCBAs already includes the actions for MIL-010 (sound level at low temperature) and MIL-011 (quiescent current) | Electronics engineer | May 26 |
| Ask Customer B to keep the people who review the PPAP available from July 6 to July 15 | Project manager | May 29 |
| Plan people for 250 units a day in week 2 | Production supervisor | July 3 |

**When to report again at once:** if PVT2 on June 24 misses its targets, or the PPAP is not approved by July 15, tell Customer B the same day.

## 8. Final actual dates (note added 2026-09-04)

- The internal milestones after G3 all fell on the days forecast in Rev B. The first 1,500 units were delivered on time on 2026-07-31. The handover was on 2026-08-28, 7 days later than the baseline; see the [lessons learned review](retro.md).
- PVT1 missed its target: FPY 91.0% (target 97.0%). The rerun window was used. PVT2 ran on June 24 with 300 units, FPY 97.7% and good-unit UPH 73.3, and met the targets.
- The first two weeks of mass production put 594 + 991 = 1,585 units into stock.
- During mass production a battery delivery came 2 days late (MIL-022). After that, safety stock (extra parts kept in case a delivery is late) went from 1 week to 2 weeks.

## How to read this document

- **Start from the date that cannot move, then work out how fast you have to go.** If you plan forward from today, you often find out only at the end that you can't make it. See [Build a project schedule](../../core/how-to/build-schedule.md).
- **Replanning does not mean adding 7 days to everything.** After moving the dates, go back and check them against the customer's date.
- **Long-lead parts often have to be ordered before the gate is passed.** Write down first who approves, and who carries the cost if the design changes. See [Materials and change management quick reference](../reference/materials-and-changes.md).
