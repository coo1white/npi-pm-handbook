---
source: core/how-to/write-faca.md
source_sha: 173e973f4282
---

# Write a FACA report

A FACA (Failure Analysis and Corrective Action) report is the "problem explanation" you give to the customer. After reading it, the customer must be able to answer: **what happened, why it happened, how it was fixed, and whether it could happen again.**

**Result**: a FACA with complete evidence and a conclusion that holds up, which the customer accepts the first time.

For a production incident in software, a [5-line postmortem](../../software/tutorial/07-retro.md#five-lines) is usually enough. Use this page only when five lines cannot explain it. Either way, answer two questions: why did it go wrong, and why did no check stop it?

## Structure (mapped to 8D)

8D (Eight Disciplines) is a widely used eight-step method for solving problems. The FACA sections map onto it like this:

| FACA section | 8D step | What to write |
|---|---|---|
| 1. Problem description | D2 | 5W2H: which defect (what), found where (where), at what time (when), by whom (who), why it counts as a problem (why: which standard it breaks and what the impact is; **not the root cause**), found in what way (how), how many units and what percentage (how many). Attach photos |
| 2. Containment | D3 | What you have already done to stop the damage: how many units in each of the four places, how you checked them, how many defects you found, plus the clean point (see "How to write the containment" below) |
| 3. Failure analysis | D4 | The analysis and its evidence: reproduction tests, good-vs-bad part comparison, measurement data |
| 4. Root cause | D4 | **Occurrence cause** (why the defect was made) + **escape cause** (why it was not caught) |
| 5. Corrective actions | D5 + first half of D6 | A permanent action for each root cause. In D5 you choose the action and show in a small trial, before it goes onto the line, that it works. In D6 you put it in place, with an owner and a completion date |
| 6. Verification | second half of D6 | Data under mass-production conditions after the actions are in place. For how many days, see the [severity table for the MIL](run-mil.md#set-the-severity-first) (master issue list). For how many units, see "How many units to run for verification" below |
| 7. Prevention and roll-out | D7 | Stop the same problem from coming back: roll the actions out to similar equipment and similar stations; update the PFMEA (process failure mode and effects analysis), the Control Plan, the SOP (standard operating procedure) and the routine check sheet |

D0, D1 and D8 do not get their own sections, but their content must not be lost:

- **D0, preparation and emergency response actions**: decide whether to start an 8D, and take the emergency actions first. The actions go into section 2, and the date the problem was found goes into "When" in section 1.
- **D1, the team**: the Team field in the report header lists names and functions. The team must be cross-functional, usually with process, equipment and quality.
- **D8, closure and team celebration**: once the documents in section 7 are updated and the customer has confirmed, change Status to Closed. Thank the team internally; do not write it in the report for the customer.

There is no single official version of 8D, and customers' forms do not all split D5 and D6 in the same place. If the customer has their own template, use it.

**The deadlines also depend on the customer.** Some customers want the containment within 24 hours and accept the root cause and the actions later. This differs by customer and is not an 8D rule, so ask at the start of the project. If you have no root cause by the deadline, still send what you know on time. For the root cause, write "still being verified" and the date when you will have a conclusion.

## Steps

1. **Contain first, then analyze.** What the customer cares about most is that no more defective parts get out. Send a first version as soon as sections 1 and 2 are written, with the root cause marked "under investigation, conclusion by date X". Do not wait until everything is finished (a rule of thumb). **Before you send it**, ask quality to check the quantities and the clean point, and get a yes from the approver named on the report. If the approver is away, go to the stand-in you agreed on in advance, so that you still meet the customer's deadline.
2. **Collect evidence**: defective samples, good samples to compare, machine logs, parameter records, operator records, incoming material batches. Photos must show a scale and an ID number.
3. **Find the root cause.** Use a fishbone diagram to list possible causes in six categories: people, machine, material, method, environment and measurement. Rule them out one by one with data. For the causes that remain, use 5 Whys. See [Root-cause thinking](../explanation/root-cause-thinking.md).
4. **Reproduce.** If you can make the defect happen, and then add the action and it no longer happens, that is the strongest evidence.
5. **Write the actions.** At least one action for each root cause. The action must change the **system** (mistake-proofing, parameters, routine checks, standards). Do not write only "more training" or "operators will be more careful".
6. **Verify.** Give data, not adjectives.
7. **Check similar places and update the documents.** Check similar machines and stations one by one, and fix every one that has the same cause. Contain the parts they made as soon as the root cause is known; do not wait for this step. Then update the PFMEA, the control plan, the SOP and the check sheets, and write down the new version number and the date.
8. **Get the customer's confirmation, then close.** Send the customer the final version and ask for written confirmation. Only then set the Status to Closed and end the temporary 100% inspection. No reply does not mean yes.

For a completed report, see the [example on the template page](../reference/templates/faca.md#example).

## How to write the containment

**First set the suspect range**: everything made between "the last time we confirmed it was good" and "the line stopped" is suspect. The check that confirmed it must be able to detect this defect. Otherwise it does not count. If you cannot find such a check, start from the first unit ever made. To make the range shorter, you need evidence, such as the record of a material or parameter change. When the defect rate is low, a few sampled units that pass may be just luck. First move the start back to an earlier change point (a change of parts, material or shift); for how to find one, see [Handle an abnormality on the line](../../hardware/how-to/handle-line-abnormality.md). After the 100% inspection, check the start again: if the earliest units still include defects, move it back further. Then write the quantity and the result for each of four places, one by one. If there are none, write 0:

| Place | What to answer |
|---|---|
| WIP (work in process) | How many units are still on the line and in the rework area? |
| Inventory | How many in your own warehouse, and how many in the CM's (contract manufacturer's)? |
| In transit | Which shipments are on the way? Stop them, or check them on arrival? |
| At the customer | Are there any in the customer's warehouse or on their line? Who checks them, and by which day? |

**Then write the clean point**: the batch, serial number or date from which every unit shipped is guaranteed good, and how the outer carton is marked. Without it, the customer does not know which of the units they hold can be used.

**Also write what happens to the defective units you found**: scrapped, or reworked and inspected again, and who approved it. Until that is decided, keep them tagged and locked away, off the line and out of stock.

**Last, write when the containment ends**: remove the temporary 100% inspection only after the permanent action is verified and the customer has confirmed.

## How many units to run for verification

0 defects does not mean the defect rate is 0. When every unit in the sample passes, use the rule of three to estimate the upper limit: **at 95% confidence, the real defect rate is no higher than about 3 ÷ N**.

| N units in a row with 0 defects | All you can say is that the defect rate is no higher than about |
|---|---|
| 300 | 1% |
| 500 | 0.6% |
| 5,000 | 0.06% |

- **Work backward to set N**: N ≥ 3 ÷ the defect rate you want to prove. For a class A issue, prove that the rate fell to one tenth of the rate before the action; for class B, prove that the target is met. See the [severity table](run-mil.md#set-the-severity-first). If the rate was 0.6% before the action, 500 units can only just show that it is better than before. To prove that it fell to one tenth (0.06%), you need 5,000 units.
- **If you cannot reach N soon**: the lower the original defect rate, the larger N is. Keep running, report the N you have now and its upper limit, leave the status at Verifying, and keep the temporary 100% inspection.
- **Too few units is the same as no verification**: with a defect rate of 0.6% and nothing changed, there is still a chance of about 55% that you run 100 units and see no defect at all.
- **The conditions must cover the root cause**: the formula assumes that the units are independent of each other and that the conditions are the same as in mass production. If the root cause is wear, run to the end of the part's life. If it is related to the night shift, include the night shift. Running 5,000 units with a new bit all the way does not prove that the wear problem is solved.
- **If even 1 unit shows the same defect, you can no longer use this formula**: go back to the failure analysis first.

Sources: [Rule of three (statistics)](https://en.wikipedia.org/wiki/Rule_of_three_(statistics)), [Quality Digest](https://www.qualitydigest.com/inside/statistics-column/rules-three-and-five-082317.html). If the customer has other requirements for the number of days or batches, follow the customer.

## How to hand over data honestly { #honest-data }

This goes for more than FACA. For any Cpk (process capability index), yield or test result you give a customer: **the data may look bad, but it must be true**. What follows is a rule of thumb. If the customer has their own rules, follow them.

**You may replace or remove a value only if it was measured or recorded wrongly.** If the part itself is bad, for example because of tool wear or incoming material, you cannot remove it even when you have found the cause. That is exactly what the customer needs to know.

**Measure again first, and only then talk about removing.** If you still have the part, measure it again in the same way, and write down both values. Use the new value only if you can show that the first measurement was wrong. Remove a value only if the part cannot be measured again. Replacing and removing follow the same rules, and all four must be met:

1. **The evidence does not depend on the value itself.** A record made at the time, a photo or a gauge calibration record shows that the part was not seated, the gauge was not zeroed, or the value was written down wrongly. If you still have the part, this also counts: several new measurements agree with each other, and they differ from the first value by clearly more than the measurement error. "It looks wrong" and "without it, we pass" do not count.
2. **Every value affected by the same cause is treated the same way**, including the ones that look good. You cannot pick only the bad ones.
3. **No raw data is deleted.** State how many values you replaced or removed, which ones, why, and who confirmed it (not only the person who hands in the data).
4. **Give both results, before and after.** If the result fails before and passes after, do not declare a pass yourself. Ask the customer to decide in writing which one counts.

If the evidence is not good enough, leave the value in and treat it as real.

!!! example "How to write it in the report (made-up numbers)"
    50 parts measured, 1 removed: part 17 was not seated, because there was debris on the fixture (the record and photo made at the time are attached). The part has since been used in a destructive test and cannot be measured again. We checked the photos of the other 49 parts and found no debris. Confirmed by the quality engineer. Cpk is 1.18 before and 1.36 after; the requirement is ≥ 1.33. Please confirm in writing which one counts. The 50 raw values are attached.

**You may test again, but not "test until it passes".** First find out why the last result cannot be trusted, and fix that. Then test everything again, and hand in both results. If a part that should fail has a 10% chance of passing by luck each time, then in 10 tests it has a chance of about 65% of passing at least once. It is different if you really changed the process and took new samples: write what you changed, and give both the old and the new data.

**If the Cpk is too low, report that it is too low.** First confirm that the process is stable and the gauge can be trusted; see [Quality tools quick reference](../../hardware/reference/quality-tools.md). Then tell the customer yourself, before you hand in the data, and give four things at once:

| What to give | Example (made-up numbers) |
|---|---|
| The real value and the requirement | Cpk 1.18, requirement ≥ 1.33, raw data attached |
| Temporary action | From today, 100% inspection of this dimension; parts that fail are quarantined |
| Improvement and dates | Replace the locating pin by Friday; take 50 new samples next Wednesday and report again |
| What the customer has to decide | A conditional approval, limited in time and quantity, or wait for the improvement. Ask for a written answer; see [conditional exit](../explanation/stage-gates.md#4-conditional-exit). A safety or regulatory dimension cannot be carried forward |

Until the customer agrees in writing, do not ship as mass production.

**If someone asks you to change a number, refuse like this**:

| To whom | What to say |
|---|---|
| Your boss | *This is what we measured, so I can't change it. If we did, and something went wrong later, we couldn't defend it. Tonight I'll write up where we are, the interim actions, and the improvement plan. Then we can talk to the customer together tomorrow.* |
| The customer | *We can only report what we measured. If you can accept this result for now, please confirm the conditional approval in writing.* |

If they keep asking: do not change it, and do not sign it. Keep the request and your answer in writing, and go to the head of quality or one level higher.

## Writing tips

- **Conclusion first**: on the first page, one paragraph states the problem, root cause, actions and status.
- **One root cause, one piece of evidence**: every conclusion must point to a picture or a set of data.
- **Write both causes**: if you write only the occurrence cause and not the escape cause, the customer will probably send the report back.
- **If you are not sure, say so**: "The most likely cause right now is X. We are still checking Y and expect a conclusion by date Z." This is better than forcing a conclusion. A report the PM (project manager) signs goes straight to the customer. A wrong conclusion damages the customer relationship.

!!! example "Bad and good examples"
    ❌ Root cause: the operator did it wrong. Action: more training.

    ✅ Occurrence cause: the screwdriver bit wore down and slipped; the machine had no bit-life counter, and there was no replacement rule. Actions: add a bit-life counter that forces a change at 20,000 cycles; add a first-article check after a bit change to the SOP: measure the screw height with a height gauge, then check the torque curve (the final torque value alone is not enough, because it can still pass when the bit slips).

    ✅ Escape cause: the machine judged only the final torque value, not the curve, so units with raised screws were judged OK. Action: judge the torque curve in real time and reject NG (no good) units automatically.

## Check yourself

1. The root cause in a report says only "the screwdriver bit wore down and slipped", and the customer sends it back. Which kind of cause is missing?
2. The action says "more training, remind the operators to be careful". Why is that usually not acceptable? In which directions should you change it?
3. What is the strongest evidence in a failure analysis?
4. The suspect units on the line have all been sorted. Which three other places do you still have to check? How does the customer know which of the units they hold can be used?
5. The root cause is bit wear. After the action you ran 300 units, all with a new bit, and found 0 defects. Can you tell the customer "the defect rate is 0, and the problem is solved"? What should you say?

??? note "Answers"
    1. The escape cause: why nobody stopped it.
    2. It changes people, not the system. Change it toward mistake-proofing, parameters, routine checks and standards.
    3. Reproduction: you can make the defect happen, and with the action in place you can no longer make it happen.
    4. Stock, in transit, and at the customer. The customer looks at the clean point and the marking on the outer carton.
    5. No. There are two problems. The number of units: with 0 defects in 300 units, all you can say is that at 95% confidence the defect rate is no higher than about 1%. The conditions: you used a new bit all the way and never ran to the end of its life, so this does not prove that the wear problem is solved. You can say: "So far we have run 300 units with 0 defects. We are still verifying. We will run to the end of the bit's life and give you a conclusion once we have enough units."

## Next step

Finish sections 1 and 2 today, have quality check them, get the approver's yes, and send them to the customer. For the root cause, write "under investigation, conclusion by date X". Use the [FACA report template](../reference/templates/faca.md).
