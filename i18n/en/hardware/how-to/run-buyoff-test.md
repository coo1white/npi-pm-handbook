---
source: hardware/how-to/run-buyoff-test.md
source_sha: 4b3c7a44d993
description: "How to run the 4-hour FAT/SAT acceptance test without an argument: six rules to sign first, what to record, how to calculate UPH and yield, and disputes."
---

# Run the 4-hour acceptance test

The part of FAT and SAT (factory and site acceptance tests) that can easily end in an argument: run with material for 4 hours without a break, and see whether the UPH (units per hour) is high enough.

**Result**: raw records signed by both sides, and one number that comes out the same whoever calculates it.

**The 4 hours come from the contract of the Falcon line, a fictional project. They are not a public standard.** We found no common run time. For example, one FAT guide for packaging machines recommends dry cycling (running without product) for at least 24 hours, and stating separately how many packages to run and how fast[^dry]. Follow your own contract.

The thing to prevent is that **nobody wrote the rules down first**. For the same run, different rules can give a good-part UPH of 572 or 648 (see the [worked example](#four-hour-example) below). For what else to check in the whole acceptance, see the [FAT/SAT acceptance checklist](../reference/checklists/buyoff.md). Write the results into the [acceptance report](../reference/templates/buyoff-report.md).

## 1. Before the run: sign six rules {#before}

It is best to put them into the acceptance procedure at kickoff. At the latest, sign them the day before the run. The right column shows what the Falcon line (the fictional project in the [tutorial](../tutorial/index.md)) wrote. Change it to fit your line.

| What to agree on | What happens if you don't | How the Falcon line wrote it |
|---|---|---|
| **When the clock starts and stops** | One side counts from pressing start, the other from the first part out | First fill the line with parts. Both sides agree out loud on the moment the clock starts, and the counter at the outlet is set to zero. Counting stops after a full 4 h |
| **Do stops count?** | After the run, you argue about whose fault each stop was | All stops are inside the 4 h and are not taken out. Only for causes on the customer's side (the plant loses power or air, no material at the line) does the clock pause, and the time is added at the end. If the pauses add up to more than 30 min, run again |
| **Whose problem is waiting for material?** | "You didn't refill." "Your hopper is too small." | Material is at the line but refilled late: counts in the 4 h. The warehouse did not bring it to the line: customer's side |
| **Bad incoming parts** | For yield, one side wants to take them all out | Both sides judge on the spot, label the parts and keep them. For FPY (first pass yield), take them out of the parts put in. For UPH, do not add parts to make up for them, and do not add time |
| **May anyone touch the machine during the run?** | An engineer tunes parameters the whole time, and the result is not the mass-production state | Only actions that are in the SOP (standard operating procedure): refill, change glue, clear jams. If you change a parameter, a program or a part that is not a wear part, start again from zero |
| **What if it fails?** | Run again on the spot, and again, until it passes | First write down the cause and the action, then agree on a new time. No more than 2 repeats. After that, the contract's clause for missed targets applies |

Agree on two smaller points too. How short is a **minor stop**? (On the Falcon line: under 60 s each. OEE.com describes it as a stop well under 5 minutes that needs no maintenance staff, and you set the limit yourself[^small].) And who loads the parts? **At SAT, the customer's own line operators must load.** At FAT there are none, so use people who did not take part in the debugging. If the equipment maker's engineers load, the number is likely to drop in mass production.

!!! tip "Run it yourself first"
    A few days before the official run, do a full 4 hours yourself, with the same rules and the same way of loading. Then there is still time to fix what you find. See the case [A UPH gap one week before acceptance](../cases/uph-gap-before-buyoff.md): waiting at loading did not show up in the factory. It was found only on site, where it made up about 15 of the 60 UPH that were missing.

## 2. During the run: record, don't argue

1. **30 minutes before the start**: check the software versions and the parameter table, the material batch numbers and the counter. Set watches and the machine clock to the same time.
2. **One recorder from each side**, standing together and filling in the same sheet. For each stop, write four things: start, end, what you see, and whether it counts in the 4 h under the rules.
3. **Sign on the spot**: both sides sign after each stop. If you cannot agree whose stop it is, write "open" with both views, and keep running. Do not stop to argue.
4. **Compare numbers every hour**: check the total of good parts against 600, 1,200, 1,800 and 2,400. If you are behind, you know by how much.
5. **Sort the NG (no good) parts on the spot**: three boxes, for equipment, incoming material and false rejects. Number them and keep them. Do not throw them away or put them back on the line.
6. **Safety comes first**: if anyone is in danger, anybody may press the emergency stop. Record this stop like the others. Decide afterward whether to run again.
7. **When the 4 hours are over, sign the totals before anyone calculates**: both recorders read the counter together, count the parts in the three boxes, and write the total output, the good parts and each type of NG on the same sheet. Both sides sign it on the spot. These numbers decide whether the test passes.

## 3. After the run: the 4 hours of Falcon line 2 {#four-hour-example}

The SAT run starts at 10:00. At 12:06 the plant's main air supply loses pressure. The air is back after 9 minutes, and the machine needs 3 more minutes to restart production. For now, the clock is paused for these 12 minutes as a cause on the customer's side, so the full 4 hours end at 14:12. (The numbers are fictional.)

**Stop record** (the glue was changed only once in these 4 hours; for your own line, work out the number of changes from the size of the glue syringe)

| Start | Duration | What you see | Counts in the 4 h? |
|---|---|---|---|
| 10:21 | 70 s | Waiting at loading, refilled late | Yes |
| 10:48 | 95 s | Screw jam in the vibratory bowl | Yes |
| 11:02 | 65 s | Waiting at loading | Yes |
| 11:36 | 180 s | Glue change | Yes |
| 11:47 | 80 s | Waiting at loading | Yes |
| 12:06 | 720 s | Plant air supply lost for 540 s, then 180 s to restart production | **No**, customer's side, time added. 180 s of it is disputed; see [section 4](#dispute) |
| 12:41 | 75 s | Waiting at loading | Yes |
| 13:09 | 130 s | Screw jam in the vibratory bowl | Yes |
| 13:25 | 60 s | Waiting at loading | Yes |
| 13:52 | 90 s | Waiting at loading | Yes |
| Whole run | 190 s | False sensor trigger, 9 times, each under 60 s | Yes |

**Count**: total output 2,430 parts; 2,404 good the first time; 26 NG (9 false rejects by AOI (automated optical inspection), 7 broken glue beads, 4 glue overflow, 6 with burrs in the screw holes of the incoming parts).

### Step 1: check the time first

- Stops inside the 4 h: waiting at loading 440 + jams 225 + glue change 180 + false triggers 190 = 1,035 s
- Running time: dispensing CT (cycle time) 5.5 s × 2,430 parts = 13,365 s
- Together 14,400 s, exactly 4 hours. Nothing is missing from the record

A real run rarely matches to the second. If the gap is large, either a stop was not recorded or the CT is not what you think. Find out before you go on.

### Step 2: calculate UPH and yield

| Metric | Calculation | Result | Target | Judgment |
|---|---|---|---|---|
| Good-part UPH | 2,404 ÷ 4 | **601** | ≥ 600 | Pass |
| FPY | 2,404 ÷ (2,430 − 6) | **99.2%** | ≥ 99.0% | Pass |

Both pass only just. There are only 4 more good parts than 2,400. Another half minute of stops would have been a fail. If the 6 bad incoming parts were not taken out, FPY would be 98.9%, also a fail. State clearly in the report that the margin is small, and put waiting at loading and the jams on the open-issue list.

**How much the rules change the result**:

| How you calculate | Good-part UPH | What is wrong with it |
|---|---|---|
| Take out all stops: 2,404 ÷ (13,365 ÷ 3,600) | 648 | This is the speed when the machine never stops. You will not get it in mass production |
| Take out waiting at loading: 2,404 ÷ (13,960 ÷ 3,600) | 620 | The material was at the line, so under the rules it counts |
| **By the signed rules: 2,404 ÷ 4** | **601** | — |
| Count the plant's air loss too: 2,404 ÷ 4.2 | 572 | It is the customer's side. The equipment maker should not carry it |

### Step 3: OEE is only for reference

The formula is the usual one[^oee]. Use the design CT of 5.1 s as the theoretical CT, and 4 h as the planned time:

| Factor | Calculation | Result |
|---|---|---|
| Availability | (14,400 − 440 − 225 − 180) ÷ 14,400 = 13,555 ÷ 14,400 | 94.1% |
| Performance | 5.1 × 2,430 ÷ 13,555 | 91.4% |
| Quality | 2,404 ÷ 2,430 | 98.9% |
| OEE (overall equipment effectiveness) | Multiply the three, or 5.1 × 2,404 ÷ 14,400 | **85.1%** |

False triggers are minor stops, so they count in performance, not in availability. Whether the limit is 60 s or 30 s only changes where the loss is recorded. The total OEE stays the same.

**This 85.1% cannot be used as the OEE acceptance result.** Four hours do not show shift changes, changeovers or occasional breakdowns. OEE must be counted shift by shift over many days in a row; see the [metrics quick reference](../reference/metrics.md#uph-oee-example).

## 4. When the test fails or there is a dispute {#dispute}

**It really failed**: follow the rules you signed in [section 1](#before). Write down the cause and the action first, then agree on a time to run again. If the customer is willing to move on first, discuss a [conditional pass](../reference/templates/buyoff-report.md), and write down what will be retested and on what date.

**You disagree about the facts or the calculation**:

1. **Facts first, then rules.** When did it stop, for how long, how many parts came out? Sign these first. Once the facts are signed, only the calculation is left.
2. **Go back to the signed rules.** If the rules cover it, follow the rules, not the loudest voice.
3. **If the rules do not cover it, put both calculations in the report.** Show the difference in parts and in UPH, and give it to the people both sides named in advance, who answer within 24 hours.
4. **Do not change the raw record.** To correct a mistake, draw one line through it, write the correction next to it, and have both sides sign. Do not cover it up or copy the sheet again.

Example: CM (contract manufacturer) F says the air was back at 12:15, and the next 3 minutes were the machine restarting slowly, so they should count in the 4 hours. The rules do not cover this, so you record it like this:

> *Air supply was lost at 12:06 and restored at 12:15. The line restarted at 12:18. CM F asks to count these 3 minutes. If counted: 2,404 ÷ 4.05 h = 594 UPH. If not: 601 UPH. The agreed rules don't cover restart time. Decision by [name] and [name] by 14:00 tomorrow.*

Three minutes can turn a pass into a fail. Once it is settled, add it to the rules, for example: "A restart within 5 minutes after the air is back counts as the customer's side; anything longer counts as the equipment's." Lines 3 and 4 then run under the new rule.

## Common traps

- **Reporting only UPH, without the stop record**: the customer asks "how many times did it stop?", and you cannot answer.
- **Everybody runs to fix every stop**: for 4 hours, engineers watch the machine. In mass production they won't. Only the people named in the SOP may act.
- **Halfway through, it looks like a fail, so people start feeding only the best parts and tuning parameters**: the data from this run is worthless, and so is the trust. It is better to stop, write down the cause, and run again another day.
- **Calling a near miss "basically on target"**: write the number, the margin and the next step.

!!! note "What has a source, and what is this handbook's advice"
    - With a source: the OEE formula, the description of minor stops, and the 24-hour dry-cycling example. See the footnotes.
    - This handbook's advice: the six rules and how the Falcon line wrote them (30 minutes, no more than 2 repeats, the customer's operators load), how to record, and how to handle a dispute. We found no public standard that sets these. They count only if they are in your acceptance procedure.
    - The stop record and the counts of line 2 are fictional.

## Check yourself

1. Which six rules must be signed before the run?
2. An operator refills late, but the material is at the line. Can you take this time out of the 4 hours?
3. The run gives 2,404 good parts in 4 hours. Why can't you report 2,404 ÷ actual running time as the UPH?
4. The stop record and the output do not add up to 4 hours. What does that tell you?
5. A stop happens that the rules do not cover. What do you write in the report?

??? note "Answers"
    1. When the clock starts and stops, whether stops count, whose problem waiting for material is, how bad incoming parts count, whether anyone may touch the machine, and what happens if it fails.
    2. No. The material was at the line and was only refilled late, so it counts in the 4 hours. It is the customer's side only when the warehouse did not bring it to the line.
    3. That gives 648, the speed when the machine never stops. You will not get it in mass production. Under the signed rules, stops count, so it is 2,404 ÷ 4 = 601.
    4. Either a stop was not recorded, or the CT is not what you think. Find out before you calculate further.
    5. Put both calculations in the report, with the difference in parts and in UPH. Give it to the people both sides named in advance, who answer within 24 hours.

## Next step

Write the six rules with your own numbers and send them to the other side today. Get both sides to sign them early, and no later than the day before the run. Put your own trial run in the schedule too, a few days before the official one.

- Where the results go: [acceptance report template](../reference/templates/buyoff-report.md)

[^dry]: [Packaging World: Roadmap for a Successful Factory Acceptance Test](https://www.packworld.com/home/article/13363910/roadmap-for-a-successful-factory-acceptance-test): specify how long the machine should be dry-cycled (at least 24 hours is recommended), and how many packages to produce at what speed.
[^small]: [OEE.com: Six Big Losses](https://www.oee.com/oee-six-big-losses/): a minor stop typically lasts a minute or two, well under five minutes, and needs no maintenance personnel. Where it ends and a breakdown begins depends on your own rule for recording stop reasons.
[^oee]: [OEE.com: Calculating OEE](https://www.oee.com/calculating-oee/): OEE = availability × performance × quality. Availability = run time ÷ planned production time; performance = ideal cycle time × total count ÷ run time; quality = good count ÷ total count.
