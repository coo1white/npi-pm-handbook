---
source: core/how-to/build-schedule.md
source_sha: 1374c189bf0b
---

# Build a project schedule

**Result**: a schedule the customer can understand, the team can follow, and that shows the impact of a delay right away.

## Steps

1. **Plan backward from the customer's fixed dates.** The customer's build dates and mass-production date cannot move. Plan backward from there: mass production ← SAT (site acceptance test) ← shipping ← FAT (factory acceptance test) ← debug ← assembly ← all materials in ← purchase orders placed ← DR (design review).
2. **Break down the WBS (Work Breakdown Structure).** Break the work down by phase → station → task, until each task is something "one person can finish within one week, and you can tell whether it is done".
3. **Estimate durations and find the critical path.** Mark the tasks that must come before each task. The longest chain is the critical path. **The PM (project manager) puts 80% of their attention on the critical path.** For equipment projects, the critical path is usually: long-lead parts → assembly → debug → FAT.
4. **Add buffer.** Put the buffer together at the end of the critical path (before FAT, before shipping). Do not quietly add a little to every task, or it will get used up (student syndrome: people start work only when the deadline is close).
5. **Set milestones.** Report only milestones to the customer (6–10 of them). Use task level inside the team.
6. **Set a baseline.** After the customer confirms the schedule, save a version as the baseline. After that, compare the actuals against the baseline every week.
7. **Update every week**: what was actually finished, the forecast finish, the reason for any gap, and the catch-up actions.

## Two levels of schedule

| Level | Who reads it | Detail | Tool |
|---|---|---|---|
| Master schedule | Customer, management | Milestones + phases, by week | One-page Gantt chart |
| Working schedule | Team | Tasks, by day | Gantt chart / task board |

## What to do when you are late

1. First check whether the task is on the critical path. If not, use the float (spare time) to absorb it. An internal adjustment is enough.
2. If it is on the critical path, look at ways to catch up: **add resources** (more people, overtime), **work in parallel** (overlap assembly and debug, debug some stations first), **reduce scope** (add non-critical features later; the customer must agree).
3. If you cannot catch up: tell the customer **as early as possible**, together with the new date, the reason and your catch-up actions. The later you give bad news, the more it costs.

```mermaid
gantt
  dateFormat  YYYY-MM-DD
  title Falcon line master schedule (example only)
  section Concept
  Concept and DR       :a1, 2026-01-05, 3w
  section Build
  Long-lead parts      :crit, a2, after a1, 6w
  Assembly             :a3, after a1, 5w
  Debug                :crit, a4, after a2, 3w
  FAT                  :milestone, crit, after a4, 0d
  section Site
  Shipping and setup   :a5, after a4, 2w
  SAT                  :milestone, after a5, 0d
  Trial run and ramp-up :a6, after a5, 6w
```

## Check yourself

1. What is a typical critical path for an equipment project?
2. Where should the buffer go? Why not spread it across every task?
3. When the critical path is late, what are the three kinds of catch-up actions?
