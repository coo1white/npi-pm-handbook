---
source: hardware/tutorial/index.md
source_sha: 59edc0ebc012
---

# Tutorial: walk through NPI with the Falcon line

This section uses one **fictional project** to walk through the whole NPI (New Product Introduction) process. Each step covers the goal, what happened on the Falcon line, what the PM (project manager) does, and what must be delivered. After all seven steps, you will know what to do in each phase and where to find the templates.

## Project background (fictional)

| Item | Details |
|---|---|
| Project name | Falcon line |
| Us | Equipment maker T (a custom automation equipment maker that builds complete assembly and inspection lines) |
| End customer | Customer A (a consumer-electronics brand) |
| User | CM F (Customer A's contract manufacturer for assembly). The equipment is installed in CM F's overseas factory. |
| Product | Phone mid-frame assembly: screw fastening + glue dispensing + pressure holding + AOI (automated optical inspection) of appearance |
| Full line | Loading → screw fastening (two screwdriver bits) → dispensing → pressure holding → AOI → unloading / NG (no good) sorting, 6 stations |
| Targets | Good-part UPH (units per hour) ≥ 600 (measured over 4 consecutive hours), OEE (overall equipment effectiveness) ≥ 85%, FPY (first pass yield) ≥ 99.0%, Cpk (process capability index) ≥ 1.33 |
| Design CT (cycle time) | ≤ 5.1 s (theoretical UPH about 706). Do not design to 6 s; for the calculation, see the [metrics quick reference](../reference/metrics.md#uph-oee-example) |
| Quantity | First batch of 4 lines; mass-production ramp-up to full output within 6 weeks |
| Key milestones (plan) | DR (design review) week 3 · FAT (factory acceptance test) week 10 · shipment week 11 · SAT (site acceptance test) week 14 · trial run weeks 15–16 · mass production from the end of week 16 |

## Seven steps

1. [Kickoff and requirements](01-kickoff.md): turn what the customer says into a specification that can be used for acceptance
2. [Design review and DFM](02-design-review.md): can it be done, what does it cost, and where must the product change (DFM: design for manufacturing)
3. [Build and FAT](03-build-fat.md): bring out every problem in your own factory
4. [Site installation and SAT](04-install-sat.md): move to the customer's site and prove it again
5. [Trial run validation](05-trial-run.md): support the customer's build (a trial production run) and run with real material
6. [Mass-production ramp-up](06-ramp.md): from "it runs" to "it runs stably", from 300 UPH to 600 UPH
7. [Close-out and review](07-closeout.md): hand over, get paid, and keep the lessons

!!! tip "How to read this"
    Read it in order the first time. At each step, open the filled-in example and fill in the template yourself. If you don't know an abbreviation, look it up in the [glossary](../../core/reference/glossary.md). After that, jump to the [how-to guides](../how-to/index.md) when you need to know how to do a specific thing, and go to the [reference](../reference/index.md) to copy templates.

## Next step

Start with step 1, and fill in the blank form of each step for your own project as you read. Go to [1. Kickoff and requirements](01-kickoff.md).
