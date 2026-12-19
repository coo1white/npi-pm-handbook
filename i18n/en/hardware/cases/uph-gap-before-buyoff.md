---
source: hardware/cases/uph-gap-before-buyoff.md
source_sha: a619eaa04f19
---

# A UPH gap one week before acceptance

> Tags: SAT · schedule control · customer communication · R2 R3

## Situation

At an overseas site, SAT (site acceptance test) was 7 days away. The contract required a UPH (units per hour) of 600. The measured UPH was stable at 540. The customer's PVT (Production Validation Test) build started on the third day after SAT. If SAT failed, the customer would have to add a manual line at short notice. The customer's production line manager spoke only English and wanted a progress update every afternoon.

## Decision

Options:

1. Say nothing for now and push hard to catch up. If we catch up, everyone is happy.
2. Tell the customer we disagree on how UPH is defined, and try to get acceptance based on the theoretical CT (cycle time).
3. **Tell the customer the same day: the gap, the causes and the catch-up plan. At the same time, push hard to catch up.**

We chose 3. The reasons: with option 1, if we did not catch up, the customer would have only 3 days to react. Option 2 would not hold up, because the contract already said "measured over 4 hours". It would only damage the relationship.

## What we did

1. We spent one day breaking down the 60 UPH gap:
    - Bottleneck station, dispensing: CT 6.4 s (target 6.0 s). About 35 UPH.
    - Waiting for material loading (operators did not refill material in time): about 15 UPH.
    - Minor stops (false sensor triggers): about 10 UPH.
2. That afternoon we reported in English:

    > *UPH is currently 540 against a target of 600. The gap breaks down into three parts: the dispensing station, material loading, and minor stops. Here's our plan for each. We expect to reach 600 by Thursday, two days before SAT. I'll update you every afternoon. If we're not at 580 by Wednesday, I'll let you know immediately so you have time to prepare a backup.*

3. Three workstreams in parallel:
    - Dispensing: optimized the dispensing path and the Z-axis lift height. CT went down to 5.9 s.
    - Loading: added a buffer slot for material, and worked out the material handlers' shift schedule with the customer's line manager.
    - Minor stops: adjusted the sensor position and filter time.
4. Every afternoon we sent an update in the same format: yesterday's UPH, what we did today, the plan for tomorrow, risks.

## Result

- Wednesday 585, Thursday 612. On Saturday, SAT measured 605 over 4 hours in a row. Passed.
- At the meeting after SAT, the customer's line manager mentioned that the daily updates let them prepare in advance. They were not taken by surprise.

## Lessons learned

- **What we did right**: we broke down the gap before trying to catch up. We gave the bad news the same day, with a plan and with "the latest point at which I will tell you to start your backup".
- **What we would do differently**: during our internal pre-acceptance, we should have loaded material the way the customer's site does. Waiting for material could not show up in our own factory.
- **Principle**: give the customer a "latest warning point" (*If we're not at X by Wednesday…*). That way you manage their risk too.
