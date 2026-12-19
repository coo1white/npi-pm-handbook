---
source: core/reference/templates/mil.md
source_sha: 7ec8ac38a4b8
---

# MIL (master issue list) template

Use a spreadsheet tool (Excel or an online sheet), one issue per row. Below are the column definitions and one example row.

| Column | Notes | Example |
|---|---|---|
| ID | Unique number, never reused | MIL-012 |
| Date Found | | 2026-03-02 |
| Station | | ST2 screw fastening |
| Description | What you see + data; no guesses | Torque NG rate 1.2% (24/2000), mostly on the night shift |
| Category | Equipment / incoming material / process / software / operator method / environment | Equipment |
| Severity | A: stops the line or lets a defect escape / B: hurts yield or UPH / C: other | B |
| Containment | | All torque NG units re-fastened by hand |
| Root Cause | Write TBD if not known yet | Screwdriver bit wear; no bit-life control |
| Corrective Action | | Add a bit-life counter; forced change at 20,000 cycles |
| Owner | One person | Engineer Zhang |
| Due Date | Planned close date | 2026-03-06 |
| Status | Open / In Progress / Verifying / Closed / Reopened | Verifying |
| Evidence | Closure evidence: data or a link to a report | 6,000 units over 3 days after the action, 0 NG |
| Customer Confirmed | Y/N | N |

NG = no good (a failed unit). UPH = units per hour.

## Status flow

```mermaid
stateDiagram-v2
  [*] --> Open
  Open --> InProgress: owner assigned
  InProgress --> Verifying: action in place
  Verifying --> Closed: verification passed
  Verifying --> InProgress: verification failed
  Closed --> Reopened: comes back
  Reopened --> InProgress
```
