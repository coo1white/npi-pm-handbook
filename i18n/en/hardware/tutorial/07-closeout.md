---
source: hardware/tutorial/07-closeout.md
source_sha: 4c6ef9e3ae91
---

# 7. Close-out and review

**Goal**: hand over formally, get paid, and keep what this project taught you, so the next project does not repeat the same mistakes.

## What the PM (project manager) does

1. **Final buyoff**: once the contract's acceptance conditions are met, get the final acceptance form signed by the customer. The final payment usually depends on it.
2. **Handover list**: drawings, program backups, parameter tables, SOPs (standard operating procedures), alarm-handling list, routine check sheets, spare parts list, wear-part life table, training records, administrator accounts, remote-support contacts. Write the version numbers and get each item signed for.
3. **Clear the MIL**: on the MIL (master issue list), close all class A issues. Class B and C issues are either closed, marked Won't Fix (for the conditions, see [Run a MIL meeting](../../core/how-to/run-mil.md)), or handed to after-sales: a named person in after-sales becomes the owner, the temporary action, closure criteria and date are written down, and the customer agrees in writing.
4. **Project review**: hold one internal review meeting that answers four questions:
    - What was the goal, and what was the actual result (plan vs. actual: milestones, cost, quality)
    - What went well and should be kept
    - What went badly, and what is the root cause
    - What to do next time (specific actions + owners)
5. **Keep the knowledge**: general issues and actions go into the company's lessons-learned library. Design issues are fed back into the design standards. Differences between the quote and the actual cost are fed back into the quoting model.

## Falcon line review conclusions (excerpt)

| Item | Plan | Actual | Reason for the gap | What to do next time |
|---|---|---|---|---|
| FAT (factory acceptance test) | Week 10 | Week 11 | Servo motor lead time got longer | Assess pre-ordering long-lead parts before the DR (design review) |
| SAT (site acceptance test) | Week 14 | Week 14 | The date held, but the wrong air pressure was only found on site; a temporary booster valve saved it | Before shipping, get the customer's measured values for power, air, floor, network and cleanliness in writing, not just a reply that says "OK" |
| Cost | 100% | 104% | Higher-grade camera; 2 extra weeks on site | List two items separately in the quote: an upgrade budget for inspection items at the edge of accuracy limits, and 1 week of on-site support after full output |
| Full output | Ramp-up week 4 | Ramp-up week 5 | Jams in the vibratory bowl feeder for screws | At FAT, test the vibratory bowl feeder with 8 hours of continuous material feed |

## Deliverables

- [ ] Final acceptance form
- [ ] Handover list (signed)
- [ ] MIL closure report
- [ ] Project review report
- [ ] Lessons-learned library entries

## Check yourself

1. What four questions must the project review answer?
2. At close-out, how do you handle MIL issues that are still open?
3. Where should the review conclusions go?
