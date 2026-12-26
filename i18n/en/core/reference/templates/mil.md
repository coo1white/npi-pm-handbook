---
source: core/reference/templates/mil.md
source_sha: 68039a5a809f
---

# MIL (master issue list) template

One issue per row. The template marks issues that are overdue, due for escalation, rescheduled 2 or more times, closed without evidence, carried through a gate with something missing, or filled in wrong. It counts each of [the three kinds you cover in the meeting](../../how-to/run-mil.md), and it works out the average days to close and the recurrence count.

**[Download the Excel template](/assets/downloads/mil-template-en.xlsx)**: it uses only functions that older Excel versions also have, holds 100 issues, and prints on A3 landscape. If your team works in Chinese, use the [Chinese version](/assets/downloads/mil-template.xlsx); the rules are the same.

1. Look at "Example": 5 completed rows.
2. In "Issue list", fill in the light yellow cells from row 8 down, one issue per row. Gray cells are formulas; leave them alone.
3. When you pass a gate (FAT, SAT or close-out), enter its date in C6 the same day.
4. Before the meeting, look at "Meeting view": how many issues are new, reopened, overdue and asking to close, and how to filter for them. After the meeting, copy the number of open issues to "Trend".

??? note "The details"
    - **Dates**: the date in "Example" is fixed at 2026-08-28.
    - **Too many columns?** In "Issue list", click the small "1" at the top left. Only 10 fields to fill in stay: ID, date found, station, description, category, severity, owner, original due date, status, last progress. That is enough to give the numbers and to cover new and overdue issues. Click "2" to expand the rest when you move a date, ask to close an issue, or need to write the temporary action for a class A issue.
    - **What counts as empty**: choose category, severity, status and customer confirmation from the lists. In Containment, Root Cause, Corrective Action, Evidence and Risk Acceptance, "Not applicable", "N/A" or "None" counts as empty.
    - **What the gray cells show**: "Cover in the meeting" shows new, reopened after a recurrence, overdue, and asking to close. "Watch" shows due for escalation and rescheduled more than once. The last column says in red what is missing or wrong.
    - **Adding rows**: insert them above the last row, then select T to X in the row above and drag down. A row without formulas is not counted, and the cell to the right of C1 tells you so.
    - **The gate date**: the meeting view shows which date is in C6, or that it is empty. Issues found by that date and still open are being carried through the gate: if the risk acceptance, the closure criteria or the temporary action is missing, the last column says so. It also marks a class A issue with "Handed to after-sales". With C6 empty, the sheet checks only the entries that have something under "Risk Acceptance". Entries with a recurrence are also checked only that way, because the sheet cannot tell whether they were reopened after the gate.
    - **The sheet counts in days**, so a person has to watch the 4 hours for class A. It shows "Escalate" only from the day after the issue was found, if the temporary action or the plan for finding the cause is still missing. Write that plan in the root cause field, for example "TBD, bit comparison done by Aug 26". After that, class A is marked like class B, after 7 days without progress. (The table of time limits does not have this rule; the sheet adds it.)

The sheet looks for these words, so write them as shown (upper or lower case does not matter):

| Where | Words | When |
|---|---|---|
| Description | `recurrence 1` + the date | The issue came back once (`recurrence 2` the second time) |
| Description | `Won't Fix, reopened` + the reason | You reopen an issue you had decided not to fix |
| Risk Acceptance | `Risk`, `Agreed by`, `Valid until`, `Closure criteria` | You carry an issue through a gate; see the first example below |
| Risk Acceptance | `Risk`, `Agreed by`, `Valid until`, `reopen if` | You will not fix an issue; see the second example below |

## Column definitions

In an online sheet, create these columns yourself. "Cover in the meeting", "Watch" and the error column are formulas in the Excel file. Your own sheet does not have them, so check overdue and stuck issues by eye. The example is one issue from the first week of the trial run on Falcon line L1 (illustrative). For how to set the severity and when an issue can close, see [Run a MIL meeting and drive issues to closure](../../how-to/run-mil.md).

| Column | Notes | Example |
|---|---|---|
| ID | Unique number, never reused | MIL-041 |
| Date Found | | 2026-08-18 |
| Station | | ST2 screw fastening |
| Description | What you see + data; no guesses. If the issue came back, add "recurrence 1" and the date at the end; the recurrence count is taken from this | Torque NG rate 1.2% (24/2,000), mostly on the night shift |
| Category | Equipment / incoming material / process / software / operator method / environment | Equipment |
| Severity | A: line stop, safety risk (a missing safety label counts too) or escape / B: yield or UPH suffers / C: other | B |
| Containment | Temporary action | All units that failed the torque check re-fastened by hand |
| Root Cause | Write TBD if not known yet | Screwdriver bit wear; no bit-life control |
| Corrective Action | Permanent action | Add a bit-life counter; forced change at 20,000 cycles |
| Owner | One person | Zhang (engineer) |
| Original Due | The date set the first time; it never changes after that | 2026-08-21 |
| Current Due | If the date moves, change only this field. If it has not moved, you can leave it empty; the original due date then counts | 2026-08-31 |
| Due Changes | How many times, and the latest reason | 1 (waiting for the bit-life counter program) |
| Status | Open / In Progress / Verifying / Closed / Reopened / Won't Fix | Verifying |
| Last Progress | Change it only for new data, a new root cause or an action put in place; "we're following up" does not count. If it is empty, the days are counted from the date found, and the issue is marked for escalation when the time is up | 2026-08-28 |
| Evidence | Closure evidence: verification data or a link to a report + which documents were updated; when you close it, add who checked the evidence and agreed, and the date | 6,000 units over 3 days after the action, 0 NG, night shift included, bit used up to its 20,000-cycle limit (target ≤ 0.1%, so at least 3,000 units); SOP and routine check sheet updated |
| Customer Confirmed | Y / N / N/A (not applicable) | N |
| Risk Acceptance | Only if you carry it through a gate or will not fix it: risk, who agreed, date, valid until. If you carry it through a gate, add the closure criteria; if you will not fix it, add when to reopen it. The sheet only looks for the words risk, agreed and valid until, plus closure criteria or reopen; a person has to check that the content is right | — |
| Closed Date | Fill it in on the same day you change the status to Closed. Do not enter a planned date in advance; the average days to close is calculated from it. If it is missing, or it is there but the status was not changed, the sheet says so. Leave it empty for Won't Fix. For a reopened issue, clear it after the meeting has covered it | — |

NG = no good (a failed unit). UPH = units per hour. SOP = standard operating procedure. FAT / SAT = factory / site acceptance test. Cpk = process capability index.

What a completed "Risk Acceptance" looks like (for two other issues; illustrative):

> Carried through FAT. Risk: glue width Cpk is only 1.21, so parts may go out of spec in mass production. Agreed by: Customer A's project manager, 2026-07-24, written in the FAT report. Valid until: 2026-07-29. Closure criteria: Cpk ≥ 1.33 on 50 real parts, and the customer confirms by email.

> Won't Fix. Risk: there is a scratch on the inside of the fixture; it does not touch the product and does not affect function. Agreed by: Customer A's product owner, 2026-09-04. Valid until: review after 3 full months of mass production; reopen if the scratch grows or touches the product.

## Status flow

```mermaid
stateDiagram-v2
  accTitle: How the status of a MIL issue changes
  accDescr: Normal path: Open, then In Progress when the owner starts work, then Verifying when the action is in place, then Closed when it is verified and standardized. If verification fails, Verifying goes back to In Progress. If the issue comes back, Closed goes to Reopened and then In Progress. If the decision maker accepts it in writing, Open or In Progress goes to Won't Fix. If the situation changes, Won't Fix goes to Reopened
  state "In Progress" as InProgress
  state "Won't Fix" as WontFix
  [*] --> Open
  Open --> InProgress: owner starts work
  InProgress --> Verifying: action in place
  Verifying --> Closed: verified and standardized
  Verifying --> InProgress: verification failed
  Closed --> Reopened: comes back
  Reopened --> InProgress
  Open --> WontFix: decision maker accepts in writing
  InProgress --> WontFix: decision maker accepts in writing
  WontFix --> Reopened: the situation changes
```

When you reopen an issue, change the status to Reopened, move the old evidence to the end of the description, and clear "Evidence" and "Customer Confirmed". Do not clear the closed date yet. As long as it is there, "Cover in the meeting" keeps showing the issue as reopened, so the issue is not missed even if someone changes the status to In Progress too early. Clear it after the meeting has covered the issue, and change the status to In Progress when work starts. For a Won't Fix that is reopened, also choose Reopened, and add "Won't Fix, reopened" and the reason after the description. It does not count as a recurrence. Move the old "Risk Acceptance" to the end of the description too, and clear the field; otherwise the workbook treats the issue as carried through a gate.

Carrying an issue through a gate (conditional exit) does not change its status: it still counts as open. You only fill in one more field, "Risk Acceptance". The same goes for issues handed to after-sales at close-out: change the owner to one person in after-sales.

## Next step

Today, write one row for each issue you have, with one owner and one date. Send it to the team.

- How to run the meeting, and what to escalate: [run a MIL meeting](../../how-to/run-mil.md)
