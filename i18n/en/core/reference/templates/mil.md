---
source: core/reference/templates/mil.md
source_sha: 1fc15fac9a51
---

# MIL (master issue list) template

Use a spreadsheet tool (Excel or an online sheet), one issue per row. Below are the column definitions and one example row (first week of the trial run on Falcon line L1, illustrative). For how to set the severity and when an issue can close, see [Run a MIL meeting and drive issues to closure](../../how-to/run-mil.md).

| Column | Notes | Example |
|---|---|---|
| ID | Unique number, never reused | MIL-041 |
| Date Found | | 2026-08-18 |
| Station | | ST2 screw fastening |
| Description | What you see + data; no guesses | Torque NG rate 1.2% (24/2,000), mostly on the night shift |
| Category | Equipment / incoming material / process / software / operator method / environment | Equipment |
| Severity | A: stops the line, a safety risk, or lets a defect escape / B: hurts yield or UPH / C: other | B |
| Containment | Temporary action | All units that failed the torque check re-fastened by hand |
| Root Cause | Write TBD if not known yet | Screwdriver bit wear; no bit-life control |
| Corrective Action | Permanent action | Add a bit-life counter; forced change at 20,000 cycles |
| Owner | One person | Zhang (engineer) |
| Original Due | The date set the first time; it never changes after that | 2026-08-21 |
| Current Due | If the date moves, change only this field | 2026-08-31 |
| Due Changes | How many times, and the latest reason | 1 (waiting for the bit-life counter program) |
| Status | Open / In Progress / Verifying / Closed / Reopened / Won't Fix | Verifying |
| Evidence | Closure evidence: verification data or a link to a report + which documents were updated | 6,000 units over 3 days after the action, 0 NG, night shift included, bit used up to its 20,000-cycle limit (target ≤ 0.1%, so at least 3,000 units); SOP and routine check sheet updated |
| Customer Confirmed | Y / N / not applicable | N |
| Risk Acceptance | Only if you carry it through a gate or will not fix it: risk, decision maker, date, valid until | — |

NG = no good (a failed unit). UPH = units per hour. SOP = standard operating procedure.

What a completed "Risk Acceptance" looks like (for a different, cosmetic issue; illustrative):

> Won't Fix. Risk: there is a scratch on the inside of the fixture; it does not touch the product and does not affect function. Agreed by: Customer A's product owner, 2026-09-04. Valid until: review after 3 full months of mass production; reopen if the scratch grows or touches the product.

## Status flow

```mermaid
stateDiagram-v2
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

Carrying an issue through a gate (conditional exit) does not change its status: it still counts as open. You only fill in one more field, "Risk Acceptance".
