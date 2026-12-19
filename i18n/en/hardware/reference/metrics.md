---
source: hardware/reference/metrics.md
source_sha: 789b2853ba7f
---

# Metrics quick reference

## Capacity

| Metric | Definition | Formula / notes |
|---|---|---|
| CT (Cycle Time) | The time between two finished products | Line CT = CT of the slowest station (the bottleneck) |
| UPH (Units Per Hour) | Output per hour | Theoretical UPH = 3600 / CT; measured UPH must subtract downtime and waiting |
| Line balance rate | Whether the load is even across stations | Sum of all station CTs ÷ (bottleneck CT × number of stations) |

Example: CT 6 s → theoretical UPH 600. With 90% uptime, measured UPH is about 540.

## Efficiency

**OEE (Overall Equipment Effectiveness)** = availability × performance × quality

| Factor | Formula | Example losses |
|---|---|---|
| Availability | Actual run time ÷ planned production time | Breakdowns, changeover, material change, waiting for material |
| Performance | (Theoretical CT × total output) ÷ actual run time | Minor stops, reduced speed |
| Quality | Good parts ÷ total output | Defects, rework |

Example: availability 92% × performance 95% × quality 99% ≈ 86.5%. For 3C (consumer electronics) automation lines, the acceptance target is often around 85% (a rule of thumb; the contract decides).

## Quality

| Metric | Definition |
|---|---|
| Yield | Good parts ÷ parts put in |
| FPY (First Pass Yield) | Share of good parts that pass the first time, without rework. With several stations = the product of each station's FPY |
| False reject rate (overkill) | Share of good parts judged NG (no good); costs capacity and money |
| Escape rate (underkill) | Share of defective parts judged OK; **affects the customer**; usually required to be 0 |
| DPPM | Defective parts per million |

## Process capability and measurement

| Metric | Definition | Common requirement (rule of thumb) |
|---|---|---|
| CPK (Process Capability Index) | How well the process stays within specification, taking off-center into account. CPK = min(USL − μ, μ − LSL) ÷ 3σ | ≥ 1.33; key dimensions ≥ 1.67 |
| CPK sample size | — | Commonly ≥ 30 parts; the customer may ask for 50 or 125 |
| GR&R (Gauge Repeatability & Reproducibility) | Variation of the measurement system itself, as a share of the tolerance | < 10% acceptable; 10–30% depends on the case; > 30% not acceptable |
| MTBF | Mean Time Between Failures | Agreed in the contract |
| MTTR | Mean Time To Repair | Agreed in the contract |

(USL / LSL: upper / lower specification limit; μ: mean; σ: standard deviation.)

!!! note
    The values in these tables are common rules of thumb in the industry. The customer's specifications and the contract decide.
