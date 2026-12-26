---
source: hardware/reference/templates/buyoff-report.md
source_sha: 76db29932621
---

# FAT/SAT acceptance report template

Fill it in and get it signed on the day of the test. For what to test and how, see the [FAT/SAT acceptance checklist](../checklists/buyoff.md) first. This report only gives the results.

(FAT / SAT: factory / site acceptance test.)

The customer's managers often read only section 1. So the conclusion comes first, and that section stays under one page.

## Blank template

```markdown
# <Project> FAT / SAT Report

| Report No. | | Rev. | |
|---|---|---|---|
| Type | ☐ FAT  ☐ SAT | Date / time | |
| Place / line | | Acceptance procedure, version | (the one the customer signed) |

## 1. Result
☐ Accepted  ☐ Accepted with conditions  ☐ Not accepted

- In one sentence:
- Not met or not tested:
- If accepted with conditions: what to test, on which day, and what happens if it fails:
- What the customer needs to decide:

## 2. Test Data
| Item | Target (contract) | Measured | Sample / duration | Judgment | Raw data |
|---|---|---|---|---|---|

Test conditions (material batch, loading method, operators, software versions):
Stop record (start, end, cause, who it counts against):

## 3. Open Items
| # | Issue (what you see + data) | Temporary action (write "not needed" if production is not affected) | Owner | Close date | Closure criteria |
|---|---|---|---|---|---|

## 4. Sign-off
| Role | Name | Signature | Date |
|---|---|---|---|
| Customer | | | |
| User (contract manufacturer) | | | |
| Equipment maker's PM | | | |

Attachments: raw data, safety test records, software version table, photos
```

### Which of the three results to choose

| Result | When to use it |
|---|---|
| Accepted | Every target in the contract is met. There may be open items, but none of them affects a contract target or safety |
| Accepted with conditions | A contract target is not met or not tested, and the customer agrees in writing to go on. State what will be tested later, on which day, and what happens if it fails |
| Not accepted | A safety item failed, or a target is not met and the customer does not agree to go on |

The box you tick often decides payment and shipping. Write what each result means into the contract at kickoff. Do not wait until the day of signing to discuss it.

## Filled-in example: SAT of Falcon line 1 {#sat-example}

This continues from [tutorial step 4](../../tutorial/04-install-sat.md) and the [weekly report](../../../core/reference/templates/weekly-report.md#example) of week 13. Each of the first 4 lines gets its own report. This one covers line 1 only. The example leaves out the "Raw data" column; in a real report, put the attachment number there. (Numbers and names are fictional.)

| Field | Content |
|---|---|
| Report No. / Rev. | FALCON-L1-SAT-01 / A |
| Type | SAT |
| Date / time | August 13–14, 2026 (Thursday and Friday of week 14); 4-hour run on August 14, 10:00–14:00 |
| Place / line | CM (contract manufacturer) F, line 1 |
| Acceptance procedure, version | Rev. B (signed by both sides on June 5) |

### 1. Result

Ticked: **Accepted with conditions**

- **In one sentence**: 605 good UPH (units per hour) over 4 hours in a row, target 600; yield, Cpk (process capability index), inspection capability and safety are all on target.
- **Not tested**: resending MES (manufacturing execution system) data after a network cut should have been tested at SAT, but was not (item 2). That is why the result is "accepted with conditions". OEE (overall equipment effectiveness) must be counted shift by shift over many shifts; the contract says it is verified during ramp-up (item 1).
- **What to test, on which day, and what happens if it fails**: resending MES data after a network cut, by August 21. If it fails, Equipment maker T fixes it and it is tested again before mass production starts on Friday of week 16 (August 28). Until then, people check the records after every network cut and enter the missing ones by hand. If it fails again, Customer A decides whether mass production can start.
- **What the customer needs to decide**: agree that the PVT (production validation test) build starts as planned on Monday, August 17; set a time for the network-cut test.

### 2. Test data

| Item | Target | Measured | Sample / duration | Judgment |
|---|---|---|---|---|
| Good UPH | ≥ 600 | **605** | 4 h in a row, 2,420 parts good the first time, stops included in the time | Pass |
| FPY (first pass yield) | ≥ 99.0% | **99.1%** | 2,442 parts in, 22 NG (no good) | Pass |
| Cpk: screw torque | ≥ 1.33 | Bit 1: 1.56<br>Bit 2: 1.50 | 125 parts in a row per bit, calculated separately | Pass |
| Cpk: glue bead width 0.30 ± 0.05 mm | ≥ 1.33 | 1.52 | 125 parts in a row, mean 0.302, σ 0.0105 | Pass |
| GR&R (gage repeatability and reproducibility): AOI measuring bead width | < 10% (of the tolerance) | 9.6% | 10 parts × 3 people × 3 times | Pass |
| AOI (automated optical inspection) overkill rate (good parts judged NG) | Record only | 0.33% | 2,428 good parts, 8 judged NG | — |
| AOI escape rate (defective parts judged OK) | ≤ 5% at 95% confidence | 0 missed | 59 known defective parts each for broken beads, glue overflow and raised screws. The contract asks for ≤ 1% for broken beads and overflow; that was proved at FAT with 299 parts each, and this is only a re-check after the move | Pass |
| Safety | All pass | All pass | Emergency stops, light curtains and door locks tested one by one; records attached | Pass |
| OEE | ≥ 85% | Not tested at SAT | One week in a row during ramp-up, as the contract says | **To be verified in ramp-up** |
| MES connection | Records match; data is resent after a network cut | 50 parts match; resending not tested | Waiting for a test time from the factory's IT | **To be tested** |

- **Test conditions**: CM F's operators loaded the material; software versions are frozen, see the attachment; the parts came from **one incoming batch** and were 100% inspected before the run.
- **The 22 NG parts**: AOI overkill 8, broken beads 8, glue overflow 6.
- **Stops and waiting**: waiting for loading 610 s, false sensor triggers 359 s, 969 s in total, about 16 minutes. All of it is inside the 4 hours; nothing was taken out. Each stop (start, end, cause, whose stop it is) is listed in the attachment.

### 3. Open items

| # | Issue | Temporary action | Owner | Close date | Closure criteria |
|---|---|---|---|---|---|
| 1 | OEE not verified yet; the contract puts it in ramp-up | Not needed; it does not affect production | Wang (project), Equipment maker T | Sunday of ramp-up week 6 | Theoretical CT (cycle time) 5.1 s, OEE ≥ 85% for one week in a row, stop records signed by both sides every day |
| 2 | Resending MES data after a network cut not tested; no test time from the factory's IT yet | The machine stores all records locally. If the network really goes down, someone checks the number of records after it comes back | Ken, CM F | Friday of week 15 (August 21) | Disconnect for 10 min and reconnect: all records from that time are resent, none lost, none duplicated |
| 3 | Dispensing CT is 5.5 s and has not reached the design value of 5.1 s. It is enough for 600 now, but the margin is small | Not needed; 600 is met | Zhang (process), Equipment maker T | Friday of ramp-up week 3 | 1 h in a row with material, mean dispensing CT ≤ 5.1 s; bead width measured again on 125 parts, Cpk ≥ 1.33 |
| 4 | Air pressure on site is only 0.45 MPa (design 0.5); a temporary booster valve supplies the line | The booster valve itself; air pressure checked every hour | Li Wei (mechanical), Equipment maker T | Friday of week 15 | Booster valve permanently installed, spare at the line; added to the routine check sheet; every hourly check at 0.50–0.60 MPa for 3 days in a row |
| 5 | AOI verified on one incoming batch only; overkill may go up with other batches | People re-check every part AOI judges NG and recover the good ones | Chen (vision), Equipment maker T | Sunday of week 15 | 3 more incoming batches, 3,000 good parts in total, overkill ≤ 0.5%; known defective parts tested again: 299 each for broken beads and glue overflow, 59 for raised screws, 0 missed |

### 4. Sign-off

| Role | Name | Signature | Date |
|---|---|---|---|
| Customer A, equipment engineer | | | |
| CM F, production line manager | | | |
| Equipment maker T, PM | | | |

### What happened next

- **The risk in item 5 became real.** The [PVT build](../../tutorial/05-trial-run.md) used different incoming material. On the first day overkill reached 3%, and yield was only 94%. Because the list said "verified on one batch only", both sides added samples and tuned the thresholds the same day. Nobody argued that the SAT signature was worthless.
- **Item 1 closed against its criteria**: in week 5 of the [ramp-up](../../tutorial/06-ramp.md), OEE was 86% for a full week.
- **The closure criteria of item 4 missed something**: they asked for an hourly check, but not for an automatic low-pressure alarm. In ramp-up week 6, the booster valve on line 2 leaked, and [it took more than half an hour to notice](../../how-to/handle-line-abnormality.md). For closure criteria, ask one more question: if it breaks again, how soon will we know?

## Check the numbers yourself before you hand it over

You must be able to work out the numbers in the report from each other. If the customer uses a calculator and one of them does not match, they will doubt the whole report.

| What to check | How it works in the example |
|---|---|
| UPH and good parts | 2,420 ÷ 4 h = 605 |
| FPY and NG parts | 2,442 − 22 = 2,420; 2,420 ÷ 2,442 = 99.1% |
| NG types add up | 8 + 8 + 6 = 22 |
| Overkill is divided by good parts | 2,420 + 8 = 2,428; 8 ÷ 2,428 = 0.33% |
| Time adds up | Dispensing 5.5 s × 2,442 parts = 13,431 s, plus stops and waiting 969 s = 14,400 s = 4 h |
| Cpk, mean and σ | min(0.350 − 0.302, 0.302 − 0.250) ÷ (3 × 0.0105) = 1.52 |

For why 59 parts are used for escapes, see [how to verify escapes](../metrics.md#escape-zero). For why 125 parts are used for Cpk, see "Process capability (Cpk) and measurement (GR&R)" in the [metrics quick reference](../metrics.md#process-capability-and-measurement).

## The same form for FAT, with three differences

- **Material**: if the customer's material has not arrived and you start with replica parts, write the data in two sections. State which items were run on replica parts, and which will be tested again when the real parts arrive. The Falcon line did this: UPH on replica parts, then yield and Cpk on real parts; see [tutorial step 3](../../tutorial/03-build-fat.md). For how to run the sign-off meeting, see [the FAT buyoff meeting in English](../../../english/buyoff-meeting.md).
- **Write "left for SAT" for what you cannot test**: the MES connection, the air pressure on site, the customer's way of loading. Do not leave it empty, and do not write "N/A".
- **The result decides whether you can ship**: add a column to the open items, "close before shipping / close on site".

## Common mistakes

- **"Basically on target", "already improved"**: write numbers, not adjectives.
- **Closure criteria that are really actions**: "optimize dispensing" can never be closed. "Mean CT ≤ 5.1 s, Cpk ≥ 1.33" can.
- **A department as the owner**: write one person. For things on the customer's side, write a person there too.
- **Not mentioning what was not tested**: if it was not tested, say so. If the customer finds out after signing, it becomes a question of trust.
- **Putting the list away after signing**: move the open items into the [MIL (master issue list)](../../../core/reference/templates/mil.md) the same day, with matching numbers.
