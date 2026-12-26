---
source: core/explanation/root-cause-thinking.md
source_sha: 8ee812ffc724
description: "Symptom, direct cause and root cause: how to tell them apart, why a defect has an occurrence cause and an escape cause, with Is / Is Not and 5 Whys examples."
---

# Root-cause thinking

## Symptom, cause, root cause

- **Symptom**: the result you see. "The screw is raised (not fully seated)."
- **Direct cause**: the factor that directly produces the symptom. "The screwdriver bit slipped, so the screw was not driven all the way in."
- **Root cause**: the level that an action on the system can control; once it is controlled, it no longer causes the problem. "Nobody controls the wear of the bit; there is no bit-life counter."

To judge whether something is the root cause, ask two questions:

1. **If you remove it, does the defect disappear, or clearly go down?** If you can try it, try it: remove it and see whether the defect stops; put it back and see whether the defect returns.
2. **Can an action on the system control this level?** If all you can write is "replace the part" or "remind people", you have not reached the bottom yet.

A problem often has more than one cause, so you need to know how to read the answer to question 1:

| Situation | What happens when you remove one cause | What to do |
|---|---|---|
| Several causes can each produce the defect on their own | The defect rate drops only partly | This cause is right, but it is not the only one. Keep looking for the rest |
| The defect appears only when several conditions come together | The defect disappears completely | This does not mean it is the only cause. First remove the condition that is easiest to control, and write the others into the analysis too |

## Two kinds of root cause: occurrence and escape

| Cause type | The question it asks | Hardware example: raised screws | Software example: cost shown as twice the real amount |
|---|---|---|---|
| Occurrence cause | Why was this defect made? | The worn bit slips, and the machine has no bit-life counter | The merge logic counts a dropped and reconnected session as two sessions |
| Escape cause | Why was it not stopped, so it reached the next station or the customer? | The machine judges only the final torque value, not the curve | The test data had no dropped and reconnected sessions, and nobody watched the change in cost from the previous period during the staged rollout |

For the full story of the software example, see [Handle a production incident](../../software/how-to/handle-incident.md). For other matching terms on the two lines, see the [hardware and software crosswalk](../reference/crosswalk.md).

The customer often cares more about the **escape cause**. A defect may happen once in a while, but it should not reach the customer. Investigate both kinds, and have an action for both. A FACA (failure analysis and corrective action) report that gives only the occurrence cause will most likely be sent back.

## Common tools

- **Fishbone diagram (Ishikawa)**: look for possible causes in six categories: people, machine, material, method, environment, measurement. Its job: **miss less**.
- **Good-vs-bad comparison (Is / Is Not)**: where does the defect appear, where does it not appear, and what is the difference? Its job: **narrow down the search**.
- **5 Whys**: keep asking "why" about one cause until you reach a level that an action on the system can control. Its job: **dig to the bottom**.
- **Reproduction**: if you can make the defect happen, and then make it go away with the action, that is the strongest evidence.

## Is / Is Not example

Raised screws on the Falcon line. The numbers match the [completed FACA](../reference/templates/faca.md#example) (illustrative):

| Question | Is | Is not | What the difference suggests |
|---|---|---|---|
| What | Raised screws, with a sawtooth on the torque curve that shows slipping | Incoming screws or screw holes out of tolerance (50 of each sampled, all passed) | The problem is in the fastening process, not in the incoming material |
| Where | Bit 1 at ST2 (station 2) | Bit 2 at the same station | Both bits share the fixture and the incoming parts, so first check what belongs only to bit 1: wear, program |
| When | All in the last 100 units made | The first 1,900 units | Something that gets worse with use, such as wear |
| How many | 12 of 2,000 units | Not every unit | Not like a wrong parameter setting, which would make whole batches bad |

"Bit wear" explains all four rows, so test it first. **A cause that explains everything is still not proven**: in position 1, with the old bit, 5 of 50 units had raised screws; with a new bit, 0; with the old bit put back, 6. Only at this point is it confirmed.

## 5 Whys example {#5-why-example}

Ask **a separate chain for occurrence and for escape**. Every level needs evidence. You do not have to reach five levels. Stop at the level that an action on the system can control.

**Why did it happen?**

| Level | Question | Answer | Evidence |
|---|---|---|---|
| 1 | Why is the screw raised? | The bit slipped, so the screw was not driven all the way in | Sawtooth on the torque curve |
| 2 | Why did it slip? | The edges of the bit were worn round | Took the bit out and looked; swapped the old and new bits |
| 3 | Why was a worn bit still in use? | The machine does not count cycles, so nobody knew how many screws it had driven or whether to change it | No records on site; working back from output gives about 46,000 cycles |
| 4 | Why does the machine not count cycles? | At design time, the bit was not listed as a wear part | It is not on the wear-part list in the design standard |

Actions: add a bit-life counter to the machine; it stops at 20,000 cycles and continues only after the bit is changed (level 3). Add the bit to the wear-part list in the design standard, and roll this out to other projects (level 4).

Writing a replacement interval in a document is not enough. Without a counter, nobody can follow it, whatever number you write.

**Why did it escape?**

| Level | Question | Answer | Evidence |
|---|---|---|---|
| 1 | Why did ST2 not stop it? | The machine judged the units with raised screws as OK | The machine records for all 12 units say OK |
| 2 | Why were they judged OK? | It judges only the final torque value, and when the bit slips, the final value can still be within the specification | The final value of all 12 units is within the specification |
| 3 | Why only the final value? | When the checks were designed, nobody thought of "slipping" as a failure mode | It is not in the PFMEA (process failure mode and effects analysis) |

Actions: judge the torque curve in real time, and reject NG (no good) units automatically (level 2). Add slipping to the PFMEA, and check new equipment designs against it (level 3).

## The limits of 5 Whys {#the-limits-of-5-why}

5 Whys is simple and useful, but it is easy to go wrong if you use nothing else. These are common criticisms in published sources, and how to make up for each:

| Limit | How to make up for it |
|---|---|
| It follows one line to the end and misses other causes | At every level, also ask "is there any other cause?". If there is, branch |
| It stops at a symptom and does not reach the root cause | Test it with the two questions at the top of this page |
| It cannot bring out what the person asking does not know | Ask together with people who know the equipment, the process and the software, and go and look on site |
| A different group may reach a different answer | Write the evidence at every level. Mark any level without evidence "to be verified" |

Sources for the limits: [Wikipedia: Five whys](https://en.wikipedia.org/wiki/Five_whys) (all four), [Card 2017, BMJ Quality & Safety](https://qualitysafety.bmj.com/content/early/2016/09/02/bmjqs-2016-005849.full) (the first and the fourth). How to make up for them is this handbook's advice.

## Common traps

1. **Stopping at "people"**: "The operator was not careful" is not a root cause. Keep asking: why does the system let them keep working when they are not careful?
2. **Starting with a conclusion, then looking for evidence**: this happens most easily under pressure on site. First list every possibility, then rule them out one by one with data.
3. **Mistaking correlation for cause**: more defects on the night shift does not have to mean a problem with the night-shift people. Maybe it is colder at night, or the night shift uses a different batch of material.
4. **One cause explains everything**: if the defect rate only drops by half after the action, first confirm that the action is really in place. If it is, there is another cause.

## Next step

Today, write your own problem as two chains: why it happened, and why it was not stopped. Give each level one piece of evidence. Where you have none, write "not checked yet", and fill the gaps with the engineers. To turn it into a report, see [Write a FACA report](../how-to/write-faca.md).
