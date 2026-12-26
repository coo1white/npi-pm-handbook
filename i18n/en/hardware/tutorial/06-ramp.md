---
source: hardware/tutorial/06-ramp.md
source_sha: ff4c16b3b801
---

# 6. Mass-production ramp-up

**Goal**: go from "it runs" to "it runs stably". Production ramps up to full output on the customer's plan, yield and OEE (overall equipment effectiveness) stay on target, and the customer's line team can operate and maintain the equipment on their own.

## What happened on the Falcon line at this step

The ramp-up plan: 300 UPH (units per hour) in week 1 (project week 17), +100 each week, 600 in week 4. That is two weeks earlier than the contract, which says full output within 6 weeks. The OEE target rises with UPH: at the design CT (cycle time) of 5.1 s, the line can make at most 706 parts per hour, so the target is 42% in week 1 (300 ÷ 706) and 71% in week 3, and only in week 4 does it reach the 85% in the contract. In week 3 the plan was 500, but the line got stuck at 480, and OEE was only 68% (480 ÷ 706). Broken down, the lowest factor was availability, at 82%, mainly because of jams in the vibratory bowl feeder for screws and stops to change glue. Yield was steady at 98.6%, below the 99% target.

## What the PM (project manager) does

1. **Use OEE to break down the losses**: OEE = availability × performance × quality. First find which factor is lowest, then break it down into specific causes of downtime. See the [metrics quick reference](../reference/metrics.md).
2. **Push on the top 5 downtime causes**: each downtime cause has an owner, an action and a verification date. Check every week whether the top 5 have changed.
3. **Push on yield**: do a FACA (failure analysis and corrective action) on the top three items of the NG (no good) Pareto: find the root cause and choose an action.
4. **Raise a change request before an action goes in**: if an action from step 2 or 3 changes the equipment, the material or a parameter that is already fixed, raise a [change request](../../core/how-to/change-control.md) first, however small the change is. Ask the customer in writing whether they have to approve it. If they do, wait for their written approval before you switch, and write down the serial number from which the new version is used. Once any action is in place, follow at least three days of data to confirm it works.
5. **Standardize**: write the tuned parameters, changeover steps and routine check items into the SOP (standard operating procedure) and the routine check sheet, and hand them to the customer. See [Write an SOP (work instruction)](../how-to/write-sop.md).
6. **Assess the customer's technicians**: every shift needs someone who can handle common alarms, do routine maintenance and restart production after a power cut, without help. Have them do it on the equipment, and keep training those who don't pass. Before your on-site team leaves, every shift must have someone who has passed. See [Line training and running a small team](../../core/how-to/team-and-training.md).
7. **Pass the "full output" gate**: this time, compare with the contract targets. Update the [mass-production risk report](../../core/how-to/mass-production-risk-report.md) you wrote before mass production started, and assess the residual risks again (single points of failure, wear-part life, reliance on key people). Then go through the [mass-production readiness checklist](../reference/checklists/mp-readiness.md) again. Items marked "full output" must now be ticked too. Write anything still missing into the report; before you leave the site, every item must be ticked.

### When changeovers take too long, use SMED {#smed}

First go to the line and time one complete changeover from start to finish. Then use SMED (Single-Minute Exchange of Die) to sort the actions into two groups. **Internal** work can only be done while the machine is stopped. **External** work can be done while it is still running, such as preparing fixtures and getting material[^smed]. Then take three steps, in this order:

1. **Separate**: move all external work to before the stop or after the restart. This step alone may save almost half the time[^smed].
2. **Convert**: find ways to turn internal work into external work. For example, assemble and adjust the fixture off the line, then swap the whole set after the machine stops.
3. **Simplify**: shorten what is left and must be done while stopped. For example, use quick clamps instead of screws, and fixed marks instead of adjusting by hand.

The Falcon line runs only one model, so it has no changeovers. But you can break down stops for changing material in the same way. The two glue syringes below are step 2: the next syringe is installed in advance, so only the switch itself is left when the line stops.

## Deliverables

- [ ] Top 5 downtime list, updated every week
- [ ] OEE data for one full week, with downtime records signed by both sides (OEE was not tested at SAT (site acceptance test); it was left for this step)
- [ ] A change request for each action that needs one, with the customer's written reply
- [ ] Final SOPs and routine check sheets; assessment records for the customer's technicians
- [ ] Mass-production risk report, signed by the decision maker

## How the Falcon line handled it

- Changes: the anti-stacking guide, the two glue syringes and the new holding time and pressure below each started with a change request. The line switched at a set serial number, after customer A had agreed in writing.
- Jams: an anti-stacking guide was added to the vibratory bowl track. Jams went down from 12 per shift to 2. Dispensing was changed to two glue syringes that switch over, and the stop for a glue change went down from 3 minutes to 30 seconds.
- Yield: most of the remaining NG was glue squeezing out after pressure holding. A DOE (design of experiments) tuned the holding time and pressure, and yield reached 99.2%. For how a DOE goes from raw data to a conclusion, see the [2×2 example](../reference/worked-examples.md#doe-2x2). For the way of thinking behind this, see the case [Yield stuck at 92%](../cases/yield-stuck-at-92.md).
- In week 5 the line reached 610 UPH (good parts), with OEE at 86% (610 ÷ 706) for a full week.

## Check yourself

1. What three factors make up OEE? When the ramp-up gets stuck, which do you look at first?
2. After an action is in place, why follow at least three days of data?
3. What three kinds of residual risk does a mass-production risk report focus on?
4. A changeover stops the line for 40 minutes. Which three SMED steps shorten it? Which step is "assemble and adjust the fixture off the line first"?

??? note "Answers"
    1. Availability, performance and quality. Look at the lowest one first.
    2. To confirm with data that the action really works, and that it was not one lucky day.
    3. Single points of failure, wear-part life, and dependence on key people.
    4. Separate, convert, simplify. It is step 2, convert: work done during the stop moves to the time when the line is running.

## Next step

After one full week on target, ask the decision maker to sign off full production, and agree with the customer on the day your on-site team leaves. Then read [7. Close-out and review](07-closeout.md).

[^smed]: For the definitions of internal and external work and the order of the three steps, see [Lean Production: SMED](https://leanproduction.com/smed). Viewed 2026-12-22.
