---
source: hardware/tutorial/04-install-sat.md
source_sha: 3fc3e6a4b284
---

# 4. Site installation and site acceptance test (SAT)

**Goal**: ship the equipment to the customer's factory, install it, debug it, and **prove again**, in the customer's environment, that it meets the targets.

## What happened on the Falcon line at this step

The equipment arrived at the overseas factory of CM F (the contract manufacturer). The air pressure on site was only 0.45 MPa (we designed for 0.5). The network needed approval from the customer's IT team. After two weeks, the customer still had not sent the interface document for connecting to the MES (manufacturing execution system). The customer's production line manager speaks only English.

## What the PM (project manager) does

1. **Pre-entry checklist**: visas, work permits, tools, spare parts, and training on the customer's site rules. See [what to confirm before you leave](../how-to/overseas-site-delivery.md). You should already have the measured values for site conditions, in writing, from before shipping. If any are missing, chase them now. Do not wait until you are on site to measure.
2. **Installation plan**: unload → move into position → level → connect power and air → re-debug each machine on its own → link the machines → run with material. Estimate the hours for each step and plan it day by day.
3. **Handle differences in site conditions**: when something does not match what was agreed (such as air pressure), **tell the customer in writing first**. At the same time, give a temporary solution (add a booster valve). Write down clearly who pays and who is responsible. For what the Falcon line team wrote that day, see the [filled-in notice](../reference/templates/site-daily-report.md#scn-example).
4. **Daily site report**: what was done today, issues, the plan for tomorrow, and what support is needed from the customer. Write it in both Chinese and English, or in English only. [Here is the template](../reference/templates/site-daily-report.md).
5. **Run the SAT**: run against the acceptance criteria and confirm the data with the customer on the spot. Then get the report signed. For how to run the 4 hours without a break and which stops count, see [Run the 4-hour acceptance test](../how-to/run-buyoff-test.md).

## Deliverables

- [ ] Pre-entry preparation checklist
- [ ] Installation plan and daily site reports
- [ ] Site condition notice (for each difference between the site and what was agreed)
- [ ] SAT report (customer signature); see the [template and filled-in example](../reference/templates/buyoff-report.md#sat-example)
- [ ] Training records; handover of the operation and maintenance manuals

## Common traps

!!! warning ""
    - **Carrying the customer's problems as your own**: site conditions that do not match, bad incoming material, customer systems that are not ready: record all of them in writing. This is not about pushing blame away. It makes the cause of every delay traceable.
    - **Only engineers on site, the PM is not there**: at key milestones (moving into position, linking the machines, SAT), the PM should be on site, or at least check in with the customer once a day.

## Check yourself

1. For which five kinds of site conditions do you need measured values from the customer? By when, at the latest?
2. You find the air pressure on site is lower than agreed. What should the PM do first?
3. What five parts does a good daily site report include?
