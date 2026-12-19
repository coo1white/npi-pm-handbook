---
source: core/reference/templates/faca.md
source_sha: 87c3d19a8d58
---

# FACA report template

FACA = failure analysis and corrective action.

```markdown
# FACA Report: <issue title>

| Report No. | FACA-YYYY-NNN | Rev. | A |
|---|---|---|---|
| Customer | Customer A / CM F | Line / Station | Falcon L2 / ST2 |
| Issue Date | | Prepared by | |
| Status | Open / Closed | Approved by | |

## 0. Summary
One paragraph: the issue, the root cause (occurrence + escape), the actions, the current status.

## 1. Problem Description (5W2H)
- What (which defect):
- Where (found where):
- When:
- Who (found by):
- How many (quantity / rate):
- How (found how):
- Photos (with a scale and an ID):

## 2. Containment
| Action | Scope | Quantity | Result | Done date |
|---|---|---|---|---|

## 3. Failure Analysis
- How you analyzed it: fishbone diagram / good-vs-bad comparison / measurement data / reproduction test
- Causes ruled out, and the evidence:
- Evidence (pictures, data):

## 4. Root Cause
- Occurrence cause:
- Escape cause:
- 5 Why:

## 5. Corrective Actions
| Root cause | Action | Type (mistake-proofing / parameter / routine check / standard) | Owner | Due date | Status |
|---|---|---|---|---|---|

## 6. Verification
- Method, sample size, time period:
- Data before vs after the action:

## 7. Prevention and roll-out to similar stations
- Check of similar equipment / stations:
- Documents updated (SOP, routine check sheet, design standard, FMEA):
```
