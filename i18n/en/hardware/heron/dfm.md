---
source: hardware/heron/dfm.md
source_sha: 0308ac1c98a3
---

# Heron DFM review report

This report answers: before tooling, which parts of the design must change, which stay as they are for now, and who carries the risk of not changing. It is for the project team at Manufacturer H, Customer B and the two suppliers.

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

| Item | Details |
|---|---|
| Version and date | Rev A, 2026-01-23 (stage gate G1) |
| Prepared by / technical owner | Project manager, Manufacturer H / mechanical engineer |
| Approved by | Customer B's representative |

## 1. Conclusions

- 8 comments: 5 are accepted, and the drawings change right away. DFM-01 is verified first and decided later. DFM-02 stays unchanged for now. DFM-08 is not accepted.
- The most important one is DFM-01: by the tolerances on the drawings, the smallest compression ratio of the sealing ring is only **10.3%**, below the required 15%.
- Approved to go into EVT (engineering verification, a build of 30 units). DFM-01 must be decided at the EVT exit at the latest (planned 2026-03-06), because tooling is planned to start on 2026-03-09.

## 2. Review scope and participants

DFM (Design for Manufacturing) looks at whether the parts are easy to make. DFA (Design for Assembly) looks at whether the product is easy to put together. This review covers both.

- **What we reviewed:** the upper housing, the lower housing, the light pipe (a clear part that carries light to the surface of the housing), the sealing ring, the 4 self-tapping screws, and the assembly of the PCBA (the circuit board with its components mounted) and the battery. The basis is that day's 3D and 2D drawings and the Rev A BOM (bill of materials).
- **What we did not review:** the PCBA circuit and its board assembly process, the packaging, and how the magnet assembly is installed on the freezer.
- **Participants:** from Manufacturer H, the project manager (chair), the mechanical, electronics, process and quality engineers, and the buyer; Supplier M (injection molding); Supplier G (sealing ring); Customer B's representative (decided on each comment whether to change).

## 3. The 8 comments

Severity of a review comment (the [issue list](mil.md) has its own A, B and C): A affects safety, the protection rating or a special characteristic; B affects function, yield or assembly; C affects appearance or efficiency.

| ID | Problem and risk | Suggestion |
|---|---|---|
| DFM-01 | The smallest compression ratio of the sealing ring is 10.3%, below 15%. If the ring is not pressed tightly it leaks, and IP65 (keeps out dust and water jets) and the airtightness of the complete unit (special characteristic SC3) fail | Change the cord diameter from 1.50 mm to 1.60 mm |
| DFM-02 | The wall at the root of the 4 screw bosses in the upper housing is rather thin. The screw pushes the boss outward all the time. At low temperature the plastic gets brittle, and a shock may crack it | Increase the outer diameter of the screw bosses |
| DFM-03 | The ribs behind the visible surface of the upper housing are 1.5 mm thick, 75% of the 2.0 mm main wall. Thick areas cool slowly, so the visible surface gets sink marks (shallow dents) | Reduce to 1.0 mm, 50% of the wall |
| DFM-04 | The draft angle on the textured sides (the slope that lets the part leave the mold) is only 0.5°, so the surface gets drag marks (scratches) when the part leaves the mold | Change to 1.5° |
| DFM-05 | The battery fits in either way round. If it is reversed, the unit doesn't work and the PCBA may be damaged | Add a mistake-proofing rib to the battery holder, so a reversed battery doesn't fit |
| DFM-06 | The 4 housing screws come in 2 lengths. If they are mixed up, the long ones break through the upper housing and the short ones don't hold | Use 1 length for all |
| DFM-07 | The PCBA has no locating posts and is placed by hand. If the sensor moves, the 12 mm sensing distance is no longer reliable | Add 2 locating posts |
| DFM-08 | The light pipe is one more part and one more joint. It may let light out, and it is one more place that must be kept watertight | Drop it and let the light through a thin wall |

| ID | Severity | Decision on the day | Owner | Due |
|---|---|---|---|---|
| DFM-01 | A | Verify in EVT with 1.50 first, and have 1.60 ready at the same time | Mechanical engineer | 2026-03-06 |
| DFM-02 | A | The customer is worried about sink marks. No change for now; a main check point in DVT (design verification, the first use of injection-molded parts) | Mechanical engineer | 2026-05-15 |
| DFM-03 | C | Accepted; check the strength in the DVT drop test as well | Mechanical engineer | 2026-01-30 |
| DFM-04 | C | Accepted; once the texture depth is fixed, Supplier M confirms whether 1.5° is enough | Mechanical engineer | 2026-01-30 |
| DFM-05 | B | Accepted | Mechanical engineer | 2026-01-26 |
| DFM-06 | B | Accepted | Process engineer | 2026-01-26 |
| DFM-07 | B | Accepted | Mechanical engineer | 2026-01-26 |
| DFM-08 | C | Not accepted, customer appearance requirement | Project manager | Closed the same day |

The 5 accepted comments change the drawings before tooling, so there is no mold modification cost. The EVT housings are CNC parts (machined directly under computer control), which cannot show sink marks or drag marks. DFM-03 and 04 can be confirmed only with the first shots T1 (planned 2026-04-10).

## 4. The seal stack-up for DFM-01

### 4.1 How the three dimensions connect

The compression rib on the upper housing reaches into the seal groove of the lower housing and squashes the sealing ring:

- Gap = groove depth - rib height
- Compression ratio = (cord diameter - gap) ÷ cord diameter, required to be 15% to 35%
- Groove depth 2.00 ± 0.05, rib height 0.80 ± 0.05, cord diameter 1.50 ± 0.05, all in mm

This assumes that the two housings meet tightly. If a housing is warped or a screw is not fully driven, the gap is even larger.

### 4.2 Worst-case method

Assume that all three dimensions reach their least favorable limit at the same time (worst case):

| Case | Groove depth | Rib height | Gap | Cord diameter | Compression ratio |
|---|---|---|---|---|---|
| Nominal | 2.00 | 0.80 | 1.20 | 1.50 | 0.30 ÷ 1.50 = 20.0% |
| Loosest | 2.05 | 0.75 | 1.30 | 1.45 | 0.15 ÷ 1.45 = **10.3%** |
| Tightest | 1.95 | 0.85 | 1.10 | 1.55 | 0.45 ÷ 1.55 = 29.0% |

All three parts can pass when they are measured one by one, and the ring may still not be pressed tightly once they are assembled.

### 4.3 Comparison with the RSS method

The RSS (Root Sum Square) method assumes that the dimensions are centered and independent of each other. A deviation of 0.05 mm in groove depth or in rib height changes the result by 0.05 ÷ 1.50 = 3.33 percentage points each; in cord diameter, by 1.20 × 0.05 ÷ 1.50² = 2.67. Together that is √(3.33² + 3.33² + 2.67²) = 5.4 percentage points, so the range is 14.6% to 25.4%. The lower end is still below 15%.

### 4.4 Why we judge by the worst case

1. **No data supports the assumptions of the RSS method.** There are no injection-molded parts yet. The upper and lower housings each have 1 mold with 2 cavities (2 parts per shot), and each cavity may be off in its own way.
2. **There are only 3 dimensions.** It is not unusual for all of them to be off in the same direction.
3. **A leak has serious consequences, and a change is cheapest now.** The housing molds haven't been started, so changing the drawing needs no mold modification.

### 4.5 Comparing the options

| Option | Smallest | Nominal | Largest | Judgment |
|---|---|---|---|---|
| No change, cord diameter 1.50 | 10.3% | 20.0% | 29.0% | Lower end not good enough |
| Cord diameter 1.60 | 16.1% | 25.0% | 33.3% | Both ends meet the requirement |
| Rib height 0.90, cord diameter 1.50 | 17.2% | 26.7% | 35.5% | Upper end above 35% |
| All three tolerances tightened to ± 0.03 | 14.3% | 20.0% | 25.5% | Lower end still not good enough |

Cord diameter 1.60: loosest (1.55 - 1.30) ÷ 1.55 = 16.1%, tightest (1.65 - 1.10) ÷ 1.65 = 33.3%. We choose 1.60 as the backup because it changes only the sealing ring, not the housing. The lower end is only 1.1 percentage points above the requirement, so groove depth (SC1) must stay within tolerance.

## 5. The 3 comments we did not follow right away

### DFM-01: verify first

- **Reason:** the sealing ring takes 2 weeks. If we order today, 2026-01-23 + 14 days = 2026-02-06, exactly the day of the EVT build, with no buffer. So EVT uses 1.50 first, and sample rings of 1.60 are prepared at the same time.
- **Criteria:** leak-test all 30 EVT units (fill with air to 10 kPa, pressure drop ≤ 80 Pa in 10 s). If 1 unit leaks, and taking it apart confirms that the ring was not pressed tightly, change to 1.60 through an engineering change notice (ECN). If none of the 30 leaks, that does not prove there is no problem either: the mechanical engineer recalculates with measured dimensions, and we decide at the EVT exit.
- **Who carries the risk:** Manufacturer H, including the cost and delay of rework and of changing the ring.

### DFM-02: the customer decided not to change it for now

- **Reason:** the visible surface is directly behind the screw bosses. Thicker bosses may cause sink marks, and Customer B does not accept them. So far there is no evidence of cracks. Making the bosses thicker later only means removing a little steel from the mold.
- **Criteria:** DVT runs a low-temperature drop test on injection-molded units, and every screw boss is inspected one by one. If 1 unit cracks, the comment is raised again. EVT's CNC parts may not crack in a drop, but that cannot be used to close this comment.
- **Who carries the risk:** it is Customer B's decision, and both sides confirmed the consequences. If the bosses do crack, Manufacturer H pays for the mold modification and the retest. The DVT exit (planned 2026-05-15) may move back, and Customer B knows this.

### DFM-08: not accepted by the customer

- **Reason:** Customer B wants the indicator to light up as a point with a clear edge. Light through a thin wall can't do that.
- **Who carries the risk:** keeping the light pipe is Customer B's decision. Manufacturer H is responsible for light leaks and water protection, and EVT will look closely at both.

## 6. Action items

| No. | What to do | Owner | Due |
|---|---|---|---|
| 1 | Change the drawings for DFM-05, 06 and 07 and send them out for the EVT housing machining | Mechanical engineer, process engineer | 2026-01-26 |
| 2 | Change the drawings for DFM-03 and 04; Supplier M confirms in writing that they can be made | Mechanical engineer | 2026-01-30 |
| 3 | Ask Supplier G to make 1.60 sample rings and quote the unit price, mold modification cost and lead time | Buyer | 2026-02-13 |
| 4 | Check whether the groove is wide enough for 1.60 and whether the housing becomes hard to close | Mechanical engineer | 2026-02-13 |
| 5 | Leak-test 30 units in EVT; take the leaking units apart and measure the three dimensions | Quality engineer | 2026-02-13 |
| 6 | Decide DFM-01 using the criteria in section 5 | Mechanical engineer | 2026-03-06 |
| 7 | Write the low-temperature drop test and the one-by-one boss inspection into the DVT plan | Quality engineer | 2026-03-06 |
| 8 | Fix the texture depth; Supplier M confirms in writing whether 1.5° is enough | Mechanical engineer | 2026-03-06 |
| 9 | Check the T1 first shots for sink marks and drag marks | Mechanical engineer | 2026-04-10 |
| 10 | Decide DFM-02 from the low-temperature drop results | Mechanical engineer | 2026-05-15 |

## Follow-up (note added 2026-09-04)

Added during the lessons learned review. The text above was not changed.

| ID | What happened later | How it was closed |
|---|---|---|
| DFM-01 | 2026-02-06: 5/30 units failed the EVT leak test (MIL-001) | **ECN-001**, cord diameter changed to 1.60, approved 2026-03-04 |
| DFM-02 | 2026-05-06: 3/15 cracked after the low-temperature drop test (MIL-009); the DVT exit was 7 days late | **ECN-002**, outer diameter increased, torque lowered from 0.50 to 0.45 N·m, approved 2026-05-08; 15 units retested, 0 cracks, no new sink marks on the visible surface |
| DFM-03 | No sink marks at these ribs. The sink marks at T1 (MIL-006) were behind the screw bosses, not in the same place | Changed before tooling |
| DFM-04 to 07 | Did not appear in the issue list again | Changed before tooling |
| DFM-08 | EVT found light leaking at the edge of the light pipe (MIL-004) | Light-blocking rib added, closed 2026-03-20 |

- **The result of item 4 in section 6 was never recorded.** Judging from the trial builds, the ring fits: in the two builds, 800 units in total, ST1 (fitting the sealing ring) recorded no failures. In the second build, 2 units had a ring that was not fully seated, and only the leak test found them. Whether the housing is hard to close was not recorded.
- **The margin of DFM-01 was used up later.** In the first trial build, the groove depth in cavity 2 of the lower housing averaged 2.07 mm. Even with a cord diameter of 1.60, the worst-case compression ratio was only 14.8%. See the [leak FACA](faca-leak.md).

## How to read this document

- **Keep the decision of the day apart from what happened later.** If you go back and edit the report after a problem, nobody can see why the decision was made at the time.
- **Write "no change" out in full too.** The reason, the criteria, and who carries the risk: if one is missing, the comment is as good as lost. See [Do a DFM/DFA review](../how-to/dfm-dfa-review.md).
- **The PM doesn't decide product changes for the customer.** The PM lays out the consequences and the due dates clearly and lets the customer choose. See [Design review and DFM](../tutorial/02-design-review.md).
