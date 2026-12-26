---
source: core/reference/templates/schedule.md
source_sha: 37fd3c65f9c2
---

# Project schedule template

One sheet works out three things: **the earliest day each task can finish, how many days it can slip, and how far you are from the baseline now**. For how to estimate durations, where the buffer goes and how to read the critical path, see [Build a project schedule](../../how-to/build-schedule.md). This page only covers how to use the sheet.

DR = design review. FAT = factory acceptance test. PM = project manager.

**[Download the Excel template](/assets/downloads/schedule-template-en.xlsx)**: in English, so you can send it to the customer. The formulas are already in it, and it prints on A4 (`Holidays` in portrait, the other sheets in landscape). For your Chinese team, there is a [Chinese version](/assets/downloads/schedule-template.xlsx) with the same rules and formulas.

1. Look at the sheet `Plan`. It holds the [Falcon example](#example) below. Change one duration and see what moves.
2. Enter the days without work in `Holidays`; see [How to enter long holidays](#holidays). If there are none, leave it empty.
3. In `Blank`, enter the start date in B1, the fixed date in B2 and the data date in B4. Then fill in the light yellow cells from row 7 down; see [How to fill in each column](#columns). Gray cells are formulas; leave them alone. There is room for 30 tasks.
4. If the last column, Predecessor check, is empty everywhere, and there is no purple message to the right of B1–B4, there is no wrong entry. Then read your dates once more: the sheet cannot tell that May 11 was typed as November 5. After that, update it every week with [these steps](#weekly).

Zero float is orange, "Late" is red, and wrong entries are purple. If you see `#VALUE!` in many cells, fix the purple row first.

`Blank` has one more layer than the formulas below: it ignores empty rows. It also checks six more things: missing ID, duplicate ID, missing duration, wrong duration (not a whole number, or negative), wrong date (typed as text, or an actual date before the start date or after the data date), and "Drag formulas again" (a row was inserted and the formulas were not dragged down, so the float is wrong). Both sheets share one `Holidays` sheet, so the numbers in the example change too once you fill it in.

## Build it yourself (backup)

Use this section only if the downloaded file does not open, or if you want to move the plan to an online sheet. The formulas use Excel functions. An online sheet works only if it has functions with the same names. First set up the Falcon example. When your numbers match, put in your own tasks.

**1. Create two worksheets** named exactly `Plan` and `Holidays`; the formulas use these names. In `Holidays`, write a heading in A1, then one date per cell from A2 down. Leave them empty for now.

**2. At the top of `Plan`, enter four settings:**

| Row | Column A | Column B |
|---|---|---|
| 1 | Start date | 2026-05-11 (must be a working day) |
| 2 | Fixed date | 2026-07-17 (set by the customer; you cannot finish later than this) |
| 3 | Working days to fixed date | `=NETWORKDAYS(B1,B2,Holidays!$A$2:$A$60)` |
| 4 | Data date | The date of this update; 2026-06-01 in the example |

**3. Paste the tasks**: select the whole table in the [completed example](#example) below, with its header row, copy it, and paste it at A6. The header lands in row 6, and the tasks start in row 7. Then clear columns G–P from row 7 down. The next two steps fill them in again.

**4. Paste the formulas**: enter 0 directly in G7. Copy each of the 8 formulas in the [Formulas](#formulas) section into the cell named in its heading. Then select that cell and drag the small square at its lower right corner down to the last task.

**5. Save the baseline and enter actuals**: copy the dates in column L and use "Paste Special → Values" to paste them into column K. Enter 2026-05-29 in M7. Compare every cell with the example. When they all match, the sheet is ready.

**6. Change it to your own project**: change B1, B2 and B4, clear columns K and M, and then replace columns A–F. If you have more or fewer tasks, insert or delete rows (never delete row 7). Do not write straight into the empty rows below.

Set B1, B2, B4 and columns K, L and M to a date format, columns A and E to Text, and everything else to General. If a date shows as a number like 46171, the format is not set.

## How to fill in each column { #columns }

| Column | Who fills it in | How |
|---|---|---|
| A–D ID, Phase, Task, Owner | By hand | IDs must be unique. Use A, B or 1, 2. Do not use 1-1 or 1.10, because Excel turns them into a date or into 1.1. Only one owner |
| E Predecessors | By hand | IDs only. Separate several with a comma: `B,D`. Copy the ID exactly: `b` is not `B`, and extra spaces count. A predecessor must be in a row **above** this one |
| F Duration | By hand | Working days. A buffer takes a row of its own |
| G–J Earliest start, Earliest finish, Latest finish, Float | Formula | These are working-day numbers, not dates |
| K Baseline date | Paste once | On the day the customer confirms the plan, copy column L and use "Paste Special → Values" to paste it into column K. After that it does not move, except through [change control](../../how-to/change-control.md) |
| L Forecast date | Formula | The day the task is expected to finish |
| M Actual date | By hand | Fill it in only when the task is really finished, with the day it finished |
| N, O, P Variance, Status, Predecessor check | Formula | See the next section |

## Formulas { #formulas }

The sheet `Plan` in the downloaded file uses these 8 formulas. They are written for 8 tasks (rows 7–14), with **row 15 left empty**. When you insert or delete rows, the `$15` in the formulas changes by itself. The three `SUBSTITUTE` steps turn the Chinese separators `、` and `，`, and a comma with a space, into a plain comma, so all of them work.

**G8 Earliest start**: the latest "earliest finish" of all predecessors.

```text
=SUMPRODUCT(MAX(ISNUMBER(FIND(","&$A$7:A7&",",","&SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(E8,"，",","),"、",","),", ",",")&","))*H$7:H7))
```

**H7 Earliest finish**: from the plan if the task is not finished, from the actual date if it is.

```text
=IF(M7="",G7+F7,NETWORKDAYS($B$1,M7,Holidays!$A$2:$A$60))
```

**I7 Latest finish**: the earliest "latest start" of all following tasks. With no following task, it is the fixed date.

```text
=$B$3-SUMPRODUCT(MAX(ISNUMBER(FIND(","&A7&",",","&SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(E8:E$15,"，",","),"、",","),", ",",")&","))*($B$3-I8:I$15+F8:F$15)))
```

**J7 Float**: a negative number means the fixed date will not hold.

```text
=I7-H7
```

**L7 Forecast date**:

```text
=IF(M7="",WORKDAY($B$1,H7-1,Holidays!$A$2:$A$60),M7)
```

**N7 Variance**: how many working days later than the baseline. A negative number means early.

```text
=IF(K7="","",H7-NETWORKDAYS($B$1,K7,Holidays!$A$2:$A$60))
```

**O7 Status**: "Overdue" means the forecast date has passed and there is still no actual date, so ask before you update. "Late" means the float is negative and the fixed date will not hold. It does not mean later than the baseline; for that, look at the variance. If no row is "Critical", watch the rows with the smallest float first.

```text
=IF(M7<>"","Done",IF(L7<$B$4,"Overdue",IF(J7<0,"Late",IF(J7=0,"Critical","Has float"))))
```

**P8 Predecessor check**: if you typed a wrong ID, or put the predecessor in a row below, it shows "Check predecessors". Without this check, that predecessor would be treated as if it did not exist, the dates would come out too early, and you would see no error.

```text
=IF(E8="","",IF(SUMPRODUCT(--ISNUMBER(FIND(","&$A$7:A7&",",","&SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(E8,"，",","),"、",","),", ",",")&",")))=LEN(E8)-LEN(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(E8,"，",""),"、",""),",",""))+1,"","Check predecessors"))
```

- **To add a task**: if the 30 rows of `Blank` are enough, just fill in the next row. To insert a row, insert it from row 9 down (to add one at the end, insert at the empty row below the table: row 15 in `Plan`, row 37 in `Blank`). Fill in A–F, then drag G8 and P8 and the H, I, J, L, N and O cells of row 7 down again to the last row. If you do not, the results are wrong. If you copy a whole row and insert it, change its ID, clear K and M, and drag again too. Do not drag column K. The baseline of a new task is added when its change is approved.
- **If there is another fixed date on the way** (B2 is mass production, and FAT also has a date that cannot move): change column I in the FAT row to `=MIN(NETWORKDAYS($B$1,DATE(2026,7,17),Holidays!$A$2:$A$60),original formula)`, with the equals sign at the start of the original formula removed. Dragging column I again overwrites this, so you have to put it back each time.
- **If you work six days a week**: replace `WORKDAY(a,b,holidays)` with `WORKDAY.INTL(a,b,11,holidays)`, and `NETWORKDAYS` with `NETWORKDAYS.INTL` in the same way. 11 means only Sunday is off. Change the whole sheet and B3 together.
- **It supports only "the next task starts when the previous one is finished".** For overlaps or waiting days, split the task, or put the waiting time in a row of its own.

## Completed example: Falcon line up to FAT { #example }

The tasks and days come from the table in [Build a project schedule](../../how-to/build-schedule.md). Only weekends are excluded. The owners are illustrative. If the predecessor check is empty everywhere, nothing is wrong. The data date is 2026-06-01, and the concept and DR have just been finished.

| ID | Phase | Task | Owner | Predecessors | Duration | Earliest start | Earliest finish | Latest finish | Float | Baseline date | Forecast date | Actual date | Variance | Status | Predecessor check |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | Concept | Concept and DR | PM | | 15 | 0 | 15 | 15 | 0 | 2026-05-29 | 2026-05-29 | 2026-05-29 | 0 | Done | |
| B | Build | Long-lead parts | Purchasing | A | 20 | 15 | 35 | 35 | 0 | 2026-06-26 | 2026-06-26 | | 0 | Critical | |
| C | Build | Machined parts, standard parts | Purchasing | A | 10 | 15 | 25 | 30 | 5 | 2026-06-12 | 2026-06-12 | | 0 | Has float | |
| D | Build | Station pre-assembly, programming | Controls | C | 5 | 25 | 30 | 35 | 5 | 2026-06-19 | 2026-06-19 | | 0 | Has float | |
| E | Build | Final assembly | Mechanical | B,D | 5 | 35 | 40 | 40 | 0 | 2026-07-03 | 2026-07-03 | | 0 | Critical | |
| F | Build | Integration debug, internal pre-acceptance | Controls | E | 5 | 40 | 45 | 45 | 0 | 2026-07-10 | 2026-07-10 | | 0 | Critical | |
| G | Build | Buffer (3 days at the start) | PM | F | 3 | 45 | 48 | 48 | 0 | 2026-07-15 | 2026-07-15 | | 0 | Critical | |
| H | Build | FAT | PM | G | 2 | 48 | 50 | 50 | 0 | 2026-07-17 | 2026-07-17 | | 0 | Critical | |

**Check three cells by hand**: earliest start of E = max(35, 30) = 35; latest finish of A = min(35 − 20, 30 − 10) = 15; float of C = 30 − 25 = 5. If they do not match, look at column P first. Then check that each formula is in the cell named in its heading.

## What to change every week { #weekly }

1. Change the data date in B4.
2. For finished tasks, enter the actual date in column M.
3. For unfinished tasks whose estimate has changed, change the duration in column F (the total number of days from the start). If the task started late, add the days it started late.
4. When you use up buffer, change the duration of the buffer row to **the days that are left**.
5. Look at the variance and the float in the row with the fixed date.

**Try it once**: the lead time of the servo motors goes from 4 weeks to 6 weeks. Change the duration of B from 20 to 30, and of G from 3 to 0 (the buffer is used up). The FAT row should now show: float −7, forecast date 2026-07-28, variance 7, status "Late".

The status column is only for the team, to follow single tasks. The green, yellow or red you report to the customer is based on the milestones and the buffer. For how to choose, see [Weekly report template](weekly-report.md).

## How to enter long holidays { #holidays }

- **One cell per day.** Do not write only the first and last day. It does not matter whether you include the weekends; they are not deducted twice.
- **Enter the days you are really closed**, not only the official ones. With no holidays, leave the `Holidays` sheet empty.
- **If one supplier is closed for longer**: the sheet has only one list of holidays, so add the extra days to that supplier's duration.
- **It does not recognize make-up working days on weekends**: the formulas still treat them as days off, so the result comes out too late. Once a supplier confirms in writing that they will work those days, subtract them from the duration in that row.

**Example**: start date 2027-01-04, fixed date 2027-03-12. In `Holidays`, enter 2027-02-05 to 02-13, of which 6 are weekdays. B3 goes from 50 to 44, the FAT float goes from 0 to −6, and the forecast date goes from 03-12 to 03-22. This does not count the two make-up Sundays. For how to look up a holiday and plan for it early, see "Plan long holidays separately" in [Build a project schedule](../../how-to/build-schedule.md).
