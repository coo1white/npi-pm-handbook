---
source: hardware/heron/bom.md
source_sha: d4ca320dffd5
---

# Heron BOM and cost sheet

This document answers: which parts go into one Heron, what they cost, and how many units we must sell to break even. It is for the production supervisor, the buyer and the quality team who take over mass production.

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

**[Download the worksheet (Excel)](/assets/downloads/heron-bom-cost-en.xlsx)**: you can switch between the unit prices of Rev A to Rev D. When you change a unit price, labor or the one-time investment, the unit cost and the break-even quantity follow.

Version 1.0, 2026-08-28, for BOM Rev D (in effect from 2026-08-17). Prepared by the project manager, approved by the project sponsor, received by the production supervisor. It contains unit prices and gross profit, so it stays inside Manufacturer H. Amounts are in RMB, without tax and freight.

## 1. Conclusions

- Material in Rev D of the bill of materials (BOM) is **RMB 28.94/unit** against a target of ≤ RMB 29.00. Only RMB 0.06 is left.
- Total unit cost is **RMB 35.10** against a target of ≤ RMB 36.00. At a selling price of RMB 46.00, gross profit is RMB 10.90/unit (23.7%).
- The one-time investment (NRE, non-recurring engineering) is **RMB 418,300**, within the total budget of RMB 429,000.
- We break even at about **38,377 units**. 9,800 units have shipped, so 28,577 are still to go.

## 2. Rev D BOM in detail

| Part no. | Name | Qty | Unit price (RMB) | Subtotal (RMB) | Supplier | Lead time |
|---|---|---|---|---|---|---|
| H-01 | PCBA | 1 | 14.20 | 14.20 | Supplier S | 6 weeks |
| H-02 | Upper housing, ABS (a common hard plastic) | 1 | 2.10 | 2.10 | Supplier M | 2 weeks |
| H-03 | Lower housing, ABS | 1 | 1.80 | 1.80 | Supplier M | 2 weeks |
| H-04 | Silicone sealing ring, cord diameter 1.60 mm | 1 | 0.65 | 0.65 | Supplier G | 2 weeks |
| H-05 | Lithium thionyl chloride battery, 1/2AA | 1 | 5.40 | 5.40 | Supplier D | 8 weeks |
| H-06 | Magnet assembly | 1 | 1.35 | 1.35 | Catalog item | 3 weeks |
| H-07 | Self-tapping screw | 4 | 0.04 | 0.16 | Catalog item | 1 week |
| H-08 | Light pipe | 1 | 0.30 | 0.30 | Supplier M | 2 weeks |
| H-09 | Low-temperature adhesive pad | 2 | 0.42 | 0.84 | Supplier J | 1 week |
| H-10 | Nameplate label | 1 | 0.24 | 0.24 | Supplier K | 1 week |
| H-11 | Packaging | 1 | 1.90 | 1.90 | Supplier K | 2 weeks |
|  | **Total** |  |  | **28.94** |  |  |

A PCBA is a circuit board with its components mounted. A battery delivery was once 2 days late ([MIL-022](mil.md)), so safety stock was raised to 2 weeks.

## 3. Version history

| Rev | Change notice | Used from | What changed | Why | Material (RMB/unit) |
|---|---|---|---|---|---|
| Rev A | None | EVT (engineering verification) | Sealing ring cord diameter 1.50 mm, RMB 0.60 | Original design | 28.75 |
| Rev B | ECN-001 | From DVT (design verification) on | Sealing ring cord diameter 1.60 mm, RMB 0.65 | 5/30 units failed the EVT leak test | 28.80 |
| Rev C | ECN-002 | New parts of 2026-05-14 | Thicker screw bosses, torque from 0.50 to 0.45 N·m | 3/15 cracked after the low-temperature drop test | 28.80 |
| Rev D | ECN-004 | 2026-08-17 | Adhesive pad changed to a low-temperature type, from RMB 0.35 to 0.42 | 3/200 came off at -20 °C | 28.94 |

- Rev B = 28.75 + (0.65 - 0.60) × 1 = RMB 28.80; Rev D = 28.80 + (0.42 - 0.35) × 2 = RMB 28.94.
- ECN-003 only brought the mold back to the drawing, so the BOM did not get a new revision. See the [change records](ecn.md).

## 4. Total unit cost

| Item (RMB/unit) | Kickoff estimate | At handover | Difference | Target |
|---|---|---|---|---|
| Material | 28.75 | 28.94 | +0.19 | ≤ 29.00 |
| Labor | 4.39 | 4.39 | 0 | No separate target |
| Manufacturing overhead | 1.60 | 1.60 | 0 | No separate target |
| Scrap | 0.29 | 0.17 | -0.12 | No separate target |
| **Total unit cost** | **35.03** | **35.10** | **+0.07** | **≤ 36.00** |
| Gross profit (selling price 46.00) | 10.97 | 10.90 | -0.07 | ≥ 10.00 (46.00 - 36.00) |

- Labor = 8 people × 8 h × RMB 36/person-hour ÷ (70 units/h × 7.5 h) = 2,304 ÷ 525 = RMB 4.39. The 8 people include 1 line leader.
- Scrap: at kickoff 28.75 × 1% = RMB 0.29, at handover 28.94 × 0.6% = RMB 0.17. The 0.6% is the actual figure from mass production.
- Total cost at handover = 28.94 + 4.39 + 1.60 + 0.17 = RMB 35.10. Gross profit = 46.00 - 35.10 = RMB 10.90, and 10.90 ÷ 46.00 = 23.7%.

**The RMB 4.39 for labor is a standard cost, not the actual cost during ramp-up.** It requires 525 good units every day. In W34, 2,460 units passed the first time. That is fewer than 5 days × 525 = 2,625 units, so the actual cost is a little higher.

## 5. Where to start cutting cost

PCBA plus battery = 14.20 + 5.40 = RMB 19.60, or 19.60 ÷ 28.94 = 67.7% of material. Look at these two first.

| Target | RMB/unit | What to do first | What must not get worse |
|---|---|---|---|
| PCBA | 14.20 | Ask Supplier S to split its quotation into parts | Sound level, quiescent current, sensing distance |
| Battery | 5.40 | Negotiate a yearly price, look for a second source | Capacity. After self-discharge the margin is only 1.14 times, see section 6 of the [PPAP](ppap.md) |
| Labor | 4.39 | Shorten the bottleneck first: ST3, driving the screws (40 s) | Torque and first pass yield |
| Three injection-molded parts | 4.20 | Negotiate a yearly price with Supplier M | Groove depth, screw boss strength |

Negotiate prices first. A change of material goes through an ECN, and we switch only after a small-batch verification and Customer B's written agreement. Structural changes come last.

## 6. NRE budget and actual

| Item | Budget (RMB) | Actual (RMB) | Difference (RMB) | Notes |
|---|---|---|---|---|
| Injection molds (upper and lower housing, 1 mold with 2 cavities each) | 164,000 | 164,000 | 0 |  |
| Sealing ring mold | 12,000 | 14,800 | +2,800 | Mold modification for ECN-001 |
| Leak testers, 2 | 76,000 | 76,000 | 0 |  |
| Functional test fixture | 45,000 | 45,000 | 0 |  |
| Assembly fixtures and inspection fixtures | 18,000 | 21,200 | +3,200 | Dedicated fixture for groove depth |
| Reliability testing | 32,000 | 40,300 | +8,300 | DVT retest 6,500, adhesive pad verification 1,800 |
| Certification | 28,000 | 28,000 | 0 |  |
| Samples and prototype material | 15,000 | 15,000 | 0 | EVT and DVT only |
| Mold modifications (ECN-002, ECN-003) | 0 | 14,000 | +14,000 | 4,500 + 9,500 |
| **Subtotal** | **390,000** | **418,300** | **+28,300** |  |
| Contingency reserve 10% | 39,000 | 0 | -39,000 | What was used is already in the items above |
| **Total** | **429,000** | **418,300** | **-10,700** | 10,700 of the contingency reserve is left |

- By cause: ECN-001 to ECN-004 cost 2,800, 11,000, 9,500 and 1,800 in that order. With 3,200 for the fixture, the sum is RMB 28,300, or 72.6% of the contingency reserve.
- Not in the NRE: the material for the trial builds, 800 × 28.80 = RMB 23,040, is paid from production start-up expenses. The new adhesive pads sent to the customer as replacements, 9,800 pads × 0.42 = RMB 4,116, are booked as quality cost.

## 7. Break-even quantity

Break-even = actual NRE ÷ gross profit per unit = 418,300 ÷ 10.90 = 38,376.1, rounded up to **38,377 units**.

- At 10,000 units a month, that is about 3.8 months.
- 1,500 + 3,400 + 4,900 = 9,800 units have shipped. 38,377 - 9,800 = 28,577 are still to go, about 2.9 months.
- This leaves out the trial build material and the replacement pads. It also does not subtract management costs, selling costs or tax, so breaking even is not the same as a net profit.

## 8. What to continue after handover

Only items about money are listed here. For the rest, see section 1 of the [handover report](ramp-handover.md).

| Item | Owner | When |
|---|---|---|
| Close MIL-024. If the color box has to change, go through an ECN and raise the BOM to Rev E | Buyer | Planned 2026-09-11 |
| Recalculate labor from the actual output | Production supervisor | Once 525 good units a day are made steadily |
| Ask Supplier S to split the PCBA quotation | Buyer | Planned 2026-09-30 |
| Check any price rise against the material target of RMB 29.00 first | Buyer | At every price change |

## How to read this document

- **Ask first which revision it is.** Rev B and Rev C both cost RMB 28.80, but the screw bosses and the torque are different. See [Materials and change management quick reference](../reference/materials-and-changes.md).
- **Show the calculation behind a cost.** If you report only 35.10 and can't say how labor was calculated, nobody will trust it.
- **Don't apply the ratios of an equipment project.** [The cost structure of an equipment project](../explanation/cost-structure.md) is about custom-built equipment. For Heron, material is 28.94 ÷ 35.10 = 82.5%.
- **Before cutting cost, ask what it affects.** For the steps, see [Do cost analysis and cost-down](../how-to/cost-down.md).
