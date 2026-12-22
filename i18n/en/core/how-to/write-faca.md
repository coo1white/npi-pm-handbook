---
source: core/how-to/write-faca.md
source_sha: fcfb8dc37f85
---

# Write a FACA report

A FACA (Failure Analysis and Corrective Action) report is the "problem explanation" you give to the customer. After reading it, the customer must be able to answer: **what happened, why it happened, how it was fixed, and whether it could happen again.**

**Result**: a FACA with complete evidence and a conclusion that holds up, which the customer accepts the first time.

## Structure (mapped to 8D)

8D (Eight Disciplines) is a standard eight-step method for solving problems. The FACA sections map onto it like this:

| FACA section | 8D step | What to write |
|---|---|---|
| 1. Problem description | D2 | 5W2H: which defect (what), found where (where), at what time (when), by whom (who), why it counts as a problem (why: which standard it breaks and what the impact is; **not the root cause**), found in what way (how), how many units and what percentage (how many). Attach photos |
| 2. Containment | D3 | What you have already done to stop the damage: how many units in each of the four places, how you checked them, how many defects you found, plus the clean point (see "How to write the containment" below) |
| 3. Failure analysis | D4 | The analysis and its evidence: reproduction tests, good-vs-bad part comparison, measurement data |
| 4. Root cause | D4 | **Occurrence cause** (why the defect was made) + **escape cause** (why it was not caught) |
| 5. Corrective actions | D5 + first half of D6 | A permanent action for each root cause. In D5 you choose the action and show in a small trial, before it goes onto the line, that it works. In D6 you put it in place, with an owner and a completion date |
| 6. Verification | second half of D6 | Data under mass-production conditions after the actions are in place, for at least N days / N units (for how to set N, see below) |
| 7. Prevention | D7 | Roll the actions out to similar equipment and similar stations; update standard documents |

D0, D1 and D8 do not get their own sections, but their content must not be lost:

- **D0, preparation and emergency response**: decide whether to start an 8D, and take the emergency actions first. The actions go into section 2, and the date the problem was found goes into "When" in section 1.
- **D1, the team**: the Team field in the report header lists names and functions. The team must be cross-functional, usually with process, equipment and quality.
- **D8, closing and thanks**: once the documents in section 7 are updated and the customer has confirmed, change Status to Closed. Thank the team internally; do not write it in the report for the customer.

There is no single official version of 8D, and customers' forms do not all split D5 and D6 in the same place. If the customer has their own template, use it.

## Steps

1. **Contain first, then analyze.** What the customer cares about most is that no more defective parts get out. Send a first version as soon as sections 1 and 2 are written, with the root cause marked "under investigation, conclusion by date X". Do not wait until everything is finished (a rule of thumb).
2. **Collect evidence**: defective samples, good samples to compare, machine logs, parameter records, operator records, incoming material batches. Photos must show a scale and an ID number.
3. **Find the root cause.** Use a fishbone diagram to list possible causes in six categories: people, machine, material, method, environment and measurement. Rule them out one by one with data. For the causes that remain, use 5 Why. See [Root-cause thinking](../explanation/root-cause-thinking.md).
4. **Reproduce.** If you can make the defect happen, and then add the action and it no longer happens, that is the strongest evidence.
5. **Write the actions.** One action for each root cause. The action must change the **system** (mistake-proofing, parameters, routine checks, standards). Do not write only "more training" or "operators will be more careful".
6. **Verify.** Give data, not adjectives.

For a completed report, see the [example on the template page](../reference/templates/faca.md#example).

## How to write the containment

**First set the suspect range**: everything made between "the last time we confirmed it was good" and "the line stopped" is suspect. The check that confirmed it must be able to detect this defect. Otherwise it does not count. Then write the quantity and the result for each of four places, one by one. If there are none, write 0:

| Place | What to answer |
|---|---|
| WIP (work in progress) | How many units are still on the line and in the rework area? |
| Inventory | How many in your own warehouse, and how many in the CM's (contract manufacturer's)? |
| In transit | Which shipments are on the way? Stop them, or check them on arrival? |
| At the customer | Are there any in the customer's warehouse or on their line? Who checks them, and by which day? |

**Then write the clean point**: the batch, serial number or date from which every unit shipped is guaranteed good, and how the outer carton is marked. Without it, the customer does not know which of the units they hold can be used.

**Last, write when the containment ends**: remove the temporary 100% inspection only after the permanent action is verified.

## How many units to run for verification

0 defects does not mean the defect rate is 0. When every unit in the sample passes, use the rule of three to estimate the upper limit: **at 95% confidence, the real defect rate is no higher than about 3 ÷ N**.

| N units in a row with 0 defects | All you can say is that the defect rate is no higher than about |
|---|---|
| 300 | 1% |
| 500 | 0.6% |
| 5,000 | 0.06% |

- **Work backward to set N**: N ≥ 3 ÷ the defect rate you want to prove. If the rate was 0.6% before the action, 500 units can only just show that it is better than before. To prove that it fell to one tenth (0.06%), you need 5,000 units.
- **Too few units is the same as no verification**: with a defect rate of 0.6% and nothing changed, there is still a chance of about 55% that you run 100 units and see no defect at all.
- **The conditions must cover the root cause**: the formula assumes that the units are independent of each other and that the conditions are the same as in mass production. If the root cause is wear, run to the end of the part's life. If it is related to the night shift, include the night shift. Running 5,000 units with a new bit all the way does not prove that the wear problem is solved.
- **If even 1 unit shows the same defect, you can no longer use this formula**: go back to the failure analysis first.

Sources: [Rule of three (statistics)](https://en.wikipedia.org/wiki/Rule_of_three_(statistics)), [Quality Digest](https://www.qualitydigest.com/inside/statistics-column/rules-three-and-five-082317.html). If the customer has other requirements for the number of days or batches, follow the customer.

## Writing tips

- **Conclusion first**: on the first page, one paragraph states the problem, root cause, actions and status.
- **One root cause, one piece of evidence**: every conclusion must point to a picture or a set of data.
- **Write both causes**: if you write only the occurrence cause and not the escape cause, the customer will send the report back.
- **If you are not sure, say so**: "The most likely cause right now is X. We are still checking Y and expect a conclusion by date Z." This is better than forcing a conclusion. A report the PM (project manager) signs goes straight to the customer. A wrong conclusion damages the customer relationship.

!!! example "Bad and good examples"
    ❌ Root cause: the operator did it wrong. Action: more training.

    ✅ Occurrence cause: the screwdriver bit wore down and slipped; the machine had no bit-life counter, and there was no replacement rule. Actions: add a bit-life counter that forces a change at 20,000 cycles; add a step to the SOP (standard operating procedure) to check first-article torque after a bit change.

    ✅ Escape cause: the machine judged only the final torque value, not the curve, so units with raised screws were judged OK. Action: judge the torque curve in real time and reject NG (no good) units automatically.

## Check yourself

1. The root cause in a report says only "the screwdriver bit wore down and slipped", and the customer sends it back. Which kind of cause is missing?
2. The action says "more training, remind the operators to be careful". Why is that usually not acceptable? In which directions should you change it?
3. What is the strongest evidence in a failure analysis?
4. The suspect units on the line have all been sorted. Which three other places do you still have to check? How does the customer know which of the units they hold can be used?
5. The root cause is bit wear. After the action you ran 300 units, all with a new bit, and found 0 defects. Can you tell the customer "the defect rate is 0, and the problem is solved"? What should you say?

??? note "Answer to question 5"
    No. There are two problems. The number of units: with 0 defects in 300 units, all you can say is that at 95% confidence the defect rate is no higher than about 1%. The conditions: you used a new bit all the way and never ran to the end of its life, so this does not prove that the wear problem is solved. You can say: "So far we have run 300 units with 0 defects. We are still verifying. We will run to the end of the bit's life and give you a conclusion once we have enough units."
