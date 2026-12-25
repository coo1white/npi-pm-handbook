---
source: hardware/heron/msa-capability.md
source_sha: cde9d54c8d51
---

# Heron measurement system analysis and process capability report: groove depth

This report answers two questions: can we trust the gauge that measures the seal groove depth of the lower housing, and is the groove depth from the two mold cavities good enough? It is for the project manager, for quality, process and mechanical engineers, and for Customer B's representative.

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

**[Download the worksheet (Excel)](/assets/downloads/heron-grr-en.xlsx)**: the 90 readings of each of the two GR&R studies, with all formulas. You can replace them with your own readings.

| Item | Details |
|---|---|
| Characteristic | SC1 seal groove depth, lower housing, 2.00 ± 0.05 mm (1.95 to 2.05, tolerance band 0.10 mm) |
| Version and date | Version 1, 2026-06-26; the note in section 8 was added on 2026-07-02 |
| Prepared by / reviewed by / approved by | Quality engineer / process engineer, mechanical engineer / project manager |
| Related issues | MIL-013, MIL-018, MIL-019, see the [issue list](mil.md) |

## 1. Conclusions

| Question | Conclusion | Basis |
|---|---|---|
| Can the digital caliper measure groove depth? | No, taken out of use | % of tolerance 41.2%, above 30% |
| Can the dedicated dial-gauge fixture measure it? | Yes, in use since 2026-06-16 | % of tolerance 8.8%, not above 10% |
| Cavity 2 in PVT1 | Not acceptable | All 50 parts above the upper limit, Ppk -0.83 |
| Are the two cavities stable in PVT2? | Both stable | 20 subgroups each on the averages chart and the range chart, no out-of-control points |
| Capability of the two cavities in PVT2 | Acceptable, both reach Ppk ≥ 1.67 | Cavity 1 2.03, cavity 2 1.98, 0 parts out of tolerance |

Replacing the insert under ECN-003 worked. Groove depth meets the requirement for the PVT exit, and the data goes into the PPAP planned for submission on 2026-07-03.

## 2. Why we measure groove depth

The deeper the groove, the more loosely the sealing ring is pressed. At a groove depth of 2.00 mm the compression ratio is 25.0%. At 2.07 mm, with the rib and the ring also at their worst limits, only 14.8% is left, below the required 15%. So only some of the units with a groove out of tolerance leak during the test, and the leak test cannot stop them all. The groove depth itself must be measured accurately. The calculation is in section 3.3 of the [leak FACA](faca-leak.md).

## 3. How we analyze the measurement system

Both studies used the same method: gauge repeatability and reproducibility (GR&R).

- **Parts:** the same 10 lower housings, 6 from cavity 1 and 4 from cavity 2, covering sizes from inside to outside the specification.
- **People:** appraisers A, B and C, each measuring every part 3 times, 90 readings in total.
- **Method:** analysis of variance (ANOVA). MS is the mean square: the sum of squares SS divided by the degrees of freedom.
- **Decision:** look at % of tolerance, which is 6 × GRR ÷ tolerance band. ≤ 10% is accepted; 10% to 30% depends on the use and is accepted with conditions; > 30% is not accepted.

| Symbol | Meaning | Formula (standard deviation, mm) |
|---|---|---|
| EV | Repeatability: how much the readings differ when the same person measures again | √MS repeat |
| AV | Reproducibility: how much they differ when another person measures | √((MS appraiser - MS repeat) ÷ 30), 30 = 10 parts × 3 times |
| GRR | Total gauge error | √(EV² + AV²) |
| PV | Real difference between the parts | √((MS part - MS repeat) ÷ 9), 9 = 3 people × 3 times |
| TV | Total variation | √(GRR² + PV²) |

Interaction means that one person is unusually far off on certain parts. The p-value tells you how easily chance alone could produce such a pattern. If p is large, we treat the interaction as chance and pool it into repeatability. This project's limit is p above 0.165, which here is the same as F below 1.4. Study 1 had F = 0.89, p = 0.59 and study 2 had F = 0.74, p = 0.76, so it was pooled in both. MS repeat is therefore (SS interaction + SS repeat) ÷ (18 + 60). Without pooling, % of tolerance would be 41.6% and 9.1%, and neither decision would change.

## 4. Study 1: digital caliper, 2026-06-12, not accepted

% of tolerance is 41.2%, which is not accepted. For the caliper, 6 × GRR = 6 × 0.006874 = 0.041 mm, about four tenths of the tolerance band. Parts close to a specification limit may be judged wrongly.

From the same readings, % of study variation is 18.1% and the number of distinct categories (ndc) is 7. Both look like a pass, but they cannot be used to accept a gauge:

- The first is GRR ÷ TV and the second is based on PV ÷ GRR, so both change with the parts you choose. 4 of the 10 parts came from cavity 2, which is too deep, and that stretched TV and PV.
- With only the 6 parts from cavity 1, % of study variation becomes 49.5% and ndc becomes 2.
- The denominator of % of tolerance is the 0.10 mm on the drawing, which does not change with the parts. With only the 6 parts from cavity 1 it is 37.6%, still not accepted.

So in this project, **% of tolerance decides**.

## 5. What changed to make the gauge acceptable

On 2026-06-16 we switched to the dedicated dial-gauge fixture. It holds the part in place first, and then the dial gauge measures it. The people, the parts, the method and the limits stayed the same.

| Source of variation | Caliper | Dedicated fixture | What changed |
|---|---|---|---|
| Smallest reading step | 0.01 mm | 0.001 mm | Dial gauge instead of caliper |
| Largest difference in 3 readings, same person and same part | 0.02 mm | 0.005 mm | The fixture locates the part, so nobody has to find the position by hand |
| Difference between the averages of A and C | 0.0093 mm | 0.0013 mm | All three people place the part the same way and use the same measuring force |

## 6. Study 2: dedicated dial-gauge fixture, 2026-06-16, accepted

Analysis of variance, both studies side by side (the readings are in the worksheet):

| Source | Degrees of freedom | Study 1 SS | Study 1 F | Study 2 SS | Study 2 F |
|---|---|---|---|---|---|
| Parts | 9 | 0.113494 | 484.8 | 0.109582 | 6,903 |
| Appraisers | 2 | 0.001327 | 25.5 | 0.000027 | 7.6 |
| Appraiser × part | 18 | 0.000429 | 0.89 | 0.000025 | 0.74 |
| Repeat | 60 | 0.001600 | | 0.000113 | |
| Total | 89 | 0.116850 | | 0.109746 | |

| Item | Study 1 | Study 2 | Decision for study 2 |
|---|---|---|---|
| EV (mm) | 0.005100 | 0.001328 | |
| AV (mm) | 0.004609 | 0.000624 | |
| GRR (mm) | 0.006874 | 0.001467 | |
| PV (mm) | 0.037394 | 0.036779 | |
| TV (mm) | 0.038020 | 0.036808 | |
| **% of tolerance** = 6 × GRR ÷ 0.10 | **41.2%** | **8.8%** | **Accepted (≤ 10%)** |
| % of study variation = GRR ÷ TV | 18.1% | 4.0% | Reference |
| ndc = 1.41 × PV ÷ GRR, decimals dropped | 7 | 35 | Reference, ≥ 5 |

**Limits of use**

- Compared with the actual variation of a single cavity in PVT1, GRR is 0.001467 ÷ 0.0085 = 17.3% to 0.001467 ÷ 0.0067 = 21.8% (calculated with unrounded standard deviations), and ndc is 6 to 8. The denominator is not the tolerance, so the 10% limit does not apply here. That is good enough for pass/fail and acceptable for control charts, but there is less room than the 4.0% suggests.
- 8.8% is not far from 10%. If the fixture is repaired, the dial gauge is replaced or the appraisers change, repeat the GR&R.
- There was no bias study: nobody used a reference part to check whether all readings are too high or too low. There is separate evidence that cavity 2 was out of tolerance. The 10 leaking units taken apart on 2026-06-12 were measured on a CMM (coordinate measuring machine), and every groove was deeper than 2.05.

## 7. Process capability of groove depth

Everything was measured with the accepted dedicated fixture. PVT1: 50 parts per cavity, measured on 2026-06-16. PVT2: 100 parts per cavity, measured on 2026-06-25. Each cavity must reach Ppk ≥ 1.67 on its own.

| Build and cavity | n | Average | Minimum | Maximum | Parts out of tolerance |
|---|---|---|---|---|---|
| PVT1, cavity 1 | 50 | 2.0063 | 1.992 | 2.021 | 0 |
| PVT1, cavity 2 | 50 | 2.0711 | 2.054 | 2.097 | 50 |
| PVT2, cavity 1 | 100 | 2.0028 | 1.985 | 2.022 | 0 |
| PVT2, cavity 2 | 100 | 1.9968 | 1.978 | 2.017 | 0 |

| Build and cavity | Overall standard deviation | Pp | Ppk | Within-subgroup standard deviation | Cpk |
|---|---|---|---|---|---|
| PVT1, cavity 1 | 0.0067 | 2.48 | 2.16 | 0.0070 | 2.09 |
| PVT1, cavity 2 | 0.0085 | 1.97 | -0.83 | 0.0086 | -0.82 |
| PVT2, cavity 1 | 0.0078 | 2.15 | 2.03 | 0.0079 | 1.98 |
| PVT2, cavity 2 | 0.0079 | 2.11 | 1.98 | 0.0081 | 1.93 |

- Pp = 0.10 ÷ (6 × overall standard deviation). It only shows how wide the variation is.
- Ppk = distance from the average to the nearer specification limit ÷ (3 × overall standard deviation). It is negative when the average is outside the specification.
- Cpk is calculated like Ppk, but with the within-subgroup standard deviation: subgroups of 5 parts, average range ÷ 2.326.

**In PVT1, cavity 2 was steadily too deep.** Its Pp is 1.97 but its Ppk is only -0.83: (2.05 - 2.0711) ÷ (3 × 0.008476) = -0.83. The center is off, so we change the insert ([ECN-003](ecn.md)) and do not adjust the molding parameters.

**The Ppk of PVT2 has a sampling error.** As a rough estimate of the lower limit only, with a 5% risk, the true value is no lower than about 1.79 for cavity 1 and about 1.74 for cavity 2. Both are above 1.67. The data comes from only one day and one batch, so it does not tell us what happens after a change of material or shift.

**The two cavities must be calculated separately.** Two inserts mean two processes. If the two PVT1 cavities are mixed, the average is 2.0387, which looks as if it is within the specification, with a standard deviation of 0.0334 and a Ppk of 0.11. In fact not one part looks like that: the maximum of cavity 1 is 2.021 and the minimum of cavity 2 is 2.054, and the two centers are 0.0648 mm apart. Don't mix them after the repair either, or you will notice too late when one cavity starts to drift.

### PVT2 control charts

For each cavity, every 5 parts in sampling order form a subgroup, 20 subgroups in total.

| Cavity | Chart | Lower limit | Center line | Upper limit | Minimum / maximum of the 20 subgroups | Subgroups outside the limits |
|---|---|---|---|---|---|---|
| Cavity 1 | Averages | 1.9922 | 2.00281 | 2.0135 | 1.9972 / 2.0096 | None |
| Cavity 1 | Range | 0 | 0.01845 | 0.0390 | 0.008 / 0.033 | None |
| Cavity 2 | Averages | 1.9860 | 1.99679 | 2.0076 | 1.9896 / 2.0020 | None |
| Cavity 2 | Range | 0 | 0.01875 | 0.0396 | 0.007 / 0.034 | None |

The control limits are calculated from the data, not taken from the specification limits. The factors for subgroups of 5 are A2 = 0.577, D4 = 2.114 and D3 = 0:

- Limits of the averages chart = center line of the averages ± A2 × center line of the ranges. Cavity 1: 2.00281 ± 0.577 × 0.01845 = 1.99216 and 2.01346.
- Upper limit of the range chart = D4 × center line of the ranges. The lower limit uses D3.

**Both cavities are judged stable.** No point is outside the limits. On the averages charts, the longest run on one side of the center line is 6 subgroups, and the longest run up or down is 4. The limit of 7 in a row was not reached. The 10 subgroups per cavity from PVT1 had no out-of-control points either.

### What to do next

| Task | Owner | Due date |
|---|---|---|
| Put both GR&R studies and the capability data by cavity into the [PPAP](ppap.md). A common requirement is at least 25 subgroups; we have 20, so Customer B has to confirm | Quality engineer | 2026-07-03 |
| Write separate charts for the two cavities into the [control plan](control-plan.md); measure every cavity at first article | Quality engineer | Before mass production starts |
| The gauges for the leak test, sound level and quiescent current have had no GR&R; do it now | Quality engineer | 2026-07-02 |

## 8. Gauges for the other special characteristics

The torque meter for SC2 (housing screw torque) had its GR&R on 2026-06-16: % of tolerance 14.2%, accepted with conditions. It is used only to check the torque screwdrivers (the power tools that drive the screws) every shift, not to judge individual units. The gauges for SC3, SC4 and SC5 are still to be done.

**Note added 2026-07-02.** All three are now done, and the results are in the [PPAP](ppap.md):

| Characteristic | Gauge | % of tolerance | Decision |
|---|---|---|---|
| SC3 leak test | Leak tester | 9.2% | Accepted |
| SC4 sound level | Functional test fixture | 17.5% | Accepted with conditions |
| SC5 quiescent current | Functional test fixture | 7.6% | Accepted |

- These three have only one specification limit, so **% of tolerance = 3 × GRR standard deviation ÷ distance from the average to the specification limit**. Don't compare them with the 8.8% for groove depth.
- The condition for sound level: before every shift starts, check the test fixture with one reference good unit and one reference bad unit. If the check fails, the line does not start. In place by 2026-07-17.

## How to read this document

- **Look at the gauge first, then the process.** If the gauge is not acceptable, no Cpk calculated from its readings can be trusted. See the MSA section in [Quality tools quick reference](../reference/quality-tools.md).
- **When you see a percentage, first ask what the denominator is.** For the same caliper, 18.1% and 41.2% are both correct. On this page, GR&R means the share of the tolerance. See [Metrics quick reference](../reference/metrics.md).
- **When one mold has several cavities, separate by cavity before you calculate.** The same goes for machines, shifts and batches. For how mixed data misleads you, see [exercise](exercises.md) 2.
- **Check stability first, then report capability.** If a point on the control chart is outside the limits, the Cpk of that time cannot be used as a promise for the future.
