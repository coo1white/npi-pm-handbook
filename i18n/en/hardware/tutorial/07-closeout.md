---
source: hardware/tutorial/07-closeout.md
source_sha: f874e8cabcae
---

# 7. Close-out and review

**Goal**: hand over formally, get paid, and keep what this project taught you, so the next project does not repeat the same mistakes.

## What the PM (project manager) does

1. **Final buyoff**: once the contract's acceptance conditions are met, get the final acceptance form signed by the customer. Check the payment terms in the contract to see whether the final payment depends on it.
2. **Collect the final payment**: give the signed acceptance form to finance on the day it is signed. Have finance send the final invoice as the contract says, and write down the due date. If the money has not arrived by then, follow it up together with finance and sales; see [From receipt to payment](../how-to/receipt-to-payment.md). Close the project only when the money is in, or when finance has agreed in writing to follow it up.
3. **Handover list**: drawings, program backups, parameter tables, SOPs (standard operating procedures), alarm-handling list, routine check sheets, spare parts list, wear-part life table, training records, administrator accounts, remote-support contacts. Write the version numbers and get each item signed for.
4. **Clear the MIL**: on the MIL (master issue list), close all class A issues. Class B and C issues are either closed, marked Won't Fix (for the conditions, see [Run a MIL meeting](../../core/how-to/run-mil.md)), or handed to after-sales: a named person in after-sales becomes the owner, the temporary action, closure criteria and date are written down, and the customer agrees in writing.
5. **Project review**: hold one internal review meeting that answers four questions (adapted from the US Army's after-action review, AAR[^aar]):
    - What was the goal, and what was the actual result (plan vs. actual: milestones, cost, quality)
    - What went well and should be kept
    - What went badly, and what is the root cause
    - What to do next time (specific actions + owners)
6. **Keep the knowledge**: general issues and actions go into the company's lessons-learned library. Design issues are fed back into the design standards. Differences between the quote and the actual cost are fed back into the quoting model.

## Falcon line review conclusions (excerpt)

| Item | Plan | Actual | Reason for the gap | What to do next time |
|---|---|---|---|---|
| FAT (factory acceptance test) | Week 10 | Week 11 | Servo motor lead time got longer | Assess pre-ordering long-lead parts before the DR (design review) |
| SAT (site acceptance test) | Week 14 | Week 14 | The date held, but the wrong air pressure was only found on site; a temporary booster valve saved it | Before shipping, get the customer's measured values for power, air, floor, network and cleanliness in writing, not just a reply that says "OK" |
| Cost | 100% | 104% | Higher-grade camera; 2 extra weeks on site | List two items separately in the quote: an upgrade budget for inspection items at the edge of accuracy limits, and 1 week of on-site support after full output |
| Full output | Ramp-up week 4 | Ramp-up week 5 | Jams in the vibratory bowl feeder for screws | At FAT, test the vibratory bowl feeder with 8 hours of continuous material feed |

## Deliverables

- [ ] Final acceptance form
- [ ] Final invoice sent, with its due date and the person who follows it up
- [ ] Handover list (signed)
- [ ] MIL closure report
- [ ] Project review report
- [ ] Lessons-learned library entries

!!! note "What has a source, and what is this handbook's advice"
    - With a source: the four review questions. See the footnote.
    - This handbook's advice: how to follow up the final payment, what goes on the handover list, how to pass open issues to after-sales, and where the review conclusions go.
    - The weeks and percentages in the review table are numbers of the Falcon line (a fictional project).

## Check yourself

1. What four questions must the project review answer?
2. At close-out, how do you handle MIL issues that are still open?
3. Where should the review conclusions go?

??? note "Answers"
    1. Target and actual; what went well; what went badly and its root cause; what to do next time.
    2. All class A issues must be closed. Class B and C: close them, mark them "Won't Fix", or hand them to after-sales; a handover to after-sales needs the customer's written agreement.
    3. The company's lessons-learned library, the design standards and the quotation model.

## Next step

Agree with the customer on a day to sign, and count the handover list together. To see a full set of filled-in documents, open [Heron](../heron/index.md), another fictional project.

[^aar]: See [the Wharton School's guide to the after-action review](https://executiveeducation.wharton.upenn.edu/wp-content/uploads/2021/06/NanoTool-2021-07.pdf): what did we intend to do, what did we do, why was there a difference, and what will we change or repeat. This page makes "what went well" a question of its own.
