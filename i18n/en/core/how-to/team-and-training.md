---
source: core/how-to/team-and-training.md
source_sha: 26c586ed6f5a
description: "How a project manager trains the customer's operators and technicians so the on-site team can leave, and runs a small team of 3–8 people."
---

# Line training and running a small team

A PM (project manager) often leads a small team of 3–8 people (mechanical, controls, vision and on-site engineers). At the same time, the PM has to train the customer's operators and technicians.

## 1. Train the customer's people

**Result**: the customer's operators can run production on their own, technicians can handle common alarms and routine maintenance, and your on-site team can leave. (For what happens otherwise, see [The on-site team left, and the line stopped](../../hardware/cases/handover-after-site-exit.md).)

1. **Split into levels**: operators (operating, changing material, simple alarms), technicians (changeover, maintenance, common faults), engineers (parameters, program backups).
2. **Find the gaps**: fill in a [skill matrix](../reference/templates/skill-matrix.md), a table of people × skills rated level 0–4. It shows who is missing what, and which shift is short of people.
3. **Prepare the materials**: [SOPs (standard operating procedures)](../../hardware/how-to/write-sop.md), an alarm-handling checklist, the routine check sheet, the maintenance manual.
4. **Teach in four steps**, at the machine. See the table below.
5. **Test**: a hands-on test. Fill in the [test sheet](../reference/templates/skill-matrix.md) and sign it; the customer's auditors will check it. Only people who pass may work alone.

### Teaching a new person: four steps

The four steps come from [TWI Job Instruction](../reference/glossary.md#twi_job_instruction) ([four-step card](https://www.lean.org/wp-content/uploads/2021/01/TWI-Job-Instruction-Card.pdf); TWI = Training Within Industry). The examples were written for this handbook. If you only "explain → demonstrate → let them do it → correct", you have done only the two steps in the middle. The first and the last step are the easiest to miss:

| Step | What to do | Example: changing a screwdriver bit |
|---|---|---|
| 1. Prepare the person | Lay out the tools, the material and the SOP; ask whether they have done this before | Stop the machine and shut off the air; ask them to stand next to you |
| 2. Present the operation | Do it and explain as you go; the second time, explain **the key points and why** | "Push it all the way in. If it isn't, the torque will be too low." |
| 3. Try out performance | They do it, and you correct mistakes right away; then they do it again and **say the key points out loud** | They change it three times. On the last two, you say nothing |
| 4. Follow up | Tell them who to go to with a problem; check often at first, then less | Every shift in the first week, spot checks in the second |

**When you do not share a language** (for interpreters and documents in the local language, see [Overseas site delivery and on-site support](../../hardware/how-to/overseas-site-delivery.md)):

- **Pictures and demonstration**: photos with arrows, OK and NG (no good) side by side. Talk less, do more, and translate the key points first.
- **Have them repeat it**: do not ask "Do you understand?". Ask them to do the job and say the key points as they go. If they cannot say them, they can point at the pictures. **If they get a key safety point wrong, they do not work alone.**

## 2. Run your own small team

1. **Assign tasks**: each task has one owner, one due date and one set of completion criteria. Also agree on which day you will check halfway, and who to go to when stuck. Write it in a task list or the MIL (master issue list). Do not only say it out loud. When you have finished, ask the person to repeat it back.
2. **Daily stand-up** (10–15 minutes): what you finished yesterday, what you will do today, what is blocking you. Solve blockers separately after the meeting.
3. **Weekly review**: plan vs actual, the reasons for delays, next week's priorities.
4. **Site rotation**: for overseas on-site support, plan the rotation well. Avoid keeping one person on site for too long at one time, and make sure every shift has someone with each key skill.
5. **Back up key people**: fill in a skill matrix for your own team too. Any skill that only one person has is a project risk. Put it in the [mass-production risk report](mass-production-risk-report.md).

**Assigning a task, bad and good** (the numbers are illustrative):

- Bad: "Can you guys look into the AOI overkill? ASAP."
- Good: "MIL-043, AOI overkill. The vision engineer owns it. By 17:00 on Thursday, get the overkill rate to 0.5% or less over 2,000 units in a row, night shift included, with every known defective sample still caught. Put the data in the MIL. Before that, tell me the cause on Tuesday. If you are short of samples, come to me the same day."

AOI = automated optical inspection. Overkill = good parts judged NG.

**When someone does not deliver, talk to them one to one and in private first**:

1. State the facts. Do not judge the person: "The program was changed with no record. On Wednesday's night shift we couldn't go back to the old version, and the line stopped for 40 minutes."
2. Ask what the obstacle is. Not knowing how, not having time and not agreeing each need a different answer.
3. Agree on one small change together: "Let's cut the record to three fields and try it for a week. OK?"
4. Agree on a day to look at the result. If it still has not happened, escalate with the record. Do not call people out in the group chat.

!!! tip "The PM's role in a small team"
    A PM is not a dispatcher who hands out work to each person. What a PM does: **make sure everyone understands the goal, clear their obstacles (resources, the customer, other departments), and personally be on site at key milestones**.

## How this applies to software projects

Replace the skills with releasing, [rolling back](../../software/how-to/release-and-rollback.md) and [handling production incidents](../../software/how-to/handle-incident.md). Replace the shifts with the on-call roster, and the SOP with the runbook. A person counts as level 3 only after practicing it hands-on. An AI agent does not count as a backup person.

## Check yourself

1. You explained the job to an operator once and demonstrated it once. The operator says, "I understand." Can they work alone now? Which steps are still missing?
2. You do not share a language. How do you confirm that the other person has learned it?
3. Only one technician, on the day shift, can handle the robot alarms. What is the risk? What do you do?
4. Turn this into a clear task: "There are too many alarms on the night shift. Please deal with it."
5. Someone on your team changed the program again and left no record. How do you start the talk? When do you escalate?

??? note "Answers to questions 1, 3 and 4"
    Question 1: no. Still missing: the try-out (they do it themselves and say the key points), and the hands-on test with a signature. After they start working alone, you still have to follow up.

    Question 3: when that person is on leave or is moved to the night shift, nobody else can get the line running again. Put it in the mass-production risk report. Teach and test a second person, until every shift has someone. Until then, arrange for someone to cover.

    Question 4 (an example): "Night-shift alarms at ST1. Li owns it. By 17:00 on Friday, get it down to 3 or fewer per shift, for 3 night shifts in a row. Put the data in the MIL. Before that, tell me the cause on Wednesday. If you need to stop the machine to change the program, come to me the same day." It is right if it has an owner, a date, completion criteria, a check halfway, and who to go to.
