---
source: hardware/tutorial/03-build-fat.md
source_sha: 872c7fc319c7
---

# 3. Build and factory acceptance test (FAT)

**Goal**: in your own factory, **bring out every problem and solve as many as you can**. If you fix the same problem at the customer's site, you also pay for travel, shipped parts and line stops, and you lose some of the customer's trust. That makes it much harder and more costly[^fat]. We found no public figure for how many times more it costs on production equipment.[^late]

## What happened on the Falcon line at this step

The lead time of the purchased servo motors went from 4 weeks to 6 weeks. After assembly, debugging found that the screw-fastening torque varied a lot, and the Cpk (process capability index) was only 0.9. The customer asked to run 500 real parts at FAT, but the customer's material had not arrived yet.

## What the PM (project manager) does

1. **Watch long-lead parts**: in the first week after the DR (design review), order the long-lead parts (motors, cameras, custom parts). Check their delivery status every week. If one is late, find a substitute or adjust the schedule right away. If the delay reaches FAT or another date promised to the customer, tell the customer the same day, with the new date, the reason and how you will catch up. Change the plan only after they agree in writing.
2. **Make assembly and debugging progress visible**: split the debugging work by station and check the completion rate every day. Issues go into the MIL (master issue list) and are covered in the daily stand-up.
3. **Internal pre-acceptance**: before FAT, run the equipment yourself against the customer's acceptance criteria (a dry run + a run with material). Invite the customer only when every metric meets the target.
4. **Prepare FAT material**: first decide which test needs which parts, then work out the quantities. Yield and Cpk need the customer's real parts[^mat]: 500 on the Falcon line. UPH (units per hour) 600 counts good parts only, so a continuous 4-hour run needs 2,400 good parts. At 99% yield, that means at least 2,425 parts going in. If there are not enough real ones, you can use replica parts, but write this into the acceptance procedure beforehand. The escape test needs known defective parts. Get the arrival date from the customer in writing. If the parts do not arrive, explain the impact in writing.
5. **Run the FAT**: follow the [FAT/SAT acceptance checklist](../reference/checklists/buyoff.md): appearance, safety, function, UPH, yield, Cpk, GR&R (gage repeatability and reproducibility), documents. Get the rules for the 4-hour run signed first; see [Run the 4-hour acceptance test](../how-to/run-buyoff-test.md).
6. **Ship**: for packing, customs documents, spare parts that travel with the equipment and spare time in the schedule, follow items 2–5 in section 3 of [Move a production line to an overseas factory](../how-to/line-transfer.md). They apply to new equipment too.

## Deliverables

- [ ] Debugging progress table, daily MIL
- [ ] Internal pre-acceptance report
- [ ] FAT report (data + open-issue list + customer signature); see the [acceptance report template](../reference/templates/buyoff-report.md)
- [ ] Shipping list, packing plan, spare parts list ([how to set the quantities](../how-to/plan-spare-parts.md))
- [ ] The customer's measured values for site conditions (power, air, floor, network, cleanliness), in writing, **before shipping**

## How the Falcon line handled it

- Late servo motors: the team told the customer the day it found out. FAT moved from week 10 to week 11, SAT stayed in week 14, and the message gave the reason and how the team would catch up. For how to work out the delay and win days back, see [Build a project schedule](../../core/how-to/build-schedule.md).
- Torque variation: FA (failure analysis) found a size deviation in the screw heads of one batch. The team switched to a good batch and added sampling of the head size at incoming inspection. Cpk reached 1.52. The work was written up as a FACA (failure analysis and corrective action) report; see [Write a FACA report](../../core/how-to/write-faca.md). Screwdriver bit wear only showed up during the trial run; see [Trial run validation](05-trial-run.md).
- Material delay: the team first ran UPH and stability on replica parts made in-house. When the real material arrived, the team ran yield and Cpk on it. The FAT report describes the two runs in separate sections.

!!! warning "Open issues at FAT"
    The equipment may ship with open issues from FAT. But every item must have an **owner, a planned close date and closure criteria**. If the equipment ships with the item open, add a **temporary action** (write "not needed" if production is not affected). The customer must sign to accept them. Any issue not written on the list can easily turn into "your equipment has a problem" at the site.

!!! note "What has a source, and what is this handbook's advice"
    - With a source: fixing in the factory is easier than fixing on site, use real material at FAT, and agree on the test plan first. See the footnotes.
    - This handbook's advice: the six tasks and their order, and what to write on the open-issue list.
    - 500 parts, 2,425 parts, and Cpk 0.9 and 1.52 are the Falcon line's numbers (a fictional project), not a standard.

## Check yourself

1. Why should you solve as many problems as you can in your own factory? Which extra costs do you pay if you fix the same problem on site?
2. What is the difference between internal pre-acceptance and FAT?
3. Which three things must every item on the FAT open-issue list include? What do you add when the equipment ships with the item open?

??? note "Answers"
    1. A fix in your own factory is easier and cheaper. On site you also pay for travel, sending parts and line stops, and you lose trust.
    2. In internal pre-acceptance you run the customer's criteria yourself first. At FAT the customer is there, checks the data and signs.
    3. Owner, planned close date and closing criteria. If it ships open, add a temporary measure.

## Next step

Have both sides sign the FAT report and the open-issue list, and get the customer's measured site values before shipping. Then read [4. Site installation and SAT](04-install-sat.md).

[^fat]: [Control.com: How to Perform a Factory Acceptance Test](https://control.com/technical-articles/how-to-perform-a-factory-acceptance-test/): defects found at the manufacturer's location are easy to correct; once the machine is with the buyer, fixes are much more difficult and costly. A protocol is prepared and approved before the test.
[^late]: A 2004 NASA study, [Error Cost Escalation Through the Project Life Cycle](https://ntrs.nasa.gov/citations/20100036670): if fixing a requirements error costs 1 unit in the requirements phase, the same error costs 3–8 units in design, 7–16 in manufacturing, 21–78 in integration and test, and from 29 to more than 1,500 in operations. The study is about hardware and software systems such as large spacecraft and military aircraft. It shows that later costs more. It does not give a factory-to-site ratio for a production line.
[^mat]: [Packaging World: Roadmap for a Successful Factory Acceptance Test](https://www.packworld.com/home/article/13363910/roadmap-for-a-successful-factory-acceptance-test): use the materials that will be used in actual production; with other materials the test may not be valid. The article is about packaging machines.
