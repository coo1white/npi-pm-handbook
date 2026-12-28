---
source: hardware/cases/uph-gap-before-buyoff.md
source_sha: 45103ae7aabf
---

# A UPH gap one week before acceptance

> Tags: SAT · schedule control · customer communication · R2 R3 ([what the R numbers mean](index.md))

## Situation

At an overseas site, SAT (site acceptance test) was 7 days away. The contract required a measured UPH (units per hour) of at least 600 over 4 consecutive hours. The line was stable at 540. At the bottleneck station, dispensing, the CT (cycle time) was 5.9 s. The customer's PVT (Production Validation Test) build started on the third day after SAT. If SAT failed, the customer would have to add a manual line at short notice. The customer's production line manager spoke only English and wanted a progress update every afternoon.

(The situation and the numbers are rewritten or fictional.)

## Decision

Options:

1. Say nothing for now and push hard to catch up. If we catch up, everyone is happy.
2. Tell the customer we disagree on how UPH is defined, and try to get acceptance based on the theoretical CT.
3. **Tell the customer the same day: the gap, the causes and the catch-up plan. At the same time, push hard to catch up.**

We chose 3. The reasons: with option 1, if we did not catch up, the customer would have only 3 days to react. Option 2 looked tempting: at a CT of 5.9 s the theoretical UPH is 610, which just "meets the target". But the contract already said "measured over 4 hours", so the argument would not hold up. It would only damage the relationship. Option 3 has a price too: the customer watches us more closely, and if we do catch up, they worried for nothing. But they get time to prepare a manual line.

## What we did

1. We spent the day breaking down the 60 UPH gap. You cannot simply add and subtract UPH figures, so we first converted them to **average time per part**: 540 UPH = 6.67 s per part, 600 UPH = 6.00 s per part. We had to save about 0.67 s on each part.

    | Time per part | Now | Target | To save | Roughly in UPH |
    |---|---|---|---|---|
    | Bottleneck station, dispensing: CT | 5.90 s | 5.50 s | 0.40 s | 35 |
    | Waiting for material loading (operators did not refill material in time) | 0.46 s | 0.29 s | 0.17 s | 15 |
    | Minor stops (false sensor triggers) | 0.31 s | 0.20 s | 0.11 s | 10 |
    | Total | 6.67 s | 5.99 s | 0.68 s | 60 |

    Waiting or stop time per part = seconds lost in the period ÷ parts produced in the period. The last column splits the 60 UPH in proportion to "To save".

2. The same afternoon we reported in English:

    > *UPH is currently 540 against a target of 600. The gap breaks down into three parts: the dispensing station, material loading, and minor stops. Here's our plan for each. We expect to reach 600 by Thursday, two days before SAT. I'll update you every afternoon. If we're not at 580 by Wednesday, I'll let you know immediately so you have time to prepare a backup.*

3. Three workstreams in parallel:
    - Dispensing: optimized the dispensing path and the Z-axis lift height. CT went down from 5.9 s to 5.5 s (theoretical UPH about 655).
    - Loading: added a buffer slot for material, and worked out the material handlers' shift schedule with the customer's production line manager.
    - Minor stops: adjusted the sensor position and filter time.
4. Every afternoon we sent an update in the same format: yesterday's UPH, what we did today, the plan for tomorrow, risks.

## Result

- Wednesday 585, Thursday 612. On Saturday, the line measured 605 over 4 consecutive hours at SAT and passed. 605 UPH means 5.95 s per part: a CT of 5.5 s plus about 0.45 s of waiting and minor stops.
- At the meeting after SAT, the customer's production line manager mentioned that the daily updates let them prepare in advance. They were not taken by surprise.

## Lessons learned

- **What we did right**: we broke down the gap before trying to catch up. We gave the bad news the same day, with a plan and with "the latest point at which I will tell you to start your backup".
- **What we would do differently**: during our internal pre-acceptance, we should have loaded material the way the customer's site does. The way we loaded material in our own factory, the waiting never showed up.
- **Principle**: give the customer a "latest warning point" (*If we're not at X by Wednesday…*). That way you manage their risk too.
