---
source: core/how-to/run-mil.md
source_sha: 00ad56331c51
---

# Run a MIL meeting and drive issues to closure

A MIL (Master Issue List; some companies call it a Machine Issue List or an Open Issue List) is the "main ledger" of an NPI (New Product Introduction) project. Every issue goes into one table. One person owns each issue until it is closed.

**Result**: the number of open issues keeps going down, no issue goes "missing", and the customer can see the status at any time.

## Required MIL fields

See the [MIL template](https://coo1white.github.io/npi-pm-handbook/core/reference/templates/mil/) (in Chinese). At a minimum, each row needs:

- ID
- date found
- station
- issue description (what you see + data)
- category (equipment / incoming material / process / software / operator method)
- severity
- root cause
- temporary action (containment)
- permanent action
- owner
- planned close date
- status
- closure evidence

## How to run the meeting

1. **How often**: once a day during trial runs and ramp-up, 15–30 minutes. Once the line is stable, once or twice a week.
2. **Before the meeting**: the PM (project manager) updates the table and sorts it by severity and by overdue items. Each owner updates their own rows before the meeting.
3. **In the meeting, cover only three kinds of issues**:
    - **New issues**: set the category, severity and owner.
    - **Overdue issues**: why it is late, the new date, and what support is needed.
    - **Issues asking to close**: check the evidence.

    Do not read out, one by one, the issues that are moving normally.
4. **After the meeting**: send the updated MIL and the action items within 10 minutes.

## When an issue can close

- There is a **permanent action** (not only a temporary one).
- The action is **in place** (not just "planned").
- There is **verification data**: after the action, the issue has not come back for N days or N units in a row. Set N by severity, for example 3 days or 5,000 units for a serious issue.
- If the issue involves the customer, the customer confirms.

!!! warning "Closed does not mean gone"
    If a "closed" issue comes back, **reopen the original entry** and mark it as a recurrence. Do not open a new row. The recurrence rate is a measure of how good your actions are.

## When things will not move

- **The owner is not clear**: one issue can have only one owner. Do not write "Mechanical/Controls".
- **Departments push the issue back and forth**: use data to decide who owns it. If the data is not enough, set up a joint FA (failure analysis), chaired by the PM.
- **The issue sits open for a long time**: if an issue has had no progress for more than two weeks, escalate it to the next level up. Bring what you have already tried and the resources you need.

## Dashboard metrics

| Metric | What it shows |
|---|---|
| Open-issue trend | Plot one point per day. It should go down. |
| Overdue count | Issues past their planned close date and still open |
| Average days to close | How fast the team solves issues |
| Recurrence count | How good the actions are |

## Check yourself

1. Which three kinds of issues do you cover in a MIL meeting?
2. What conditions must an issue meet before it can close?
3. A closed issue comes back. Do you open a new row or reopen the original entry? Why?
