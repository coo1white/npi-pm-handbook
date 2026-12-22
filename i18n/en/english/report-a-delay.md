---
source: english/report-a-delay.md
source_sha: a6d2f27b313a
description: "English for telling the customer about a delay yourself: the message in six steps, answers to follow-up questions, an example call and a short email."
---

# We are going to be late: tell the customer yourself

> Category: progress reports · Added: 2026-12-22

## Situation

On the line you are responsible for, two dispensing valves are arriving one week late, and you cannot make the original FAT (factory acceptance test) date. Today is Tuesday, July 13. You have to call Customer A's PM (project manager) yourself, and send an email after the call. The numbers are illustrative; the weekdays follow the 2027 calendar.

**Work out this table before you call.** For how to calculate it, see [Build a project schedule](../core/how-to/build-schedule.md). If the buffer can absorb the delay, the date does not change, and you report it as a risk. Use this page only when the buffer cannot absorb it. In this example the buffer is already used up.

| Milestone | Original plan | Without catching up | After catching up (what you tell the customer) |
|---|---|---|---|
| Dispensing valves arrive | Mon, Jul 12 | Mon, Jul 19 | Mon, Jul 19 |
| FAT | Thu, Jul 22 | Thu, Jul 29 | **Tue, Jul 27** (work the weekend of July 24–25 and win back 2 days) |
| Line ready to use | Fri, Aug 6 | Fri, Aug 13 | Wed, Aug 11 |
| Customer's PVT build | Mon, Aug 16 | Mon, Aug 16, no buffer | Mon, Aug 16; the buffer drops from 5 working days to 2 |

PVT = Production Validation Test. A build is a planned production run.

## Goals

- Within one minute, the customer hears six things: **the bad news → the reason in one sentence → the new date → how you are catching up → what it does to their build → how often you will update them**.
- You give a new date only once, and you keep it. If you are not sure, do not give one yet. Say on which day you will have it.
- The customer knows what they have to do: change their travel, reply that they agree, or nothing at all.

## Key phrases

⭐ Learn these 3 sentences first.

### 1. How to report the delay: the whole message in six steps

| Step | English |
|---|---|
| The bad news | ⭐ *I'm calling with bad news: we won't make the FAT date of July 22.* |
| The reason in one sentence | *Two dispensing valves are coming a week late.* |
| The new date | ⭐ *The new FAT date is Tuesday, July 27. That's three working days late.* |
| How you are catching up | *We're testing the other stations now, and we'll work through the weekend of July 24. That saves us two days.* |
| Impact: the build does not move | ⭐ *Your PVT build still starts on August 16. But our buffer before the build drops from five working days to two.* |
| Impact: the build has to move | *This does affect your build. The earliest start is now Wednesday, August 18, two days late.* |
| How often you update them | *I'll send you a short update every day at 5 pm, your time, until the valves are here.* |
| What the customer has to do | *Can your team still join us on the 27th?* |

Even when the build does not move, say how much buffer is gone. If you only say *not affected*, you cannot explain the next delay.

### 2. When the customer asks more

| The customer asks | You answer | Key point |
|---|---|---|
| *Why are you only telling me now?* | *We heard about a possible delay last Thursday. I waited for the supplier to confirm it. I should have called you that day, and I'm sorry. From now on, I'll tell you the same day.* | Tell the truth, admit the mistake once, and say what you will do differently |
| *Can't you keep the original date?* | *Not for the full FAT. I could say yes today, but we'd still miss it.* | Answer directly first, then offer what you can do |
| (the same question) | *What we can do on July 22 is run every station except gluing.* | |
| *How do I know it won't slip again?* | *I can't promise zero risk. The one open item is the valves. They ship on Friday, and I'll send you the tracking number.* | Say which risk is left and what evidence the customer will see |
| (the same question) | *If they're not here by noon on Monday, July 19, the FAT will move again, and I'll call you that day.* | Say in what case the date will change again |

### 3. You do not have a new date yet

| What you want to say | English |
|---|---|
| Say directly that you do not have one | *We'll miss July 22, but I don't have a firm new date yet.* |
| Give a range, and say it is not a promise | *Right now, it looks like we'll be three to five working days late. That's an estimate, not a commitment.* |
| What it depends on | *It depends on when the valves ship. The supplier will tell us tomorrow.* |
| When you will know | *You'll have a firm date from me by noon on Thursday, July 15, your time.* |

If you still have no date by noon on Thursday, call on time anyway. Say what is still missing and when you will call next.

### 4. Ask the customer to agree to two steps or a smaller scope

| What you want to say | English |
|---|---|
| Two steps | *Could we split the FAT into two steps? Step one is on July 22, without the gluing station. Step two is on July 27, with the full line.* |
| Smaller scope | *Could we test the auto-changeover after the FAT? I don't think you need it for the August build. Is that right?* |
| What they gain | *That way, your team sees most of the line on the original date.* |
| What it costs them | *The downside is that your team has to join twice. The second time could be by video.* |
| Ask for a written answer | *If you agree, could you send me a short email by noon on Thursday?* |
| They may say no | *If that doesn't work for you, no problem. We can do the full FAT on July 27.* |

Both sides confirmed the scope and the date, so changing them is a change. Until the customer agrees in writing, keep working to the original scope. See [Manage a change](../core/how-to/change-control.md).

## Example conversation (phone)

Your lines are in **bold**.

> **PM:** **Hi, do you have two minutes? I'm calling with bad news: we won't make the FAT date of July 22. Two dispensing valves are coming a week late. The new FAT date is Tuesday, July 27. We're testing the other stations now, and we'll work through the weekend before. That saves us two days.**
>
> **Customer:** What about my build?
>
> **PM:** **Your PVT build still starts on August 16. But our buffer drops from five working days to two, so I'm watching it closely.**
>
> **Customer:** Can't you keep the 22nd?
>
> **PM:** **Not for the full FAT. We can run every station except gluing on the 22nd, and the full line on the 27th. Would that help you?**
>
> **Customer:** Maybe. Let me ask my team. How do I know the 27th won't slip too?
>
> **PM:** **The one open item is the valves. They ship on Friday, and I'll send you the tracking number. If they're not here by noon on Monday, July 19, I'll call you that day.**
>
> **Customer:** Okay. Put it in an email, please.
>
> **PM:** **You'll have it within the hour. Please confirm the new date in your reply. And I'll send you an update every day at 5 pm until the valves are here.**

## Short email

Send it within one hour after the call. Put the result in the subject line, so that the customer can forward it to their boss without explaining.

> **Subject:** FAT delay: new date July 27 (please confirm), PVT build date unchanged
>
> Hi [Name],
>
> As I said on the phone, the FAT will be three working days late. I'm sorry for the trouble this causes your team.
>
> - **New FAT date:** Tuesday, July 27 (was Thursday, July 22)
> - **Reason:** two dispensing valves will arrive on July 19 instead of July 12
> - **Recovery:** we're testing the other stations now, and we'll work the weekend of July 24
> - **Your build:** still starts on Monday, August 16; our buffer is now two working days, down from five
> - **Updates:** every day at 5 pm, your time, until the valves arrive
>
> **Please reply "A" or "B" by noon on Thursday, July 15, your time:**
>
> - **A:** one step. The full FAT is on July 27.
> - **B:** two steps. You see every station except gluing on July 22, and the full line on July 27.
>
> We won't treat July 27 as agreed until you confirm it in writing. If I haven't heard from you by then, I'll call you.
>
> Best regards, [Your name]

Do not write *If we don't hear from you, we'll plan for July 27*. A new date needs the customer's written agreement, and no reply does not count. See [Chase by email](follow-up-email.md).

## Key terms

| Term | What it means | Notes |
|---|---|---|
| miss the date, won't make the date | Not be ready on that day | |
| firm date | A date you can rely on | The opposite is an *estimate* |
| save two days, make up two days | Win back lost time | |
| buffer | Spare days in the schedule | *We have two working days of buffer.* |

## Common mistakes

| ❌ Often said | ✅ Better | Why |
|---|---|---|
| *The FAT will delay three days.* | *The FAT will **be** three days **late**.* / *The FAT will **be delayed by** three days.* | *Delay* means "make something late". Something delays the FAT, so use the passive, or simply *late*. |
| *The FAT is delayed **for** July 27.* | *The FAT has moved **to** July 27.* / *The FAT is delayed **by** three days.* | Say *moved to* for the new day, and *delayed by* for how long. |
| *It's the supplier's fault.* | *Two parts from our supplier are late. That's ours to fix.* | You chose the supplier. The customer wants to know who will solve it, not whose fault it is. |

## Practice

??? question "1. The SAT (site acceptance test) was planned for Friday, August 20. A controller is late, and the SAT will be two working days late. Say it in two sentences: the bad news with the reason, and the new date."
    Possible answer: *I'm calling with bad news: the SAT will be two working days late because we're still waiting for a controller. The new date is Tuesday, August 24.* (There is a weekend in between, so it is Tuesday, not Sunday.)

??? question "2. Correct this: The FAT will delay, I will tell you the new date until Friday."
    Possible answer: *The FAT will be delayed. I'll tell you the new date by Friday.* (Three corrections: *be delayed*; *by* for "no later than Friday", not *until*; two complete sentences cannot be joined with only a comma.)

## Related pages

- [The supplier says the parts will be one week late](supplier-delay.md): the same problem, but talking to the supplier and inside your company
- [The customer raises a concern](customer-concern-response.md): the customer asks first, and you have no answer yet
- [Build a project schedule](../core/how-to/build-schedule.md): how to work out the new date, and the ways to catch up
- [Manage a change](../core/how-to/change-control.md): how to get written agreement for two steps or a smaller scope
