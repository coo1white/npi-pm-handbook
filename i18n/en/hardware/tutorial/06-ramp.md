---
source: hardware/tutorial/06-ramp.md
source_sha: 505a053af0cf
---

# 6. Mass-production ramp-up

**Goal**: go from "it runs" to "it runs stably". Output ramps up to full output on the customer's plan, yield and OEE (overall equipment effectiveness) stay on target, and the customer's line team can operate and maintain the equipment on their own.

## What happened on the Falcon line at this step

The ramp-up plan: 300 UPH (units per hour) in week 1, +100 each week, 600 in week 4. In week 3 the plan was 500, but the line got stuck at 480. Against the design CT (cycle time) of 5.1 s, OEE was only 68% (480 ÷ 706). Broken down, the lowest factor was availability, at 82%, mainly because of jams in the vibratory bowl feeder for screws and stops to change glue. Yield was steady at 98.6%, below the 99% target.

## What the PM (project manager) does

1. **Use OEE to break down the losses**: OEE = availability × performance × quality. First find which factor is lowest, then break it down into specific causes of downtime. See the [metrics quick reference](../reference/metrics.md).
2. **Push on the top 5 downtime causes**: each downtime cause has an owner, an action and a verification date. Check every week whether the top 5 have changed.
3. **Push on yield**: do a FACA (failure analysis and corrective action) on the top three items of the NG (no good) Pareto. After the action is in place, follow at least three days of data to confirm it works.
4. **Standardize**: write the tuned parameters, changeover steps and routine check items into the SOP (standard operating procedure) and the routine check sheet, and hand them to the customer. See [Write an SOP (work instruction)](../how-to/write-sop.md).
5. **Mass-production risk report**: before full output, assess the residual risks (single points of failure, wear-part life, reliance on key people). See [Write a mass-production risk report](../../core/how-to/mass-production-risk-report.md).

## How the Falcon line handled it

- Jams: an anti-stacking guide was added to the vibratory bowl track. Jams went down from 12 per shift to 2. Dispensing was changed to two glue cartridges that switch over, and the stop for a glue change went down from 3 minutes to 30 seconds.
- Yield: most of the remaining NG was glue squeezing out after pressure holding. A DOE (design of experiments) tuned the holding time and pressure, and yield reached 99.2%. For the way of thinking behind this, see the case [Yield stuck at 92%](../cases/yield-stuck-at-92.md).
- In week 5 the line reached 610 UPH (good parts), with OEE at 86% (610 ÷ 706) for a full week.

## Check yourself

1. What three factors make up OEE? When the ramp-up gets stuck, which do you look at first?
2. After an action is in place, why follow at least three days of data?
3. What three kinds of residual risk does a mass-production risk report focus on?
