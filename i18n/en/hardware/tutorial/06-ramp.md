---
source: hardware/tutorial/06-ramp.md
source_sha: eef55d4b7159
---

# 6. Mass-production ramp-up

**Goal**: go from "it runs" to "it runs stably". Production ramps up to full output on the customer's plan, yield and OEE (overall equipment effectiveness) stay on target, and the customer's line team can operate and maintain the equipment on their own.

## What happened on the Falcon line at this step

The ramp-up plan: 300 UPH (units per hour) in week 1, +100 each week, 600 in week 4. In week 3 the plan was 500, but the line got stuck at 480. Against the design CT (cycle time) of 5.1 s, OEE was only 68% (480 ÷ 706). Broken down, the lowest factor was availability, at 82%, mainly because of jams in the vibratory bowl feeder for screws and stops to change glue. Yield was steady at 98.6%, below the 99% target.

## What the PM (project manager) does

1. **Use OEE to break down the losses**: OEE = availability × performance × quality. First find which factor is lowest, then break it down into specific causes of downtime. See the [metrics quick reference](../reference/metrics.md).
2. **Push on the top 5 downtime causes**: each downtime cause has an owner, an action and a verification date. Check every week whether the top 5 have changed.
3. **Push on yield**: do a FACA (failure analysis and corrective action) on the top three items of the NG (no good) Pareto. After the action is in place, follow at least three days of data to confirm it works.
4. **Standardize**: write the tuned parameters, changeover steps and routine check items into the SOP (standard operating procedure) and the routine check sheet, and hand them to the customer. See [Write an SOP (work instruction)](../how-to/write-sop.md).
5. **Update the mass-production risk report**: the first version was written before mass production started. Before full output, assess the residual risks again (single points of failure, wear-part life, reliance on key people). See [Write a mass-production risk report](../../core/how-to/mass-production-risk-report.md). Go through the [mass-production readiness checklist](../reference/checklists/mp-readiness.md) once more; this time the items marked "full output" must be ticked too.

### When changeovers take too long, use SMED {#smed}

First go to the line and time one complete changeover from start to finish. Then use SMED (Single-Minute Exchange of Die) to sort the actions into two groups. **Internal** work can only be done while the machine is stopped. **External** work can be done while it is still running, such as preparing fixtures and getting material[^smed]. Then take three steps, in this order:

1. **Separate**: move all external work to before the stop or after the restart. This step alone may save almost half the time[^smed].
2. **Convert**: find ways to turn internal work into external work. For example, assemble and adjust the fixture off the line, then swap the whole set after the machine stops.
3. **Simplify**: shorten what is left and must be done while stopped. For example, use quick clamps instead of screws, and fixed marks instead of adjusting by hand.

You can break down stops for changing material in the same way. The two glue syringes on the Falcon line below are step 2: the next syringe is installed in advance, so only the switch itself is left when the line stops.

## How the Falcon line handled it

- Jams: an anti-stacking guide was added to the vibratory bowl track. Jams went down from 12 per shift to 2. Dispensing was changed to two glue syringes that switch over, and the stop for a glue change went down from 3 minutes to 30 seconds.
- Yield: most of the remaining NG was glue squeezing out after pressure holding. A DOE (design of experiments) tuned the holding time and pressure, and yield reached 99.2%. For how a DOE goes from raw data to a conclusion, see the [2×2 example](../reference/worked-examples.md#doe-2x2). For the way of thinking behind this, see the case [Yield stuck at 92%](../cases/yield-stuck-at-92.md).
- In week 5 the line reached 610 UPH (good parts), with OEE at 86% (610 ÷ 706) for a full week.

## Check yourself

1. What three factors make up OEE? When the ramp-up gets stuck, which do you look at first?
2. After an action is in place, why follow at least three days of data?
3. What three kinds of residual risk does a mass-production risk report focus on?
4. A changeover stops the line for 40 minutes. Which three SMED steps shorten it? Which step is "assemble and adjust the fixture off the line first"?

[^smed]: For the definitions of internal and external work and the order of the three steps, see [Lean Production: SMED](https://leanproduction.com/smed). Viewed 2026-12-22.
