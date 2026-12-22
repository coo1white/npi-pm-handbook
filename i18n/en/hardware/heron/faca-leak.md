---
source: hardware/heron/faca-leak.md
source_sha: d166071e23eb
---

# Heron FACA report: PVT1 leaks, 27/500

This report answers: why 27 units leaked in PVT1, how it was fixed, and on what evidence we say it is fixed. It is for Customer B, the project team and injection molding Supplier M.

> Fictional project: Heron was made up for this handbook. The companies, the product and the numbers are not real.

| Item | Details |
|---|---|
| Document | Failure Analysis & Corrective Action (FACA) report |
| Version and date | Closing version, 2026-06-26 |
| Related issues | [MIL-013, MIL-018, MIL-019](mil.md), change [ECN-003](ecn.md) |
| Prepared by / reviewed by / approved by | Quality engineer / mechanical engineer, process engineer / project manager |
| Sent to | Customer B's representative, injection molding Supplier M |

## 0. Summary

- **Problem**: 500 units were put into the PVT1 trial build, and ST4 found 27 leaking units. None was shipped.
- **Two causes**: on 22 units, the lower housing came from cavity 2 and its seal groove was too deep, see sections 1 to 7; on 5 units, a fiber was trapped under the sealing ring, see section 8.
- **Root cause of occurrence**: the groove-depth insert of cavity 2 in the lower housing mold (an insert is a small piece of the mold that can be replaced on its own) was machined too deep. The groove depth was 2.07 mm on average; the upper limit is 2.05.
- **There are three root causes of escape**: the first-article inspection of the first shots from the new mold (T1) measured only cavity 1; the digital caliper had a GR&R (gauge repeatability and reproducibility) of 41.2%, which is not acceptable; and the lower housings of the 100 units for design verification (DVT) were all from cavity 1.
- **Actions**: replace the cavity 2 insert (ECN-003); measure every cavity at first article; change the gauge to the dedicated dial-gauge fixture; require every cavity in sample deliveries and builds. All are done.
- **Result**: PVT2 ran 300 units, and 0 leaked because of the groove depth. The Ppk (initial process capability; also called the process performance index) of the groove depth is 2.03 and 1.98 for the two cavities; ≥ 1.67 is required.
- **Still to follow**: trapped fibers fell from 5 units to 1. The numbers are too small to call it solved. Mass production keeps watching it.

## 1. Problem description

| Question | Answer |
|---|---|
| Which defect | Airtightness of the complete unit (SC3) out of specification. The specification: fill with air to 10 kPa, pressure drop ≤ 80 Pa in 10 s |
| Where and how it was found | Assembly line, ST4 leak test, every unit tested |
| When | Trial build June 8 to 10, 2026; recorded in the issue list on June 10 |
| Why it matters | A leaking unit does not meet IP65. If water gets in, the alarm may not sound, so the severity is class A |
| How many | 27 ÷ 500 = 5.4% of the trial build input; 27 ÷ 494 = 5.5% of the ST4 input (ST3 had already taken out 6 units with stripped screws). Below, all station defect rates use 494 |

| Date | Event |
|---|---|
| 2026-04-10 | T1; first-article inspection measured only cavity 1; passed |
| 2026-04-22 | DVT build of 100 units; none of the units that were leak-tested leaked. Nobody looked at which cavity the lower housings came from |
| 2026-06-10 | PVT1 finished, 27 units leaked, MIL-013 opened |
| 2026-06-12 | 10 leaking units taken apart and sent to the CMM (coordinate measuring machine, a high-precision machine). All are from cavity 2, all with a groove depth above 2.05. The caliper failed its GR&R, MIL-018 opened; we found that first-article inspection had measured only cavity 1, MIL-019 opened |
| 2026-06-15 | The other 17 units taken apart: 5 with a trapped fiber; 12 without a fiber, all from cavity 2. ECN-003 approved |
| 2026-06-16 | The dedicated fixture passed its GR&R, MIL-018 closed. 50 parts from each cavity measured, then the 12 leaking units: the groove depth of all 12 is above 2.05 |
| 2026-06-17 | The cavity number on each DVT lower housing checked: all 100 are from cavity 1 |
| 2026-06-19 | New insert finished. Rules for first articles, sample deliveries and builds changed, MIL-019 closed |
| 2026-06-22 | First articles of both cavities passed. Ionized air blower installed before ST1 (it removes static and blows off fibers) |
| 2026-06-24 | PVT2 ran 300 units in a row; on June 25, 100 parts from each cavity measured |
| 2026-06-26 | MIL-013 closed |

## 2. Containment

| Action | Result | Completed |
|---|---|---|
| Quarantine the 27 leaking units, separated by cavity number | Kept for analysis | 2026-06-10 |
| Ship none of the 500 PVT1 units | 0 units reached the customer | 2026-06-10 |
| Block cavity 2 lower housings made with the old insert, including the stock at Supplier M | PVT2 uses only parts from the new insert | 2026-06-12 |
| Stop measuring the groove depth with the digital caliper | Until the new fixture is accepted, only CMM results count | 2026-06-12 |

Units that passed the leak test are not shipped either, because the leak test catches only units that leak at that moment. We measured a sample of 50 PVT1 lower housings from cavity 2, and the groove depth of all 50 was out of tolerance.

## 3. Failure analysis

### 3.1 Split by cavity first

The lower housing mold has two cavities, and every lower housing carries its cavity number.

| Cause | Cavity 1 | Cavity 2 | Total |
|---|---|---|---|
| Groove depth out of tolerance | 0 | 22 | 22 |
| Fiber trapped under the sealing ring | 3 | 2 | 5 |
| **Total** | **3** | **24** | **27** |
| Input (lower housings) | 250 | 250 | 500 |

- Cavity 2 is 250 ÷ 500 = 50.0% of the input, but 24 ÷ 27 = **88.9%** of the leaking units. If leaks had nothing to do with the cavity, the chance that 24 or more of the 27 units come from cavity 2 would be less than one in ten thousand: (2,925 + 351 + 27 + 1) ÷ 2^27 = 0.0025%.
- All 22 groove depth units are from cavity 2, while trapped fibers are about the same for both cavities. This shows that there are two causes.
- How the units were sorted: if we saw a fiber after opening the unit, it was recorded as "trapped fiber". If there was no fiber and the groove depth was above 2.05, it was recorded as "groove depth out of tolerance". The 2 cavity 2 units with a trapped fiber were probably out of tolerance in groove depth too. We counted each only once, by the leak point we could see.

### 3.2 Measure the dimension

The CMM first measured 10 leaking units, and ECN-003 was approved on this basis. It is not enough to measure only the bad parts. So on 2026-06-16 we used the dedicated fixture to measure 50 parts from each cavity:

| Lower housing groove depth, specification 1.95 to 2.05 | Cavity 1 | Cavity 2 |
|---|---|---|
| Average (mm) | 2.0063 | **2.0711** |
| Min / max (mm) | 1.992 / 2.021 | 2.054 / 2.097 |
| Standard deviation (mm) | 0.0067 | 0.0085 |
| Out of tolerance | 0 / 50 | **50 / 50** |
| Ppk | 2.16 | -0.83 |

The averages of the two cavities differ by 2.0711 - 2.0063 = 0.0648 mm, and the two ranges do not overlap. Cavity 2 does not vary much; it is just too deep as a whole. For the detailed data, see section 7 of the [measurement system and process capability report](msa-capability.md).

### 3.3 Why nearly all are out of tolerance but only some leak

Gap = groove depth - height of the compression rib on the upper housing (0.80 ± 0.05). Compression ratio = (cord diameter - gap) ÷ cord diameter. The cord diameter of the sealing ring is 1.60 ± 0.05, and 15% to 35% is required.

| Case | Gap (mm) | Cord diameter (mm) | Compression ratio |
|---|---|---|---|
| Groove depth 2.00, everything else at nominal | 1.20 | 1.60 | 25.0% |
| Groove depth 2.07, everything else at nominal | 1.27 | 1.60 | 20.6% |
| Groove depth 2.07, only the rib low at 0.75 | 1.32 | 1.60 | 17.5% |
| Groove depth 2.07, only the cord thin at 1.55 | 1.27 | 1.55 | 18.1% |
| **Groove depth 2.07, low rib and thin cord together** | **1.32** | **1.55** | **14.8%** |

The last row: (1.55 - 1.32) ÷ 1.55 = 14.8%. With a groove depth of 2.07 alone, the ring is still compressed enough. Only when a low rib and a thin sealing ring come on top does it fall below 15%. So only 22 ÷ 250 = 8.8% of the cavity 2 units leaked in the test.

This calculation only shows why not every unit leaks. It cannot give the number 8.8%. 15% is a design limit, not the line between leaking and not leaking, and we did not measure the rib height, the cord diameter and the deformation of the housing on each of the 22 units.

### 3.4 Causes we ruled out

| Direction | Suspected cause | Conclusion | Basis |
|---|---|---|---|
| People | Sealing ring not fully seated | Ruled out | 27 units opened, none had this cause |
| Machine | Wrong judgment by the leak tester or the fixture | Ruled out | Both cavities go through the same station, so wrong judgments should be about equal; and the 22 units really were out of tolerance |
| Machine | Drift of the molding parameters | Ruled out | Both cavities are in the same shot, and cavity 1 has an average of 2.0063, which is not off |
| Material | Sealing ring cord too thin, compression rib on the upper housing too low | Not the main cause | Both cavities use the same material, and no cavity 1 unit leaked because of low compression. These two do make cavity 2 more likely to leak |
| Method | Housing screw torque too low (ECN-002 had just changed it to 0.45 N·m) | Ruled out | Both cavities use the same torque, and cavity 1 has no leak from a loosely closed housing |
| Environment | Fiber in the groove or on the sealing ring | **Confirmed, 5 units** | A separate cause, see section 8 |
| Measurement | Groove depth measured wrongly and really within tolerance | Ruled out | The CMM and the new fixture give the same conclusion |

### 3.5 With the action in place, the problem is gone

ECN-003 replaced only the insert of cavity 2; the drawing did not change. The average of cavity 2 went back from 2.0711 to 1.9968. Cavity 1, whose insert was not replaced, went from 2.0063 to 2.0028, almost no movement. The defect follows the insert. This is the strongest evidence that the root cause is in the insert. We did not put the old insert back and mold again; the two sets of data are clear enough.

## 4. Root cause

### Occurrence chain: why was the groove made too deep?

| Level | Why | Answer |
|---|---|---|
| 1 | Why did it leak? | The sealing ring was not compressed enough; in the worst combination only 14.8% |
| 2 | Why was it not compressed enough? | The seal groove of cavity 2 was too deep, 2.0711 mm on average, above the upper limit of 2.05 |
| 3 | Why was only cavity 2 too deep? | The groove-depth inserts of the two cavities are machined separately, and the one for cavity 2 was machined too deep |
| 4 | Why could an insert that was machined too deep be put into the mold? | We did not require Supplier M to hand in the dimensions of each insert before assembling the mold |
| 5 | Why did we not require it? | The mold acceptance requirements were written for "one mold", not for "every cavity" |

The existing records do not show at which step Supplier M machined the insert too deep, and we do not write guesses here.

### Escape chain 1: the T1 first articles did not show it

| Level | Why | Answer |
|---|---|---|
| 1 | Why did T1 not find that cavity 2 was out of tolerance? | Only cavity 1 was measured, and cavity 1 was within tolerance |
| 2 | Why was only cavity 1 measured? | The first-article inspection rule did not say "measure every cavity" |
| 3 | Why did the rule not say so? | Whoever wrote the rule assumed that both cavities make the same parts |
| 4 | Why did nobody question this assumption? | The [DFM report](dfm.md) had said on 2026-01-23 that "each cavity may be off in its own way", but this was used only to choose the tolerance calculation method. It never became a requirement for first articles and sample deliveries |

### Escape chain 2: the caliper cannot be used to judge

| Level | Why | Answer |
|---|---|---|
| 1 | Why can the caliper not be used to judge the groove depth? | Its GR&R is 41.2%: 6 × GRR = 6 × 0.006874 = 0.041 mm, which takes up four tenths of the 0.10 mm tolerance band. (GRR here is the standard deviation of the gauge error) |
| 2 | Why was a gauge that is not acceptable in use all the time? | No GR&R had been done before 2026-06-12 |
| 3 | Why had none been done? | No rule said that gauges for special characteristics must pass GR&R before use |

### Escape chain 3: DVT did not show it

| Level | Why | Answer |
|---|---|---|
| 1 | Why did every DVT unit pass the leak test? | The lower housings of all 100 units were from cavity 1, and cavity 1 was within tolerance |
| 2 | Why were they all from cavity 1? | Supplier M sent only cavity 1 parts, which had passed first-article inspection, and did not explain why cavity 2 was missing |
| 3 | Why did we not ask? | The material request gave only the quantity, and the receiving and build records had no column for the cavity number |
| 4 | Why was there no such column? | The rules for sample deliveries and builds did not require every cavity to be there. Behind this is the same assumption again: both cavities make the same parts |

**The first chain weighs the most.** In the GR&R study, the caliper gave 36 readings on cavity 2 parts. 32 were above 2.05 and 4 were exactly 2.05. So if cavity 2 had been measured at T1, even this caliper would very likely have found the problem on the spot.

**Putting cavity 2 into DVT would not have been enough either.** Only 8.8% leaked in the test. Even if 15 of the 30 units in the specification test had been from cavity 2, the chance that none of them leaks would still be 0.912^15 = 25%. So every cavity must be built in, and the groove depth must also be measured directly.

## 5. Corrective actions

| Root cause | Action | Owner | Completed |
|---|---|---|---|
| Occurrence | Groove-depth insert of cavity 2 replaced; dimension brought back to the drawing (ECN-003) | Mechanical engineer | 2026-06-19; first articles of both cavities passed June 22 |
| Occurrence | New line in the mold acceptance requirements: before assembling the mold, the supplier hands in the insert dimensions for every cavity | Mechanical engineer | 2026-06-26 |
| Escape 1 | First-article rule changed: measure every cavity and record each separately (MIL-019) | Quality engineer | 2026-06-19 |
| Escape 2 | Caliper taken out of use, replaced by the dedicated dial-gauge fixture, GR&R 8.8% (MIL-018) | Quality engineer | 2026-06-16 |
| Escape 2 | New rule: gauges for special characteristics must pass GR&R before they are used to accept parts | Quality engineer | 2026-06-26 |
| Escape 3 | For parts from multi-cavity molds, sample deliveries and builds must include every cavity. The supplier packs each cavity in its own bag. The delivery note and our records both give the cavity number and the quantity. If a cavity is missing, we do not sign for the delivery (MIL-019) | Quality engineer | 2026-06-19 |

## 6. Verification

PVT2, 2026-06-24, 300 units, run without a break at the mass production cycle time, with every unit leak-tested at ST4.

| ST4 | PVT1 | PVT2 |
|---|---|---|
| Input | 494 | 299 |
| Total leaks | 27 (5.5%) | 3 (1.0%) |
| Groove depth out of tolerance | 22 (4.5%) | **0** |
| Fiber trapped under the sealing ring | 5 (1.0%) | 1 (0.3%) |
| Sealing ring not fully seated | 0 | 2 (0.7%) |

- **0 leaks from the groove depth, and cavity 2 really was on the line.** 100 of its parts were measured on June 25 alone. At the old rate of 8.8%, the chance that none of 100 units leaks is about one in ten thousand.
- **The groove depth of both cavities passed.** 100 parts from each were measured on 2026-06-25, with 0 out of tolerance and no out-of-control point:

| Build and cavity | Average (mm) | Min / max (mm) | Ppk |
|---|---|---|---|
| PVT2, cavity 1 | 2.0028 | 1.985 / 2.022 | **2.03** |
| PVT2, cavity 2 | 1.9968 | 1.978 / 2.017 | **1.98** |

- **Even the worst case is compressed enough.** The deepest groove measured is 2.022. With the lowest rib and the thinnest cord, the compression ratio = (1.55 - 1.272) ÷ 1.55 = 17.9%.
- **The 2 units with "sealing ring not fully seated" are new.** They have nothing to do with the groove depth, and the cause is not clear yet. This is one of the gate conditions in the [trial build report](trial-report.md): the process engineer finds the cause by 2026-07-17.
- **What we cannot say yet**: this is only one batch of data after the insert was replaced. We have to look at the control charts of mass production, drawn separately for each cavity.

## 7. Prevention and roll-out

For the rules that were changed, see section 5. [PFMEA](pfmea.md) Rev B (2026-06-15) added the line "only one cavity is off" (PF-02), and Rev C (2026-06-26) was scored again with the PVT2 results.

The table below checks whether the same problem exists elsewhere. Except for the comparison of the two leak testers, all items must be checked before the [PPAP](ppap.md) submission on 2026-07-03, and the results go into the documents.

| What to check | How | Owner | Due |
|---|---|---|---|
| Do the DVT conclusions also hold for cavity 2 lower housings? IP65, vibration and low-temperature drop were tested only with cavity 1 lower housings | Compare with the dimension reports of both cavities. If they agree, the conclusions stand; if not, test cavity 2 units from PVT2 in addition | Quality engineer | 2026-07-01 |
| Other dimensions of the lower housing mold | One report per cavity for the inspection dimensions on the drawing | Quality engineer | 2026-07-01 |
| Upper housing: rib height 0.80 ± 0.05, outer diameter of the screw bosses | The rib height passed for both cavities in the first articles of 2026-06-22; in addition, one dimension report per cavity, measured on the CMM | Mechanical engineer | 2026-07-01 |
| Sealing ring cord diameter | First find out how many cavities the mold has; then Supplier G hands in data per cavity | Quality engineer | 2026-07-01 |
| Do the 2 leak testers agree? | Test the same reference good unit and reference leaking unit on both machines; afterwards check every shift before the line starts | Process engineer | 2026-07-17 |
| Gauges for leak test, sound level and quiescent current | Do the missing GR&R. The torque meter was done on 2026-06-16: 14.2%, accepted with conditions | Quality engineer | 2026-07-02 |
| Dimensions still judged with the digital caliper | Sort them by tolerance band, see below | Quality engineer | 2026-07-01 |

**What the caliper can still measure.** Assume that its error is the same as here. To take up less than 30% of the tolerance band, the band must be at least 0.041 ÷ 0.30 = 0.14 mm; for less than 10%, at least 0.41 mm. The tolerance band of the rib height is 0.10 mm, so the caliper cannot be used for it either.

## 8. The other cause: fiber trapped under the sealing ring, 5 units

| Item | Details |
|---|---|
| Quantity | 5 units in PVT1, 5 ÷ 494 = 1.0%. 3 from cavity 1, 2 from cavity 2 |
| How it leaks | The fiber lies across the sealing ring and the groove and leaves a gap in the sealing surface |
| Occurrence cause | Cleaning before the ring was fitted at ST1 relied on the eye alone, with no dust removal equipment. We have not found out yet where the fibers come from |
| Escape | No escape. ST4, which tests every unit, stopped them |
| Action | Ionized air for dust removal before ST1, owner process engineer, installed on 2026-06-22 |
| Verification | PVT2: 1 ÷ 299 = 0.3% |

**It seems to help, but this is not proven.** Even if the ionized air did nothing at all, we would expect only 299 × 5 ÷ 494 = 3.0 units in PVT2. Going from 3 units to 1 may just be luck. In mass production, trapped fiber has its own defect code, and the process engineer calculates the rate every week. If there are more than 9 units in the first two weeks, about 1,600 units, we look for the source of the fibers. For the calculation, see sections 7 and 8 of the [trial build report](trial-report.md).

## 9. Basis for closing

| Condition | Result | Judgment |
|---|---|---|
| No leak caused by the groove depth in PVT2 | 0 units | Met |
| Groove depth Ppk ≥ 1.67 for both cavities | 2.03 and 1.98 | Met |
| Every cavity measured at first article, gauge passed GR&R | MIL-019 and MIL-018 closed | Met |
| Both cavities verified on the production line | Both were built in; 100 parts from each measured on June 25 | Met |
| Trapped fiber in PVT2 ≤ 1 unit | 1 unit | Met, checked every week in mass production |

MIL-013 was closed on 2026-06-26. If a leak caused by the groove depth shows up again, this report is reopened.

## How to read this document

- **Split by cavity first, then by cause.** If you mix them, you choose the wrong action.
- **Occurrence and escape each need their own actions.** If you write only "replace the insert", nobody will notice the next time a cavity is off. See [Root-cause thinking](../../core/explanation/root-cause-thinking.md).
- **Also check "we tested it before and it was fine".** Ask first which units were tested.
- **If it is not proven, write "not proven".** From 5 units to 1 does not mean "solved".
- The structure follows the [FACA report template](../../core/reference/templates/faca.md). For how to write it, see [Write a FACA report](../../core/how-to/write-faca.md).
