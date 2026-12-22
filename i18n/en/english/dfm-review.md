---
source: english/dfm-review.md
source_sha: 4ecece4c7020
description: "English for a DFM review: raise an issue in five sentences, handle a designer who does not want to change, and read back the decisions. With a conversation."
---

# DFM review: tell the customer's designer "this is hard to make", and get a decision

> Category: project meetings · Added: 2026-12-22

## Situation

Falcon line (a fictional project), week 3, Tuesday, May 26. You are the PM (project manager) at the equipment maker, and you go through the DFM/DFA (design for manufacturing / assembly) issues with Customer A's product designer. The DR (design review) is on Friday, May 29. Once it is signed, the drawing becomes Rev.A, and any later change needs an ECN (engineering change notice). So you need decisions today. The three issues are below. #3 comes from [Do a DFM/DFA review](../hardware/how-to/dfm-dfa-review.md); the numbers in the other two are illustrative. # is the issue number, not the hole number.

| # | Location | What you see | What it causes | Suggestion |
|---|---|---|---|---|
| 1 | The two locating holes on the mid-frame | Hole position tolerance ±0.1 mm | The glue position may also be off by only ±0.1 mm, so the machine has no margin at all | Tighten it to ±0.05 mm |
| 2 | The screw next to the side wall | The space is 5.4 mm wide and the driver sleeve is 5.0 mm, so only 0.2 mm is left on each side | It may scratch the side wall; **there is no data on how often yet** | Widen it to 6.0 mm, which leaves 0.5 mm on each side |
| 3 | The screw hole on the right side of the mid-frame | The center of the hole is 1.2 mm from the edge, and the edge bends by 0.05 mm when the screw is driven | The glue lands off position; yield loss 1–2% | Move it in to at least 2.0 mm |

## Goals

- Present every issue in the same order: **location → what you see → consequence with numbers → suggestion → the decision you need**.
- Every issue ends with one of three decisions: **change the design; no change, and the machine side finds a way; no change, and the risk is accepted**. "We'll take another look" is not a decision.
- Talk about the part, not the person: say "it's hard to drive a screw into this hole by machine", not "your design is wrong".

## Key phrases

⭐ Learn these 3 sentences first.

Unless marked, you say all of these to the customer's designer.

### 1. Raise one issue in five sentences

| Order | English |
|---|---|
| Opening | *We have three issues, and we need a decision on each one today. Let's start with the most serious, number 3.* |
| Location | *It's this screw hole, on the right side of the frame.* |
| What you see | *The center of the hole is only 1.2 mm from the edge. When we drive the screw, the edge bends by 0.05 mm.* |
| Consequence, with numbers | *That moves the glue, and we expect to lose 1 to 2 points of yield. At 600 parts an hour, that's 6 to 12 bad parts every hour.* |
| Suggestion | *We suggest moving the hole in by 0.8 mm, so it's 2.0 mm from the edge.* |
| The decision you need | ⭐ *Can you change it? If not, we have a plan B on the machine side.* |

### 2. Three decisions: how to confirm them, and what goes in the minutes

| Decision | Confirm it on the spot | Write in the minutes |
|---|---|---|
| Change the design | *Great. Which drawing revision will have the change, and when can we get it?* | What changes, the drawing revision, the date |
| No change; the machine side finds a way | *OK, the hole stays. We'll add a fixture to hold the edge down. The cost is still open. We'll send you a quote by Friday.* | What you will do, who pays, what counts as working, and what happens if it does not work |
| No change; accept the risk | *OK, no change. So you'll accept scratches on up to 1% of the parts, and we'll list them separately from the yield. Is that right?* | What is accepted, the upper limit, how acceptance counts it, who approves |

"The design stays" and "who pays" are two separate decisions. Do not say "we'll cover the cost" unless it has been approved inside your company. Say when you will send a quote; see [who pays](../hardware/how-to/dfm-dfa-review.md#who-pays). Accepting a risk affects acceptance, and a designer often cannot decide that alone. So ask one more question: *Who needs to approve that on your side?*

### 3. When the designer does not want to change

First accept what they said. Then ask a question that can be checked. Do not argue about who is right.

| They say | You answer |
|---|---|
| *We've always done it this way.* | *That's useful to know. Was the last model built by hand or by machine?* |
| *The last model had no problem.* | *Good. How far was the hole from the edge? And was there glue next to it?* |
| *We can't change the appearance.* | *Understood. The outside stays as it is. Can we change anything on the inside?* |
| *It's too late to change.* | *I see. Then we have two options: we fix it on the machine side, or you accept the risk. Which one do you prefer?* |

### 4. No data: don't guess; offer samples or a DOE

DOE = design of experiments.

| What you want to say | English |
|---|---|
| Admit that you have no data | ⭐ *We don't have data on this yet, so I can't give you a scratch rate.* |
| Offer to test samples | *Let's test it. If you send us 300 sample parts by Monday, June 1, we'll have the result by Friday, June 5.* |
| Offer a DOE | *We'll run a small DOE: three clamp forces, 30 parts each. The target is less than 0.02 mm of bending.* |
| Agree in advance on how to read the result | *If it's over 1%, we'll come back to you and discuss the design again.* |

### 5. Closing: read back the decisions

| What you want to say | English |
|---|---|
| Read them back one by one | ⭐ *Let me read back the decisions. Number 1: you change the drawing. Number 2: no change, you accept the risk. Number 3: no change, we add a fixture.* |
| Check for gaps; what happens next | *Did I get that right? I'll send the notes today. After the design review on Friday, any change needs an ECN.* |

## Example conversation

Your lines are in **bold**.

> **PM:** **Let's start with number 3, the screw hole on the right side of the frame. The center of the hole is only 1.2 mm from the edge. When we drive the screw, the edge bends by 0.05 mm. That moves the glue, and we expect to lose 1 to 2 points of yield. We suggest moving the hole in by 0.8 mm. Can you change it?**
>
> **Designer:** We've always done it this way. The last model had no problem.
>
> **PM:** **That's useful to know. Was there glue next to the hole on that model?**
>
> **Designer:** No, that part is new. But I can't move the hole. There's an antenna behind it.
>
> **PM:** **Understood. Then the hole stays. We'll add a fixture to hold the edge down. We'll test the idea with a simple clamp by June 5. If the edge still bends 0.02 mm or more, we'll come back to you. The cost is still open. We'll send you a quote by Friday, and we won't build the fixture until we both agree in writing. Is that OK?**
>
> **Designer:** Yes, that's fine.
>
> **PM:** **Next, number 2, the screw by the side wall. There's only 0.2 mm of clearance on each side of the driver. It may scratch the wall. Can you make the space 6.0 mm wide?**
>
> **Designer:** No, that changes the appearance. How often will it scratch?
>
> **PM:** **We don't have data yet, and I don't want to guess. If you send us 300 parts by Monday, we'll have the result by June 5.**
>
> **Designer:** OK, I'll send them. But the wall stays. We can live with a few scratches there.
>
> **PM:** **So you'll accept scratches on up to 1% of the parts, and we'll list them separately from the yield. Who needs to approve that on your side?**
>
> **Designer:** Our project manager.
>
> **PM:** **Then I'll keep it open until we get that approval by email. Can we have it by Thursday? Last one, number 1. The tolerance on the locating holes is plus or minus 0.1. The tolerance on the glue position is also plus or minus 0.1, so there's no room left for the machine. Can you tighten the holes to plus or minus 0.05?**
>
> **Designer:** Yes. It'll be in the Rev.A drawing. You'll have it on Thursday.
>
> **PM:** **Great. Let me read back the decisions. Number 1: you change the holes in the Rev.A drawing by Thursday. Number 2: no change, you accept scratches on up to 1% of the parts. That one is still waiting for approval. Number 3: no change, we add a fixture. You'll get our quote by Friday and the clamp test result by June 5. Did I get that right?**

The record you send out the same day (you can copy it as it is):

| # | Decision | Details | Owner | Due |
|---|---|---|---|---|
| 1 | Change design | Locating holes: ±0.1 → ±0.05 mm, in the Rev.A drawing | Customer (design) | May 28 |
| 2 | No change, accept risk | Scratches on the side wall on up to 1% of the parts, listed separately from yield. **Open until approved by email.** | Customer (PM) | May 28 |
| 2 | Test | 300 parts, sent by June 1. If over 1%, discuss the design again. | Supplier | June 5 |
| 3 | No change, fix on machine side | Hold-down fixture. Test with a simple clamp first. Target: edge bends less than 0.02 mm. If not, discuss the hole again. **Cost open: no build until both sides agree in writing.** | Supplier | Quote: May 29<br>Test: June 5 |

## Key terms: how to use them and how to say them

| Topic | English | Notes |
|---|---|---|
| Tolerance too tight or too loose | *The tolerance is too tight / too loose.* | Make it tighter: *tighten it to …*; make it looser: *open it up to …* |
| Space between parts | clearance, gap | *Clearance* is the room a tool or part needs to move. A *gap* is the opening you can see between two parts |
| Snap-fit | snap, snap-fit | *We can't tell if the snap is fully closed.* |
| The tool cannot reach the screw | *The driver can't reach this screw.* | *There's a wall in the way.* |
| Direction of assembly | *Can all the parts go in from the top?* | If you have to turn it over: *We have to flip the part twice.* |
| A part can be put in the wrong way | *This part can go in backwards.* | *Could you add a notch?* (a cut-out that prevents the mistake) |
| 0.05 mm | *zero point zero five millimeters* | In speech also *point oh five*. In Chinese workshops it is "5 si" (1 si = 0.01 mm); do not translate that word for word |
| ±0.1 mm | *plus or minus zero point one millimeters* | Do not say only *a tenth*: in US machining it means 0.0001 inch |

## Common mistakes

| ❌ Often said | ✅ Better | Why |
|---|---|---|
| *Your design is wrong.* | *It's hard to drive a screw into this hole by machine.* | Describe the feature and what it causes. Do not judge the person. |
| *It is difficult to assembly.* | *It's difficult to **assemble**.* | *Assembly* is a noun. After *to*, use the verb *assemble*. |
| *The tolerance is too strict.* | *The tolerance is too **tight**.* | A tolerance is *tight* or *loose*, not *strict*. |

## Practice

??? question "1. Raise one issue in five sentences: the snap on the left side makes no sound and cannot be seen when it closes, so the machine cannot tell whether it is fully in. In a test of 200 samples, 4 were not closed. You suggest adding an inspection window."
    Possible answer: *It's the snap on the left side. We can't see or hear it close, so the machine can't tell if it's fully closed. In our test, the snap wasn't fully closed on 4 out of 200 parts. That's 2%. We suggest adding a small window, so the camera can check it. Can you add one?*

??? question "2. The designer says: We'll think about it. What do you answer?"
    Possible answer: *Sure. What do you need from us to decide? The design review is on Friday, so can you let me know by noon on Thursday, your time?*

## Related pages

- [Do a DFM/DFA review](../hardware/how-to/dfm-dfa-review.md): what to check and how to write the report
- [Design review and DFM](../hardware/tutorial/02-design-review.md): the full picture of this step on the Falcon line
- [The customer casually says "add one small feature"](customer-change-request.md): a change requested only after the DR was signed (it moves a different hole, on the left side)
- [Go through the issue list with the customer](mil-review-meeting.md): how to follow up on the action items after a decision
- [How to say numbers and terms](say-numbers-and-terms.md): percentages, large numbers and dates
