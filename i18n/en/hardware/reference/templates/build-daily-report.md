---
source: hardware/reference/templates/build-daily-report.md
source_sha: 5f364cf023f0
---

# Trial-run daily NG report template

Send this to the customer every evening during a trial run (build). The customer uses it in the next morning's meeting to decide what to fix first. So **it must arrive before 9 p.m. Send it even if some numbers are missing, and say when they will follow**.

It only covers "how many we made today, how many were NG (no good), why, and what we do tomorrow". During installation you send a different one every day, the [daily site report](site-daily-report.md), about what is still missing before SAT (site acceptance test). After the whole build, write a separate build summary.

## Blank template

```markdown
# <Project> Build Daily Report

| Date / day number | | Line | |
|---|---|---|---|
| Hours covered | (from, to, minus breaks) | Material lot | |

## 1. Summary
Today: __ units started, yield __% (target __%), downtime __ min. The biggest problem is __. We need from the customer: __.

## 2. Output & Yield
| Planned units | Units started | Good | NG (whole line, false rejects included) | First pass yield | Yield after re-check | Good UPH |
|---|---|---|---|---|---|---|

## 3. NG Breakdown
| Group | What you see | Units | Share of NG | Likely cause so far (confirmed / to be confirmed) |
|---|---|---|---|---|
| False reject | | | | |
| Equipment | | | | |
| Incoming material | | | | |
| Operator | | | | |

Suspect parts on hold (what, how many, where, who decides what to do with them, by when):

## 4. AOI: False Rejects & Escapes, kept separate
| Item | How it was measured | Result |
|---|---|---|
| Overkill rate | False rejects ÷ units that are really good | |
| Escapes | __ known defective units, __ missed | |
| Check of units judged OK | __ units checked by a person, __ found defective | |

## 5. Downtime
| Cause | Times | Minutes | Whose |
|---|---|---|---|
| No cause recorded | — | | |

Stop rule reached (which defect, how many times, what was held, when the customer was told):

## 6. Plan & Support
| # | Action | Owner | When | Done means |
|---|---|---|---|---|
```

UPH = units per hour. AOI = automated optical inspection.

### How to sort into the four groups

| Group | Question to ask | Example |
|---|---|---|
| False reject (overkill) | Does a manual re-check say the unit is good? If yes, it goes here | A good unit judged as a broken glue bead by the AOI |
| Incoming material | Was the defect there before the part went onto the line? | A burr in the screw hole |
| Operator | Did someone not follow the SOP (standard operating procedure)? | A part damaged during loading |
| Equipment | None of the first three, and it can be reproduced at a station | Broken glue beads, glue overflow |

Ask in this order (a rule of thumb). If you cannot confirm it the same evening, still choose a group and write "to be confirmed". If you change the group the next day, say so in the report: "yesterday's X units moved to Y". Do not change it silently.

## Filled-in example: day 1 of the Falcon PVT build { #pvt-day1 }

This continues from the [SAT report](buyoff-report.md#sat-example) of the Falcon line, the fictional project in the tutorial. For the background, see [tutorial step 5](../../tutorial/05-trial-run.md). PVT = production validation test. (The numbers are fictional.)

| Field | Content |
|---|---|
| Date / day number | Monday of week 15 (August 17), PVT day 1 |
| Line | CM F (the contract manufacturer), line 1 |
| Hours covered | 08:00–20:00, minus 2 h of breaks, 10 h in total |
| Material lot | All new lots, not used at SAT |

### 1. Summary

3,000 units started, as planned. **First pass yield 94.0%, target 99%.** Half of the NG units are AOI false rejects, and three in ten are broken glue beads. The line was down for 325 minutes, more than half of the 10 hours. We need from the customer: one person at 9:00 tomorrow to look at the 21 units with raised screws with us.

### 2. Output and yield

| Planned units | Units started | Good | NG (whole line, false rejects included) | First pass yield | Yield after re-check | Good UPH |
|---|---|---|---|---|---|---|
| 3,000 | 3,000 | 2,820 | 180 | **94.0%** | 97.0% | 282 |

The yield after re-check adds back the 90 good units that were false rejects. **Report both, but compare only 94.0% with the target.** If you write only 97.0%, the customer will think you are making the number look better.

### 3. NG breakdown

The 180 units were re-checked while the line was running. Our quality people and the customer's finished them together by 20:30.

| Group | What you see | Units | Share of NG | Running total | Likely cause so far |
|---|---|---|---|---|---|
| False reject | AOI overkill | 90 | 50.0% | 50.0% | We suspect that the surface of the new lot reflects light differently. To be confirmed |
| Equipment | Broken glue beads | 54 | 30.0% | 80.0% | We suspect glue residue on the needle. To be confirmed; we take the needle off tonight |
| Incoming material | Raised screws | 21 | 11.7% | 91.7% | Burrs in the screw holes, seen on all 21. The customer still has to confirm that it is an incoming-material issue |
| Equipment | Glue overflow | 9 | 5.0% | 96.7% | Not checked yet |
| Operator | Damaged during loading | 6 | 3.3% | 100% | One new operator, confirmed. Shown again on the spot; tomorrow we check whether the SOP or the fixture can prevent it |

By group: false rejects 90, equipment 63, incoming material 21, operator 6. Overkill and broken glue beads make up 80%, so tomorrow we work on those two.

**Suspect parts on hold**: everything that is left of the material batch with the burrs, at the line and in the warehouse, is tagged and kept in the incoming-inspection area. Lan has every screw hole checked, and only checked parts go onto the line. The 21 units with raised screws are kept for the joint look at 9:00 tomorrow.

### 4. AOI: overkill and escapes

| Item | How it was measured | Result |
|---|---|---|
| Overkill rate | 90 ÷ 2,910 units that are really good (2,820 + 90) | **3.1%**; it was 0.33% at SAT |
| Escapes | Known defective units run before the shift: 10 each of broken beads, glue overflow and raised screws | 0 missed. This only shows that the machine works normally. There are too few units to prove an escape rate |
| Check of units judged OK | 200 of the 2,820 units checked by a person | 0 defective. At 95% confidence, this only says that no more than about 1.5% of this pile is defective |

Do not leave out the third row. In the NG pile you can only find overkill. The defects that got through are all in the OK pile.

### 5. Downtime

| Cause | Times | Minutes | Whose |
|---|---|---|---|
| NG lane full, waiting for re-check | 11 | 80 | Equipment (too many false rejects) |
| New lot reached the line late | 1 | 70 | CM F |
| Cleaning the needle after a broken bead | 9 | 63 | Equipment |
| Screws stuck in holes with burrs, taken out by hand | 7 | 28 | Incoming material, to be confirmed by the customer |
| Other (under 10 minutes each) | 5 | 24 | Equipment |
| **No cause recorded** | — | **60** | To be checked; from tomorrow every station has a downtime sheet |
| Total | | 325 | |

**Stop rule reached**: broken glue beads, 9 times. The rule was agreed with the customer before the build: stop after 3 units in a row, or 5 within 1 hour, with the same defect at the same process step. AOI false rejects do not count. Each time, the line stopped for needle cleaning, and the units made since the last good check were held and looked at by a person. Broken beads found there are already in the 54 above. The line started again, with a new count, only after the first unit passed and both quality and production agreed. The customer's production line manager was told within 30 minutes of each stop.

### 6. Plan for tomorrow and support needed

| # | Action | Owner | When | Done means |
|---|---|---|---|---|
| 1 | From tonight, collect the AOI NG images, match them with the customer's re-check results, and tune the threshold offline first | Chen (vision), Equipment maker T | Tue 20:00 | 300 NG images collected. After the change, the known defective units are tested again, 59 of each type, and the new threshold goes onto the line for a trial only if none is missed. When the threshold is final, 299 broken beads and 299 glue overflows are tested again |
| 2 | Take off the needle, look for glue residue, take photos | Zhang (process), Equipment maker T | Tonight 23:00 | Residue or no residue; photos in the morning meeting |
| 3 | Open an incoming-material report | Lan (incoming quality), CM F | Tonight 22:00 | It lists the 21 units, has photos, and has been sent to Customer A |
| 4 | Check every screw hole of the material for Tuesday | Lan (incoming quality), CM F | Tue 06:00 | Parts with burrs are taken out, counted and kept on hold |
| 5 | Look at the 21 units with raised screws together | Lan (incoming quality), CM F; 1 person from Customer A | Tue 09:00 | All three sides write in the incoming-material report whose issue it is |
| 6 | Add one person at the NG lane only for re-checking | Production line manager, CM F | Tue 08:00 | The lane no longer fills up |
| 7 | Bring Tuesday's material to the line before the shift | Material team, CM F | Tue 07:00 | Checked parts only, counted, enough for the whole day |

## The email

The email contains only the conclusion and what the other side needs to do. The tables go into the attachment.

```text
Subject: [Falcon L1] PVT Day 1 – Yield 94.0% (target 99%) – One person needed at 9 a.m. tomorrow

Hi all,

We ran 3,000 units on PVT Day 1, as planned.
First-pass yield was 94.0% against a target of 99%.

Top issues (180 NG in total):
1. AOI overkill (good parts judged NG): 90 units (50%). Your quality
   team and ours re-checked all 90 together. We suspect this new
   material batch reflects light differently. Not confirmed yet.
2. Broken glue beads: 54 units (30%). We suspect glue residue on the
   needle tip. We will check it tonight and show photos tomorrow morning.
3. Raised screws: 21 units (12%). All 21 have burrs in the screw hole.
   The rest of this material batch is on hold. We are checking every
   screw hole before any more of it goes on the line.

Downtime: 325 of 600 minutes. The biggest item was a full NG lane
(80 minutes). From tomorrow, one more person will re-check NG parts.

Escapes: we checked 200 of the parts AOI judged OK and found no defects.
We will not use a new AOI threshold on the line until it has caught
every known defective part in a retest.

Support needed: please send one person at 9:00 a.m. tomorrow to look at
the 21 raised-screw units with us.

Full data is attached. The next report will arrive by 9:00 p.m. tomorrow.

Best regards,
Wang
```

## Check the math before you send it

| What to check | How it works out in the example |
|---|---|
| Units started = good + NG | 2,820 + 180 = 3,000 |
| First pass yield | 2,820 ÷ 3,000 = 94.0% |
| The NG groups add up | 90 + 54 + 21 + 9 + 6 = 180 |
| Yield after re-check | (2,820 + 90) ÷ 3,000 = 97.0% |
| Overkill is divided by the good units, not by the units started | 90 ÷ 2,910 = 3.1% |
| Good UPH | 2,820 ÷ 10 h = 282 |
| The time adds up | Bottleneck: dispensing, 5.5 s × 3,000 units = 275 min; plus 325 min of downtime = 600 min = 10 h |

People most often forget the last row. The recorded stops add up to only 265 minutes. The missing 60 minutes are short stops that nobody wrote down. It is better to say so yourself than to have the customer work it out.

## Common mistakes

- **Waiting until all the data are complete**: send it at 9 p.m. and write "cause of the broken beads follows at 23:00". One late report, and the customer starts chasing you.
- **Taking the false rejects out of the NG number**: false rejects cost capacity too. Today the line stood still for 80 minutes just waiting for re-checks. Give them their own row. Do not hide them.
- **Changing the threshold on the line to bring overkill down**: overkill falls, but escapes may rise. Test again with known defective units first; see [how to verify escapes](../metrics.md#escape-zero). If 59 units of a type are all caught, that only proves an escape rate of 5% or less. The Falcon contract asks for 1% or less for broken beads and glue overflow. Once the threshold changes, the FAT result no longer counts, so test 299 units of each again when the threshold is final.
- **Mentioning an incoming-material issue only in the daily report**: open a separate incoming-material report the same evening, with photos and quantities, and ask the customer to confirm whose issue it is. Until then, leave these units in the yield. Do not take them out yourself. After the customer confirms, add one more row for the equipment yield: 2,820 ÷ (3,000 − 21) = 94.7%.
- **Writing about each day's problems as if they were new**: move the top issues into the [MIL](../../../core/reference/templates/mil.md) (master issue list) the same evening, and report their progress every day until they are closed.
