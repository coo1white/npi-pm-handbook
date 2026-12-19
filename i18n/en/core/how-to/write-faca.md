---
source: core/how-to/write-faca.md
source_sha: aef33d83eb04
---

# Write a FACA report

A FACA (Failure Analysis & Corrective Action) report is the "problem explanation" you give to the customer. After reading it, the customer must be able to answer: **what happened, why, how it was fixed, and will it happen again.**

**Result**: a FACA with complete evidence and a conclusion that holds up, which the customer accepts the first time.

## Structure (based on 8D)

8D (Eight Disciplines) is a standard eight-step method for solving problems. The FACA sections map onto it like this:

| FACA section | 8D step | What to write |
|---|---|---|
| 1. Problem description | D2 | 5W2H (what, why, where, when, who, how, how many): which product, which defect, how many, what percentage, when, which station, how it was found. Attach photos. |
| 2. Containment | D3 | What you have already done to stop the damage: quarantine, 100% inspection, sorting, with quantities and results |
| 3. Failure analysis | D4 | The analysis and its evidence: reproduction tests, good-vs-bad part comparison, measurement data |
| 4. Root cause | D4 | **Occurrence cause** (why the defect was made) + **escape cause** (why it was not caught) |
| 5. Corrective actions | D5–D6 | A permanent action for each root cause, with an owner and a completion date |
| 6. Verification | D6 | Data after the actions, for at least N days / N parts |
| 7. Prevention | D7 | Roll out to similar equipment and similar stations; update standard documents |

## Steps

1. **Contain first, then analyze.** What the customer cares about most is that no more bad parts get out.
2. **Collect evidence**: defective samples, good samples to compare, machine logs, parameter records, operator records, incoming material batches. Photos must show a scale and an ID number.
3. **Find the root cause.** Use a fishbone diagram (people, machine, material, method, environment, measurement) to list possible causes. Rule them out one by one with data. For the causes that remain, use 5 Why. See [Root-cause thinking](../explanation/root-cause-thinking.md).
4. **Reproduce.** If you can make the defect happen, and then add the action and it no longer happens, that is the strongest evidence.
5. **Write the actions.** One action for each root cause. The action must change the **system** (mistake-proofing, parameters, routine checks, standards). Do not write only "more training" or "operators will be more careful".
6. **Verify.** Give data, not adjectives.

## Writing tips

- **Conclusion first**: on the first page, one paragraph states the problem, root cause, actions and status.
- **One root cause, one piece of evidence**: every conclusion must point to a picture or a set of data.
- **Write both causes**: if you write only the occurrence cause and not the escape cause, the customer will send the report back.
- **If you are not sure, say so**: "The most likely cause right now is X. We are still checking Y and expect a conclusion by date Z." This is better than forcing a conclusion. A report the PM (project manager) signs goes straight to the customer. A wrong conclusion damages the customer relationship.

!!! example "Bad and good examples"
    ❌ Root cause: the operator did it wrong. Action: more training.

    ✅ Root cause: after the screwdriver bit was changed, nobody checked first-part torque, and the SOP (standard operating procedure) did not require it; the machine had no bit-life counter. Actions: add a bit-life counter to the machine, with a forced alarm at 20,000 uses; add a step to the SOP to check first-part torque after a bit change; judge the torque curve in real time and reject NG (no good) parts automatically.

## Check yourself

1. Which two kinds of cause must the root-cause section of a FACA include?
2. Why is "more training" usually not an acceptable action?
3. What is the strongest evidence in a failure analysis?
