---
source: hardware/reference/metrics.md
source_sha: b292987630e3
description: "Quick reference for production-line metrics: CT, takt time, UPH, yield, OEE, Cpk and more, with definitions, formulas and worked examples."
---

# Metrics quick reference

Four tables: capacity (CT, UPH), efficiency (OEE), quality (yield, escapes), and process capability and measurement (Cpk, GR&R). MTBF and MTTR are in the last one.

## Capacity: CT (cycle time), takt time and UPH {#capacity}

| Metric | Definition | Formula / notes |
|---|---|---|
| CT (Cycle Time) | The time between two finished products | Line CT = CT of the slowest station (the bottleneck) |
| Takt time | How often the customer needs one product | 3600 ÷ target UPH. The design CT must be shorter than this |
| UPH (Units Per Hour) | Output per hour | Theoretical UPH = 3600 / CT; measured UPH = actual output ÷ actual time, so downtime and waiting are already included. The contract must state whether only good parts count, or all parts |
| Line balance rate | Whether the load is even across stations | Sum of all station CTs ÷ (bottleneck CT × number of stations) |

A CT of 6 s only tells you that the **theoretical** UPH is 600. The measured UPH will always be lower. For how to convert one to the other, see the [worked example](#uph-oee-example) below.

## Efficiency: OEE {#efficiency}

**OEE (Overall Equipment Effectiveness)** = availability × performance × quality

| Factor | Formula | Example losses |
|---|---|---|
| Availability | Actual run time ÷ planned production time | Breakdowns, changeover, changing material, waiting for material |
| Performance | (Theoretical CT × total output) ÷ actual run time. For theoretical CT, use the design CT, not the takt time | Minor stops, reduced speed |
| Quality | Parts that are good the first time ÷ total output. Parts that pass only after rework do not count as good[^oee] | Defects, rework |

The contract sets the acceptance target. This handbook's Falcon line (a fictional project) uses 85%. 85% is often called "world class", and most factories are closer to 60%[^wcoee]. Do not use it as a default target.

### Worked example: calculate OEE from CT and UPH {#uph-oee-example}

When you multiply the three factors, the middle terms cancel out. Two useful formulas are left:

- OEE = theoretical CT × good parts ÷ planned production time
- Good-part UPH = theoretical UPH × OEE

**First, work backward to the design CT.** The Falcon line's contract requires a measured good-part UPH ≥ 600 and OEE ≥ 85%:

- Takt time = 3600 ÷ 600 = 6.0 s
- Design CT = 6.0 × 85% = **5.1 s**; theoretical UPH = 3600 ÷ 5.1 ≈ 706
- If the design CT is only 6.0 s, then at 85% OEE the good-part UPH is only 600 × 85% = 510. The two targets cannot both be met

**Then check it with the data from one shift.** Planned production 480 min, downtime 36 min, total output 4,920 parts, 4,880 of them good the first time:

| Item | Calculation | Result |
|---|---|---|
| Availability | (480 − 36) ÷ 480 | 92.5% |
| Performance | 5.1 × 4,920 ÷ (444 × 60) | 94.2% |
| Quality | 4,880 ÷ 4,920 | 99.2% |
| OEE | Multiply the three, or 5.1 × 4,880 ÷ (480 × 60) | 86.4% |
| Good-part UPH | 4,880 ÷ 8, or 706 × 86.4% | 610 |

!!! warning "Two common mistakes"
    - **Using the takt time as the theoretical CT**: with 6.0 s, the data above gives a performance of 110.8% and an OEE of 101.7%. When performance is above 100%, the theoretical CT is most likely set too long[^oee].
    - **Using a 4-hour UPH run in place of OEE**: a short continuous run can prove UPH, but it does not show changeovers or occasional breakdowns. Measure OEE shift by shift over many days in a row, and write the number of days into the contract.

## Quality

| Metric | Definition |
|---|---|
| Yield | Good parts ÷ parts put in. State whether parts that pass after rework count. If they do, it is called final yield |
| FPY (First Pass Yield) | Parts that pass the first time, without rework ÷ parts put in. Multiply the FPY of all the stations together and you get the RTY (Rolled Throughput Yield) of the whole line |
| Overkill rate (false reject rate) | Share of good parts judged NG (no good); costs capacity and money. First state whether you divide by the number of good parts or by all parts inspected |
| Escape rate (underkill) | Defective parts judged OK ÷ the actual number of defective parts; **affects the customer**; usually required to be 0. For how to verify it, see [below](#escape-zero) |
| DPPM (Defective Parts Per Million) | Number of **defective parts** in every million parts. A part with three defects still counts as one |

Example: 1,000 parts go in, 980 pass the first time, 15 pass after rework, 5 are scrapped. FPY = 98.0%, final yield = 99.5%. To calculate OEE, use 98.0%. If you report only 99.5%, nobody sees the capacity that rework uses up.

### Before you report an overall yield, say which part of the line it covers {#rty-scope}

RTY is the FPY of all the stations multiplied together, so the more stations, the lower it gets. That is why **"98% yield" can mean completely different things** for the same product. When you report a number, say four things in one sentence:

1. **Which part of the line**: only SMT (surface-mount: printing, placement, reflow, AOI, ICT and so on), only FATP (final assembly, test and packing), or the whole product from start to finish.
2. **Which phase**: EVT, DVT, early PVT, late PVT, or which week of mass production. During ramp-up the difference is big.
3. **Counted how**: passed the first time (FPY / RTY), or final yield after rework.
4. **How many units, over how long**: the units put in and the number of days.

Example (numbers are illustrative): the FPY of the 6 SMT stations is 99.8%, 99.9%, 99.7%, 99.6%, 99.5% and 99.4%. Multiplied, RTY ≈ 97.9%. If the RTY of FATP is 96.5%, the RTY of the whole product ≈ 97.9% × 96.5% ≈ 94.5%. If you only say "98% yield", people may think the whole product is at 98%. Write "**SMT**, **late PVT**, **first pass**, 97.9% with all stations multiplied, 2,000 boards put in". Nobody misunderstands it, and they know where to look for the problem.

### How to verify an escape rate that is "required to be 0" {#escape-zero}

A limited sample cannot prove that the escape rate equals 0. It can only prove that it is **below a certain value**. If you test n parts known to be defective and not one escapes:

n = ln(1 − confidence level) ÷ ln(1 − upper limit of the escape rate), rounded up[^zero]

| To prove that the escape rate is no more than | 90% confidence | 95% confidence |
|---|---|---|
| 5% | 45 parts | 59 parts |
| 1% | 230 parts | 299 parts |
| 0.1% | 2,302 parts | 2,995 parts |

- **Write it in the report like this**: "59 known defective parts, 0 escapes; escape rate ≤ 5% at 95% confidence". Do not write only "0 escapes".
- **If even 1 part escapes, this table no longer applies**: find the cause and fix it first, then test a full new round.
- **Calculate each defect type separately**: 59 parts that all have broken glue beads say nothing about whether glue overflow will escape.
- **Testing one part 10 times is not the same as testing 10 parts**: repeated tests only show whether the inspection is stable.
- When you cannot collect several hundred samples for a high-risk defect, do not rely on inspection alone. Add mistake-proofing or a second check.

## Process capability (Cpk) and measurement (GR&R) {#process-capability-and-measurement}

| Metric | Definition | Common requirement (rule of thumb) |
|---|---|---|
| Cpk (Process Capability Index) | How well the process stays within specification, taking into account how far it is off center. Cpk = min(USL − μ, μ − LSL) ÷ 3σ | ≥ 1.33; key dimensions ≥ 1.67 |
| Cpk sample size | The smaller the sample, the less accurate the calculated Cpk | Commonly ≥ 30 parts; the customer may ask for 50 or 125; the NIST handbook suggests ≥ 100 in general for capability studies[^cpk] |
| GR&R (Gage Repeatability and Reproducibility) | Variation of the measurement system itself, as a share of the **tolerance** or of the **total variation**; the report must state which one | < 10% acceptable; 10–30% depends on the case; > 30% not acceptable |
| MTBF (Mean Time Between Failures) | Total running time ÷ number of failures, for equipment that is repaired and used again[^mtbf] | Agreed in the contract; state which stops count as failures, and whether repair time is included |
| MTTR (Mean Time To Repair) | Total downtime from failures ÷ number of failures, counted from the stop until production restarts | Agreed in the contract |

(USL / LSL: upper / lower specification limit; μ: mean; σ: standard deviation.)

**First ask the customer which edition of the SPC (statistical process control) manual to use.** Wherever this handbook does not say, Cpk follows the old one (AIAG 2nd edition, σ from the within-subgroup variation). The public review draft of the new 2026 edition uses the total variation instead. The same data may pass under one edition and fail under the other; see the [worked example](quality-tools.md#cpk-example).

**How much the Cpk sample size matters.** With the same measured Cpk = 1.33, at one-sided 95% confidence, you can only guarantee that the true value is no lower than:

| Sample size | 30 | 50 | 125 |
|---|---|---|---|
| Lower limit of Cpk | 1.03 | 1.10 | 1.18 |

Exactly 1.33 from 30 parts is not safe. With only 30 parts, you need to measure about 1.72 to guarantee a true value of at least 1.33. If you cannot reach that, add samples.

**Which share to use for GR&R depends on what the gauge is for**[^grr]:

- **Judging pass / fail** (final inspection, AOI (automated optical inspection) of glue width): use the share of the tolerance (%Tolerance) = 6σ of the measurement ÷ (USL − LSL)
- **Watching process variation** (SPC (statistical process control), Cpk, DOE (design of experiments)): use the share of the total variation (%Study Variation) = σ of the measurement ÷ total σ

Example: the tolerance band is 0.10 mm wide, σ of the measurement = 0.0016 mm, total σ = 0.005 mm. Share of the tolerance: 9.6%, so the gauge can be used to judge pass / fail. Share of the total variation: 32%, so do not use it for SPC as it is; improve the gauge first (its error also makes the calculated Cpk about 5% too low). One gauge, two conclusions. For the steps, see the [worked example in quality tools](quality-tools.md#grr-example).

!!! note
    The values in these tables are common rules of thumb in the industry. The customer's specifications and the contract decide.

## Next step

Before you report the next number, write down four things: which part of the line, which phase, counted how, and how many units. Let quality look at it before you send it. For the daily report, use the [trial-run daily NG report template](templates/build-daily-report.md).

[^mtbf]: This follows [IBM's formula](https://www.ibm.com/think/topics/mttr-vs-mtbf), which counts only running time. For parts that are replaced instead of repaired, use MTTF (mean time to failure). In [ISO 22400-2:2014](https://cdn.standards.iteh.ai/samples/54497/10e33d2a34c144558b5e3024ee5e1cb0/ISO-22400-2-2014.pdf), clause 5.1.4, the "time between failures" also includes repair time. The two methods give different results, so the contract must choose one.
[^oee]: For the definitions, see [OEE.com: Calculating OEE](https://www.oee.com/calculating-oee/): good parts are parts that pass the first time, without rework; performance should not be above 100%, and if it is, the theoretical CT is most likely set wrong.
[^zero]: This is the zero-failure sampling formula. For a worked example (escape rate 1%, 95% confidence → 299 parts), see [Pocket Stats: Sample size for pass-fail tests](https://processexcellencenetwork.com/lean-six-sigma-business-performance/columns/pocket-stats-part-3-sample-size-for-pass-fail-test). It assumes that the samples are independent of each other and represent the defects in mass production.
[^cpk]: For the approximate formula of the confidence limit and the sample size advice, see [NIST/SEMATECH e-Handbook 6.1.6](https://itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm). Lower limit in the table = Cpk − 1.645 × √(1/(9n) + Cpk²/(2(n − 1))). It is based on the standard deviation of all the parts together. With within-subgroup variation the limit is slightly lower: for 125 parts (25 subgroups of 5), about 1.16 (our own estimate).
[^grr]: For what each of the two shares is used for, see [Minitab: interpreting the results of a crossed gage R&R study](https://support.minitab.com/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/how-to/gage-study/crossed-gage-r-r-study/interpret-the-results/all-statistics-and-graphs). The 10% / 30% limits apply to both shares; see the [Minitab Blog](https://blog.minitab.com/en/quality-data-analysis-and-statistics/how-to-interpret-gage-output-part-2).
[^wcoee]: [OEE.com: World-Class OEE](https://oee.com/world-class-oee): the 85% comes from Seiichi Nakajima's 1984 book and applies to discrete manufacturing. Most manufacturing companies are closer to 60%, and no single target suits every company.
