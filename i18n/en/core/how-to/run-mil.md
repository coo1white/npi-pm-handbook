---
source: core/how-to/run-mil.md
source_sha: 2de15fb57d15
---

# Run a MIL meeting and drive issues to closure

A MIL (Master Issue List; some companies call it a Machine Issue List or an Open Issue List) is the "main ledger" of an NPI (New Product Introduction) project. Every issue goes into one table. One person owns each issue until it is closed. In a software project, the counterpart is the Issue board, and you run it the same way. See the [hardware ↔ software crosswalk](../reference/crosswalk.md).

**Result**: the number of open issues keeps going down, no issue goes "missing", and the customer can see the status at any time.

## Required MIL fields

For the column definitions and one completed row, see the [MIL template](../reference/templates/mil.md). You do not have to fill in everything at once:

| When | What to fill in |
|---|---|
| The day you open the entry | ID, date found, station, issue description (what you see + data), category, severity, owner, due date, status |
| While you work on it | Temporary action (containment), root cause, permanent action; when there is new progress, the last progress date; if the date moves, the current due date and the number of due-date changes |
| When you ask to close it | Closure evidence, customer confirmation |
| The day it closes | Change the status to Closed and fill in the closed date |
| If you will not fix it, or carry it through a gate | Risk acceptance |

**Using a MIL for the first time**: read the four sections on severity, running the meeting, moving a due date and closure criteria, and you can start. Read the rest when you need it.

## Set the severity first

Severity decides how long an issue can be stuck before you escalate it, and how much verification it needs before it closes. The time limits and the number of days are rules of thumb. When the project starts, agree on this table with the customer, and decide who sets the class. If the customer has their own standard, use it. In the last column, N is the number of units you run in a row with 0 defects.

| Class | When | Escalate if this is still missing after | Minimum verification before closing |
|---|---|---|---|
| A | The line stops, there is a safety risk (a missing safety label counts), or a defect escapes (judged OK and passed to the next station or the customer) | 4 hours: a temporary action that works<br>24 hours: a plan for finding the cause | 3 days in a row, covering every shift, **and** proof that the defect rate fell to one tenth of the rate before the action: N ≥ 30 ÷ defect rate before the action |
| B | No line stop and no escape, but yield or UPH (units per hour) suffers | 1 week: any new progress | 3 days in a row, **and** proof that the target is met: N ≥ 3 ÷ target defect rate |
| C | Other, such as ordinary labels, documents, small improvements | 2 weeks: any new progress | One check on site after the change, with a photo or the document version on record |

- **"New progress"** means new data, a root cause, or an action put in place. Only then do you change the "Last Progress" date. "We're following up" does not count.
- **Class A does not mean that the line must stop.** Whether to stop depends on the line-stop criteria in [Handle an abnormality on the line](../../hardware/how-to/handle-line-abnormality.md).
- **If there is no defect rate to calculate**, do not use the formulas for the number of units. These are this handbook's own rules:
    - Line stop, safety: recreate the conditions that triggered the issue and confirm that it no longer happens.
    - A missing safety label: you do not have to wait 3 days. Put the label on right away, check every label against the list in the risk assessment, and keep photos.
    - UPH: it meets the target 3 days in a row.
    - Cpk (process capability index): improve the process first, then take new samples in the agreed number. It counts only if the process is stable and the target is met. Give the customer both the old and the new data. Testing again without a change does not count: if the real Cpk is only 1.21 and the mean is off to one side, a sample of 50 parts still has a chance of about one in five of showing 1.33 or more (a simulation result). See [How to hand over data honestly](write-faca.md#honest-data).
- **Lowering the class needs data**, for example data showing that the temporary action already stops the escape. The person who set the class confirms it in the meeting. Lowering the class only relaxes the escalation time limit. For passing a gate and for closing, the original class still applies. Otherwise a quick containment would be enough to get around the class A requirements.

## How to run the meeting

1. **How often**: once a day during trial runs and ramp-up, 15–30 minutes. Once the line is stable, once or twice a week.
2. **Before the meeting**: invite the owners of the issues you will cover today, plus quality and the shift leader on the line. Each owner updates their own rows. The PM (project manager) sorts the table by severity and by overdue items.
3. **In the meeting, cover only three kinds of issues**: new issues (set the category, severity and owner; a closed issue that was reopened counts too), overdue issues (why, the new date, what support is needed), and requests to close an issue (check the evidence). Do not read out, one by one, the issues that are moving normally.
4. **After the meeting**: send the updated MIL and the action items within 10 minutes.

Class A does not wait for the meeting. When it happens, stop the damage and notify people as described in [Handle an abnormality on the line](../../hardware/how-to/handle-line-abnormality.md).

### How to split 15 minutes

A morning meeting during the trial run of the Falcon line (a fictional project). The numbers are illustrative:

| Minutes | What happens | What people really say |
|---|---|---|
| 0–1 | The PM gives the numbers | "21 open, up from 18 yesterday; 3 are new. 1 is class A, 2 are overdue." |
| 1–6 | 3 new issues | "ST1 (station 1) loading jams 3 times an hour, and UPH is down to 520. Equipment, class B, Li owns it, by Thursday." |
| 6–11 | 2 overdue issues | Zhang: "The counter for screwdriver bit life isn't live yet. We're waiting for the program."<br>PM: "The original date was August 21. We're moving it to the 31st, and that counts as 1 due-date change. Whose support do you need?"<br>Zhang: "The software team will give us the program today." |
| 11–14 | 1 request to close | Owner: "The fixture is fixed. We ran 100 units with no problem."<br>PM: "This one is class A, and the rate was 0.6% before the action, so we need 5,000 units over 3 days. Keep running. We won't close it yet." |
| 14–15 | The PM repeats the actions | "Three things: who, what, by what time." |

If you cannot make an issue clear in two minutes, agree who will discuss it separately and at what time, and move straight on to the next one.

## How to record a new due date

**The original due date never changes.** Change only the current due date, add 1 to the number of due-date changes, and write one sentence with the reason. If you simply overwrite the date, the table no longer shows that the issue was overdue. After 2 due-date changes (a rule of thumb), first ask the owner separately after the meeting what is blocking it, and then decide whether to escalate.

## When an issue can close

Close it only when all four are met:

1. **The permanent action is in place**: not a temporary action, and not a "plan".
2. **There is verification data**: it meets the requirement in the severity table above, with 0 recurrences of the same defect during that time.
3. **It is standardized**: the SOP (standard operating procedure), routine check sheet, parameter table and design documents related to this action are updated and in effect, so a new person will also do it this way. If there is no document to change, write "none" and the reason.
4. **The customer confirms**: only for issues that involve the customer.

**Rolling the action out to other lines or projects does not hold this entry up.** Open a separate entry with an owner and a date. If the customer requires the roll-out to be finished before closing, follow the customer.

For where the number of units N comes from, and why the conditions must cover the root cause, see [How many units to run for verification](write-faca.md#how-many-units-to-run-for-verification) in Write a FACA report. Some cases are handled differently:

- **Not enough units yet**: keep running, leave the status at Verifying, and keep the temporary action.
- **The same defect appears during verification**: go back to In Progress and look for the cause again.
- **It comes back after closing**: reopen the original entry and change the status to Reopened. After the issue description, write "Recurrence 1" and the date. Do not open a new row.
- **Escapes**: besides running the units, put known defective parts back through the check. It must stop every one of them.
- **Only one or two units escaped, and you cannot run enough units**: use the "three kinds of evidence" below. The conditions are strict.

??? note "Only one or two units escaped, and you cannot run enough units"
    For example, 1 escape in 12,000 units: 30 ÷ (1/12,000) = 360,000 units, more than a trial run can make. Do not make up the number, and do not lower the class. This is this handbook's own rule.

    **All five conditions must be met. If one is missing, run the number from the original formula:**

    1. Only 1–2 units have escaped in total, and N is more than the whole planned output of the trial run.
    2. The root cause is known, and you can recreate the conditions in which the defect escaped.
    3. If this defect gets out, it cannot hurt anyone and does not break a regulation. If it can, the issue stays open and the temporary 100% inspection stays, until there is mistake-proofing or an independent second check.
    4. **Before the test starts**, the customer's decision maker agrees in writing to the number of units, the number of days and the re-inspection method. The PM and the equipment maker cannot approve it themselves, and nobody can add the approval after the test.
    5. This rule has not been used for this issue before. If 1 more unit escapes after closing, reopen the issue and run the number from the original formula.

    **You need all three kinds of evidence:**

    1. Recreate the original conditions: with the old settings the defect escapes, and with the new settings it is stopped.
    2. At least 299 different known defective parts with the same defect, with 0 escapes. This shows an escape rate of 1% or less at 95% confidence (see the [escape sample table](../../hardware/reference/metrics.md#escape-zero)). If you cannot collect that many, add mistake-proofing or a second check. Do not reduce the number.
    3. For 3 days in a row, covering every shift, every unit judged OK is inspected again with a different method, with 0 escapes.

### How the software board maps to the three classes { #software-severity }

Most software issues do reach users, so they are not sorted by whether they escaped, but by their impact on users. This mapping is this handbook's own:

| Board | When | Handle as class |
|---|---|---|
| Blocker | A main feature does not work and there is no workaround; data is lost or calculated wrong; private data or keys are leaked; personal safety or regulations are involved | A; no release until it is closed |
| Major | It blocks one of the acceptance criteria; or a main feature works only with a workaround | B |
| Minor, suggestion | Everything else | C |

- **Escalation time limits**: use the A / B / C table above. For a version that is not out yet, holding the release counts as the temporary action. A blocker still needs a plan for finding the cause within 24 hours.
- **Verification before closing** does not count days or units. It uses tests: first write a test that reproduces the issue; after the fix it turns green, and it stays in CI. If you cannot write a test for it, repeat the original steps and keep a record. If the version is already out, also watch one full staged-rollout period in which the same error does not appear again.
- **If users are affected right now**, respond first as described in [Handle a production incident](../../software/how-to/handle-incident.md), which is more urgent. When the damage has stopped, the root cause and the permanent action go back to the board: level 1 as class A, level 2 as class B, and they close by the rules on this page.

## Two ways out without closing

Both need the "Risk Acceptance" field filled in: what the risk is, who agreed, on which day, and until when it is valid. **The decision maker agrees in writing. If the customer is involved, the customer must agree too. The PM and the owner cannot sign for them.** In a small software team where the PM is also the decision maker, say so in the product definition; then the PM signs.

| Way out | When to use it | Status | Limits |
|---|---|---|---|
| **Carry it through the gate** (conditional exit) | You will still fix it, but not in time for this gate | Does not change; it still counts as open | It needs a temporary action, an owner, a close date and closure criteria. If it is not closed by that date, decide again. No mass production with a class A issue open |
| **Won't Fix** | The issue is real, but fixing it costs more than its impact | Won't Fix; counted separately, not as Closed | Not allowed for class A. Write down what would reopen it, for example a higher defect rate or a customer complaint |

For what you can and cannot carry forward, see "Conditional exit" in [How to set up stage gates](../explanation/stage-gates.md#4-conditional-exit).

- **Close-out is a gate too**: class B and C issues that are still open are carried through it. The owner becomes one person in after-sales service, the acceptance has an end date, and the customer agrees in writing. The status does not change, and after-sales service takes over the MIL and keeps it up to date. Class A issues cannot be handed over to after-sales service.
- **Items that failed FAT or SAT (factory / site acceptance test) also go into the MIL**: reopen an entry that was closed, or open a new one. When an open item closes by the criteria the customer signed, the MIL entry still needs all four conditions above. While the open item is still open, the MIL entry cannot close first.

## When things will not move

- **The owner is not clear, or departments push the issue back and forth**: write only one person's name, not a department. Use data first to decide who owns it. If the data is not enough, bring the parties together for a joint FA (failure analysis), chaired by the PM.
- **The issue sits open for a long time**: when it reaches the time limit, escalate it to the next level up. Bring what you have already tried and the resources you need.

## Dashboard metrics

| Metric | What it shows |
|---|---|
| Open-issue trend | Counts everything except Closed and Won't Fix. Plot one point per day. It rises at the start of the trial run and should go down after that |
| Overdue count | Issues past their current due date and still open; list separately those with 2 or more due-date changes |
| Average days to close | How fast the team solves issues. Counts only Closed entries, from the date found to the closed date. Closing only the easy ones also makes this number look good, so read it together with the overdue count |
| Recurrence count | How good the actions are. An entry that came back once still counts after it is closed again |

The Excel file in the [template](../reference/templates/mil.md) works these numbers out on its meeting page. For the trend, copy one number a day.

## Check yourself

1. The morning meeting is 15 minutes, and 21 issues are open. Which three kinds do you cover in the meeting? What about the rest?
2. A class A issue had a defect rate of 1% before the action. The owner says: "It's fixed. We ran 500 units and all of them were good. Please close it." Can you close it? What is still missing?
3. An owner wants to move the due date from August 21 to August 31. Which fields do you change, and which one must stay the same?
4. A closed issue comes back. Do you open a new row or reopen the original entry?
5. You decide not to fix an issue. What must you leave on record? Can it count as Closed? Which class can never be "Won't Fix"?

??? note "Answer to question 2"
    No. For class A, N ≥ 30 ÷ 1% = 3,000 units, over 3 days in a row, covering every shift, with 0 recurrences of the same defect during that time. If it was an escape, known defective parts must also go back through the check. Also confirm that the permanent action is in place, that the related documents are updated and in effect, and, if the customer is involved, that the customer has confirmed.
