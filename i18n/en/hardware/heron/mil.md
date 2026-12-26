---
source: hardware/heron/mil.md
source_sha: 1455bd9f84da
---

# Heron master issue list (MIL)

This document answers: which problems came up, who owns each one, on what evidence it was closed, and what is still open at handover. It is for the project team, the production supervisor and Customer B. For the 24 issues, go straight to section 4. To follow one issue from start to finish, see section 5.

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

| Item | Details |
|---|---|
| Document | Master Issue List (MIL) |
| Version | Handover version, status as of the end of work on 2026-08-28 (Friday of W34) |
| Prepared by | Project manager; the quality engineer checks the closure evidence; for the 3 issues the quality engineer owns (MIL-013, 018, 019), the project manager checks it |
| Received by | Production supervisor, who maintains the list from next week on |

## 1. Status at handover

| Severity | Total | Closed | Open | Average days to close |
|---|---|---|---|---|
| A | 6 | 6 | 0 | 16.5 |
| B | 12 | 12 | 0 | 16.7 |
| C | 6 | 5 | 1 | 16.0 |
| Total | 24 | 23 | 1 | 16.5 |

- **No class A issue is open**, so this condition for the handover to mass production (G6) is met.
- **1 issue is left: MIL-024, dents on the color box**, class C, owned by the buyer, planned to close on 2026-09-11.
- Days are calendar days: 379 ÷ 23 = 16.5. No issue has been reopened.

## 2. Severity and closing rules

For the definitions, see the [MIL template](../../core/reference/templates/mil.md). This project applies them as follows:

- **A:** defective units have reached the customer, or a special characteristic is out of specification and the line cannot catch every case. Must be closed before the stage gate.
- **B:** the line can catch it, but it affects yield, speed or delivery.
- **C:** appearance, user manual and the like; no effect on function.

**An issue can close only when all four points are met:** there is a permanent action; the action is in place; there are data from after the action, with the number of units tested and the number defective; and if the customer is affected, the customer has confirmed.

If the same cause shows up again, reopen the original issue. If the cause is different, open a new one.

## 3. Open issues per week

The count is taken at the end of work on Friday. Issues closed on that day count as closed. Weeks with no change are not listed.

| Week | Friday | Total to date | Open | Open issue numbers |
|---|---|---|---|---|
| W5 | 2026-02-06 | 2 | 2 | 001, 002 |
| W6 | 2026-02-13 | 3 | 3 | 001, 002, 003 |
| W9 | 2026-03-06 | 5 | 2 | 004, 005 |
| W11 | 2026-03-20 | 5 | 1 | 005 |
| W14 | 2026-04-10 | 7 | 2 | 006, 007 |
| W15 | 2026-04-17 | 7 | 0 | None |
| W16 | 2026-04-24 | 8 | 1 | 008 |
| W18 | 2026-05-08 | 11 | 4 | 008, 009, 010, 011 |
| W19 | 2026-05-15 | 12 | 4 | 009, 010, 011, 012 |
| W20 | 2026-05-22 | 12 | 1 | 012 |
| W21 | 2026-05-29 | 12 | 0 | None |
| W23 | 2026-06-12 | 19 | 7 | 013 to 019 |
| W24 | 2026-06-19 | 19 | 5 | 013 to 017 |
| W25 | 2026-06-26 | 20 | 1 | 020 |
| W28 | 2026-07-17 | 20 | 0 | None |
| W29 | 2026-07-24 | 21 | 1 | 021 |
| W30 | 2026-07-31 | 22 | 1 | 022 |
| W31 | 2026-08-07 | 23 | 1 | 023 |
| W33 | 2026-08-21 | 24 | 1 | 024 |

## 4. All issues

001 to 005 came up in engineering verification (EVT), 006 and 007 at the first shots from the molds (T1), 008 to 012 in design verification (DVT), 013 to 019 in the first trial build (PVT1), 020 in the second trial build (PVT2), and the rest in mass production. The mold makes 2 parts per shot, and each position is called a cavity.

### 4.1 Issues and status

| No. | Found | Issue | Severity | Owner | Closed |
|---|---|---|---|---|---|
| MIL-001 | 2026-02-06 | Leaks, 5/30 | A | Mechanical engineer | 2026-03-06 |
| MIL-002 | 2026-02-06 | False alarms with the door closed, 4/30 | B | Electronics engineer | 2026-03-05 |
| MIL-003 | 2026-02-09 | Battery holder does not grip firmly enough; battery loose after vibration | B | Electronics engineer | 2026-03-06 |
| MIL-004 | 2026-03-03 | Light leaks out around the edge of the light pipe | C | Mechanical engineer | 2026-03-20 |
| MIL-005 | 2026-03-04 | No buffer in the delivery time of the injection molds | B | Buyer | 2026-04-10 |
| MIL-006 | 2026-04-10 | Sink marks on the upper housing | C | Mechanical engineer | 2026-04-17 |
| MIL-007 | 2026-04-10 | Flash (thin plastic that spills out) on the parting line (where the two halves of the mold meet) of the lower housing | B | Mechanical engineer | 2026-04-17 |
| MIL-008 | 2026-04-22 | Edges of the nameplate label lift at low temperature, 4/15 | C | Process engineer | 2026-05-15 |
| MIL-009 | 2026-05-06 | Screw bosses cracked after the low-temperature drop, 3/15 | A | Mechanical engineer | 2026-05-22 |
| MIL-010 | 2026-05-06 | Alarm sound level too low at -25 °C, 2/15 | A | Electronics engineer | 2026-05-20 |
| MIL-011 | 2026-05-08 | Quiescent current over the limit, 1/30 | B | Electronics engineer | 2026-05-19 |
| MIL-012 | 2026-05-12 | The user manual does not give the mounting distance for the magnet | C | Project manager | 2026-05-29 |
| MIL-013 | 2026-06-10 | Leaks, 27/500 | A | Quality engineer | 2026-06-26 |
| MIL-014 | 2026-06-10 | Stripped screws, 6/500 | B | Process engineer | 2026-06-26 |
| MIL-015 | 2026-06-10 | Low sound level, 4/500 | B | Electronics engineer | 2026-06-26 |
| MIL-016 | 2026-06-10 | Sensing distance too short, 3/500 | B | Electronics engineer | 2026-06-26 |
| MIL-017 | 2026-06-10 | Scratches, 5/500 | C | Process engineer | 2026-06-26 |
| MIL-018 | 2026-06-12 | GR&R (gauge error) of the groove depth gauge not acceptable | B | Quality engineer | 2026-06-16 |
| MIL-019 | 2026-06-12 | First-article inspection measured only cavity 1 | A | Quality engineer | 2026-06-19 |
| MIL-020 | 2026-06-24 | No replacement interval set for the gasket of the leak-test fixture | B | Process engineer | 2026-07-17 |
| MIL-021 | 2026-07-22 | A new operator forgot the nameplate label on 2 units; found before packing | B | Production supervisor | 2026-07-31 |
| MIL-022 | 2026-07-29 | Batteries arrived 2 days late | B | Buyer | 2026-08-07 |
| MIL-023 | 2026-08-03 | Customer B's trial installation: adhesive pads came off at -20 °C, 3/200 | A | Process engineer | 2026-08-21 |
| MIL-024 | 2026-08-19 | Dents on the color box, 6 of 200 boxes in a sample check | C | Buyer | **Open**, planned 2026-09-11 |

### 4.2 Root cause, action and closure evidence

An insert is a small piece of the mold that can be replaced on its own. An [ECN](ecn.md) is an engineering change notice. ST stands for station.

| No. | Root cause | Action | Closure evidence |
|---|---|---|---|
| MIL-001 leaks 5/30 | Sealing ring too thin; minimum compression ratio 10.3%, ≥ 15% required | ECN-001, cord diameter changed to 1.60 mm | 30 units retested, 0 leaks |
| MIL-002 false alarms | Threshold of the Hall sensor (it senses the magnet) too strict | Change the threshold | 30 units retested, 0 false alarms |
| MIL-003 battery loose | Terminal contacts not springy enough | Replace the terminal contacts | 10 units vibrated, 0 loose |
| MIL-004 light leak | Gap between the light pipe and the upper housing | Add a light-blocking rib before tooling | No light leaks out on a lit sample |
| MIL-005 no mold buffer | The plan left no buffer | Check progress twice a week | First shots (T1) arrived on time |
| MIL-006 sink marks | Thick plastic where the boss joins the outer wall, holding pressure (the pressure kept on the plastic while it cools in the mold) too low | Adjust the holding pressure | 10 parts from each cavity passed |
| MIL-007 flash | The parting line did not close tightly | Repair the mold | 10 new samples without flash, all from cavity 1 |
| MIL-008 label edges lift | The label adhesive gets hard at low temperature | Change the label adhesive | 15 units at -25 °C, 0 lifted edges |
| MIL-009 screw bosses crack | Root of the boss too thin, torque too high | ECN-002, thicker bosses, torque changed to 0.45 N·m | 15 units retested, 0 cracked; see section 7 of the [DVT report](dvt-report.md) |
| MIL-010 low sound at -25 °C | At low temperature, the drive frequency no longer matches the buzzer | Change the drive frequency | 30 units at -25 °C, all ≥ 75 dB |
| MIL-011 current over limit | PCBA (circuit board) not cleaned well enough; residue leaked current | Supplier S adds a sampling check for ionic residue | Passed after it was cleaned again, and the first sampling check passed. Added after closing: 467 units tested in PVT1, 0 over the limit |
| MIL-012 manual incomplete | The sensing distance was left out of the manual | Add a drawing and the dimension: within 12 mm | New version confirmed by Customer B's representative |
| MIL-013 leaks 27/500 | 22 units: groove depth of cavity 2 out of tolerance; 5 units: trapped fiber | ECN-003; add ionized air (it removes static) before ST1 to remove dust | See section 5 |
| MIL-014 stripped screws | The torque screwdriver was too fast and damaged the thread | Speed from 600 down to 400 rpm | PVT2 1/300 |
| MIL-015 low sound level | Burrs blocked the sound hole | Add a check of the sound hole | PVT2 1/296 |
| MIL-016 sensing too short | Magnet polarity reversed | Add a polarity mark to incoming magnets | PVT2 1/296 |
| MIL-017 scratches | Units knocked against each other in the transfer trays | Add dividers | PVT2 1/294 |
| MIL-018 gauge not acceptable | The caliper's error takes up 41.2% of the tolerance; the limit is 30% | Change to the dedicated dial-gauge fixture | Repeated: 8.8%, see the [gauge and capability report](msa-capability.md) |
| MIL-019 only cavity 1 measured | Everybody assumed that both cavities were the same; all the DVT lower housings were from cavity 1, and nobody asked about it | Measure every cavity at first article; require every cavity in sample deliveries and builds | Data judged again under the new rule: it would have stopped cavity 2 |
| MIL-020 gasket life not set | The gasket was not listed as a wear part | Set the replacement at 20,000 cycles | After 20,000 empty cycles, the reference unit passed |
| MIL-021 label missing | The operator had to remember it, with no reminder | Add a barcode scan at ST7; no label, no release | 10 tries with a unit without a label, all stopped |
| MIL-022 batteries late | Supplier D delivered late, and there was only 1 week of stock | Raise safety stock to 2 weeks | In place on 2026-08-07 |
| MIL-023 adhesive pads come off | Room-temperature adhesive pad; never tested on a freezer | ECN-004; send new pads for the 4,900 units already shipped | 200 units at -25 °C, 0 came off; received by the customer on August 21 |
| MIL-024 dents on color box | Not known yet. Check the incoming boxes first, then the stacking | Temporary: look at every box before packing | Required: root cause written down, and two batches in a row with no dents in the sample check |

- **MIL-014 to 017** were closed under the rule set before PVT2 started: no more than 1 unit each. The numbers are too small to say more than "the direction is right". Mass production checks them every week. The denominators for PVT1 are the units put in; for PVT2 they are the units actually tested at the station.
- **MIL-023:** Customer B agreed in writing on 2026-08-12, and we switched on August 17. When the issue was closed on August 21, all new units and all units in stock had the new pads, so we counted the action as "in place". The customer had agreed to the new material in writing, had received the new pads, and had promised to replace the old ones before installation, so we counted that as "the customer has confirmed". The pads on the 4,900 units at the customer were not all replaced yet. There was no separate issue for this; it was in section 6 of the W33 [weekly report](weekly-reports.md). The process engineer checked the progress every day, and on August 28 the customer replied that all were replaced. A safer way is to open a separate issue for the replacement, with an owner and a date, and close it only when the last pad is replaced.
- **MIL-024:** if we have to change the material or the structure of the color box, open an ECN first.

## 5. How one class A issue went from start to finish: MIL-013

| Date | Status | What was done | Evidence |
|---|---|---|---|
| Wed, June 10 | Open | Rated class A. None of the 500 PVT1 units is shipped | ST4 tested 494 units, 27 leaked |
| Fri, June 12 | Finding the cause | 10 leaking units taken apart and sent to the CMM (coordinate measuring machine); MIL-018 and 019 opened | All from cavity 2, all with a groove depth above the upper limit of 2.05 mm |
| Mon, June 15 | Taking action | The other 17 units taken apart; ECN-003 approved | 5 units with trapped fiber, 12 units without fiber |
| Tue, June 16 | Taking action | New fixture accepted; those 12 units measured | All 12 also out of tolerance, 10 + 12 = 22 units |
| Fri, June 19 | Taking action | Insert replaced; first-article rule changed to measure every cavity | No molded parts yet, so this does not count as verification |
| Mon, June 22 | Verifying | Ionized air blower installed | First articles of both cavities passed |
| Wed, June 24 | Verifying | PVT2 ran 300 units | ST4 tested 299 units, 3 leaked: trapped fiber 1, ring not fully seated 2, groove depth out of tolerance 0 |
| Thu, June 25 | Verifying | Both cavities measured, 100 parts each | 0 out of tolerance. Process capability Ppk 2.03 and 1.98, ≥ 1.67 required |
| Fri, June 26 | Closed | The meeting looked at the evidence and agreed | The groove depth cause is gone; trapped fiber down from 5/494 to 1/299 |

- **The cause is different from MIL-001**, so we opened a new issue. For the escape causes, see the [leak FACA](faca-leak.md).
- **The 2 units with the ring not fully seated** were followed under the gate conditions of trial build exit (G4): a ring-pressing step was added to the work instruction, done by 2026-07-17; see the [trial build report](trial-report.md).
- **After closing,** 10,000 units were put into mass production: 0 leaks caused by the groove depth, and 34 units with trapped fiber (0.34%), checked every week. The first two weeks had 3 + 5 = 8 units, within the limit of 9.

## How to read this document

- **Read the closure evidence first, then the word "closed".** "Improved, keep monitoring" is not evidence. See [Run a MIL meeting and drive issues to closure](../../core/how-to/run-mil.md).
- **Write only one owner for each issue.**
- **When something looks similar, go back to the old issues.** If somebody had asked one more question when the label edges lifted, "what else is stuck on?", the adhesive pads might have been tested in DVT. See [Root-cause thinking](../../core/explanation/root-cause-thinking.md).
