---
source: core/reference/templates/mil.md
source_sha: 11235ad67222
---

# MIL (master issue list) template

One issue per row. Use a spreadsheet tool (Excel or an online sheet).

**[Download the Excel file](/assets/downloads/mil-template.xlsx) (in Chinese)**: it has the same columns in the same order and room for 100 issues. It marks what is overdue, what to escalate, and what is missing or filled in wrongly, and it counts the [three kinds of issues for the meeting](../../how-to/run-mil.md).

1. The sheet 示例 (Example) has 5 completed rows. Fill in the light yellow cells in the sheet 问题清单 (Issue list), from row 8 down. Grey cells are formulas.
2. The formulas look for Chinese words. Choose the category from the list. After a recurrence, write 复发 1 次 (recurrence 1) in the description. In Risk Acceptance, use the words 风险 (risk), 同意 (agreed by), 有效期 (valid until) and 关闭标准 (closure criteria).
3. When a gate is passed (FAT, SAT, close-out), enter its date in C6 on the same day. The sheet then checks that every older open issue has its risk acceptance.
4. Before the meeting, look at the sheet 会议视图 (Meeting view). After the meeting, copy the open count into the sheet 趋势 (Trend).

The file counts in days, so a person has to watch the 4-hour limit for class A.

## Columns

To set up your own online sheet, use the columns below. The example is one issue from the first week of the trial run on Falcon line L1 (illustrative). For how to set the severity and when an issue can close, see [Run a MIL meeting and drive issues to closure](../../how-to/run-mil.md).

| Column | Notes | Example |
|---|---|---|
| ID | Unique number, never reused | MIL-041 |
| Date Found | | 2026-08-18 |
| Station | | ST2 screw fastening |
| Description | What you see + data; no guesses. If it came back, add "Recurrence 1" and the date | Torque NG rate 1.2% (24/2,000), mostly on the night shift |
| Category | Equipment / incoming material / process / software / operator (how the work is done) / environment | Equipment |
| Severity | A: stops the line, a safety risk (a missing safety label counts), or lets a defect escape / B: hurts yield or UPH / C: other | B |
| Containment | Temporary action | All units that failed the torque check re-fastened by hand |
| Root Cause | Write TBD (to be determined) if not known yet | Screwdriver bit wear; no bit-life control |
| Corrective Action | Permanent action | Add a bit-life counter; forced change at 20,000 cycles |
| Owner | One person | Zhang (engineer) |
| Original Due | The date set the first time; it never changes after that | 2026-08-21 |
| Current Due | If the date moves, change only this field. If it never moved, you can leave it empty | 2026-08-31 |
| Due Changes | How many times, and the latest reason | 1 (waiting for the bit-life counter program) |
| Status | Open / In Progress / Verifying / Closed / Reopened / Won't Fix | Verifying |
| Last Progress | Change it only when there is new data, a new root cause or an action in place. "We're following up" does not count | 2026-08-28 |
| Evidence | Closure evidence: verification data or a link to a report + which documents were updated | 6,000 units over 3 days after the action, 0 NG, night shift included, bit used up to its 20,000-cycle limit (target ≤ 0.1%, so at least 3,000 units); SOP and routine check sheet updated |
| Customer Confirmed | Y / N / not applicable | N |
| Risk Acceptance | Only if you carry it through a gate or will not fix it: risk, who agreed, date, valid until; if you carry it through a gate, also the closure criteria | — |
| Closed Date | Fill it in on the day the status changes to Closed, not earlier with a planned date; the average days to close uses it | — |

NG = no good (a failed unit). UPH = units per hour. SOP = standard operating procedure.

What a completed "Risk Acceptance" looks like (for two other issues; illustrative):

> Carried through FAT (factory acceptance test). Risk: the glue width Cpk (process capability index) is only 1.21, so the width may go out of specification in mass production. Agreed by: Customer A's project manager, 2026-07-24, in the FAT report. Valid until: 2026-07-29. Closure criteria: Cpk ≥ 1.33 on 50 real parts, and the customer confirms by email.

> Won't Fix. Risk: there is a scratch on the inside of the fixture; it does not touch the product and does not affect function. Agreed by: Customer A's product owner, 2026-09-04. Valid until: review after 3 full months of mass production; reopen if the scratch grows or touches the product.

## Status flow

```mermaid
stateDiagram-v2
  state "In Progress" as InProgress
  state "Won't Fix" as WontFix
  [*] --> Open
  Open --> InProgress: owner starts investigating
  InProgress --> Verifying: action in place
  Verifying --> Closed: verified and standardized
  Verifying --> InProgress: verification failed
  Closed --> Reopened: comes back
  Reopened --> InProgress
  Open --> WontFix: decision maker accepts in writing
  InProgress --> WontFix: decision maker accepts in writing
  WontFix --> Reopened: the situation changes
```

When you reopen an issue, set the status to Reopened, move the old evidence to the end of the description, and clear Evidence and Customer Confirmed. Clear the closed date only after the next meeting; until then it keeps the issue on the meeting list. When work starts again, change the status to In Progress. A Won't Fix issue that opens again is also set to Reopened, but it does not count as a recurrence.

Carrying an issue through a gate (conditional exit) does not change its status: it still counts as open. You only fill in one more field, "Risk Acceptance". The same goes for an issue handed over to after-sales service at close-out; its owner becomes a person there.
