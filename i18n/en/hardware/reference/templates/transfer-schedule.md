---
source: hardware/reference/templates/transfer-schedule.md
source_sha: 680b3a720c2f
---

# Line transfer schedule template

Use this for a hard switch: there is only one set of equipment, so the line stops first and then moves. **The day the original line stops** is day 0. Work backward from it to find the day you start building stock, and forward to find the day you can ship. For how to calculate the stock and what to do at each step, see [Move a production line to an overseas factory](../../how-to/line-transfer.md).

## Blank template

Count in calendar days, first and last day included: **end = start + days − 1**.

```markdown
| Line-stop day D0 (last part made on the original line) | | Daily demand (parts/day) | |
|---|---|---|---|
| Original line, measured good parts (parts/day) | | Stock to build (parts) | |

| Stage | Days | Start | End | How to set the start day | Owner |
|---|---|---|---|---|---|
| Written reply on import conditions | | | | Needed before building stock starts | |
| Customer confirms: requalification items and days, stock quantity, line-stop day | | | | Needed before building stock starts | |
| Build stock in advance | | | D0 | D0 − days + 1 | |
| Inspection while running, certificate received (where local rules ask for it) | | | | Finish before D0, with time left for fixes | |
| Freeze the baseline | | | D0 | D0 − days + 1 | |
| Original line stops | — | D0 | — | Only after the customer agrees in writing | |
| Take apart, pack | | | | D0 + 1 | |
| Sea freight | | | | end of the previous stage + 1 | |
| Customs clearance | | | | end of the previous stage + 1 | |
| Buffer 1: customs margin | | | | end of the previous stage + 1 | |
| Restart, compare with the baseline | | | | end of the previous stage + 1 | |
| Customer requalification | | | | end of the previous stage + 1 | |
| Buffer 2: one repeat of requalification | | | | end of the previous stage + 1 | |
| Latest day to start shipping | — | | — | end of the previous stage + 1 | |
```

- **Order to fill it in**: first the days of every stage after the line stop; together they are the days stopped. Use that number to calculate the stock quantity, and from it the days to build stock. Last, work back from D0 to the start day. Then [check the stock by date](#stock-check).
- Days to build stock = stock quantity ÷ (good parts per day on the original line − daily demand), rounded up.
- If the customer gives you "the latest day the new line must ship", first work back to the line-stop day: D0 = latest shipping day − days stopped − 1.

## Filled-in example

The numbers are the same as in the [stock example](../../how-to/line-transfer.md) and are fictional: daily demand 7,000 parts; the original line makes 600 × 20 = 12,000 parts/day; the stop is 38 + 12 = 50 days; the stock is 392,000 parts. The line-stop day is June 30, 2027. The destination requires an inspection while the equipment is running.

| Stage | Days | Start | End | Relative to the line-stop day | Owner |
|---|---|---|---|---|---|
| Written reply on import conditions | 26 | Mar 1 | Mar 26 | | Purchasing + customs broker |
| Customer confirms: requalification items and days, stock quantity, line-stop day | 14 | Mar 27 | Apr 9 | | PM |
| **Build stock in advance** | 79 | **Apr 13** | Jun 30 | D−78 to D0 | Production |
| Inspection while running, certificate received | 21 | May 24 | Jun 13 | D−37 to D−17 | Purchasing + inspection body |
| Freeze the baseline: 4 weeks of data, plus backups, photos, sealing the golden samples | 30 | Jun 1 | Jun 30 | D−29 to D0 | Process |
| **Original line stops** | — | **Jun 30** | — | D0 | PM, signed by the customer |
| Take apart, pack | 4 | Jul 1 | Jul 4 | D+1 to D+4 | Equipment |
| Sea freight | 6 | Jul 5 | Jul 10 | D+5 to D+10 | Logistics |
| Customs clearance | 4 | Jul 11 | Jul 14 | D+11 to D+14 | Customs broker |
| Buffer 1: customs margin | 7 | Jul 15 | Jul 21 | D+15 to D+21 | PM |
| Restart, compare with the baseline | 10 | Jul 22 | Jul 31 | D+22 to D+31 | Equipment + process |
| Customer requalification | 7 | Aug 1 | Aug 7 | D+32 to D+38 | Quality + customer |
| Buffer 2: requalification repeat (fixes 5 + new run 7) | 12 | Aug 8 | Aug 19 | D+39 to D+50 | PM |
| **Latest day to start shipping** | — | **Aug 20** | — | D+51 | Written release by the customer |
| Ramp-up weeks 1 and 2 | 14 | Aug 20 | Sep 2 | D+51 to D+64 | Production |

```mermaid
gantt
  accTitle: Gantt chart of the line transfer
  accDescr: This draws the table above, and all the dates are in the table. Before the stop: build stock for 79 days, and in the same period inspect the equipment while running and freeze the baseline. The line is stopped for 50 days, in this order: take apart and pack, sea freight, customs, buffer 1, restart and compare, requalification, buffer 2. Then the new line ships and ramps up for 14 days
  dateFormat  YYYY-MM-DD
  axisFormat  %b %d
  title Line transfer schedule (fictional)
  section Before the stop
  Build stock, 79 days     :crit, b1, 2027-04-13, 79d
  Inspection while running :b2, 2027-05-24, 21d
  Freeze the baseline      :b3, 2027-06-01, 30d
  section Stopped 50 days
  Take apart, pack         :crit, c1, 2027-07-01, 4d
  Sea freight              :crit, c2, after c1, 6d
  Customs                  :crit, c3, after c2, 4d
  Buffer 1                 :c4, after c3, 7d
  Restart, compare         :crit, c5, after c4, 10d
  Requalification          :crit, c6, after c5, 7d
  Buffer 2                 :c7, after c6, 12d
  section New line ships
  Ramp-up                  :d1, after c7, 14d
```

### Is there enough stock? Check by date {#stock-check}

If both buffers are used up (the worst case in the plan), the stock changes like this:

| Date | What has happened | Stock at the end of the day |
|---|---|---|
| May 31 | 49 days of building stock, 5,000 extra per day | 245,000 |
| Jun 30 | 79 days of building stock, line stops | 395,000 |
| Aug 7 | 38 days stopped, 7,000 out per day | 129,000 |
| Aug 19 | 50 days stopped | 45,000 |
| Aug 26 | Ramp-up week 1, 1,000 short per day | **38,000** |

The lowest point leaves 38,000 parts = 35,000 extra from the safety factor (350,000 × 10%) + 3,000 from rounding up the days. If the line is still not released on August 19, you can wait 5 more days at most: 7,000 of the 45,000 parts must be kept for the ramp-up shortfall, and the other 38,000 cover a little over 5 days. This uses up the 35,000 parts kept for changes in demand and defects, so do not plan it as a normal buffer.

If requalification passes the first time, the line can ship from August 8, and 122,000 parts are left after ramp-up week 1. How this stock will be used up, and who pays for storage, must be agreed with the customer in writing before you start building it.

## How to use this table

1. **April 13 is the real deadline, not June 30.** If the import conditions, the requalification days or the stock quantity is still open, do not start building stock. When the days change, the quantity changes too.
2. **If building stock falls behind, postpone the line-stop day. Do not build less.** Check the count every week. For example, there should be 245,000 parts on May 31. If you are 10,000 short, stop the line 2 days later.
3. **When days of a buffer are used, tell the customer the same day.** If the equipment has not reached the factory by July 21, buffer 1 is gone. From then on, every day of delay eats into buffer 2.
4. **Put the inspection before the line stop, and leave time to fix problems.** The example leaves 17 days. Once the equipment is taken apart, an inspection while running is no longer possible. The certificate has a limited life and must still be valid when the goods reach the port.

## Before you put in your own numbers

- **Count holidays separately.** The example leaves them out. Each day the original line does not work costs 12,000 parts, so you must start 2.4 days earlier to make up for it. With 3 days off for the May holiday, for example, the start moves from April 13 to April 6, and the customer confirmation must move with it: it has to be settled by April 5. Add holidays at the new factory to the days for customs and restart.
- **Can the stock be kept that long?** Even with first in, first out, the last parts made before the stop will be stored for almost two months. Ask the customer for the longest storage time allowed, and check that the warehouse has room.
- **Not enough time to build the stock**: if the start day has already passed, go back to the step [two lines in parallel, or a hard switch](../../how-to/line-transfer.md#dual-or-cut) and discuss it again.
