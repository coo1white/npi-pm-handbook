---
source: hardware/tutorial/04-install-sat.md
source_sha: ff5174b02750
---

# 4. Site installation and site acceptance test (SAT)

**Goal**: ship the equipment to the customer's factory, install it, debug it, and **prove again**, in the customer's environment, that it meets the targets. SAT may repeat some FAT items, but its focus is real production conditions: some of them, such as the plant's temperature, humidity, steam and air supply, often cannot be reproduced in your own factory.[^sat]

## What happened on the Falcon line at this step

The equipment arrived at the overseas factory of CM F (the contract manufacturer). The air pressure on site was only 0.45 MPa (we designed for 0.5). The network needed approval from the customer's IT team. After two weeks, the customer still had not sent the interface document for connecting to the MES (manufacturing execution system). The customer's production line manager speaks only English.

## What the PM (project manager) does

1. **Pre-entry checklist**: visas, work permits, tools, spare parts, and training on the customer's site rules. See [what to confirm before you leave](../how-to/overseas-site-delivery.md). You should already have the measured values for site conditions (power, air, floor, network, cleanliness), in writing, from before shipping. If any are missing, chase them now. Do not wait until you are on site to measure.
2. **Installation plan**: unload → move into position → level → connect power and air → re-debug each machine on its own → link the machines → run with material. Estimate the hours for each step and plan it day by day.
3. **Handle differences in site conditions**: when something does not match what was agreed (such as air pressure), **tell the customer in writing first**. At the same time, give a temporary solution (add a booster valve). Write down clearly who pays and who is responsible. Do not order or install anything until the person with the authority to approve the cost has done so in writing, so state the last day for their approval. For what the Falcon line team wrote that day, see the [filled-in notice](../reference/templates/site-daily-report.md#scn-example).
4. **Daily site report**: what was done today, issues, the plan for tomorrow, what support is needed from the customer, and what is still missing before SAT. Write it in both Chinese and English, or in English only. [Here is the template](../reference/templates/site-daily-report.md).
5. **Train the customer's people**: at SAT the customer's operators load the material, so train them before it. Teach the technicians routine maintenance and how to handle common alarms. Record who was trained, and hand over the operation and maintenance manuals. For how to teach, see [Line training and running a small team](../../core/how-to/team-and-training.md).
6. **Run the SAT**: run against the acceptance criteria and confirm the data with the customer on the spot. Then get the report signed. For how to run the 4 hours without a break and which stops count, see [Run the 4-hour acceptance test](../how-to/run-buyoff-test.md).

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

!!! note "What has a source, and what is this handbook's advice"
    - With a source: the purpose of SAT and how it relates to FAT. See the footnote. For rules on visas, work permits and overtime, the sources are in [Overseas site delivery and on-site support](../how-to/overseas-site-delivery.md).
    - This handbook's advice: the installation steps, telling the customer in writing first when conditions do not match, what goes into the daily report, when the PM should be on site, and the common traps.
    - The 0.45 and 0.5 MPa are numbers of the Falcon line (a fictional project).

## Check yourself

1. For which five kinds of site conditions do you need measured values from the customer? By when, at the latest?
2. You find the air pressure on site is lower than agreed. What should the PM do first?
3. What five parts does a good daily site report include?

??? note "Answers"
    1. Power, air, floor, network and cleanliness. Before shipping, at the latest.
    2. Tell the customer in writing first, with a temporary solution, and write down cost and responsibility.
    3. Done today, problems, plan for tomorrow, support needed from the customer, and what is still missing before SAT.

## Next step

Once the SAT report is signed, move the open items into the MIL and agree on the first day of the trial run with the customer. Then read [5. Trial run validation](05-trial-run.md).

[^sat]: [Control.com: How to Perform a Site Acceptance Test](https://control.com/technical-articles/how-to-perform-a-site-acceptance-test/): the SAT is done at the buyer's site and checks that the equipment meets the requirements under real environmental and production conditions. Some steps repeat the FAT. In most cases the site's environmental conditions are not possible at the manufacturer's site, and the same goes for some utilities, such as steam and compressed air.
