---
source: core/reference/templates/skill-matrix.md
source_sha: 667bb21766b4
---

# Skill matrix and test sheet template

A skill matrix shows **who can work alone, and which shift is short of people**. The test sheet is the evidence for every "3" in the matrix. For how to teach and how to test, see [Line training and running a small team](../../how-to/team-and-training.md).

## Levels: what 0–4 mean

Companies use different scales. If the customer has their own, use it. This handbook uses:

| Level | Meaning | Can they work alone? |
|---|---|---|
| 0 | Has not learned it | No |
| 1 | Has heard the explanation and seen the demonstration, but has not done it | No |
| 2 | Can finish it with someone watching | No |
| 3 | Passed the test; can do it alone, and meets the quality and time targets | Yes |
| 4 | Can handle abnormal cases and teach others | Yes, and can be the one who teaches |

**Only 3 and 4 count as "someone can do it".** "Has seen it" is a 1, not a 3.

## Completed example

Two shifts on the customer's line (illustrative). A skill marked "key" is one where, if nobody can do it, the line stops, defects may escape, or someone may get hurt. For A–D, write real names in your own table.

| Person | Role | Shift | Change material | Reset alarm | Changeover (key) | Robot alarm (key) | Routine check and maintenance |
|---|---|---|---|---|---|---|---|
| A | Operator | Day | 3 | 3 | 0 | 0 | 3 |
| B | Technician | Day | 3 | 4 | 3 | 3 | 4 |
| C | Operator | Night | 3 | 2 | 0 | 0 | 1 |
| D | Technician | Night | 3 | 3 | 3 | 1 | 2 |
| **Level 3 or above: day / night** | | | 2 / 2 | 2 / 1 | 1 / 1 | **1 / 0** | **2 / 0** |
| **Result** | | | Enough | Enough | Just enough | **Single point of failure + night gap** | **Night gap** |

**Read it by column, not by person**, and check two things:

- **Shift gap**: one shift has 0. Two people can do the routine check and maintenance, but both are on the day shift, so at night nobody does it.
- **Single point of failure**: only 1 person can do it across all shifts. When B takes leave, nobody can handle a robot alarm.

Each shift has 1 person for changeover. That is "just enough": it meets the minimum of "someone on every shift, and at least two people for each key skill". But if one of them takes leave, the shift has a gap, so agree in advance on who covers.

## Turn each gap into an action

| Gap | Who learns | Who teaches | Target | Test date | Who covers until then |
|---|---|---|---|---|---|
| Robot alarm, night shift | D | The on-site engineer (B is only level 3 and cannot teach yet) | From 1 to 3 | June 12 | The on-site engineer works the night shift |
| Routine check and maintenance, night shift | D | B. D moves to the day shift for two days to work alongside B | From 2 to 3 | June 5 | D does it with the on-site engineer watching. On the two nights when D is on the day shift, the on-site engineer does all of D's work, changeover included |

The on-site engineer does not leave until both gaps are closed. When people change shifts or leave, or when an SOP (standard operating procedure) is revised, update the matrix the same day.

## How to fill it in so people can trust it

- **Go by evidence, not by feeling.** "They say they can do it" and "they have watched it many times" are level 1. "They fixed it last time, with an engineer guiding them on the phone" is level 2. Full marks on a written test show that someone knows it, not that they can do it.
- **The person who fills it in must have watched them do the job.** People do not rate themselves, and the PM (project manager) does not fill it in from the office.
- **Levels expire.** If someone has not used a key skill for 3 months, move them back to level 2 and test them again (rule of thumb).
- **Safety authorization is separate.** Going inside the guarding, or stopping the machine and hanging a lockout tag, needs training and authorization under the customer's site rules. Without it, even a level 3 may not go in.
- **Do not use it to rank people or cut their pay.** Once pay depends on it, people rate too high, and the matrix is useless.

## Test sheet: the minimum fields

One row per person per skill. Before the test, each person must have done the job correctly at least once with someone watching and no hints. For skills that nobody can back up after the on-site team leaves, at least twice. See the case [The on-site team left, and the line stopped](../../../hardware/cases/handover-after-site-exit.md). Write the dates of these practice runs in the "Actual result" field.

| Field | Completed example |
|---|---|
| Name, role, shift | D, technician, night shift |
| Skill, SOP number and version | Robot alarm handling, SOP-07 Rev. B |
| What is tested, and what counts as a pass | Two common alarms are set up on site; with no hints, each one is cleared within 10 minutes; no safety step is missed |
| Actual result | Before the test: done correctly once on June 10 and once on June 11. Test: first alarm, 6 minutes; second: 8 minutes; stopped the machine and hung the lockout tag |
| Key points repeated back | 3 of 3 correct: stop the machine and hang the tag first; confirm there is no part in the gripper; after the reset, run one cycle at low speed |
| Result and level | Pass, from 1 to 3 |
| Examiner's signature, date | On-site engineer, June 12 |
| Signature of the person tested | D |
| If failed: what to practice, and the new test date | — |

One wrong safety step is a fail. Do not average it with the other items. The times and counts are illustrative; set them together with the customer.

## Blank tables

```markdown
# <line name> Skill Matrix — updated YYYY-MM-DD

| Person | Role | Shift | Skill 1 (key) | Skill 2 | Skill 3 |
|---|---|---|---|---|---|
| | | | | | |
| Level 3 or above: day / night | | | / | / | / |
| Result (enough / just enough / shift gap / single point of failure) | | | | | |

| Gap | Who learns | Who teaches | Target level | Test date | Who covers until then |
|---|---|---|---|---|---|
| | | | | | |

| Name / role / shift | Skill / SOP version | What is tested, what counts as a pass | Actual result | Key points repeated back | Result and level | Examiner's signature / date | Signature of the person tested | If failed: what to practice, new test date |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |
```
