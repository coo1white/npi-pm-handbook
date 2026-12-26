---
source: core/reference/templates/faca.md
source_sha: 07165f0f94af
description: "FACA report template in English, from problem description (5W2H) and containment to root cause, corrective actions and verification, with a completed example."
---

# FACA report template

The first half of this page is the blank template. The second half is a [completed example](#example). For how to write each section, see [Write a FACA report](../../how-to/write-faca.md). Send a first version (Rev. A) as soon as sections 1 and 2 are done. In the others, write "under investigation, conclusion by date X". When you have the answers, fill them in and send the next revision.

FACA = failure analysis and corrective action. CM = contract manufacturer. 5W2H = what, why, where, when, who, how, how many. WIP = work in process. SOP = standard operating procedure. FMEA / PFMEA = failure mode and effects analysis / process FMEA. NG = no good. MIL = master issue list. L2 / ST2 = line 2 / station 2.

```markdown
# FACA Report: [issue title]

| Report No. | FACA-YYYY-NNN | Rev. | A |
|---|---|---|---|
| Customer | | Line / Station | |
| Issue Date | YYYY-MM-DD | Prepared by | |
| Status | Open / Verifying / Closed | Approved by | |
| Team | name + function (process / equipment / quality…) | Customer confirmed | Y / N, date |

## 0. Summary
One paragraph: the issue, the root cause (occurrence + escape), the actions, the current status.

## 1. Problem Description (5W2H)
- What (which defect):
- Where (found where):
- When:
- Who (found by):
- Why it counts as a problem (which standard it breaks, what the impact is; not the root cause):
- How (found how):
- How many (quantity / rate):
- Photos (with a scale and an ID):

## 2. Containment
Suspect range: from [last time confirmed good] to [line stop], __ units in total

| Place | Action | Quantity | Defects found | Completion date |
|---|---|---|---|---|
| WIP | | | | |
| Inventory (ours / the CM's) | | | | |
| In transit | | | | |
| At the customer | | | | |

- What happens to the defective units (scrap / rework and re-inspect; approved by, date):
- Clean point (batch / serial number / date, carton marking):
- When the temporary actions end:

## 3. Failure Analysis
- How you analyzed it: fishbone diagram / good-vs-bad comparison / measurement data / reproduction test
- Causes ruled out, and the evidence:
- Evidence (pictures, data):

## 4. Root Cause
- Occurrence cause:
- Escape cause:
- 5 Whys:

## 5. Corrective Actions
| Root cause | Action | Type (mistake-proofing / parameter / routine check / standard) | How it was tried before going onto the line | Owner | Completion date | Status |
|---|---|---|---|---|---|---|

## 6. Verification
- Method, sample size N, time period:
- Do the conditions cover the root cause (end of life, shifts, batches)?
- Data before vs after the action (with 0 defects, write the upper limit 3 ÷ N):

## 7. Prevention and roll-out to similar stations
- Check of similar equipment / stations:
- Documents updated (PFMEA, Control Plan, SOP, routine check sheet, design standard):
```

## Completed example: raised screws on the Falcon line { #example }

A fictional project; all numbers are illustrative. It is the same project as the [weekly report](weekly-report.md#example) and the [MIL (master issue list) template](mil.md). Those two are about the first line, L1. This one is about L2, whose trial run is at the same time. The raised screws in the second week of the trial run in [step 5 of the tutorial](../../../hardware/tutorial/05-trial-run.md) are the problem in this report. For how the root cause was found, see the 5 Whys example in [Root-cause thinking](../../explanation/root-cause-thinking.md#5-why-example). For the wording in English, see [English phrases for customer communication](../english-phrases.md).

| Field | Content |
|---|---|
| Report No. / Rev. | FACA-2026-003 / B. Rev. A went out on Aug 25 with only sections 1 and 2; for the 600 units in transit it said "stopped, on the way back", and for the clean point "to be set" |
| Customer | Customer A / CM F |
| Line / Station | Falcon L2 / ST2 |
| Issue Date | 2026-08-31 |
| Prepared by | PM (project manager) |
| Status | Verifying (data meets the target; waiting for the customer to confirm) |
| Approved by | Quality manager |
| Team | 1 person each from process, equipment, software and quality |
| Customer confirmed | N |

### 0. Summary

12 of 2,000 units had raised screws (0.6%). All came from ST2, all were stopped, and none reached Customer A. The occurrence cause is that nobody controlled the wear of the screwdriver bit. The escape cause is that the machine judged only the final torque value. We have added a bit-life counter (forced change at 20,000 cycles) and torque-curve judgment. After the actions, 5,000 units over 3 days showed 0 recurrences.

### 1. Problem Description

- **What**: raised screws on the mid-frame assembly
- **Where**: found at CM F's final inspection; all defects came from bit 1 at ST2 (screw fastening)
- **When**: 2026-08-24, night shift
- **Who**: final inspector at CM F
- **Why**: above the raised-screw limit on the drawing; the screw would push against parts assembled later
- **How**: measured with a height gauge at final inspection
- **How many**: 12 / 2,000 = 0.6%, all in the last 100 units made

### 2. Containment

Suspect range: from the last height sample check that passed, on the day shift of August 23, to the line stop on the night shift of August 24; 2,000 units in total. The routine torque check cannot be the starting point, because the final torque value can still pass when the bit slips. All units were inspected with a height gauge.

A sample check measures only a few units, so a pass may be just luck. After the 100% inspection, we therefore checked the starting point again: all 12 defects were in the last 100 units made, and there were none in the 1,900 before them, so the range starts early enough. If there had been any, we would have had to move the start back further.

| Place | Action | Quantity | Defects found | Completion date |
|---|---|---|---|---|
| WIP | Line stopped, line cleared, 100% inspection | 60 | 7 | Aug 24 |
| Inventory (CM F) | Quarantined and tagged, 100% inspection | 1,340 | 5 | Aug 25 |
| In transit | Freight forwarder told to stop the shipment; returned, 100% inspection | 600 | 0 | Aug 26 |
| At the customer | Shipping records checked; nothing in the suspect range was delivered | 0 | — | Aug 24 |

- **Defective units**: all 12 are tagged and locked in a red bin. They are scrapped after the analysis, not reworked and not returned to stock; approved by the quality manager on Aug 28
- **Clean point**: from the first unit of the day shift on 2026-08-27, batch 0827A, green label on the outer carton
- **When it ends**: the 100% height-gauge inspection stops after the verification in section 6 meets the target and the customer confirms

### 3. Failure Analysis

- **Comparison**: the final torque value of all 12 units with raised screws was within the specification, but every curve had the sawtooth that shows slipping. The curves of 50 sampled good units did not.
- **Bit**: ST2 has two bits, and each drives one screw per unit. Bit 1 had driven all 12 raised screws. The edges of bit 1 were clearly worn round. Working back from output (counting from debugging at the equipment maker's factory), it had driven about 46,000 screws. There were no records on site. The edges of bit 2 were normal. The technician said it had been changed once, also with no record.
- **Reproduction**: in position 1, 50 units with the old bit, 5 raised screws; 50 units with a new bit, 0; 50 more units with the old bit put back, 6.
- **Ruled out**: 50 incoming screws and 50 screw holes were measured, and all passed. The day shift and the night shift use the same work method.

### 4. Root Cause

- **Occurrence cause**: the bit wore down and slipped, so the screw was not driven all the way in. The machine had no bit-life counter, and there was no rule for regular replacement, because the bit was not listed as a wear part at design time.
- **Escape cause**: the machine judged only the final torque value, not the curve. When the bit slips, the final value can still be within the specification, so units with raised screws were judged OK.

### 5. Corrective Actions

| Root cause | Action | Type | How it was tried before going onto the line | Owner | Completion date | Status |
|---|---|---|---|---|---|---|
| Occurrence | A separate life counter for each of the two bits: the machine stops when either one reaches 20,000 cycles and continues only after that bit is changed | Mistake-proofing | Set each counter to the limit in turn; the machine stopped both times | Equipment engineer | Aug 26 | In place |
| Occurrence | New SOP step: first-article check after a bit change; measure the screw height with a height gauge, then check the torque curve | Standard | Tried once on each of the two shifts | Process engineer | Aug 26 | In place |
| Escape | Torque curves of both bits judged in real time; NG units rejected automatically | Mistake-proofing | All 11 raised-screw units from the reproduction test judged NG; 0 false rejects on 50 good units | Software engineer | Aug 26 | In place |

### 6. Verification

- **Method**: August 27–29, on both the day shift and the night shift; all 5,000 units measured with a height gauge.
- **The conditions cover the root cause**: a bit that had already done 15,000 cycles was put in position 1. It drives one screw per unit, so 5,000 units took it exactly to its 20,000-cycle limit.

| Item | Before the action | After the action |
|---|---|---|
| Raised screws | 12 / 2,000 = 0.6% | 0 / 5,000 |
| What you can tell the customer | — | At 95% confidence, the defect rate is no higher than about 0.06% (3 ÷ 5,000) |

### 7. Prevention and roll-out to similar stations

- The other three lines: all must have a bit-life counter and curve judgment by September 4, tracked in separate MIL entries. ST2 on L1 already has the counter (MIL-041), so it only needs curve judgment.
- Documents to update (finished before closing): design standard (bit added to the wear-part list), and for ST2: PFMEA, Control Plan (add torque-curve judgment and the first-article check after a bit change), SOP, routine check sheet.

!!! note "Do not mix these numbers with MIL-041"
    The 24/2,000 (1.2%) in the [MIL template](mil.md) is **torque NG that the machine itself stopped** on L1. The 12/2,000 here is **raised screws that the machine judged OK and that reached final inspection** on L2. The two have different definitions, so count them separately and work out the number of verification units for each on its own.

## Next step

When sections 1 and 2 are done, ask the quality manager to check the quantities and the clean point. Once they agree, send the report to the customer. Give the issue one row in the [MIL](mil.md), with one owner and a date. If the fix must also go to other lines, open a separate row for that.
