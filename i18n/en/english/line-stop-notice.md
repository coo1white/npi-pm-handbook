---
source: english/line-stop-notice.md
source_sha: 8cc79e248c84
description: "English for telling the customer that the line has stopped: a first notice within 30 minutes, regular updates and the restart notice, with an example call."
---

# The line has just stopped: tell the customer in English within 30 minutes

> Category: problems on the line · Added: 2026-12-22

## Situation

Wednesday, 14:20. Line 2 has glue overflow on 3 units in a row. That meets the line-stop criteria you agreed with the customer: **3 defective parts in a row, or 5 defective parts in total within 1 hour, counting only the same defect at the same station**. You stop the line. You do not know the cause yet, but you have to tell Customer A by 14:50, and then send updates on time until the line restarts.

Customer A's PM (project manager) is in Europe, 5 hours behind the factory (6 hours in winter time). Their quality engineer is on site. All numbers are illustrative. The timeline (dates follow the 2027 calendar):

| Factory time (ICT, UTC+7) | Customer time (CEST, UTC+2) | What happened |
|---|---|---|
| 14:00 | 09:00 | The hourly sample check passed. This is the last time it was confirmed good |
| 14:20 | 09:20 | Glue overflow on 3 units in a row; line stopped |
| 14:35 | 09:35 | You call the customer |
| 14:45 | 09:45 | You send the written notice |
| 15:30 | 10:30 | First update |
| 16:30 | 11:30 | Second update |
| 17:20 | 12:20 | The first units pass; the restart is approved |
| 17:30 | 12:30 | The line restarts |
| 17:40 | 12:40 | You send the restart notice |

## Goals

- The first notice covers four things: **what you see, what is affected, what you have done, and when the next update comes**. If you do not know the cause, say so.
- Every update goes out on time, even when there is no progress. Do not make the customer chase you.
- The restart notice covers three things: who approved it, how the first units did, and until when the extra checks go on.

## Key phrases

⭐ Learn these 3 sentences first.

### 1. The first notice: four things

Order: what you see → what is affected → what you have done → when the next update comes. If you do not know the cause, say it directly: ⭐ *We don't know the cause yet.*

To set the affected range, count everything made between the last time it was confirmed good and the line stop. See [How to write the containment](../core/how-to/write-faca.md#how-to-write-the-containment). Only after you have checked can you say ⭐ *They're all on hold, and none have shipped.* If you are not done checking, say *We're still checking if any have shipped.* If some units have already reached the customer, ask them to hold those units right away: *60 of them have already reached you. Please put them on hold now. I'll send you the serial numbers in ten minutes.* For the email, see [the first email to the customer](../hardware/how-to/handle-line-abnormality.md#the-first-email-to-the-customer) in Handle an abnormality on the line.

If it is the middle of the night for the customer, still send the written notice within 30 minutes. Phone the person you agreed on in advance, such as the customer's quality engineer on site. Then call the PM when their working day starts.

**On the phone** (about 30 seconds; then stop and let the customer ask. In writing it is 14:20; in speech, say *two-twenty*):

> *Hi, this is [Name] from the factory. Line 2 is down. It stopped at 2:20 our time, about 15 minutes ago. We found glue overflow on three units in a row. About 100 units may be affected. That's everything we've made since the last good check. They're all on hold, and none have shipped. We don't know the cause yet. I'll send you this in writing in ten minutes. The next update is at 10:30 your time.*

**As a message** (send it as soon as you hang up; the customer can forward it to their boss):

> **Line 2 stopped: notice #1, Wed April 21, 14:45 ICT / 09:45 CEST**
>
> - **What happened:** glue overflow on 3 units in a row at 14:20 ICT. Line stopped.
> - **Affected:** about 100 units, made between 14:00 and 14:20 ICT. None shipped.
> - **Done so far:** all 100 units are on hold. We're checking every one.
> - **Cause:** not known yet.
> - **Next update:** 15:30 ICT / 10:30 CEST

### 2. Regular updates

Send a new message each time, and raise the number by one. First say whether the line is down or running.

| Situation | English |
|---|---|
| There is progress (15:30) | *Update #2. The line is still down. We've checked all 100 units: 12 are bad, and 88 are good. All 100 stay on hold. Next update at 16:30 ICT / 11:30 CEST.* |
| You suspect a cause, but have not proved it (16:30) | *Update #3. The line is still down. All 12 bad units were made after a needle change at 14:15. We think it's linked, but we haven't proved it yet. We'll run five trial units next. Next update at 17:40 ICT / 12:40 CEST.* |
| No progress: send it anyway | *No change since the last update. The line is still down, and we're still testing. Next update at 16:30 ICT / 11:30 CEST.* |

### 3. When the customer asks more

| The customer asks | You answer | Don't say |
|---|---|---|
| *Will this affect my shipment?* | *Not if we restart by noon tomorrow, our time. We need 500 more units for Friday. That's about two hours of running.* | *No problem.* |
| (the same question, and you have not worked it out) | *I don't know yet. I'll check our stock and tell you by 10:30 your time.* | |
| *Whose fault is it?* | *It's too early to say. It's our line, so we're handling it. When we have the evidence, I'll share it with you.* | *It's the operator.* / *It's the material.* |
| *When will the line restart?* | ⭐ *I can't give you a time yet. Three things have to happen first. We finish the check, the first five units pass, and your engineer approves.* | *Soon.* / *Maybe in one hour.* |

If the questions turn into a long talk, use route B in [The customer raises a concern](customer-concern-response.md).

### 4. Talking to a technician on site who speaks another language

One sentence, one action. When you have finished, ask the person to repeat it. Do not ask *Do you understand?* Most people will just say *yes*.

| What you want them to do | English |
|---|---|
| Someone is in danger | *Press the E-stop! Is anyone hurt?* |
| Stop | *Stop the line, please. Don't restart it until I say so.* |
| Leave things as they are | *Don't touch anything. Leave it as it is.* |
| Keep the alarm | *Don't clear the alarm. We need the log.* |
| Quarantine | *Put these units on hold. Red tag, red box. Don't mix them with good units.* |
| Take photos | *Take photos first, then move the parts. One from far away, one close up, with a ruler.* |
| Ask them to repeat it | *Can you tell me what you'll do first?* |
| Shift handover: what changed | *The line restarted at 5:30. We changed one thing: the glue needle at station 3.* |
| Shift handover: what is on hold | *These 100 units are on hold. Don't use them.* |
| Shift handover: what to check, and when to stop | *Check every unit for glue overflow. If you find a bad one, call me. If you find three in a row with glue overflow, or five in one hour, stop the line.* |

### 5. The restart notice

First the first units pass, then someone approves, then the line restarts, and last you send the notice. Agree with the customer in advance on who can approve a restart.

> **Line 2 restarted: notice #4, Wed April 21, 17:40 ICT / 12:40 CEST**
>
> - **Restarted:** 17:30 ICT / 12:30 CEST. The line was down for 3 hours and 10 minutes.
> - **Approved by:** our quality manager and your on-site quality engineer, at 17:20 ICT.
> - **First units:** we changed the needle and checked its position. The first 5 units all passed.
> - **Extra check:** we're checking 100% of units for glue overflow until the permanent fix is proven. That will be Monday, April 26 at the earliest. We'll ask you before we stop.
> - **On hold:** 12 bad units and 88 good units. We won't ship the 88 without your OK.
> - **Friday's shipment:** no change.
> - **Root cause:** not confirmed yet. Next update by Friday, April 23, 17:00 ICT / 12:00 CEST.

A restart does not mean the case is closed. For how to explain the root cause, see [Yield drop: explain the FACA in English](yield-drop-faca-call.md).

## Example conversation (the 14:35 call, after the phone version above)

Your lines are in **bold**.

> **Customer:** Wait, what caused it?
>
> **PM:** **We don't know yet, and I don't want to guess. We're checking the 100 units now.**
>
> **Customer:** OK. What about Friday's shipment?
>
> **PM:** **The order is 2,400 units. We have 1,900 finished, not counting the 100 on hold. We need 500 more, and that's about two hours of running. If we restart by noon tomorrow, our time, Friday is safe.**
>
> **Customer:** So when will you restart?
>
> **PM:** **I can't give you a time yet. First, we finish the check. Then the first five units have to pass. Then your engineer on site has to approve the restart.**
>
> **Customer:** Fine. Keep me posted.
>
> **PM:** **Will do. You'll have this in writing in ten minutes. The next update is at 10:30 your time, even if nothing has changed.**

## Key terms

| Term | What it means | Notes |
|---|---|---|
| line stop, the line is down | The line is not running | Here *down* means "stopped", not "lower" |
| restart, resume production | Start running again | |
| put on hold | Keep units apart until you decide | Formal reports also write *quarantine* |
| suspect units | Units that may be bad | Until you have checked them, do not call them *bad units* |
| first units, first article | The first ones made after a change or a restart | The formal check is *first article inspection (FAI)* |
| extra check, tightened inspection | More checking than usual | Say what you check, and until when |
| shift handover | One shift passes the work to the next | |

## Common mistakes

| ❌ Often said | ✅ Better | Why |
|---|---|---|
| *The line is stop.* | *The line **stopped** at 14:20.* / *The line **is down**.* | *Stop* is a verb. For something that has happened, use the past tense. For the state right now, use *is down*. |
| *We stopped **to run** the line.* | *We stopped **running** the line.* | *Stop doing* means you end the action. *Stop to do* means you pause in order to do it, which is the opposite. |
| *Three **continuous** defects.* | *Three defects **in a row**.* | *Continuous* means without a break, as in *continuous flow*. For one after another, use *in a row* or *consecutive*. |
| *Don't move!* (when you mean "leave the parts where they are") | *Don't **touch** anything.* | *Don't move!* orders a person to stand still. |
| *Next update at 15:30.* (no time zone) | *15:30 ICT / 10:30 CEST* | The customer will wait by their own clock. In speech, say *our time / your time*. |

## Practice

??? question "1. At 15:10, line 1 has 3 units in a row with a missing screw, and you stop it. The last good sample check was at 15:00. You have made 50 units since then; all are on hold, and none have shipped. The cause is unknown, and the next update is at 16:00. The customer is 5 hours behind you. Say it all on the phone."
    Possible answer: *Line 1 is down. It stopped at 3:10 our time. We found three units in a row with missing screws. About 50 units may be affected. They're all on hold, and none have shipped. We don't know the cause yet. The next update is at 11:00 your time.*

??? question "2. Correct this: The line is stop because three continuous defects, we will recover soon."
    Possible answer: *We stopped the line because we found three units in a row with the same defect. I can't give you a restart time yet. The next update is at 15:30 ICT / 10:30 CEST.* (*Stopped*; *in a row*; two sentences cannot be joined with only a comma; *soon* becomes a definite time for the next update.)

??? question "3. The night-shift technician takes over. Pass on three things: the needle at station 3 was changed; the units in the red box must not be used; stop the line when it meets the line-stop criteria."
    Possible answer: *We changed the glue needle at station 3. Don't use the units in the red box. If you find three units in a row with the same defect, or five in one hour, stop the line.* Then add: *Can you tell me what you'll check first?*

## Related pages

- [Handle an abnormality on the line](../hardware/how-to/handle-line-abnormality.md): the full process of stopping the line, telling people and finding what changed
- [The customer raises a concern](customer-concern-response.md): the customer found the problem first, or the cause takes days to find
- [Yield drop: explain the FACA in English](yield-drop-faca-call.md): how to explain it once the root cause is known
- [We are going to be late: tell the customer yourself](report-a-delay.md): the line stop really does affect the delivery date
