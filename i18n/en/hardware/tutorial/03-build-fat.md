---
source: hardware/tutorial/03-build-fat.md
source_sha: ad9f54d9b6b3
---

# 3. Build and factory acceptance test (FAT)

**Goal**: in your own factory, **bring out every problem and solve as many as you can**. Solving a problem at the customer's site costs 5–10 times as much as solving it in your own factory (a rule of thumb: travel, line stops, customer trust).

## What happened on the Falcon line at this step

The lead time of the purchased servo motors went from 4 weeks to 6 weeks. After assembly, debugging found that the screw-fastening torque varied a lot, and the Cpk (process capability index) was only 0.9. The customer asked to run 500 real parts at FAT, but the customer's material had not arrived yet.

## What the PM (project manager) does

1. **Watch long-lead parts**: in the first week after the DR (design review), order the long-lead parts (motors, cameras, custom parts). Check their delivery status every week. If one is late, find a substitute or adjust the schedule right away.
2. **Make assembly and debugging progress visible**: split the debugging work by station and check the completion rate every day. Issues go into the MIL (master issue list) and are covered in the daily stand-up.
3. **Internal pre-acceptance**: before FAT, run the equipment yourself against the customer's acceptance criteria (a dry run + a run with material). Invite the customer only when every metric meets the target.
4. **Prepare FAT material**: first decide which test needs which parts, then work out the quantities. Yield and Cpk need the customer's real parts: 500 on the Falcon line. UPH (units per hour) 600 counts good parts only, so a continuous 4-hour run needs 2,400 good parts. At 99% yield, that means at least 2,425 parts going in. If there are not enough real ones, you can use replica parts, but write this into the acceptance procedure beforehand. The escape test needs known defective parts. Get the arrival date from the customer in writing. If the parts do not arrive, explain the impact in writing.
5. **Run the FAT**: follow the [FAT/SAT acceptance checklist](../reference/checklists/buyoff.md): appearance, safety, function, UPH, yield, Cpk, GR&R (gage repeatability and reproducibility), documents. Get the rules for the 4-hour run signed first; see [Run the 4-hour acceptance test](../how-to/run-buyoff-test.md).
6. **Ship**: for packing, customs documents, spare parts that travel with the equipment and spare time in the schedule, follow items 2–5 in section 3 of [Move a production line to an overseas factory](../how-to/line-transfer.md). They apply to new equipment too.

## Deliverables

- [ ] Debugging progress table, daily MIL
- [ ] Internal pre-acceptance report
- [ ] FAT report (data + open-issue list + customer signature); see the [acceptance report template](../reference/templates/buyoff-report.md)
- [ ] Shipping list, packing plan, spare parts list ([how to set the quantities](../how-to/plan-spare-parts.md))
- [ ] The customer's measured values for site conditions (power, air, floor, network, cleanliness), in writing, **before shipping**

## How the Falcon line handled it

- Torque variation: FA (failure analysis) found a size deviation in the screw heads of one batch. The team switched to a good batch and added sampling of the head size at incoming inspection. Cpk reached 1.52. The work was written up as a FACA (failure analysis and corrective action) report; see [Write a FACA report](../../core/how-to/write-faca.md). Screwdriver bit wear only showed up during the trial run; see [Trial run validation](05-trial-run.md).
- Material delay: the team first ran UPH and stability on replica parts made in-house. When the real material arrived, the team ran yield and Cpk on it. The FAT report describes the two runs in separate sections.

!!! warning "Open issues at FAT"
    The equipment may ship with open issues from FAT. But every item must have an **owner, a planned close date and closure criteria**. If the equipment ships with the item open, add a **temporary action** (write "not needed" if production is not affected). The customer must sign to accept them. Any issue not written on the list will turn into "your equipment has a problem" at the site.

## Check yourself

1. Why should you solve as many problems as you can in your own factory? Give a rule-of-thumb figure for the cost difference.
2. What is the difference between internal pre-acceptance and FAT?
3. Which three things must every item on the FAT open-issue list include? What do you add when the equipment ships with the item open?
