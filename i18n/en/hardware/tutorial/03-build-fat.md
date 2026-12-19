---
source: hardware/tutorial/03-build-fat.md
source_sha: 7e0ec3ab356a
---

# 3. Build and factory acceptance test (FAT)

**Goal**: in your own factory, **bring out every problem and solve as many as you can**. Solving a problem at the customer's site costs 5–10 times as much as solving it in your own factory (a rule of thumb: travel, line stops, customer trust).

## What happened on the Falcon line at this step

The lead time of the purchased servo motors went from 4 weeks to 8 weeks. After assembly, debugging found that the screw-fastening torque varied a lot, and the CPK (process capability index) was only 0.9. The customer asked to run 500 pieces of real material at FAT, but the customer's material had not arrived yet.

## What the PM does

1. **Watch long-lead parts**: in the first week after the DR (design review), order the long-lead parts (motors, cameras, custom parts). Check their delivery status every week. If one is late, find a substitute or adjust the schedule right away.
2. **Make debugging progress visible**: split the debugging work by station and check the completion rate every day. Issues go into the MIL (Master Issue List) and are covered in the daily stand-up.
3. **Internal pre-acceptance**: before FAT, run the equipment yourself against the customer's acceptance criteria (a dry run + a run with material). Invite the customer only when every metric meets the target.
4. **Prepare FAT material**: confirm the material quantity and arrival date with the customer early. If the material does not arrive, explain the impact in writing.
5. **Run the FAT**: follow the [FAT/SAT acceptance checklist](https://coo1white.github.io/npi-pm-handbook/hardware/reference/checklists/buyoff/) (in Chinese): appearance, safety, function, UPH (units per hour), yield, CPK, GR&R (gauge repeatability & reproducibility), documents.

## Deliverables

- [ ] Debugging progress table, daily MIL
- [ ] Internal pre-acceptance report
- [ ] FAT report (data + list of open issues + customer signature)
- [ ] Shipping list, packing plan, spare parts list

## How the Falcon line handled it

- Torque variation: FA (failure analysis) found a size deviation in the screw heads of one batch, plus screwdriver bit wear. The bit replacement interval was changed from every 50,000 screws to every 20,000, and real-time judgment of the torque curve was added. CPK reached 1.52. The work was written up as a FACA (failure analysis & corrective action) report; see [Write a FACA report](https://coo1white.github.io/npi-pm-handbook/core/how-to/write-faca/) (in Chinese).
- Material delay: first, replica parts made by us were used to run UPH and stability. When the real material arrived, yield and CPK were run on it. The FAT report states the two parts clearly and separately.

!!! warning "Open issues at FAT"
    The equipment may ship with open issues from FAT. But every item must have an **owner, a planned close date and closure criteria**, and the customer must sign to accept them. Any issue not written on the list will turn into "your equipment has a problem" at the site.

## Check yourself

1. Why should you solve as many problems as you can in your own factory? Give a rule-of-thumb figure for the cost difference.
2. What is the difference between internal pre-acceptance and FAT?
3. Which three things must every item on the FAT open-issue list include?
