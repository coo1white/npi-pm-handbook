---
source: core/how-to/run-mil.md
source_sha: a7f12461bb18
---

# Run a MIL meeting and drive issues to closure

A MIL (Master Issue List; some companies call it a Machine Issue List or an Open Issue List) is the main ledger of an NPI (New Product Introduction) project. Every issue goes into one table, and one person owns each issue until it is closed. A software project uses an Issue board instead, and you run it the same way. See the [hardware and software crosswalk](../reference/crosswalk.md).

**Result**: the number of open issues keeps going down, no issue gets lost, and the customer can check the status at any time.

## Required MIL fields

For the column definitions and one completed row, see the [MIL template](../reference/templates/mil.md). You do not have to fill it all in at once:

| When | What to fill in |
|---|---|
| The day you open the entry | ID, date found, station, issue description (what you see + data), category, severity, owner, due date, status |
| While you work on it | Temporary action (containment), root cause (if you have not found it yet, write TBD and the plan for finding it), permanent action; the last progress date, each time there is new progress; if the date moves, the current due date and the number of due-date changes |
| When you ask to close it | Closure evidence, customer confirmation |
| The day it closes | Change the status to Closed and fill in the closed date |
| If you will not fix it, or carry it through a gate | Risk acceptance |

**Your first week**: read the four sections on severity, running the meeting, moving a due date and closing. That is enough to start. Read the rest when you need it.

## Set the severity first

Severity decides two things: how long an issue can be stuck before you escalate it, and how much verification it needs before it closes. The time limits and the number of days are this handbook's own, not taken from a standard. Some standards and customers set their own limits; follow those. The number of units uses the "rule of three"; for its source, see [Write a FACA report](write-faca.md). When the project starts, agree on this table with the customer, and on who sets the class. If the customer has their own standard, use it. In the last column, N is the number of units you run in a row with 0 defects.

| Class | When | Escalate if this is still missing after | Minimum verification before closing |
|---|---|---|---|
| A | The line stops, there is a safety risk (a missing safety label counts), or a defect escapes (judged OK and passed to the next station or the customer) | 4 hours: a temporary action that works (if someone could get hurt, do not wait: stop at once)<br>24 hours: a plan for finding the root cause | 3 days in a row, covering every shift, **and** proof that the defect rate fell to one tenth of the rate before the action: N ≥ 30 ÷ defect rate before the action |
| B | No line stop and no escape, but yield or UPH (units per hour) suffers | 1 week: any new progress | 3 days in a row, **and** proof that the target is met: N ≥ 3 ÷ target defect rate |
| C | Everything else, such as ordinary labels, documents, small improvements | 2 weeks: any new progress | One check on site after the change, with a photo or the document version on record |

- **"New progress"** means new data, a root cause, or an action put in place. Only then do you change the last progress date. "We're following up" does not count.
- **If someone could get hurt, stop that station or machine at once.** The 4 hours do not apply. Restart only after the person responsible for safety agrees.
- **Other class A issues do not always stop the line.** Whether to stop depends on the line-stop criteria in [Handle an abnormality on the line](../../hardware/how-to/handle-line-abnormality.md).
- **Lowering the class takes data**, for example data showing that the temporary action already stops the escape. The person who set the class confirms it in the meeting. A lower class only gives you more time before you have to escalate. For passing a gate and for closing, the original class still applies. Otherwise a quick containment would be enough to get around the class A requirements.
- **Where the two defect rates come from**: count only this one defect. Defect rate before the action = defective units ÷ units made. For a sudden problem, wait until the whole suspect range is checked and divide by all the units in it, not by the few units you saw when the line stopped. Set the target defect rate when you open the entry; if the issue involves the customer, agree on it with them.
- **Software projects**: for blocker, major and minor on the Issue board, see [How the software levels match](#software-severity).

## How to run the meeting

1. **How often**: once a day during trial runs and ramp-up, 15–30 minutes. Once the line is stable, once or twice a week.
2. **Before the meeting**: invite the owners of the issues you will cover today, plus quality and the shift lead from the line. Each owner updates their own rows. The PM (project manager) sorts the table by severity and by overdue items.
3. **In the meeting, cover only three kinds of issues**: new issues (set the category, severity and owner; issues that were closed and then reopened count too), overdue issues (why, the new date, what support is needed), and requests to close (check the evidence). Do not read through the issues that are on track.
4. **After the meeting**: send the updated MIL and the action items to everyone who was there within 10 minutes. **The customer must be able to see the status too**: send it to your contact there. Agree at the start of the project on which entries they get, and how often.

Class A does not wait for the meeting. The moment it happens, contain it and notify people as described in [Handle an abnormality on the line](../../hardware/how-to/handle-line-abnormality.md).

### How to split 15 minutes

A morning meeting during the pilot build of the Falcon line (a fictional project). The numbers are illustrative:

| Minutes | What happens | What it sounds like |
|---|---|---|
| 0–1 | The PM gives the numbers | "21 open, up from 18 yesterday; 3 are new. 1 is class A, 2 are overdue." |
| 1–6 | 3 new issues | "ST1 loading jams 3 times an hour, and UPH is down to 520. Equipment, class B, Leo owns it, by Thursday." |
| 6–11 | 2 overdue issues | Chen: "The counter for screwdriver bit life isn't live yet. We're waiting for the program."<br>PM: "The original date was August 21. We're moving it to the 31st, and that counts as 1 due-date change. Who do you need help from?"<br>Chen: "The software team is giving us the program today." |
| 11–14 | 1 request to close | Owner: "The fixture is fixed. We ran 100 units with no problems."<br>PM: "This one is class A, and the rate was 0.6% before the action, so we need 5,000 units over 3 days. Keep running. We won't close it yet." |
| 14–15 | The PM repeats the actions | "Three actions: who, what, by when." |

If two minutes are not enough for an issue, agree on who will talk about it separately and at what time, and go straight to the next one.

## How to record a new due date

**The original due date never changes.** Change only the current due date, add 1 to the number of due-date changes, and give the reason in one sentence. If you just overwrite the date, the overdue issue disappears from the table. After 2 due-date changes (this handbook's suggestion), talk to the owner one-on-one after the meeting. Find out what is blocking it, then decide whether to escalate.

## When an issue can close

Close it only when all four are met:

1. **The permanent action is in place**: not a temporary action, and not a "plan".
2. **There is verification data**: it meets the requirement in the severity table above, with 0 recurrences of the same defect during that time.
3. **It is standardized**: the SOP (standard operating procedure), routine check sheet, parameter table and design documents related to this action are updated and in effect, so that anyone who takes over does it the same way. If there is no document to change, write "none" and the reason.
4. **The customer confirms**: needed only for issues that involve the customer.

**Who closes it**: the owner can only ask. Someone who did not work on the action checks the evidence and agrees, and only then does the PM change the status to Closed. For defects, that is quality; for safety, the person responsible for safety; for anything else, the team that was affected. Write who agreed, and when, in the closure evidence.

**Rolling the action out to other lines or projects does not hold up this entry.** Open a separate entry with an owner and a date. If the customer wants the roll-out finished before you close, do it the customer's way.

For where the number of units N comes from, and why the conditions must cover the root cause, see [How many units to run for verification](write-faca.md#how-many-units-to-run-for-verification) in Write a FACA report. Some cases work differently:

- **Not enough units yet**: keep running, leave the status at Verifying, and keep the temporary action.
- **The same defect appears during verification**: go back to In Progress and look for the cause again.
- **It comes back after closing**: reopen the original entry. Do not open a new row. Change the status to Reopened, and add "recurrence 1" and the date after the issue description. Leave the closed date in for now, and clear it after the meeting has covered the issue. An open issue that still has a closed date stays on the list for the meeting, so it does not get missed even if someone changes the status too early.
- **Escapes**: besides running the units, put known defective parts back through the check. It must stop every one of them.
- **There is no defect rate to calculate, or only one or two parts ever escaped and you can never run enough units**: see [How to verify special cases](#special-close).

## Two ways out without closing

For both, fill in the "Risk Acceptance" field: what the risk is, who agreed, on what date, and how long it is valid. **The decision maker agrees in writing. If the customer is involved, the customer must agree too. The PM and the owner cannot sign for them.** In a small software team, the PM may be the decision maker. If so, say it in the product definition, and the PM signs.

| Way out | When to use it | Status | Limits |
|---|---|---|---|
| **Carry it through the gate** (conditional exit) | You will still fix it, but not in time for this gate | Does not change; it still counts as open | It needs a temporary action, an owner, a close date and closure criteria (these go in the same field as the risk acceptance). If it is not closed by that date, decide again. No mass production with a class A issue open |
| **Won't Fix** | The issue is real, but fixing it costs more than living with it | Won't Fix; counted separately, not as Closed | Not allowed for class A. Write down what would reopen it, for example a higher defect rate or a customer complaint |

**Closing out the project is a gate too.** Class B and C issues that are still open go "through the gate", with everything in the table above written down. Change the owner to one named person in after-sales. Write how long the acceptance is valid, and get the customer's agreement in writing. The status does not change. Enter the close-out date as the gate date in the template, and hand the MIL to after-sales, who keep it up to date. A class A issue cannot be handed to after-sales.

**Items that fail at FAT or SAT (factory or site acceptance test)** go into the MIL too. If the issue was closed before, reopen it. If it is not there yet, open a new one. An open item on the acceptance list closes on the criteria the customer signed. If the four MIL conditions are not all met by then, the MIL entry stays open. The reverse is not allowed: while the item is still open on the acceptance list, the MIL entry cannot close. For how the two lists match, field by field, see the [FAT/SAT acceptance checklist](../../hardware/reference/checklists/buyoff.md#link).

For what you can and cannot carry forward, see "Conditional exit" in [How to set up stage gates](../explanation/stage-gates.md#4-conditional-exit).

## When things will not move

- **Nobody is sure who owns it, or departments keep passing it back and forth**: write one person's name, never a department: each task has only one accountable person[^raci]. Let the data decide who owns it. If there is not enough data, get everyone together for a joint FA (failure analysis), led by the PM.
- **It just sits there**: when it hits the time limit, escalate it one level up. Bring what you have already tried and the resources you need.

## Dashboard metrics

| Metric | What it shows |
|---|---|
| Open-issue trend | Counts everything except Closed and Won't Fix. Plot one point per day. It goes up early in the trial run and should come down after that |
| Overdue count | Issues past their current due date and still open; list separately those with 2 or more due-date changes |
| Average days to close | How fast the team solves issues. Count only Closed issues, from the date found to the closed date; if an issue was reopened, count to the last time it closed. Closing only the easy ones also makes this number look good, so read it together with the overdue count |
| Recurrence count | How well the actions work. Count every entry that ever came back, even if it has since closed again. Reopening a Won't Fix issue does not count |

The "meeting view" in the [template](../reference/templates/mil.md) works out these numbers for you. For the trend, copy one number over each day.

## How to verify special cases { #special-close }

The two rules below come from this handbook, not from a standard. They replace only condition 2, "verification data". The other three conditions for closing still apply.

??? note "There is no defect rate to calculate: line stop, safety, UPH, Cpk"
    Do not use the formulas for the number of units. The number of days still follows the severity table:

    - Line stop, safety: if one kind of defect stopped the line, there is a defect rate, so use the formula. For anything else, recreate the conditions that triggered the issue, and confirm that it no longer happens.
    - Missing safety label: no need to wait 3 days. Put it on right away, check every label against the list in the risk assessment, and take photos.
    - UPH: on target 3 days in a row.
    - Cpk (process capability index): improve the process first. Then take new samples, as many as agreed, spread over those days. It passes only if it meets the target and no subgroup is outside the control limits. Give the customer both the old and the new data. Measuring again without changing anything does not count. If the real Cpk is only 1.21, a sample of 50 parts can still come out at 1.33 or higher by luck: about 13% of the time if the process is centered, and about 21% if it runs clearly to one side (our own simulation: normal distribution, 50 parts per sample, repeated 200,000 times). See [How to hand over data honestly](write-faca.md#honest-data).

??? note "Only one or two parts ever escaped, and you can never run enough units"
    Say 1 part in 12,000 escaped. 30 ÷ (1/12,000) = 360,000 units, which no trial run will reach. Do not try to force it, and do not lower the class.

    **You can use this route only if all five are true. If one is missing, run the original formula:**

    1. Only 1 or 2 parts have escaped in total, and N is more than the planned output of the whole trial run.
    2. The root cause is found, and you can recreate the conditions that let the part through.
    3. If this defect gets out, it cannot hurt anyone and does not break any regulation. If it can, the issue stays open and the temporary 100% inspection stays in place until you have added mistake-proofing or a second, independent check. The customer's quality team decides in writing what counts as verified.
    4. **Before the test starts**, the customer's decision maker agrees in writing, with the number of parts, the number of days and the re-check method. The PM or the equipment maker cannot approve it themselves, and nobody can add the approval after the test.
    5. This issue has not used this route before. If 1 more part escapes after you close it, reopen it and run the original formula.

    **You need all three pieces of evidence:**

    1. Recreate the conditions: with the old settings the part gets through, and with the new settings it is stopped.
    2. Run at least 299 different parts known to have this same defect, with 0 escapes. That gives an escape rate ≤ 1% at 95% confidence (see the [sample size table for escapes](../../hardware/reference/metrics.md#escape-zero)). If you cannot collect that many, add mistake-proofing or a second check. Do not cut the number.
    3. For 3 days in a row, covering every shift, re-inspect every part that was judged OK, using a different method, and find 0 escapes.

    In the closure evidence, write "closed under the rule for one or two escapes", and give the date of the customer's email agreeing to it.

## How the software levels match { #software-severity }

In software, most issues reach the user anyway, so "did it escape?" does not help you sort them. Sort by the effect on the user instead. How the levels match is this handbook's own rule:

| On the board | When | Treat it as |
|---|---|---|
| Blocker | A main feature does not work and there is no workaround; data is lost or calculated wrong; private data or secrets leaked; personal safety or a regulation is involved | A; no release until it is closed |
| Major | It fails one of the acceptance criteria; or a main feature works only with a workaround | B |
| Minor, suggestion | Everything else | C |

- **Time limits for escalation** follow the A / B / C table above. If the version is not out yet, holding the release counts as the temporary action. A blocker still needs a plan for finding the root cause within 24 hours.
- **Verification before closing** uses tests, not days and units. First write a test that reproduces the issue. After the fix it turns green, and it stays in CI (continuous integration). If you cannot write a test for it, repeat the original steps and keep a record. If the version is already out, also watch one full observation period of the staged rollout, and confirm that the same error does not come back.
- **If users are being hit right now**, respond first as described in [Handle a production incident](../../software/how-to/handle-incident.md). That process is faster: stop the damage right away, and notify within 30 minutes. Once it is under control, the root cause and the permanent action go back to the board. Level 1 is handled as A and level 2 as B, and they close by the rules on this page.

!!! note "What has a source, and what is this handbook's advice"
    - With a source: one accountable person for each issue (see the footnote). For the number of units (rule of three) and the sample of 299 parts, the sources are in [Write a FACA report](write-faca.md) and the [metrics quick reference](../../hardware/reference/metrics.md#escape-zero).
    - This handbook's advice: classes A, B and C; stopping at once if someone could get hurt, and restarting only after the person responsible for safety agrees; the limits of 4 hours, 24 hours, 1 week and 2 weeks; 3 days in a row; the drop to one tenth; the meeting length and how to split 15 minutes; 2 due-date changes; the closing conditions; who closes an issue; and the two ways out. If the customer has their own rules, use them.

## Check yourself

1. The morning meeting is 15 minutes, and 21 issues are open. Which three kinds do you cover? What about the rest?
2. A class A issue had a defect rate of 1% before the action. The owner says: "It's fixed. We ran 500 units and all of them were good. Please close it." Can you close it? What is still missing?
3. An owner wants to move the due date from August 21 to August 31. Which fields do you change, and which one must stay the same?
4. A closed issue comes back. Do you open a new row or reopen the original entry?
5. You decide not to fix an issue. What must you leave on record? Can it count as Closed? Which class can never be "Won't Fix"?
6. The project is closing out, and one class C issue is still open. How do you hand it to after-sales?
7. AOI (automated optical inspection) missed 1 part in 12,000. The defect is a burr sharp enough to cut someone's hand. Can you close it with the "three pieces of evidence" instead?

??? note "Answers"
    1. New, overdue and ready to close. Nobody reads out the rest; the owners update their own rows before the meeting.
    2. No. For class A, N ≥ 30 ÷ 1% = 3,000 units, over 3 days in a row, covering every shift, with 0 recurrences of the same defect during that time. If it was an escape, known defective parts must also go back through the check. Then check the rest: the permanent action is in place, the related documents are updated and in effect, and the customer has confirmed, if the customer is involved.
    3. Change the current due date, add 1 to the number of date changes, and write one line with the reason. The original due date never changes.
    4. Reopen the original entry: set the status to Reopened, and write "came back once" with the date.
    5. What the risk is, who agreed, on which day, how long it is valid, and what would reopen it. It is not Closed and is counted separately. Class A can never be "Won't Fix".
    6. Carry it through the gate: write the temporary action, the closure criteria, the due date and how long the acceptance is valid, name one person in after-sales as the owner, and get the customer's written agreement. The status stays the same.
    7. No. This defect can hurt someone. Keep the issue open and keep the temporary 100% inspection until mistake-proofing or a second, independent check is in place. The customer's quality team defines in writing what counts as a pass.

## Next step

In tomorrow's morning meeting, cover only new, overdue and ready-to-close issues. Give each one owner and one date, and send the updated list to everyone who was there within 10 minutes after the meeting. The customer gets theirs as agreed. Use the [MIL template](../reference/templates/mil.md).

[^raci]: [PMI blog on RACI (July 2026)](https://www.pmi.org/blog/stakeholder-management-raci): several people can be Responsible for a task, but every task has exactly one Accountable person.
