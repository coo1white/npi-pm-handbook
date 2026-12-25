---
source: core/reference/templates/weekly-report.md
source_sha: 94cb3cf9581f
description: "One-page weekly project report template in English, with rules for green, yellow and red, and a completed customer version. The reader can understand the status within 1 minute."
---

# Weekly report template

One page. The customer and management must be able to understand the status within 1 minute. The first half of this page is the blank template. The second half is a [completed customer version](#example).

```markdown
# [Project name] Weekly Report — Week NN (YYYY-MM-DD)
Data as of: YYYY-MM-DD HH:MM (time zone)

## 1. Overall Status: 🟢 On Track / 🟡 At Risk / 🔴 Delayed
One sentence on why. __ days of buffer left (of __ days).

## 2. Milestones
| Milestone | Baseline date | Forecast date | Status |
|---|---|---|---|
| DR | | | |
| FAT | | | |
| Shipment | | | |
| SAT | | | |
| MP (start of production) | | | |
| Full output | | | |

## 3. This Week
-

## 4. Next Week
-

## 5. Key Metrics (debug / trial run / ramp-up)
| Metric | Target | This week | Last week | Source, time |
|---|---|---|---|---|
| UPH | | | | |
| Yield | | | | |
| OEE | | | | |
| MIL Open | — | | | |

## 6. Top Issues (≤ 3)
| Issue | Impact | Action | Owner | Date |
|---|---|---|---|---|

Open changes: __, total impact __ days, RMB __

## 7. Support Needed (who, what, by what day and time, what happens if not)
- From the customer:
- From internal teams (internal version only):
```

DR = design review. FAT / SAT = factory / site acceptance test. MP = mass production. UPH = units per hour. OEE = overall equipment effectiveness. MIL = master issue list.

## How to choose green, yellow or red

Look at **the milestones you promised to the customer** and the buffer in front of them. For where the buffer goes, see [Build a project schedule](../../how-to/build-schedule.md). The dividing lines are rules of thumb. Agree on them with the customer when the project starts.

| Color | When | You must also write |
|---|---|---|
| 🟢 On Track | The forecast date is no later than the baseline, and at least half of the buffer is left | How many days of buffer are left |
| 🟡 At Risk | The date still holds, but less than half of the buffer is left, or it holds only if someone else helps or decides | The recovery plan, and who has to do what by which day |
| 🔴 Delayed | The forecast date is already later than the baseline, or a class A issue (the line stops, there is a safety risk, or a defect escapes; see [Run a MIL meeting and drive issues to closure](../../how-to/run-mil.md)) has no temporary action that works yet | The new date, the catch-up actions, and who has to decide |

- **The overall color is the worst one among the milestones that are not finished yet.** For a finished milestone, write Done, and state honestly how many days late it was.
- A delay changes only the forecast date, not the baseline date. Changing the baseline goes through [change control](../../how-to/change-control.md).
- When it is yellow, report yellow. If you report green every week and it turns red in the last one, the customer has no time to prepare.

## How to write the weekly report: before you fill it in

- **Every number carries its source and time.** If you have not measured it, write "not measured". Do not pass off an old number as a new one. For the rules, see [Make progress reports verifiable](../../../software/how-to/verifiable-progress-report.md).
- **Keep internal and external apart**: internal staffing, costs and disputes with suppliers do not go into the customer version.
- **Software projects**: use these milestones instead: into alpha, into beta, out of beta, GA (general availability). For the metrics, use the acceptance criteria in the product definition, plus the number of open blocker issues. Where the red rule above says "class A", look at blocker issues.

## Completed example: Falcon line, week 13, customer version { #example }

A fictional project; the report is about the first line, L1. The baseline dates come from the Falcon line plan in [Build a project schedule](../../how-to/build-schedule.md). The servo motors arrived late, FAT was one week (5 working days) late, and the 3-day buffer before SAT is used up; debugging in parallel on site wins back the other 2 days. The other numbers and the names are illustrative. Cpk = process capability index. MES = manufacturing execution system. CR = change request.

> **Subject: [Falcon] Weekly Report W13, Aug 7, 2026: At Risk**
>
> Data as of Friday, Aug 7, 12:00 (factory time)
>
> **1. Overall status: 🟡 At Risk**
>
> SAT is still planned for Aug 14, but we have no buffer left (0 of 3 days). The late servo motors used it up.
>
> **2. Milestones**
>
> | Milestone | Baseline | Forecast | Status |
> |---|---|---|---|
> | Design review | May 29 | May 29 | Done |
> | FAT | Jul 17 | Jul 24 | Done, one week late |
> | Shipment | Jul 24 | Jul 31 | Done, one week late |
> | SAT | Aug 14 | Aug 14 | 🟡 At Risk |
> | Mass production | Aug 28 | Aug 28 | 🟡 At Risk, no buffer after SAT |
>
> **3. This week**
>
> - All 6 stations are installed and powered on. 3 of 6 are fully debugged (site log, Aug 7).
>
> **4. Next week**
>
> - Aug 10: install the booster valve once CR-005 is approved.
> - Aug 11: finish debugging the other 3 stations by 12:00, then link all 6 stations.
> - Aug 12: run the full line for 4 hours with real parts.
> - Aug 13–14: SAT.
>
> **5. Key metrics**
>
> | Metric | Target | This week | Last result | Source |
> |---|---|---|---|---|
> | UPH | 600 | Not measured on site yet | 608 at FAT | FAT report, Jul 24 |
> | Screw torque Cpk | 1.33 | Not measured on site yet | 1.52 at FAT | FAT report, Jul 24 |
> | Open MIL items | – | 9 (no class A) | 12 last week | MIL export, Aug 7, 12:00 |
>
> **6. Top issues**
>
> | Issue | Impact | Action | Owner | Due |
> |---|---|---|---|---|
> | MIL-031: Air pressure on site is 0.45 MPa. The line needs 0.5 MPa. | We can't start the full-line run on Aug 12. | Install a booster valve (CR-005, needs your approval) | Li Wei, Equipment Maker T | Aug 10 |
> | MIL-032: We don't have the MES interface document. We asked for it on Jul 24. | We can't test the MES connection before SAT. | Send the document | Ken, CM F | Aug 10 |
>
> Open changes: 1 (CR-005). Total impact: RMB 8,000, and no delay if it is approved on time.
>
> **7. Support needed**
>
> 1. **Dana, Customer A:** Please approve CR-005 in writing by Monday, Aug 10, 12:00. After that, SAT will slip by one day for each day we wait.
> 2. **Ken, CM F:** Please send the MES interface document by Monday, Aug 10, 17:00.

**Why yellow and not green**: the forecast date has not changed, but the buffer is 0, and the customer still has to decide. **Why not red**: the SAT forecast is not later than the baseline yet. If the approval has not come by noon on Monday, the forecast date has to change, and the report turns red.
