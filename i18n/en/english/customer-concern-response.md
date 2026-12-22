---
source: english/customer-concern-response.md
source_sha: e32d142ff03c
---

# The customer raises a concern: explain the fix, or buy time

> Category: customer communication · Added: 2026-12-17

## Situation

On a call or in an email, the customer raises a concern: a defect on a part, a number that looks wrong, or a date that may not hold. You are the PM (project manager), and you have to give a professional answer right away. There are only two cases. This page calls them route A and route B:

- **A. You can solve it**: the cause is clear and the fix is under way. Tell the whole story and give dates.
- **B. You can't solve it yet**: you are still looking for the cause, or the fix needs time. Be honest and protect the customer first. Then give a **definite time for the next update**, which buys time for your team.

In both cases, don't give empty answers, and don't promise something you can't do just to get through the call.

## Goals

- The customer knows that you understood the concern. They know what you know, what you don't know yet, whether their product is protected, and when they will hear from you next.
- On route B, the time you ask for is specific (*by 5 pm on Thursday, your time*), not *ASAP* (as soon as possible).
- After the call, you send the same message by email, so there is a written record.

## First, decide which route to take

| Ask yourself | Yes → | No → |
|---|---|---|
| Is there evidence for the root cause? | Go to the next question | **B** |
| Is the fix already under way, with a completion date? | Go to the next question | **B** |
| Do you have data that proves the fix works, or can you say which day you will have it? | **A** | **B**, but you can share the part you know |

If you are not sure, take route B. Saying "we're still confirming" damages trust much less than saying something wrong and correcting it later.

## Key phrases

⭐ Learn these 3 sentences first.

### Do this on both routes: check you understood, and show you take it seriously

| What you want to say | English |
|---|---|
| Repeat the customer's concern in your own words | ⭐ *Just to make sure I understand: your concern is X, and it affects Y. Is that right?* |
| Show that you take it seriously | *Thanks for raising this early. We take it seriously.* |
| Say what you will cover | *Let me tell you what we know, what we've done, and what happens next.* |

### A. You can solve it: tell the whole story

Order: facts → containment → root cause → fix → dates and evidence. For a full example, see [Customer call: yield suddenly dropped, and you have to explain the FACA in English](yield-drop-faca-call.md). (FACA = failure analysis and corrective action. A defect *escapes* when no check catches it.)

| What you want to say | English |
|---|---|
| Facts and containment | *We found a missing screw on 18 out of 3,000 units. The suspect lot is on hold, and we're checking every unit.* |
| Root cause | *The root cause is X. The defect escaped because Y.* |
| The fix and the date | *The fix is in place. We'll send you three days of data by noon on Monday, your time.* |
| Closing | *If anything in the data looks wrong to you, let me know and we'll look again.* |

### B. You can't solve it yet: be honest, protect the customer first, buy time

Order: admit it → what you know and don't know → interim action → time of the next update → what you need from the customer.

| What you want to say | English |
|---|---|
| Admit that you have no conclusion yet | ⭐ *I don't have the root cause yet, and I don't want to guess.* |
| What you know | *What we know: all the failures are from one lot, and the process data from that day was normal.* |
| What you don't know | *What we don't know yet: whether it comes from the material or the machine.* |
| Protect the customer with an interim action | *While we investigate, the suspect lot is on hold, and we're checking every new unit for this before it ships.* |
| Give a definite time for the update | ⭐ *I'll update you by 5 pm on Thursday, your time, even if we're not finished.* |
| Explain why you need time | *The lab test takes 48 hours. I'd rather give you a proven answer than a fast one.* |
| Ask the customer for help | *It would help a lot if your team could send us five failed samples.* |
| Give the worst case and the plan for it | *Worst case, it's the material. Then we switch to the backup lot, and the build slips by two days.* |

A "build" is a planned production run, for example a trial run for the customer.

### What not to say on route B

| ❌ Don't say | Why | ✅ Better |
|---|---|---|
| *It's a small issue, don't worry.* | It dismisses the customer's concern | *I understand why this worries you.* |
| *It's probably the operator.* | It is a conclusion without evidence, and taking it back later damages trust | *I don't want to guess. Here's what we know so far.* |
| *We do 100% inspection, so you won't get any bad units.* | Even 100% inspection misses some, and one miss costs you their trust. Say only what you have done | *The suspect lot is on hold, and we're checking every unit before it ships.* |
| *It's not our problem.* | Even if the incoming material is the cause, show the evidence first | *The data points to the incoming material. Let me show you what we found.* |
| *I promise it won't happen again.* | You can't guarantee this | *Here's what we changed, and here's how we'll prove it works.* |

## Example conversation (route B)

Your lines are in **bold**.

> **Customer:** We're seeing cracks on the housing after the drop test. These are the units you shipped last week. What's going on?
>
> **PM:** **Just to make sure I understand: you see cracks after the drop test, on units from last week. Is that right?**
>
> **Customer:** Yes. Six out of fifty.
>
> **PM:** **Thanks for raising it. I don't have the root cause yet, and I don't want to guess. What we know: all six are from one material lot. What we don't know: whether it's the material or our press settings.**
>
> **Customer:** Are you still shipping that lot?
>
> **PM:** **No. That lot is on hold, and we've switched to another one. We don't know the cause yet, so we're also drop-testing samples from the new lot before we ship it.**
>
> **Customer:** When will you know?
>
> **PM:** **The material test takes 48 hours. I'll update you by 5 pm on Thursday, your time, even if we're not finished. It would help if you could send us the six cracked samples.**

## Key terms

| Term | What it means | Notes |
|---|---|---|
| concern | Something the customer is worried about | *your concern is …* |
| interim action, containment | A temporary action while you look for the cause | It protects the customer first |
| put on hold | Stop using or shipping something until you decide | Formal reports write *quarantine* |
| worst case | The worst result that could happen | *Worst case, …* |

## Common mistakes

| ❌ Often said | ✅ Better | Why |
|---|---|---|
| *I will reply you tomorrow.* | *I'll **reply to** you tomorrow.* / *I'll **get back to** you tomorrow.* | *Reply* needs *to* before the person. |
| *We are still checking the reason.* | *We're still **looking into** the cause.* | The meaning is clear, but *look into* is more natural, and engineers say *cause* rather than *reason*. |
| *Please give us more time.* / *We'll fix it ASAP.* | *I'll update you by 5 pm on Thursday, your time.* | If you ask for time but give no date, it sounds like stalling. Giving a date is how you get the time. |

## Practice

??? question "1. The customer says there are more scratches on the surface than before. You don't know the cause yet. Use three sentences: admit it, give the interim action, and give the time of the next update."
    Possible answer: *I don't have the cause yet, and I don't want to guess. While we investigate, we're checking every unit for scratches before it ships. I'll update you by noon on Wednesday, your time.*

??? question "2. Make this sound professional: It's a small problem, we will fix ASAP."
    Possible answer: *I understand the concern. The suspect units are on hold, and I'll update you by 3 pm on Friday, your time.* (Until you know the cause, promise only the time of the update, not the day you will have the root cause.)

??? question "3. Which route? You have the root cause. The fix needs a part, the supplier has not given a delivery date, and there is no verification data yet."
    Take route B: the fix has no completion date, so the answer to the second question is no. But you can share the root cause you already have: *We've found the root cause. The permanent fix needs a part, and we're still waiting for the supplier's delivery date. Until the fix is in, we're checking every unit before it ships. I'll update you by 3 pm on Friday, your time, even if we don't have that date yet.*

## Related pages

- [Customer call: yield suddenly dropped, and you have to explain the FACA in English](yield-drop-faca-call.md): a full example of route A
- [The line has just stopped: tell the customer within 30 minutes](line-stop-notice.md): when you find the problem first and tell the customer yourself
- [The customer's boss calls](customer-escalates-to-you.md): the same problem came back, and they are already angry
- [English phrases for customer communication](../core/reference/english-phrases.md): see "No conclusion yet" and "Can't commit on the spot"
- [Write a FACA report](../core/how-to/write-faca.md)
- [Root-cause thinking](../core/explanation/root-cause-thinking.md)
