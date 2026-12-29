---
source: english/buyoff-meeting.md
source_sha: dd580f2727b9
description: "English for FAT day: report the results item by item, handle a dispute about the test method, and get a signature with conditions. Phrases and a conversation."
---

# FAT day: go through the results with the customer item by item, and get the signature

> Category: project meetings · Added: 2026-12-22

## Situation

The Falcon line (a fictional project) is in its FAT (factory acceptance test). Today is the second day: Friday, July 24, one week later than planned. The tests are finished. You are the PM (project manager) at the equipment maker, and you sit down with Customer A's PM to go through the results item by item and ask for the signature. One of the four performance items did not meet its target. For the SAT (site acceptance test) you say the same things; just change *FAT* to *SAT*.

**Work out this table before the meeting**, so that you are the first to know which item failed. The targets come from the [project background in the tutorial](../hardware/tutorial/index.md), and the measured numbers are illustrative. OEE (overall equipment effectiveness) can only be worked out after running continuously under mass-production conditions, so it is judged later, in the ramp-up.

| Item | Target | Measured | How it was worked out | Result |
|---|---|---|---|---|
| UPH (units per hour) | ≥ 600 | 608 | 2,432 good parts in 4 hours, stops included (with our own sample parts) | Pass |
| FPY (first pass yield) | ≥ 99.0% | 99.2% | 500 real parts from the customer, 3 of them out of tolerance on arrival and listed separately; 493 ÷ 497 | Pass |
| Screw torque Cpk (process capability index) | ≥ 1.33 | 1.52 | 50 parts | Pass |
| Glue width Cpk | ≥ 1.33 | 1.21 | 50 parts, all in spec, but the margin is too small | **Fail** |

## Goals

- Report every item in the same order: **target → measured → pass or fail**. Bring up the failed one yourself, first.
- The meeting ends with one of three results: **a signature, a signature with conditions, or a list that says exactly what is still missing**. Do not leave with "let's talk about it later".
- You do not say yes on the spot to new requests from the customer, and you do not let them block today's signature.

## Key phrases

⭐ Learn these 3 sentences first.

You say all of these to the customer.

### 1. Opening: first agree on which version you judge by

| What you want to say | English |
|---|---|
| The result you want today | *The goal today is to go through the results and sign the FAT report.* |
| Which version of the criteria | *We'll use Rev. B of the acceptance criteria. We both signed it on June 5. Is that the version you have?* |
| Who signs | *Who's signing for your side today?* |
| Say first that one item failed | *Three of the four performance items pass. One doesn't, and I'll show you the plan for it.* |

### 2. Report the results item by item

| What you want to say | English |
|---|---|
| Passed, with where the number comes from | *UPH: the target is 600. We measured 608. That's 2,432 good parts in four hours, including stops. It passes.* |
| Which parts you used | *We used our own sample parts for UPH, and your real parts for yield.* |
| Failed | ⭐ *Glue width Cpk: the target is 1.33. We measured 1.21. It doesn't pass.* |
| Confirm before you go on | *Are you OK with this one? Great, let's move on.* |

### 3. A dispute about the test method: go back to the method you agreed on

Do not argue about who is right. Open the document first. If it is written there, follow it. If you did not follow it, test again. If the document does not cover it, write the method down first, and then test.

| What you want to say | English |
|---|---|
| Go back to the document | ⭐ *Let's go back to the test method we agreed on. It's in section 4.2.* |
| Read that line out | *It says bad incoming parts are listed separately. They don't count toward the yield.* |
| Give evidence | *These three parts were out of tolerance when they came in. You can measure them yourself.* |
| When you did not follow it | *You're right. We didn't follow the method. We'll run it again this afternoon.* |
| When the document does not cover it | *The document doesn't cover this. Let's agree on the method first, write it down, and then test.* |

### 4. The customer adds a new request on the spot: use change control

Do not say *No problem*. It sounds like a yes. For how to answer, see [The customer casually says "add one small feature"](customer-change-request.md). First repeat it: *So you'd like a barcode scanner at the unloading station. Is that right?* Then say three things:

- It is not in scope: *I'm not saying no. But it's not in Rev. B, so it's a change request.*
- When you will answer: *I'll send you the cost and the timing by noon on Tuesday, July 28.*
- It is separate from today's signature: *Can we keep it separate from today's sign-off?*

### 5. One item failed: ask for a signature with conditions

Order: how far off it is → the cause and the fix → owner, date and closure criteria → what happens until then → ask the customer to accept the risk in writing.

| What you want to say | English |
|---|---|
| Bring it up | ⭐ *Could you sign today, with one open item?* |
| The cause and the fix | *The nozzle is worn. A new one arrives on Monday.* |
| Owner and date | *Leo from our equipment team owns it. It's due on Wednesday, July 29.* |
| Closure criteria | *We'll close it when the Cpk is at least 1.33 on 50 real parts, and you confirm by email.* |
| What happens until then (temporary action) | *Until then, the dispensing station stays in our factory.* |
| If it still fails | *If it still doesn't pass, we won't ship that station on July 31. I'll call you the same day.* |
| Put it in writing | *I'll put it in the report. Please check the wording before you sign.* |

In this example the date is set before shipping (July 31), because the SAT will test Cpk again: you cannot carry forward something the next phase has to validate. You also cannot carry forward personal safety or regulatory issues; fix them first. See "Conditional exit" in [How to set up stage gates](../core/explanation/stage-gates.md#4-conditional-exit).

### 6. The customer will not sign: find out what is missing

| What you want to say | English |
|---|---|
| Accept it, then ask | *I understand. What do you need to see before you can sign?* |
| The person has no authority to sign | *Who can sign it, and when can we talk to them?* |
| Agree on it | *So if we show you the raw data, you can sign today. Is that right?* |
| It really cannot be signed today | *Then could you sign the test records? That only confirms what we measured today. It doesn't mean you accept the line.* |

## Example conversation

Your lines are in **bold**. Safety, GR&R (gage repeatability and reproducibility), AOI (automated optical inspection) and the documents are done. UPH and torque have passed. In the opening you already said that one item failed. This starts with yield.

> **PM:** **Next is yield. The target is 99%. We measured 99.2%. It passes.**
>
> **Customer:** Wait. You ran 500 parts and got 493 good ones. That's 98.6%. It fails.
>
> **PM:** **Let's go back to the test method we agreed on, section 4.2. Bad incoming parts are listed separately. Three parts came in with screw holes out of tolerance. So it's 493 out of 497. That's 99.2%. The three parts are here. You can measure them yourself.**
>
> **Customer:** Let me check... OK, I agree.
>
> **PM:** **Thanks. The last one is glue width Cpk. The target is 1.33, and we measured 1.21. It doesn't pass.**
>
> **Customer:** So are the parts bad?
>
> **PM:** **No. All 50 parts are in spec, but the margin is too small. The nozzle is worn. A new one arrives on Monday, and we'll run 50 more real parts on Wednesday. Could you send us the parts by noon on Tuesday?**
>
> **Customer:** Yes, we can. And one more thing. Can you add a barcode scanner at the unloading station before you ship?
>
> **PM:** **I'm not saying no. But it's not in Rev. B, so it's a change request. I'll send you the cost and the timing by noon on Tuesday. Can we keep it separate from today's sign-off?**
>
> **Customer:** Fine. But I can't sign with a failed item. How do I know the line won't ship with this problem?
>
> **PM:** **It won't. The dispensing station stays here until you confirm the new data. Leo owns the item, and it's due on Wednesday, July 29. If I put that in the report, could you sign today?**
>
> **Customer:** Yes, if it's in writing. (Reads the wording in the report and signs.)
>
> **PM:** **Thank you. To recap: the FAT is signed with one open item, the glue width Cpk. You'll send 50 parts by noon on Tuesday. Leo will close the item by Wednesday. The scanner is a separate change request, and you'll have our answer by noon on Tuesday. Did I miss anything?**

Close the meeting as in the last paragraph: the result → who does what by when → the change listed separately. Send out the signed report the same day.

## The open item in the report

What you agreed out loud has to be in the report before the signature. Fill it in like this:

> **Result: accepted with one open item**
>
> | Field | Content |
> |---|---|
> | Open item | Glue width Cpk is 1.21 (50 parts). The target is 1.33. |
> | Risk | If the Cpk stays low, the glue width may go out of spec in production |
> | Action | Replace the nozzle and run 50 more real parts |
> | Owner | Leo, Equipment Maker T |
> | Due date | Wednesday, July 29 |
> | Closure criteria | Cpk ≥ 1.33 on 50 real parts, and Customer A confirms by email |
> | Until closed | The dispensing station does not ship |
>
> I accept the FAT result with the open item and the risk above.
>
> Customer A: (name, signature, date)

Whether a signature with conditions counts as "acceptance passed", and whether it triggers a payment, depends on the contract. Ask your commercial team before the meeting.

## Key terms

| Term | What it means | Notes |
|---|---|---|
| buyoff, sign-off | The customer accepts it by signing | The verb is *sign off on the FAT* |
| acceptance criteria | The standard you judge by | Plural; the singular is *criterion* |
| conditional sign-off, sign with open items | A signature with something still to finish | The second is more common in speech |
| open item, punch list item | Something still to be closed after acceptance | A *punch list* is the list of these items |
| closure criteria | The data you need to see before it can close | *Criteria* is plural |
| in spec / out of tolerance | Inside / outside the allowed limits | |
| margin | How far you are from the limit | |
| worn nozzle | A nozzle that has been used too long | |

## Common mistakes

| ❌ Often said | ✅ Better | Why |
|---|---|---|
| *The Cpk is not pass.* | *The Cpk **doesn't** pass.* / *The Cpk **didn't** pass.* | *Pass* is a verb here, so the negative takes *doesn't / didn't*, not *is not*. In the same way, *UPH is reach the target* becomes *UPH meets the target*. |
| *Please sign on the FAT report.* | *Please **sign** the FAT report.* | For a document, say *sign it*. To say that you approve something, use *sign off on it*. |

## Practice

??? question "1. You ran 200 parts and 5 were bad; 2 of those were out of tolerance on arrival. You agreed to list bad incoming parts separately, and the target is 98%. The customer says: That's 97.5%. It fails. What do you answer?"
    Possible answer: *Let's go back to the method we agreed on. Bad incoming parts are listed separately, and we had two. So it's 195 out of 198. That's 98.5%. It passes.*

??? question "2. Correct this: The yield is not pass, please sign on the report first, we fix it later."
    Possible answer: *The yield doesn't pass. Could you sign the report with one open item? We'll fix it by Wednesday, July 29.* (*Doesn't pass*; *sign the report*; three sentences cannot be joined with only commas; *later* becomes a date.)

## Related pages

- [FAT/SAT acceptance checklist](../hardware/reference/checklists/buyoff.md): go through it yourself before the meeting; the test methods have to be agreed in the [first kickoff meeting](kickoff-meeting.md)
- [Build and factory acceptance test (FAT)](../hardware/tutorial/03-build-fat.md), [Site installation and site acceptance test (SAT)](../hardware/tutorial/04-install-sat.md)
- [Manage a change](../core/how-to/change-control.md): what to do when the customer asks for a change verbally
- [Go through the issue list with the customer](mil-review-meeting.md): after the signature, the open item goes into the MIL (master issue list) and is tracked there
