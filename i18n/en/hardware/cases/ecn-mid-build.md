---
source: hardware/cases/ecn-mid-build.md
source_sha: 4a9dcd298775
description: "Case: 800 of 2,000 DVT units are started when the customer changes the drawing. When to switch, how many fixtures to change, and who pays."
---

# Halfway through a build, the customer changes the drawing

> Tags: DVT · engineering change (ECN) · switching revisions · cost

## Situation

A line that dispenses glue and bonds the top and bottom shells of an earbud charging case is running Customer A's DVT (design verification test) build: 2,000 units planned, Monday to Friday, 400 a day. At 18:00 on Tuesday, with 800 units started, the customer sends an ECN (Engineering Change Notice): the glue cracked in the drop test, and the bottom shell changes from Rev A to Rev B.

- The locating holes move outward by 0.6 mm, and the glue groove gets wider, from 1.0 mm to 1.4 mm
- The first batch of Rev B bottom shells, 600 pieces, arrives on Friday morning; the second batch takes two more weeks
- The customer wants to start reliability testing next Wednesday and needs at least 400 good Rev B units
- All other parts stay the same and fit both revisions

**The two revisions are not interchangeable.** The holes moved, so the locating blocks (they hold the shell in position) on all 20 pressure-holding fixtures (they press the shells together while the glue sets) must be changed. The groove changed, so the dispensing program and the AOI (automated optical inspection) program must change too. In the meeting the customer asks three things: do we go on with the old ones? Can we make it by Wednesday? The fixtures are yours, so you pay, right?

(The situation and the numbers are fictional. The factory is in China. One fixture cycle takes 20 minutes, so 20 fixtures make at most 60 units an hour, 8 hours a day.)

## Decision

**First, decide how to switch.** Possible approaches:

| Approach | Advantage | Drawback |
|---|---|---|
| 1. Stop now and wait until 2,000 units can be built with Rev B | Only one revision, the cleanest data | The first batch is only 600 pieces, so the build is delayed by more than two weeks. Reliability testing does not need 2,000 units either |
| 2. Finish the 2,000 units with Rev A as planned, and leave Rev B for the next build | The dates do not move | All the drop and bonding data is worthless. Rev B would first run on the line at PVT (production validation test), when [the design should no longer change](../explanation/npi-phases.md) |
| 3. From Friday, build A and B on the line at the same time | The highest output | The two look almost the same, so parts get mixed up easily, and the programs must be switched back and forth |
| 4. **Build Rev A only until there is enough, clear the line, then switch to Rev B** | The old units are still useful, and the new ones are ready by Wednesday | The total does not reach 2,000, and the build ends 2 working days late |

The team chooses 4. But the equipment maker cannot guess what "enough" means. That evening the PM (project manager) asks the customer to list the uses: battery and charging aging tests 300, radio and function tests 200, packaging trials 250, operator practice and equipment runs 250, **1,000 units in total**. No Rev A unit goes into drop or bonding tests. So 200 more units, and then stop. Compared with finishing all 2,000, that is 1,000 fewer units with a known problem. At RMB 120 per unit, the customer saves RMB 120,000.

**Second, decide how many fixtures to change.** A new set of locating blocks for one fixture costs RMB 600 at the normal price and arrives next Wednesday. Expedited, it costs RMB 1,200 and arrives on Thursday evening.

| What to compare | Expedite 10, the other 10 at the normal price | Expedite all 20 |
|---|---|---|
| Rev B capacity | 30 units/h, 240 a day | 60 units/h, 480 a day |
| Days to build 480 units | 2 days (next Monday and Tuesday) | 1 day (next Monday) |
| Extra cost of expediting | RMB 6,000 | RMB 12,000 |
| Fallback | 10 Rev A fixtures stay as they are, ready if the customer wants more Rev A | None; they would have to be changed back |

The team expedites 10. Expediting all 20 costs RMB 6,000 more and saves only 1 day of on-site staff (4 people × RMB 1,200 per person per day = RMB 4,800). Reliability testing still starts on Wednesday, so finishing a day earlier brings nothing.

**Last: the money is not settled. May we order already?** If the expedited blocks are not ordered on Tuesday evening, they will not arrive on Thursday. The customer's formal purchase order takes a week. Waiting for it means missing the date for sure. Paying first means we may never get the money back. The PM chooses a way in between: ask the customer to reply by email that evening and **authorize only the expedited blocks for now, up to RMB 12,000**, with a quote for the rest within two days. The PM also informs our own sales manager. Without that email, nothing is ordered.

## What we did

1. **Tuesday evening: contain first.** Count the Rev A bottom shells, 2,000 in total:

    | Where | Pieces | What to do |
    |---|---|---|
    | Finished units | 680 | Label "Rev A"; use only for the four purposes above |
    | Work in process (bonded, not yet through AOI) | 120 | Finish them early on Wednesday with the old program, before touching the program |
    | Not started, still needed | 200 | Start them all on Wednesday morning |
    | Not started, no longer needed | 1,000 | Put on hold in stock; wait for the customer's written instruction |
    | **Total** | **2,000** | |

2. **Wednesday morning: finish Rev A** at 1,000 units and clear the line. 10 fixtures are taken off to wait for the new blocks. The other 10 are sealed together with the old program.
3. **Wednesday afternoon to Thursday: prepare off the line.** With 5 prototype shells from the customer (not counted in the build), program the dispensing path and change the AOI template.
4. **Add mistake-proofing so that the wrong part does not fit.** Nobody can tell the two shells apart by eye, so labels are not enough. The pins on the new blocks moved 0.6 mm with the holes. Rev A does not sit flat on them, and the in-position sensor raises an alarm. Five Rev A pieces are tried in the new fixture: 5 alarms. Five the other way round: 5 alarms again. The serial numbers are separate too, A-0001 to A-1000, and B from B-0001. The scanner selects the program automatically.
5. **Friday: small-batch verification.** First take 5 shells and measure the hole positions and the groove width. They go on the line only if they match the Rev B drawing. The first 600 Rev B shells are split like this: trial run 30, known defective parts 40, regular build 480, spare 50.
    - In the 30-unit trial run, AOI judges 8 NG (no good). When people re-check them, only 1 is really off position; **7 are false rejects**. The cause: the AOI template was changed, but **nobody changed the inspection area**. Part of the wider glue edge was cut off, and AOI took it for missing glue. After the fix, the same 30 are tested again, and only that 1 is NG.
    - 20 known defective parts with broken beads and 20 with offset are all caught. But 20 parts with 0 missed only means an escape rate ≤ 14% at 95% confidence (for the method, see [how to verify escapes](../reference/metrics.md#escape-zero)). So both sides agree: after AOI, **people also inspect all 480 units**, and before PVT the number of parts goes up to 59 for each defect.
6. **Next Monday and Tuesday: build 480 units**, 240 a day. The other 10 sets of locating blocks arrive on Wednesday and are fitted once Rev B runs stably. Every evening the customer gets one table, with input, yield and destination listed separately for A and B.

## Result

- 480 Rev B units: AOI judges 17 NG. On re-check, 12 are really defective and 5 are false rejects. People inspect the other 463 and find nothing missed. Good units: 463 + 5 = **468** (97.5%), more than the 400 needed.
- Reliability testing starts on time that Wednesday, and this time the glue does not crack in the drop test.
- The build ends 2 working days later than planned, with 1,000 + 480 = 1,480 units in total. The customer had agreed to that on Tuesday evening.
- Cost:

    | Item | Calculation | Amount (RMB) | Who pays |
    |---|---|---|---|
    | Expedited locating blocks | 10 × 1,200 | 12,000 | Customer |
    | Normal locating blocks | 10 × 600 | 6,000 | Customer |
    | Program changes and verification | 6 person-days × 1,500 | 9,000 | Customer |
    | 2 extra days on site | 4 people × 2 days × 1,200 | 9,600 | **Us** |
    | **Total** | | **36,600** | Customer 27,000, us 9,600 |

    The customer pays the first three because of the drawing: the equipment was built to the Rev A drawing signed at the DR (design review), and any later change to the drawing [goes through change control](../../core/how-to/change-control.md). Who owns the fixtures and who changed the design are two different things. The 1,000 Rev A shells that are not needed (RMB 6 each, RMB 6,000) are the customer's material and the customer's cost. They are not in the table.

## Lessons learned

- **Done right**: we asked what the old units were still good for before we set the switch point. We asked for authorization of only the most urgent item, with an upper limit, so it could be approved the same evening.
- **What we would do differently**: the document list only said "AOI program", and that hid the inspection area. It should be split into template, inspection area, upper and lower limits, and known defective samples, each with its own checkbox.
- **What we missed**: we raised the RMB 9,600 for the extra days on Friday. The customer refused, because nobody had said so on Tuesday. Report the full impact of a change at once: fixtures, programs, verification, **and how many days people must stay longer**. If you do not have the amount yet, write "this item exists, amount to follow". Because this money never came in, the budget must not be raised either. Let the overspend show (see [Do cost analysis and cost-down](../how-to/cost-down.md)).
- **Principle**: when an ECN arrives, first ask what the old parts are still good for. The answer decides the switch point. When two revisions are not interchangeable, making the wrong one impossible to load is safer than putting on labels.

When the two revisions are interchangeable and you switch during mass production while using up the old ones, it works differently. See the [example in the materials and change management quick reference](../reference/materials-and-changes.md#ecn-example).

## Next step

On the day the new drawing arrives, count where the old parts are and how many, and ask the customer what the old parts can still be used for. Write the impact into the [change request template](../../core/reference/templates/change-request.md) and report all of it in one go.
