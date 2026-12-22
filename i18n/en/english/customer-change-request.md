---
source: english/customer-change-request.md
source_sha: 6b1fca6802b2
description: "English for when the customer asks for \"one small feature\": respond on the spot, report the impact with two options, and use change control."
---

# The customer casually says "add one small feature": welcome it, but use change control

> Category: customer communication · Added: 2026-12-22

## Situation

On the weekly call on Wednesday, Customer A's equipment engineer says in passing: "Could you move the third screw hole on the mid-frame in by 1.5 mm while you're at it?" The concept was signed off in week 3, and the drawing is Rev.A. You are the PM (project manager), and you have to answer in English. The third hole is on the left side of the mid-frame. The hole that cannot move, from the [DFM review](dfm-review.md), is the one on the right side (there is an antenna behind it). It is not the same hole.

Adding a barcode scan or moving a hole: you handle both in the same way. The example is CR-004 (CR = change request) from the [change request template](../core/reference/templates/change-request.md#example). The numbers are illustrative, and the dates follow the 2026 calendar.

## Goals

- You neither agree on the spot nor say no outright. When the customer hangs up, they know that you understood, **on which day and at what time** you will answer, and that you keep working to Rev.A until then.
- Your answer covers everything at once: time, cost, risk, two options, and the one you recommend.
- You start only when the person with the authority over dates and cost has agreed in writing.

## Key phrases

⭐ Learn these 3 sentences first.

### 1. Respond on the spot

Order: repeat it → ask why → say you need to assess it → give a time for your answer → say which version you work to now → ask who approves.

| What you want to say | English |
|---|---|
| Repeat what changes | ⭐ *Let me make sure I got it. You want to move the third screw hole in by 1.5 mm. Everything else stays the same. Is that right?* |
| Repeat it (a new feature) | *So you'd like to add a barcode scan at this station. Is that right?* |
| Ask why | *Can you tell me what's behind the change?* |
| Say you need to assess it | *It sounds small, but it may affect the fixtures and the tests. Let me check with the team first.* |
| Give a time for your answer | ⭐ *I'll get back to you on the cost, the timing, and the risk by noon tomorrow, our time.* |
| Which version you work to now | ⭐ *Until we have written approval, we'll keep working to Rev.A.* |
| Ask who approves | *Who on your side can approve a change to the schedule and the cost?* |

The engineer who asks does not always have the authority over dates and cost.

### 2. Report the impact, with two options

Call before noon on Thursday, and explain the impact and what the cost is made of. The commercial team sends the quote on Friday.

| What you want to say | English |
|---|---|
| Time | *It adds two working days. FAT stays on July 17, but our buffer before FAT drops from three days to one.* |
| Cost: explain what it covers, do not quote | *The cost comes from four things: engineering work, two new fixtures, a rush fee, and repeat tests. Our sales team will send you the quote by noon on Friday.* |
| Risk | *The main risk is the new fixtures. If they're more than one day late, FAT will move.* |
| Option A | *Option A: we remake the fixtures now, and run FAT with Rev.B parts.* |
| Option B | *Option B: we run FAT with Rev.A parts and change the fixtures on site. That keeps the buffer, but it costs more, and we'd have to repeat the tests there.* |
| Recommendation | *We recommend Option A, because you'd see the final design at FAT.* |
| Ask for a written decision | *Once you have the quote, could you give us a written decision by noon on Tuesday, June 16?* |

FAT = factory acceptance test. The cost you worked out internally is RMB 31,000. That is a cost, not a quote, so **do not say it on the phone**. The commercial team sends the quote.

### 3. When the customer pushes back

| The customer says | You answer | Key point |
|---|---|---|
| *You're charging us for such a small change?* | *I understand. It's only 1.5 mm on the drawing. For us, it means two new fixtures and repeat tests.* | First show that you understand, then say what really has to be done |
| (the same question) | *I can't confirm the price on this call. The quote will list each item, so you can see what it covers.* | Do not say "free", and do not say "you have to pay" |
| (the same question) | *If the cost is a concern, let me know, and I'll take that back to our sales team.* | Promise only to pass it on, not to lower the price |
| *Just start now. We'll do the paperwork later.* | *I know you want this fast. We can't start the change without written approval. Once you have the quote, a short email from the person who can approve it is enough.* | Say exactly what is missing: the quote, plus one email from the person with the authority |
| (the same question) | *We'll finish the impact check first, so we're ready to start as soon as it's approved.* | Offer something you can do now |
| *Can't you just say yes?* | *I don't want to say yes today and then miss the FAT date.* | The reason is that you are protecting their date |

A change can be approved verbally first, with the paperwork completed later, only when the loss keeps growing if you do not change it right now (a line stop, a safety problem). Even then, someone with the authority has to agree first: *Is your line down right now? If so, who can approve this over the phone?* See emergency changes in [Manage a change](../core/how-to/change-control.md).

## Example conversation (Wednesday, phone)

Your lines are in **bold**.

> **Customer:** Oh, one more thing. Can you move the third screw hole in by 1.5 mm? It's a small change.
>
> **PM:** **Let me make sure I got it. The third hole moves in by 1.5 mm, and everything else stays the same. Is that right?**
>
> **Customer:** Yes. We saw cracks near that hole in the drop test.
>
> **PM:** **Thanks, that helps. It may affect the fixtures and the tests, so let me check with the team. I'll get back to you on the cost, the timing, and the risk by noon tomorrow, our time.**
>
> **Customer:** Cost? For 1.5 mm?
>
> **PM:** **I understand. It's small on the drawing, but we may need new fixtures. I don't have a number today, and I don't want to guess.**
>
> **Customer:** Can you just start now? We'll do the paperwork later.
>
> **PM:** **We can't start the change without written approval. Once you have the quote, a short email from the person who can approve it is enough. Until then, we'll keep working to Rev.A. Who on your side can approve the schedule and the cost?**
>
> **Customer:** That's our product owner.
>
> **PM:** **Great. I'll send you both a short email today, so we all have the same information.**

## Short emails

**The same day**, send four sentences first, and copy the person with the authority: *You asked us to move the third screw hole, on the left side of the mid-frame, in by 1.5 mm. We're checking the impact and will reply by noon on Thursday, June 11, factory time. Until we have written approval, we'll keep working to Rev.A. If I got anything wrong, please tell me today.*

**On Friday**, when the quote is ready, send this email to the person with the authority, and copy the engineer who asked:

> **Subject:** CR-004: your decision needed by June 16 (move screw hole 3, Rev.A to Rev.B)
>
> Hi [Name],
>
> Here is the change your team asked for on Wednesday, and what it means for the project.
>
> - **Change:** screw hole 3, on the left side of the mid-frame, moves in by 1.5 mm, away from the edge; nothing else changes
> - **Reason:** cracks near the hole in your drop test
> - **Schedule:** two more working days; FAT stays on July 17, with one day of buffer left
> - **Cost:** see the attached quote from our sales team
> - **Risk:** if the new fixtures are more than one day late, FAT will move
> - **What we need from you:** Rev.B mid-frames by Wednesday, July 8
>
> We recommend **Option A**: remake the fixtures now and run FAT with Rev.B parts. Option B is to run FAT with Rev.A parts and change the fixtures on site. It keeps the buffer, but it costs more, and we'd have to repeat the tests there.
>
> **Please reply "Approved, Option A" or "Not approved" by noon on Tuesday, June 16 (factory time).** Your approval covers both the schedule and the quote. If you prefer Option B, tell us, and we'll send a new quote. Until we have it, we'll keep working to Rev.A.
>
> Best regards,
> [Your name]

No reply does not mean yes. When the deadline passes, [chase it](follow-up-email.md), and keep working to Rev.A.

## Key terms

| Term | What it means | Notes |
|---|---|---|
| change request (CR) | A written request to change something agreed | Hardware customers often say ECR (engineering change request); after approval, an ECN (engineering change notice) goes out |
| impact | What the change affects | *the impact on time, cost, and risk* |
| work to Rev.A | Follow that version | |
| quote | The official price | Sent by the commercial team; an *estimate* is only a rough number |
| rush fee | Extra money for doing it faster | |
| written approval | A yes you can keep | An email counts, unless the contract says something else |

## Common mistakes

| ❌ Often said | ✅ Better | Why |
|---|---|---|
| *No problem, we can do it.* | *It may be possible. Let me check the impact first.* | You mean "it is technically possible". The customer hears "agreed, at no extra cost". |
| *It will take more two days.* | *It will take **two more** days.* | The number goes before *more*. |
| *Move the hole 1.5 mm to inside.* | *Move the hole **in by** 1.5 mm.* | For the direction, say *in*, not *to inside*. Use *by* for how far, and *to* for where. |
| *You changed the design, so you must pay.* | *This is a change to the signed-off design. We'll send you a quote.* | State the fact and the next step. Do not discuss whose fault it is. |

## Practice

??? question "1. The customer says: Can you add a barcode scan? It's a small thing. Answer in three sentences: repeat it, say you need to assess it, and promise an answer by noon on Thursday."
    Possible answer: *So you'd like to add a barcode scan at this station. Let me check the impact on time and cost with the team. I'll get back to you by noon on Thursday, our time.*

??? question "2. The customer says: Start now, we'll sign later. Answer in two sentences."
    Possible answer: *We can't start until the right person approves the quote in writing. Until then, we'll keep working to Rev.A.*

??? question "3. Correct this: The change need more three days, we will charge you."
    Possible answer: *The change needs three more days. Our sales team will send you a quote.* (*Needs*; *three more*; two sentences cannot be joined with only a comma; leave the cost to the quote.)

## Related pages

- [The first kickoff meeting](kickoff-meeting.md): agree at the start on the scope and on who can approve a change
- [Manage a change](../core/how-to/change-control.md): the five steps, who can approve, and how far you go when you talk about money; with the [change request template](../core/reference/templates/change-request.md)
- [We are going to be late: tell the customer yourself](report-a-delay.md): how to ask the customer to agree to two steps or a smaller scope
