---
source: english/yield-drop-faca-call.md
source_sha: 38c14f9cda2b
description: "English for explaining a yield drop and its FACA on a customer call: conclusion, facts, containment, root cause and corrective action, with a conversation."
---

# Customer call: yield suddenly dropped, and you have to explain the FACA in English

> Category: customer communication · Added: 2026-12-17

## Situation

It is the second week of the trial run (PVT, Production Validation Test). Final-test yield dropped from 98.5% to 97.8% over two days, Monday and Tuesday. Today is Wednesday. The quality engineer (QE) at Customer A has set up a 30-minute call in English to hear the cause and the fix, that is, the FACA (failure analysis and corrective action). You are the PM (project manager). Yesterday the on-site engineer said that the operator did not place the part fully in position. But you checked the machine logs, and that is not the real cause. All the numbers have been changed from the real case.

Before the call, make sure the numbers add up. The customer will check them with a calculator:

| Final test over two days, 3,000 units | Units | Share | Normal |
|---|---|---|---|
| Missing screw | 18 | 0.6% | About 0 |
| All other defects | 48 | 1.6% | 1.5% |
| All defects | 66 | 2.2%, yield 97.8% | 1.5%, yield 98.5% |

Yield dropped by 0.7 percentage points, and the missing screws are 0.6 of them, so you can say "this explains most of it". All the missing screws came from screwdriver B at station 2, within 3 hours on Monday night. The machine judged every unit OK, and nobody found it until the final test on Tuesday, so the line was not stopped that night.

The 2,934 units that passed final test also count as suspect, and all of them are being checked again: 1,200 are done, with no more missing screws. Among the 1,734 still to be checked, two pallets have already shipped. You will check them at the customer's site tomorrow morning.

## Goals

- After the call, the customer knows **what happened, whether the suspect units are contained (including the ones already shipped), what the root cause is, how you are fixing it, and which day they will get the evidence**.
- The first conclusion was wrong. Say so yourself and correct it with evidence. Don't leave it for the customer to find out.
- Every action item has an owner and a date, and the minutes go out within 2 hours after the call.

## Key phrases

⭐ Learn these 3 sentences first.

Follow the FACA order: facts → containment → root cause (why it happened + why it escaped) → corrective action → verification → roll-out to other lines. In each part, give the numbers first.

### 1. Open with a short conclusion

| What you want to say | English |
|---|---|
| Sum up where things stand | ⭐ *Here's the short version: yield dropped from 98.5% to 97.8% over two days. We found the cause, and the fix is in place. We're now checking all suspect units. Two pallets already shipped, and we'll check them at your site tomorrow.* |
| Say what you will cover | *I'll cover four things: what happened, containment, root cause, and next steps.* |

### 2. Facts (numbers first)

| What you want to say | English |
|---|---|
| Number of defects and the rate | *We found a missing screw on 18 out of 3,000 units. That's 0.6%.* |
| Where and when they happened | *All of them came from one screwdriver at station 2, within three hours on Monday night.* |
| Effect on yield | *The total drop is 0.7 points, so this one issue explains most of it. The other defects add up to 1.6%, close to the usual 1.5%.* |

### 3. Containment (are the bad units stopped?)

| What you want to say | English |
|---|---|
| Quarantine and full inspection | *We've quarantined the lot and are doing 100% inspection.* |
| Results so far | *We're rechecking all 2,934 units that passed final test. So far we've done 1,200 and found no more missing screws.* |
| What happens to units already shipped | *Two pallets already shipped. We'll check them at your site tomorrow morning and send you the result by noon, your time.* |

### 4. Root cause: correct the first conclusion

| What you want to say | English |
|---|---|
| Correct it yourself | ⭐ *I want to correct what we said yesterday. It wasn't operator error. Here's the evidence.* |
| Why it happened (occurrence cause) | *A bent screw blocked the feed tube, so the machine ran the cycle with no screw. The torque curve is flat for all 18 units.* |
| Why it was not caught (escape cause) | ⭐ *That's why it happened. Why it escaped: the machine only checked that the cycle finished. It didn't check that the torque went up.* |
| If the cause is not fully confirmed yet | *Our current hypothesis is X. We're verifying Y and will share the result by Thursday.* |

### 5. Corrective action, verification, roll-out

| What you want to say | English |
|---|---|
| Corrective action (for the escape) | *We've added a torque-rise check and a screw sensor at the feeder.* |
| Corrective action (for the occurrence) | *For the bent screw itself, we're checking the rest of that screw lot. You'll have the result by noon on Monday, your time.* |
| Verification | *We'll run three days with the fix and send you the data by noon on Monday, your time.* |
| Roll-out to other lines | *We'll roll out the same check to the other two lines with this feeder by Wednesday next week.* |

### 6. Close: repeat the action items

| What you want to say | English |
|---|---|
| Repeat the action items | *To recap: containment report today, the pallet check by noon tomorrow, the screw lot result and the verification data by noon on Monday, and the other lines by Wednesday next week. Did I miss anything?* |
| Minutes | *I'll send the minutes within two hours. Please send any corrections by noon on Friday, your time. After that, we'll work from this version.* |

## Example conversation

The customer's QE asks and you answer. Your lines are in **bold**.

> **QE:** Let's start with the yield drop. Where are we?
>
> **PM:** **Here's the short version: yield dropped from 98.5% to 97.8% over two days. We found the cause, and the fix is in place. We're now checking all suspect units. Two pallets already shipped, and we'll check them at your site tomorrow.**
>
> **QE:** What did you find?
>
> **PM:** **We found a missing screw on 18 out of 3,000 units. That's 0.6%. The total drop is 0.7 points, so this explains most of it.**
>
> **QE:** Yesterday you said operator error.
>
> **PM:** **I want to correct that. We checked the machine logs, and it wasn't operator error. Here's the evidence: the torque curve is flat for all 18 units. A bent screw blocked the feed tube.**
>
> **QE:** Why didn't the machine catch it?
>
> **PM:** **It only checked that the cycle finished. It didn't check that the torque went up. That's why it escaped, and we've added that check now.**
>
> **QE:** What about units already shipped?
>
> **PM:** **Two pallets shipped. We'll check them at your site tomorrow morning and send you the result by noon, your time.**
>
> **QE:** How do I know it won't happen again?
>
> **PM:** **If a screw is missing now, the machine rejects the unit and sounds an alarm. You'll have three days of data by noon on Monday, your time. Then we'll roll out the same check to the other two lines by Wednesday next week.**

## Key terms

| Term | What it means | Notes |
|---|---|---|
| yield dropped, a yield drop | The share of good units went down | *Yield dropped from X to Y.* |
| containment | Keeping bad units from reaching the customer | *containment action* |
| quarantine | Keep suspect units apart so that nobody uses or ships them | In speech also *put on hold* |
| suspect units | Units that may be bad | Not checked yet, so not the same as bad units |
| 100% inspection | Checking every unit | Say *one hundred percent inspection* |
| feed tube | The tube that brings the screw to the bit | |
| occurrence cause, why it happened | The cause that produced the defect | Both are common |
| escape cause, why it escaped | The reason the defect was not caught | |
| corrective action | An action that removes the cause | |
| roll out, horizontal deployment | Apply the same fix to other lines or products | *roll it out to other lines* is more natural in speech |
| hypothesis | A possible cause that is not proven yet | Until it is proven, don't call it the *root cause* |

## Common mistakes

| ❌ Often said | ✅ Better | Why |
|---|---|---|
| *We find 18 units …* | *We **found** 18 units …* | Use the past tense for something that has already happened. (Chinese verbs don't change with tense.) |
| *The root cause is because …* | *The root cause is …* / *It happened because …* | *Root cause* and *because* say the same thing twice. Use one or the other. |
| *The yield is drop.* | *The yield **dropped**.* / *There was a yield **drop**.* | As a verb, *drop* changes with the tense. As a noun, it needs *a* or *the* in front. |
| Giving only *operator mistake* as the root cause | Ask one more question: *Why did the system let it happen?* | "The operator did it wrong" is not a root cause. The customer will ask why nothing stopped it. |

## Practice

??? question "1. Open the call: say that yield dropped from 98.5% to 97.8% in two days, that you found the cause, that you are checking the suspect units, and that two pallets have already shipped."
    Possible answer: *Here's the short version: yield dropped from 98.5% to 97.8% over two days. We found the cause, and we're checking all suspect units. Two pallets already shipped, and we'll check them at your site tomorrow.*

??? question "2. Yesterday you said it was an operator problem. Today the logs show that the machine did not check torque. Correct it yourself."
    Possible answer: *I want to correct what we said yesterday. It wasn't operator error. The machine didn't check that the torque went up. Here's the evidence.*

??? question "3. Correct this sentence: We find 18 bad units, the root cause is because feed tube block."
    Possible answer: *We found 18 bad units. The root cause is a blocked feed tube.* (Four corrections: *found*; two sentences cannot be joined with only a comma; no *because*; *a blocked feed tube*.)

??? question "4. Role play: a colleague plays the customer's QE and asks three questions in a row. Answer in English."
    - *How do I know this won't happen again?*
    - *Why should I trust your report now?*
    - *Who pays for the 100% inspection?*

    The third question has no standard answer. Start with the facts and the part you can decide. For what you can't settle on the call, say *Let me check with my management and get back to you by noon tomorrow, your time.*

## Related pages

- [Write a FACA report](../core/how-to/write-faca.md): the seven parts of the report; follow the same order on the call
- [FACA report template](../core/reference/templates/faca.md)
- [The line has just stopped: tell the customer within 30 minutes](line-stop-notice.md): the first notice and the regular updates, while the cause is still unknown
- [An FA conclusion is overturned](../hardware/cases/fa-conclusion-overturned.md): the case this situation is based on
- [Run a customer meeting in English](../core/how-to/english-customer-meeting.md): what to do before, during and after the meeting
- [English phrases for customer communication](../core/reference/english-phrases.md)
