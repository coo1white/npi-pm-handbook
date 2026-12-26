---
source: core/how-to/build-schedule.md
source_sha: bf439c08d82b
---

# Build a project schedule

**Result**: a schedule that the customer can understand, that the team can keep to, and that shows the impact of a delay right away.

## Steps

1. **Write down the customer's fixed dates first.** Assume that the customer's build dates (when a trial batch is made) and mass-production date cannot move. From there, list the steps in reverse order: mass production, trial run, SAT (site acceptance test), shipping, FAT (factory acceptance test), debug, assembly, all materials in, purchase orders placed, DR (design review).
2. **Build the WBS (Work Breakdown Structure).** Break the work down by phase → station → task, until each task is something "one person can finish within one week, and you can tell whether it is done".
3. **Estimate durations, then plan forward once and backward once to find the critical path.** Give each task one owner. The owner or the supplier estimates how long it takes, not the PM (project manager). Mark the tasks that must come before each task. Planning forward from the start date gives the **earliest** day each task can start. Planning backward from the fixed date gives the **latest** day it must start. Latest minus earliest is the float (also called slack). The chain with the least float (usually 0) that runs from start to end is the critical path. **The PM puts most of their attention on this chain.** For equipment projects it is often: long-lead parts (parts with a long delivery time) → assembly → debug → FAT. But work it out for every project; see the example below. If the forward plan ends later than the fixed date (negative float), the schedule does not work: shorten it first, or talk to the customer.
4. **Add buffer.** Estimate each duration as the number of days the task normally takes. Do not spread spare time across every task. To see how much you can add, first plan forward with no buffer: the days left before the fixed date are the most you have. Put them in and calculate again. Buffer goes in two kinds of places only:
    - **At the end of the critical path**, right before a date you have promised to the customer, to protect that date.
    - **Where a side chain joins the critical path** (a feeding buffer), so that a late side chain does not hold up the main chain.
5. **Set milestones.** Report only milestones to the customer (6–10 of them, such as DR, long-lead parts ordered, all materials in, FAT, shipment, SAT, trial run start, mass production). Inside the team, track individual tasks.
6. **Set a baseline.** First ask every owner to confirm their tasks and dates, then send the schedule to the customer. After the customer confirms the schedule, save a version as the baseline. After that, compare the actuals against the baseline every week.
7. **Update every week**: put what was actually finished, the forecast finish and the buffer days left in the schedule. The schedule has no column for the reason for a gap and the catch-up actions, so write those in the [weekly report](../reference/templates/weekly-report.md).

!!! note "Why not spread the buffer, and how much to add"
    Buffer that is spread out gets used up. People feel they still have time and start only at the end (student syndrome). Work grows to fill the days you give it (Parkinson's law).

    The standard method in CCPM (critical chain project management) puts one project buffer at the end of the project and feeding buffers where side chains join. In equipment projects, FAT and SAT are both dates promised to the customer, so the project buffer is often split between the two (a rule of thumb). For the size, start with half the length of the chain; researchers think this may be far too much[^1]. If the fixed dates leave no room for that, add as much as fits, and write "thin buffer" in the risk register.

## Two levels of schedule

| Level | Who reads it | Detail | Tool |
|---|---|---|---|
| Master schedule | Customer, management | Milestones + phases, by week | One-page Gantt chart |
| Working schedule | Team | Tasks, by day | Gantt chart / task board |

## Example: the first Falcon line

The fixed dates come from the [project background in the tutorial](../../hardware/tutorial/index.md): DR in week 3, FAT in week 10, shipment in week 11, SAT in week 14, mass production in week 16. Each means "done by Friday of that week". The servo motors were planned with a 4-week lead time and are ordered in the first week after the DR. The other durations and the start date are illustrative.

**First, calculate up to FAT.** The unit is working days, so the end of week 10 = day 50.

| Task | Comes after | Duration | Earliest start | Earliest finish | Latest start | Latest finish | Float |
|---|---|---|---|---|---|---|---|
| A Concept and DR | — | 15 | 0 | 15 | 0 | 15 | **0** |
| B Long-lead parts (servos, cameras) | A | 20 | 15 | 35 | 15 | 35 | **0** |
| C Machined parts, standard parts | A | 10 | 15 | 25 | 20 | 30 | 5 |
| D Station pre-assembly, programming | C | 5 | 25 | 30 | 30 | 35 | 5 |
| E Final assembly | B, D | 5 | 35 | 40 | 35 | 40 | **0** |
| F Integration debug, internal pre-acceptance | E | 5 | 40 | 45 | 40 | 45 | **0** |
| G Buffer | F | 3 | 45 | 48 | 45 | 48 | **0** |
| H FAT | G | 2 | 48 | 50 | 48 | 50 | **0** |

- **Plan forward to fill in the left side**: earliest start = the latest "earliest finish" of all the tasks before it. E has to wait for both B (35) and D (30), so it is 35.
- **Plan backward to fill in the right side**: go back from day 50. Latest finish = the earliest "latest start" of all the tasks after it. After A come B (15) and C (20), so take 15.
- **Turn the numbers into dates**: in Excel, a task's start date is `=WORKDAY(project start, earliest start)` and its finish date is `=WORKDAY(project start, earliest finish-1)`. The project start must be a working day. The third argument can be a list of holidays. For the whole sheet and its formulas, see the [project schedule template](../reference/templates/schedule.md).
- **Read the result**: the critical path is A → B → E → F → G → H. C and D are the side chain. They **share** 5 days of float; they do not have 5 days each. These 5 days do the job of a feeding buffer. If the side chain is more than 5 days late in total, it becomes the critical path.

This table has the detail of a master schedule, so one row can be longer than a week. In the working schedule, split tasks like A and C into pieces of one week or less. B is waiting time and cannot be split, so track these points instead: order placed, delivery date confirmed by the supplier, shipped, arrived.

**Then go on to the next fixed dates**: start from the FAT finish date and calculate up to SAT in the same way, then from SAT up to mass production. Look at the buffer of each section on its own. In this example, the trial run takes all 10 days between SAT and mass production, so there is no buffer there. Write that in the risk register.

**Then draw it.** The Gantt chart in a spreadsheet tool or in project software is fine. After FAT there is only one chain, so every item is on the critical path (red). Milestones count as the end of Friday, so the diamonds in the chart fall on the following Monday.

```mermaid
gantt
  accTitle: Gantt chart of the first Falcon line
  accDescr: Work starts on May 11, 2026. Durations are in working days. The critical path (red bars) runs in this order: concept and DR 15 days, long-lead parts 20, final assembly 5, integration debug and pre-acceptance 5, buffer 3, FAT 2, packing and shipment 5, transport, installation and site debug 10, buffer 3, SAT 2, trial run 10. Two side tasks run at the same time as the long-lead parts: machined and standard parts 10 days, then pre-assembly and programming 5 days. Last comes ramp-up to full output, 30 days. Milestones: DR sign-off in week 3, FAT sign-off in week 10, SAT sign-off in week 14, mass production in week 16
  dateFormat  YYYY-MM-DD
  axisFormat  %b %d
  excludes    weekends
  title First Falcon line (illustrative, only weekends excluded, not public holidays)
  section Concept
  Concept and DR              :crit, a, 2026-05-11, 15d
  DR sign-off (week 3)        :milestone, crit, m1, after a, 0d
  section Build
  Long-lead parts             :crit, b, after a, 20d
  Machined and standard parts :c, after a, 10d
  Pre-assembly, programming   :d, after c, 5d
  Final assembly              :crit, e, after b d, 5d
  Integration debug, pre-acceptance :crit, f, after e, 5d
  Buffer (before FAT)         :crit, g, after f, 3d
  FAT                         :crit, h, after g, 2d
  FAT sign-off (week 10)      :milestone, crit, m2, after h, 0d
  section Site
  Packing and shipment (week 11) :crit, i, after h, 5d
  Transport, installation, site debug :crit, j, after i, 10d
  Buffer (before SAT)         :crit, k, after j, 3d
  SAT                         :crit, l, after k, 2d
  SAT sign-off (week 14)      :milestone, crit, m3, after l, 0d
  Trial run                   :crit, n, after l, 10d
  Mass production (week 16)   :milestone, crit, m4, after n, 0d
  Ramp-up to full output      :o, after n, 30d
```

## Plan long holidays separately

China and Vietnam both celebrate the Lunar New Year, so suppliers in China and a site in Vietnam stop at almost the same time.

- **Official days off**: in China, 4 days for Spring Festival, usually 8 or more days in a row, because some nearby weekend days become working days in exchange. In Vietnam, 5 days for Tết, and companies can choose how to arrange them[^2]. In 2027, China is off February 5–13, and civil servants in Vietnam are off February 4–10[^3].
- **The real impact is longer than the official holiday**: many factories start winding down one to two weeks before it, and some suppliers stop taking new orders[^4]. So ask every supplier, freight forwarder and customs broker for four dates: last day to accept orders, last day to ship, first day back at work, and the day they are back to normal capacity.
- **Do the math**: if the Falcon line started on 2027-01-04, the long-lead parts would fall between January 25 and February 19. Spring Festival in China takes 6 weekdays out of that. Two Sundays are make-up working days (January 31 and February 14), so the net loss is 4 days, and the 3-day buffer before FAT is not enough. If suppliers do not work the make-up days, or stop early, the loss is even bigger. Either pre-order before the DR, or change the date.

## What to do when you are late

1. First check whether the task is on the critical path. If not, use the float to absorb the delay. If it is later than the float allows, treat it as a critical-path delay.
2. If it is on the critical path, first check whether the buffer is enough. If not, choose from the three ways to catch up below. After you shorten the schedule, calculate it again: the critical path may have changed.

    | Way | How | Main cost |
    |---|---|---|
    | **Add resources**, called crashing | More people, overtime, paying to expedite | Money. People who join late do not know the work yet, so count the time to train them |
    | **Work in parallel**, called fast tracking | Overlap work that normally comes one after the other, such as assembly and debug, or debug some stations first | Rework, and **usually the biggest quality risk**[^5]. Example: PVT (production validation test) starts before the DVT (design verification test) reliability results are in. If the test fails, everything built since then may have to be scrapped |
    | **Reduce scope** | Add non-critical features later | You deliver less, and the customer must agree |

3. If you cannot catch up: tell the customer **as early as possible**, together with the new date, the reason and your catch-up actions. The later you give bad news, the more it costs.

**Example from the Falcon line**: the lead time of the servo motors went from 4 weeks to 6 weeks. That is 10 working days late, right on the critical path. The buffer is only 3 days, so without catching up, FAT would be 7 working days late: July 28 instead of July 17. In the [project review](../../hardware/tutorial/07-closeout.md), the actual result was FAT 1 week (5 working days) late, on July 24, and SAT on time. So the team won back 2 days before FAT, and absorbed another 5 days after shipment (the 3-day buffer before SAT + 2 days from debugging in parallel on site). To win back 2 days, the supplier can speed up delivery and ship in batches. For the motors still missing, the team debugs with substitutes that have the same interface, then installs the real motors when they arrive and tests again. (This split and these methods are illustrative.)

## When the customer chases progress, or asks to expedite or finish earlier {#when-the-customer-asks-for-an-earlier-date}

If the customer only asks how it is going, answer from the latest schedule: what is done, when it will finish, and whether it will be late. If it will be late, see the section above.

If the customer wants an earlier date, for example: "Can mass production start 2 weeks earlier?" It works like catching up after a delay: calculate first, then answer.

1. **On the spot, only say when you will answer.** Do not say yes, and do not say no: *Let me check what we can move. I'll come back to you with options by noon on Wednesday, your time.*
2. **Look at which parts of the critical path can get shorter.** Can the long-lead parts be expedited or come in batches? Is there enough capacity, or can you add shifts ([how to work it out](../../hardware/how-to/plan-production.md))? Which validations can you not skip? If you shorten only work that is not on the critical path, the date does not move.
3. **Give two or three options, and recommend one.** For each, write the date, the extra cost and the extra risk, and let the customer choose. Before you send any cost, show it to the person on your side who has the authority to quote:

    | Option (illustrative numbers) | Date | Extra cost | Extra risk |
    |---|---|---|---|
    | A Keep the original plan | No change | 0 | Nothing new |
    | **B Expedite the parts, add one shift for debugging (recommended)** | 1 week earlier | About RMB 40,000 | The buffer is used up; one more day of delay moves the date |
    | C Split the build, and make the first 500 units early | The first batch starts 2 weeks earlier; the rest does not change | About RMB 20,000 | This is fast tracking: you build before the reliability results are in. **Ship only after the test passes.** If it fails, these 500 units may have to be scrapped; write down in advance who pays |

4. **Change the plan only after a person with the authority on the customer's side has chosen in writing, and a person with the authority on your side has approved it.** Then save a new baseline. See [Manage a change](change-control.md).

Two common mistakes. One is to say yes before you calculate: even if every department signs a promise to work overtime, you still break your word if it cannot be done. The other is to say no before you calculate, when expediting or splitting the build might have solved it.

## Check yourself

1. What does planning forward give you, and what does planning backward give you? How do you calculate float? What does a negative float mean?
2. Someone adds 2 extra days to every task "to be safe". Why is that a bad idea? Where should the buffer go?
3. In the example above, the machined parts are 4 days late, and station pre-assembly is then another 3 days late. How many days late is final assembly? Is FAT late?
4. A task on the critical path is 8 days late, and the buffer before the promised date is only 3 days. What are the three kinds of catch-up actions, and what does each one cost? Which kind is "start PVT before the DVT reliability test is finished"? If you cannot catch up, how do you tell the customer?
5. The customer wants mass production 2 weeks earlier, and you have not calculated anything yet. What do you say on the spot? What do you give them afterward?

??? note "Answers"
    1. Forward gives the earliest day a task can start. Backward gives the latest day it must start. Latest minus earliest is the float. A negative float means the plan misses the fixed date: shorten it, or talk to the customer.
    2. Spread-out margin gets used up, because people wait until the last moment to start. Keep it together: before the dates you promised the customer, and where a side chain joins the critical path.
    3. Final assembly is 2 days late: the two delays add up to 7 days, and they share only 5 days of float. FAT is not late: there are 3 days of buffer before it. This uses 2 of them, and 1 is left.
    4. Add resources: costs money. Work in parallel: risk of rework, usually the biggest quality risk. Cut scope: you deliver less, and the customer must agree. Starting PVT early is working in parallel. If you cannot catch up, say so early, with the new date, the reason and your actions.
    5. Give only the time of your answer, not yes or no. Check the critical path. Then give two or three options with date, extra cost and extra risk, and recommend one. The customer chooses.

## Next step

Write down the one date the customer has fixed. Count back from it, and write the latest start day of each step.

- Let a ready-made sheet do the math: [project schedule template](../reference/templates/schedule.md)

[^1]: Herroelen and Leus, [On the merits and pitfalls of critical chain scheduling](https://www.pmi.org/learning/library/merits-pitfalls-critical-chain-scheduling-1102) (PMI, 2000).
[^2]: China: [national rules on public holidays, 2024 revision](https://www.news.cn/politics/20241112/53da215f46c546a480f0a01d339dafa2/c.html) (in Chinese), in force since 2025-01-01; for the number of days in a row, see the [official Q&A](https://www.gov.cn/zhengce/202411/content_6986415.htm) (in Chinese). Vietnam: Article 112 of the 2019 Labor Code; for the three ways a company can arrange the days, see this [report on the Ministry of Home Affairs notice](https://cafef.vn/bo-noi-vu-thong-bao-lich-nghi-tet-nguyen-dan-dinh-mui-2027-188261010092338947.chn) (in Vietnamese).
[^3]: China: [State Council General Office holiday schedule for 2027](https://www.gov.cn/zhengce/zhengceku/202611/content_7085102.htm) (in Chinese). Vietnam: the same report as in the previous note. Check again every year.
[^4]: Statement from an industry article, not statistics: [How Lunar New Year Disrupts Electronics Manufacturing](https://resources.altium.com/p/how-lunar-new-year-disrupts-electronics-manufacturing-and-pcb-supply-chains).
[^5]: Crashing costs more money; fast tracking adds risk and rework: University of Waterloo, IST Project Management Office, [Schedule compression](https://uwaterloo.ca/ist-project-management-office/methodology/project-management/planning/project-schedule/schedule-compression). "Usually the biggest quality risk" and the reliability-test example are this handbook's own reasoning, from [How to set up stage gates](../explanation/stage-gates.md). They are not in the source.
