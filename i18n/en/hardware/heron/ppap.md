---
source: hardware/heron/ppap.md
source_sha: 24f406db75d2
---

# Heron PPAP submission package

This document answers one question: what proves that this line and these molds can make Heron to the drawing, again and again? It is written for Customer B's representative, who approves it. For abbreviations, see the [index page](index.md).

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

Production Part Approval Process (PPAP), version 1.0, 2026-07-03. Sections 9 and 10 were added after the approval on 2026-07-15 (version 1.1), and section 11 on 2026-08-28. Prepared by the quality engineer, approved by Customer B's representative.

## 1. Summary

- **Which units are the proof:** the second trial build, PVT2, on 2026-06-24: 300 units in a row on the production line, with parts from both cavities.
- **Dimensions:** the groove depth was measured on 100 parts from each cavity. 0 were out of tolerance. The process capability Ppk is 2.03 for cavity 1 and 1.98 for cavity 2.
- **Gauge error (GR&R):** 3 gauges are accepted; the gauges for torque and sound level are accepted with conditions, see section 5.
- **5 items are not finished,** see section 8. None of them is a class A issue.
- **Result (added 2026-07-15):** Customer B approved it, see section 9.

## 2. What the customer requires

Customer B replied in writing on 2026-05-15: initial submission, Level 3 (submit all the documents); at least 300 units in a row on the production line; each cavity measured separately; for the groove depth, at least 100 readings per cavity and Ppk ≥ 1.67; the design FMEA must be submitted.

## 3. Checklist of the 18 elements

Elements 15 and 16 stay at Manufacturer H, where the customer can check them. The others are submitted with the package. The links may open later versions.

| No. | Element | Heron document and version | Status |
|---|---|---|---|
| 1 | Design records | Drawings, [BOM](bom.md) Rev C, without unit prices | Complete |
| 2 | Engineering change documents | [ECN](ecn.md)-001, 002, 003 | Complete |
| 3 | Customer engineering approval | [DVT report](dvt-report.md), 2026-05-22 | Complete |
| 4 | Design FMEA | [DFMEA](dfmea.md) Rev B | Complete, see below the table |
| 5 | Process flow diagram | Appendix A | Complete |
| 6 | Process FMEA | [PFMEA](pfmea.md) Rev C | 4 actions not finished |
| 7 | Control plan | [Trial-build version](control-plan.md), plus the review draft of version 1.0 | **Version 1.0 not released** |
| 8 | Measurement system analysis | [Gauge and capability report](msa-capability.md), and section 5 below | Complete |
| 9 | Dimensional results | One report per cavity, and section 4 below | Complete |
| 10 | Material and performance test results | Section 6 | Complete |
| 11 | Initial process studies | Gauge and capability report | Complete |
| 12 | Qualified laboratory documentation | Qualifications, calibration records | Complete |
| 13 | Appearance approval report | Appearance limit samples | Waiting for the customer's signature |
| 14 | Sample production parts | PVT2, from both cavities | With the package |
| 15 | Master sample (a unit kept to compare later parts with) | PVT2, from both cavities | Sealed and stored |
| 16 | Checking aids | Inspection fixture, leak-test fixture, functional test fixture | Gasket life not set |
| 17 | Customer-specific requirements | Section 2 | Complete |
| 18 | Part submission warrant | Section 7 | Signed |

**DFMEA:** the 4 actions that were not finished in Rev B are all done. DF-06 was closed on 2026-07-02 and added one line to the specification: when the magnet is 25 mm or more away, the product must read "door open". 12 to 25 mm is a transition zone, where either reading counts as a pass. The user manual states that the alarm is not guaranteed to sound in this zone.

## 4. Production run and dimensional results

PVT2 used the line, molds, materials, parameters and operators of mass production, and ran for 4.0 h net. 293 ÷ 300 = 97.7% passed the first time, see the [trial build report](trial-report.md). The 500 units of PVT1 are not used as proof: of 50 cavity 2 parts measured, all were out of tolerance in groove depth.

Groove depth of the lower housing (SC1), 2.00 ± 0.05 mm, measured on 2026-06-25 with the dedicated dial-gauge fixture:

| PVT2 | Parts | Average (mm) | Min / max (mm) | Out of tolerance | Ppk | Cpk |
|---|---|---|---|---|---|---|
| Cavity 1 | 100 | 2.0028 | 1.985 / 2.022 | 0 | **2.03** | 1.98 |
| Cavity 2 | 100 | 1.9968 | 1.978 / 2.017 | 0 | **1.98** | 1.93 |

- Cavity 1: (2.05 - 2.0028) ÷ (3 × 0.0078) = 2.02; with unrounded numbers it is 2.03.
- Cavity 2: (1.9968 - 1.95) ÷ (3 × 0.0079) = 1.97; with unrounded numbers it is 1.98.
- The control charts show no out-of-control point. Each cavity has 20 subgroups, fewer than the usual 25, and Customer B agreed to this.

After the leaks, we checked for similar problems elsewhere, as the [leak FACA](faca-leak.md) asked. The rib height of the upper housing, the screw bosses and the other dimensions of the lower housing are all within tolerance. For the old caliper, 6 times the GRR (the standard deviation of the gauge error) is about 0.041 mm. All dimensions with a tolerance band below 0.14 mm were measured again on the CMM (coordinate measuring machine), and no judgment changed.

## 5. Measurement system (MSA)

| Characteristic | Gauge | GR&R as % of tolerance | Decision |
|---|---|---|---|
| SC1 groove depth | Dedicated dial-gauge fixture, 2026-06-16 | **8.8%** | Accepted (≤ 10%) |
| SC2 housing screw torque | Torque meter, 2026-06-16 | **14.2%** | Accepted with conditions (10% to 30%) |
| SC3 airtightness | Leak tester, done afterwards on 2026-07-02 | **9.2%** | Accepted |
| SC4 sound level | Functional test fixture, done afterwards on 2026-07-02 | **17.5%** | Accepted with conditions |
| SC5 quiescent current | Functional test fixture, done afterwards on 2026-07-02 | **7.6%** | Accepted |

- The last three have only one specification limit. For the calculation, see section 8 of the gauge and capability report.
- The condition for the sound level: check with reference units every shift; if the check fails, the line does not start (not in use yet).
- The torque meter is only used for the routine check of the torque screwdriver. 14.2% of the 0.10 tolerance band is about 0.014 N·m, or about 0.007 in either direction. So the limits of the routine check are narrowed by 0.01 at each end, to 0.41 to 0.49.

## 6. Material and performance tests

| Item | Result |
|---|---|
| Materials, certification | Certificates and report are in the package |
| IP65, vibration | 20 units, 10 units, 0 defects |
| Low-temperature drop | Original design cracked 3/15; after ECN-002, 15 units retested, 0 cracked |
| Sound level at -25 °C | After the drive frequency change, all 30 units passed |
| Leak test, quiescent current | PVT2: 3/299 leaked and were stopped on the spot; current 0/296 over the limit |
| Sensing distance | 12 mm reads "door closed": 1 of 296 units fell short and was stopped; 25 mm reads "door open": all 30 units passed |

**Limit of this evidence:** the lower housings in DVT were all from cavity 1. Cavity 2 was never tested for IP65, vibration or low-temperature drop. The dimensions of the two cavities agree, and every PVT2 unit was leak-tested. On this basis we carry the conclusions over. This is reasoning, not a test result.

**Battery life, recalculated with self-discharge** (Supplier D's specification: no more than 2% per year): 1,200 mAh × 2% × 3 = 72 mAh. Total use over 3 years is 559 + 72 = 631 mAh. 720 mAh is usable at -25 °C, and 720 ÷ 631 = **1.14 times**. This is calculated, not measured.

## 7. Part submission warrant (PSW)

| Field | Entry |
|---|---|
| Part and change level | Heron door-open alarm, BOM Rev C |
| Reason for submission and level | Initial submission, Level 3 |
| Molds and production rate | 1 upper housing mold and 1 lower housing mold with 2 cavities each, all four cavities included; 300 units ÷ 4.0 h = 75 units/h |
| Meets drawing and specification | Yes |
| Comments | Control plan version 1.0 not released, MIL-020 open; see section 8 |
| Supplier signature | Quality engineer, Manufacturer H, 2026-07-03 |

## 8. Known open items at submission

| No. | Open item | How we control it now | Owner | Due |
|---|---|---|---|---|
| 1 | Not decided how often the gasket is replaced ([MIL-020](mil.md)) | Look at the gasket every shift | Process engineer | 2026-07-17 |
| 2 | The check of ST4 and ST5 with reference units before the line starts is not in use yet | The equipment is within its calibration period | Process engineer, electronics engineer | 2026-07-17 |
| 3 | Sealing ring not fully seated, 2 units in PVT2 | ST4 tests every unit | Process engineer | 2026-07-17 |
| 4 | Control plan version 1.0 not released; it waits for the first 3 items | Review draft submitted first | Quality engineer | 2026-07-17 |
| 5 | After all actions, the PFMEA still has 5 "high" entries. PF-10 and PF-13 also count as high now and drop to medium only when item 2 is done | Every unit is checked on the line | Process engineer | Scored again before G6 |

## 9. Approval decision (2026-07-15)

**Approved.** The evidence for items 1 to 4 in section 8 is due on 2026-07-17. If one is missing, the first delivery does not go out. The appearance approval is signed. Cavity 2 was not tested for IP65, vibration or low-temperature drop; Customer B accepts the reasoning. Before G6, Customer B wants to see the mass production control charts of both cavities and the new scores of the 5 "high" entries.

Signed by Customer B's representative, 2026-07-15. The project sponsor still has to decide on the start of mass production (G5).

## 10. After approval: which changes must we tell the customer about first?

For any change in this table, first notify Customer B in writing, and switch only after it agrees in writing:

| What changed | What we use |
|---|---|
| Design, drawing, specification; a material or the type of a part, such as a different hardness for the sealing ring | ECN |
| A supplier or its manufacturing site; a new mold, an added cavity, a replaced insert, a refurbished mold | ECN |
| A mold used again after 12 months or more without use; a line moved or added | Ask the customer first |
| Manufacturing method; inspection method, such as sampling instead of 100% inspection | New version of the control plan |

There is no need to wait for agreement when we adjust a parameter within the range in the control plan, replace a wear part, or only add checks. Just send a copy of the new version.

## 11. Note added 2026-08-28

- **2026-07-17:** items 1 to 4 in section 8 were done, and the evidence went to Customer B. The gasket is replaced after 20,000 cycles.
- **2026-08-12:** Customer B agreed in writing to ECN-004, the change to a low-temperature adhesive pad, in use since August 17. The reason: 3/200 came off at -20 °C (MIL-023). Section 6 did not test the adhesive pad: having all 18 elements does not mean that everything was verified.
- **2026-08-28:** the mass production control charts show no out-of-control point, and Ppk is 1.94 and 1.95. Control plan version 1.3 went to Customer B. The 5 "high" entries were scored again with the 6,900 units of W32 to W34, and PFMEA Rev D was issued. The new entry, adhesive pads coming off (PF-17), is also "high", so there are now 4 "high" entries.

| No. | Defect | Units in three weeks | Per 1,000 units | Priority |
|---|---|---|---|---|
| PF-03 | Trapped fiber | 20 | 2.9 | High, no change |
| PF-04 | Sealing ring not fully seated | 12 | 1.7 | From high to **medium** |
| PF-07 | Low sound level | 15 | 2.2 | High, no change |
| PF-09 | Stripped screw | 21 | 3.0 | High, no change |
| PF-12 | Sensing distance too short | 12 | 1.7 | From high to **medium** |

## Appendix A: process flow diagram

Incoming inspection → ST1 dust removal, fit the sealing ring → ST2 fit the PCBA and the battery → ST3 close the housing and drive the screws (SC2) → ST4 leak test, 100% (SC3) → ST5 functional test, 100% (SC4, SC5, sensing distance) → ST6 attach labels and adhesive pads, appearance check → ST7 packing. Reworked units go through everything again from ST4.

## How to read this document

- **Read section 8 first.** New PMs often hide open items. When the customer finds them, trust is lost. See [How to set up stage gates](../../core/explanation/stage-gates.md).
- **Do not change things quietly after approval.** Even a different adhesive needs a question first, see [Materials and change management quick reference](../reference/materials-and-changes.md).
