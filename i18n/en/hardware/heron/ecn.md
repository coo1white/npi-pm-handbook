---
source: hardware/heron/ecn.md
source_sha: c863320bade6
---

# Heron change records (ECN)

This document answers: what was changed on Heron, why, from which unit on the new version starts, and what happens to the old parts. It is for production, quality, the buyer and Customer B.

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

| Item | Details |
|---|---|
| Document | Summary of Engineering Change Notices (ECN) |
| Version | Handover version, as of 2026-08-28 |
| Prepared by / approved by | Project manager / project sponsor |
| Distribution | Internal. The version for Customer B leaves out the costs and the cost per unit |

All amounts are in RMB, without tax and freight.

## 1. Conclusions

- All 4 ECNs are approved and switched over, and no change is in progress. Each one was tested, **but the evidence for ECN-002 is still weak**: 15 new units were retested with 0 cracks, and the customer released it on that basis. This does not yet prove that the cracking is solved; see section 5.
- The one-time cost was 2,800 + 11,000 + 9,500 + 1,800 = **RMB 25,100**, all paid from the contingency reserve. The material cost per unit went up by 0.05 + 0.14 = **RMB 0.19**.
- Only ECN-002 affected a milestone: DVT exit was 7 days late. The first delivery was on time on 2026-07-31.

## 2. When an ECN is needed

EVT, DVT and PVT are engineering verification, design verification and production validation. The dividing line is DVT exit (G3, 2026-05-22):

| What changes | Before G3 | After G3 |
|---|---|---|
| Special characteristic, specification of a part number | ECN | ECN |
| Mold | ECN. If the first shots only need a repair back to the drawing, record it in the MIL | ECN, also for repairs back to the drawing |
| Other small design changes | Change the drawing and record it in the [MIL](mil.md) | ECN |
| Supplier | Depends on the size of the change | ECN |
| Process parameters, manufacturing methods, inspection methods | Change the work documents | Issue a new version of the [control plan](control-plan.md); no ECN |

Changes that leave the part specification alone, such as adding to the user manual or marking incoming parts, are recorded in the MIL without an ECN. Examples are MIL-012 and MIL-016.

**Who approves:** the project sponsor. Two kinds of change also need written agreement from Customer B: a change that affects appearance, performance specifications or the installation method; and any change of design, material, mold or supplier after the PPAP (the package the customer approves before mass production) has been approved.

**A change without an ECN may still need the customer's agreement:** after PPAP approval, if we change a manufacturing or inspection method, reduce a check (such as sampling instead of 100% inspection), or move a parameter outside the range in the control plan, we switch only after Customer B agrees in writing. If we only add checks, or adjust a parameter within the range in the control plan, we just send a copy of the new version. See section 10 of the [PPAP](ppap.md).

**Answer four questions before approval:** how much does it cost, how long is the delay, what are the quality risks, and what happens to parts in stock and in transit?

## 3. Summary

| No. | What changes | Reason | Approved | Effective point (from which unit on the new version is used) | Issue |
|---|---|---|---|---|---|
| ECN-001 | Sealing ring cord diameter from 1.50 to 1.60 mm | EVT leaks 5/30 | 2026-03-04 | From DVT on | MIL-001 |
| ECN-002 | Thicker screw bosses, torque from 0.50 to 0.45 N·m | Cracks after the low-temperature drop, 3/15 | 2026-05-08 | From the new parts of 2026-05-14 on | MIL-009 |
| ECN-003 | Groove-depth insert of cavity 2 in the lower housing mold replaced; back to the drawing | PVT1 groove depth out of tolerance, 22 leaks | 2026-06-15 | From PVT2 (2026-06-24) on | MIL-013 |
| ECN-004 | Double-sided adhesive pad changed to a low-temperature type | 3/200 came off at -20 °C | 2026-08-05 internal, 2026-08-12 customer | From 2026-08-17 (W33) on | MIL-023 |

| No. | One-time cost (RMB) | Per unit (RMB) | BOM | Contingency reserve left (RMB) |
|---|---|---|---|---|
| ECN-001 | 2,800 (mold modification) | +0.05 | Rev A to B | 36,200 |
| ECN-002 | 4,500 (mold modification) + 6,500 (retest) = 11,000 | 0 | Rev B to C | 25,200 |
| ECN-003 | 9,500 (mold modification) | 0 | No change | 15,700 |
| ECN-004 | 1,800 (verification) | +0.14 | Rev C to D | 10,700 |

After ECN-003, the contingency reserve also paid RMB 3,200 for the dedicated groove depth fixture: 15,700 - 3,200 - 1,800 = 10,700.

**Documents changed together:** 001: sealing ring drawing; 002: upper housing drawing, work instruction, torque routine check sheet, PFMEA; 003: first-article inspection sheet, control plan, PFMEA; 004: adhesive pad specification, work instruction, control plan, PFMEA.

## 4. ECN-001: sealing ring cord diameter from 1.50 to 1.60 mm

**Reason.** 5 of 30 EVT units leaked. At a cord diameter of 1.50, the minimum compression ratio is only 10.3%, while 15% to 35% is required. DFM-01 in the [DFM review](dfm.md) had raised this.

**What changes.** The cord diameter of the H-04 sealing ring becomes 1.60 ± 0.05 mm. The compression ratio is then at least (1.55 - 1.30) ÷ 1.55 = 16.1% and at most (1.65 - 1.10) ÷ 1.65 = 33.3%.

| Question | Answer |
|---|---|
| Cost | Mold modification RMB 2,800; unit price from 0.60 to 0.65 |
| Schedule | No impact; the lead time for sealing rings is 2 weeks |
| Quality | The margin at the lower limit is very small, so the groove depth must stay within tolerance |
| In stock and in transit | The 1.50 sample rings are scrapped; nothing is in transit. The EVT units are not shipped |

**Verification.** On 2026-03-03, 30 EVT units were fitted with new rings and retested. 0 leaked.

**Effective point.** All EVT units have 1.50, and all units from DVT on have 1.60.

## 5. ECN-002: thicker screw bosses, torque from 0.50 to 0.45 N·m

**Reason.** After the DVT low-temperature drop, 3 of 15 units had cracked screw bosses. The root of the boss is too thin, it is under stress once the screw is tightened, and the plastic turns brittle at low temperature. DFM-02 had raised this. Customer B was worried about sink marks, so nothing was changed at that time.

**What changes.** The 4 screw bosses in the H-02 upper housing get a larger outer diameter. The housing screw torque (SC2) becomes 0.45 ± 0.05 N·m.

| Question | Answer |
|---|---|
| Cost | Mold modification RMB 4,500, retest RMB 6,500; unit price unchanged |
| Schedule | DVT exit moves to 2026-05-22, and everything after it moves by 7 days. The first delivery date does not change, see the [project schedule](schedule.md) |
| Quality | Thicker bosses may cause sink marks; a lower torque may not close the housing tightly enough |
| In stock and in transit | All old upper housings are scrapped, including those that Supplier M has not shipped yet. The 100 DVT units are not shipped |

**Verification.** From May 15 to 21, 2026, 15 new units were retested in the low-temperature drop. 0 cracked, all passed the leak test, and there were no new sink marks. The direction is right, but the number of units is too small to prove that the change works; see section 7 of the [DVT report](dvt-report.md). The 20 IP65 units and the 10 vibration units were built with the new upper housing, and all passed.

**Customer and effective point.** Customer B's representative saw the retest results on 2026-05-22, gave the release and confirmed the change of SC2 to 0.45. Upper housings from 2026-05-14 on are new parts. From PVT1 on, all units use the new parts and the new torque.

## 6. ECN-003: replace the groove-depth insert of cavity 2 in the lower housing mold

**Reason.** 27 units leaked in PVT1. On 22 of them, the seal groove in the lower housing was too deep, and all 22 came from cavity 2 (the mold makes two parts per shot, and each position is called a cavity). The insert (a small piece of the mold that can be replaced on its own) was machined too deep, see the [leak FACA](faca-leak.md).

**What changes.** Replace the insert and bring the groove depth back to 2.00 ± 0.05 mm. **The drawing does not change; the mold is changed back to match the drawing.** Cavity 1 is not touched.

| Question | Answer |
|---|---|
| Cost | Mold modification RMB 9,500, paid by us, because we had measured only cavity 1 at first article and signed the parts off as good |
| Schedule | No further delay; we use the rerun window in the schedule |
| Quality | The two cavities may still differ, so first articles and process capability are both checked per cavity |
| In stock and in transit | All cavity 2 lower housings made with the old insert are scrapped, including those at Supplier M. Cavity 1 lower housings can be used. The complete PVT1 units are not shipped |

**Verification.** The insert was finished on 2026-06-19, and first articles of both cavities passed on June 22. On June 24, PVT2 leak-tested 299 units. 3 leaked, none because of the groove depth. On June 25 we measured 100 parts from each cavity. 0 were out of tolerance, and the process capability Ppk was 2.03 and 1.98, against a requirement of ≥ 1.67; see the [gauge and capability report](msa-capability.md).

**Effective point.** From cavity 2, only parts molded after the first articles passed on 2026-06-22 may go onto the line. For cavity 1 there is no difference between old and new. The cavity number on the lower housing and the molding date on the carton label tell old from new.

## 7. ECN-004: double-sided adhesive pad changed to a low-temperature type

**Reason.** Customer B took 200 units from the first delivery for a trial installation, and on 3 of them the adhesive pad came off at -20 °C (reported to us on 2026-08-03). The original pad was a room-temperature type, and it had never been tested on a freezer at low temperature.

**What changes.** The H-09 double-sided adhesive pad changes to a low-temperature type, still from Supplier J, 2 pads per unit.

| Question | Answer |
|---|---|
| Cost | Verification RMB 1,800; unit price from 0.35 to 0.42, per unit 0.07 × 2 = RMB 0.14 |
| Schedule | No impact on shipments; the lead time for the pads is 1 week |
| Quality | The holding strength at room temperature has to be confirmed again; the old and the new pads look alike and are easy to mix up |
| In stock and in transit | Handled in four places, see below |

At the end of work on 2026-08-14, 5,062 units in total had been put into stock, all with old pads:

| Where | Quantity | What we do |
|---|---|---|
| Already shipped | 1,500 + 3,400 = 4,900 units | Send 2 new pads for each unit; the customer replaces them before installation. Sent on August 17; on August 28 the customer replied that all were replaced |
| Finished units in stock | 5,062 - 4,900 = 162 units | Replace all pads before shipping |
| Old pads on the line | Counted at the switch-over | Clear the line, quarantine, scrap |
| Not yet delivered by Supplier J | According to open orders | Cancel, order the new pads instead |

The replacement pads cost 4,900 × 2 × 0.42 = **RMB 4,116**. This is booked as quality cost and is not part of the RMB 25,100.

**Verification.** 200 units were tested with the new pads at -25 °C, and 0 came off. None came off at room temperature either.

**Approval and effective point.** The internal approval on 2026-08-05 allowed only verification and ordering material. On 2026-08-12 Customer B agreed in writing to the new material, and also agreed that the second batch of 3,400 units could ship with the old pads. All units started from 2026-08-17 on use the new pads. The 4,900 units shipped on 2026-08-28 and the 140 units in stock all have new pads.

## How to read this document

- **Look for the effective point first.** When something goes wrong, first ask "is this unit old or new?" See [Materials and change management quick reference](../reference/materials-and-changes.md).
- **Write one line for each place where old parts are.** Do not forget what has been shipped, what is on the line, and what the supplier has not delivered yet.
- **Internal approval does not mean that you can switch over.** ECN-004 waited 7 more days for the customer's written agreement.
