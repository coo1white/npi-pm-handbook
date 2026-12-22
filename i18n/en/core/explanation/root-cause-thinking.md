---
source: core/explanation/root-cause-thinking.md
source_sha: fafd9f803c61
---

# Root-cause thinking

## Symptom, cause, root cause

- **Symptom**: the result you see. "The screw is raised (not fully seated)."
- **Direct cause**: the factor that directly produces the symptom. "Not enough torque."
- **Root cause**: the cause that, once removed, stops the problem from happening again. "Nobody controls the screwdriver bit after it wears; there is no bit-life counter."

The test for a root cause: **if you remove it, does the problem stop happening?** If the answer is "it might still happen", you have not reached the bottom yet.

## Two kinds of root cause: occurrence and escape

| Cause type | The question it asks | Example |
|---|---|---|
| Occurrence cause | Why was this defect made? | The worn bit gave too little torque |
| Escape cause | Why was the defect not stopped, so it reached the next station or the customer? | The torque check only judges the final value, not the curve; the SOP (standard operating procedure) has no first-part check |

What the customer usually cares about most is the **escape cause**. A defect may happen once in a while, but it should not reach the customer. A FACA (failure analysis and corrective action) report that gives only the occurrence cause will almost always be sent back.

## Common tools

- **Fishbone diagram (Ishikawa)**: spread out possible causes in six directions: people, machine, material, method, environment, measurement. Its job: **miss nothing**.
- **5 Why**: keep asking "why" about one cause until you reach a level where you can take a system action. Its job: **dig to the bottom**.
- **Good-vs-bad comparison (Is / Is Not)**: how is a bad part different from a good part? Under which conditions does the defect appear, and under which does it not? Its job: **narrow down the search**.
- **Reproduction**: if you can make the defect happen, and then make it go away with the action, that is the strongest evidence.

## Common traps

1. **Stopping at "people"**: "The operator was not careful" is not a root cause. Keep asking: why does the system let them keep working when they are not careful?
2. **Deciding the conclusion first, then looking for evidence**: this happens most easily under pressure on site. First list every possibility, then rule them out one by one with data.
3. **Taking correlation as cause**: more defects on the night shift does not have to mean a problem with the night-shift people. Maybe it is colder at night, or the night shift uses a different batch of material.
4. **One cause explains everything**: complex problems often come from several causes added together. If the defect rate only drops by half after the action, there is another cause.

## 5 Why example

| Level | Question | Answer |
|---|---|---|
| 1 | Why is the screw raised? | Not enough torque |
| 2 | Why is there not enough torque? | The bit is worn and slips |
| 3 | Why is a worn bit still in use? | Nobody knew it needed changing |
| 4 | Why did nobody know? | There is no life counter and no rule for regular replacement |
| 5 | Why not? | At design time, the bit was not listed as a wear part to manage |

Actions: add a life counter to the machine (level 4); add the bit to the wear-part list in the design standard (level 5, rolled out to other projects as well).
