---
source: core/how-to/english-customer-meeting.md
source_sha: 2f570decb861
---

# Run a customer meeting in English

**Result**: the meeting ends on time, the customer understands the current status, every action item has an owner and a date, the minutes go out within 2 hours after the meeting, and you get a written answer to everything the customer has to decide.

For a full list of phrases, see [English phrases for customer communication](../reference/english-phrases.md). This page covers the process.

## Before the meeting

1. **Send the agenda** one day ahead. Include the time (with the time zone), the attendees, each topic and how long it takes, and anything the customer needs to decide[^agenda]. First find out **who has the authority to approve it**, and ask that person to join.
2. **Prepare a one-page status (one-pager)**: schedule, top 3 issues, and what support you need from the customer. Lead with data and charts, and keep the text short. You can also use the [weekly report](../reference/templates/weekly-report.md) as it is.
3. **Expect the hard questions.** What is the customer most likely to ask? Prepare answers and data in advance. For questions you cannot answer, decide beforehand how to say "I'll confirm after the meeting".

Write the agenda email like this. The example is for the same meeting as in the next section:

> **Subject: [Falcon] Weekly review, Friday, August 7, 14:00–14:30 (factory time): 1 decision needed**
>
> **Attendees:** Dana (Customer A), Ken (CM F), Li Wei and [your name] (Equipment Maker T)
>
> 1. Opening (2 min)
> 2. Schedule (6 min)
> 3. Top issues: air pressure, MES interface document (12 min)
> 4. **Decision needed from Dana:** booster valve, CR-005, RMB 8,000 (7 min)
> 5. Action items (3 min)

## During the meeting (structure of a 30-minute weekly meeting)

The example follows the Falcon line (this handbook's example project) in week 13: debugging on site, one week before SAT (site acceptance test). The [weekly report](../reference/templates/weekly-report.md#example) and the [minutes](../reference/templates/meeting-minutes.md#example) for the same week both have a completed version. MES = manufacturing execution system.

| Time | Part | What you say (example) |
|---|---|---|
| 0–2 min | Opening, confirm the agenda | *Let's get started. Today we'll cover the schedule, the top issues, and one item that needs your decision.* |
| 2–8 min | Schedule | *Our overall status is yellow. SAT is still planned for August 14, but we have no buffer left.* |
| 8–20 min | Issues | *The top issue is air pressure. We measured 0.45 MPa on site, and the line needs 0.5. We can fix it with a booster valve.* |
| 20–27 min | Decisions needed | *The valve costs RMB 8,000. We need your written approval by noon on Monday. Without it, SAT will slip.* |
| 27–30 min | Repeat the action items | *Let me recap the action items. Ken, you'll send the MES document by 5 pm on Monday. Is that right?* |

An action item counts only when **its owner says "yes" personally, in the meeting**. If someone else agreed for them, confirm it with the owner separately afterward.

## When you don't understand, people talk at once, or nobody speaks

| Situation | What to do | What you say |
|---|---|---|
| You did not understand | Ask right away. Do not say *yes* or *OK* first, or they will think you agreed | *Sorry, I didn't catch that. Could you say it again, a bit more slowly?* |
| You asked once and still don't understand | Ask them to type it, above all numbers, dates and model numbers | *Could you type that in the chat, please? I want to get it right.* |
| You more or less understood | Repeat it in your own words and let them say whether it is right | *Just to make sure I understand, you'd like us to … Is that correct?* |
| Several people talk at once | Call names to set the order, and remember to come back to the ones who waited | *Sorry, can we go one at a time? Dana first, then Ken.* |
| The customer says nothing | Wait about 5 seconds first (in classroom research, students' answers clearly improved when the wait was 3 seconds or more[^wait]; allow a little more for people speaking a foreign language), then call a name and ask one specific question. Do not ask *Any questions?* | *Dana, are you OK with starting SAT on August 13?* |
| Still no answer | Ask when they can answer, and say out loud that this is not decided yet | *No problem. When can you let us know? I'll keep it as an open item for now.* |

## After the meeting

1. Send the minutes within 2 hours: decisions, items waiting for written approval, action items (owner + date), open issues. Use the [meeting minutes template](../reference/templates/meeting-minutes.md).
2. If nobody replies, does that count as agreement? It depends on the item:

    | Item | If they do not reply | How to write it in the minutes |
    |---|---|---|
    | Facts stated in the meeting, and action items the owner agreed to in the meeting | After the deadline for corrections, work from this version | *Please send any corrections by Monday, August 10, 12:00 (factory time). After that, we'll work from this version.* |
    | **Spending money; changing scope, dates or acceptance criteria; accepting a risk** | **It does not count as agreement.** Keep working to the current version, and keep chasing | *Please reply "Approved" or "Not approved". No reply means not approved.* |

3. Put the second kind in its own section. State **what needs approval, who approves it, by what day and time, and what you do until then**. Even if someone agreed verbally in the meeting, still get a written reply. For who can approve what, and how a change goes through, see [Manage a change](change-control.md).
4. If the deadline passes with no reply, chase it. Call first, then follow up by email: *Hi Dana, we still need your written approval for the booster valve. We can't order it until we have that.*

!!! warning "Write a specific time, not EOD"
    When the two sides are in different time zones, *EOD* (end of day) does not say whose day it is. Write *by Monday, August 10, 12:00 (factory time)*.

## A few habits

- **Numbers first**: *Yield is 98.6% against a target of 99%. The gap is mainly due to …* This is easier to follow than starting with how you got there.
- **Do not promise a date on the spot that you cannot meet**: *Let me check with the team and get back to you by noon tomorrow, your time.*
- **Bad news comes with a plan**: as soon as you have stated the problem, give the action and the new date.
- **The customer uses wrong data in front of everyone**: in the meeting, first show that you take the concern seriously. Do not argue about who is right, and do not give a number you have not checked. Only say when you will have the result: *Thanks for raising this. Let me go through the numbers with you right after this meeting. I'll send everyone the confirmed data by 5 pm today, your time.* After the meeting, first check the numbers with that person alone. The same day, send the checked data to **everyone who was in the meeting**. State which version counts, and do not name who used the wrong one. If your own numbers were wrong, say so. If the customer is about to make a decision based on that number, ask them to wait until it is checked.

!!! note "What has a source, and what is this handbook's advice"
    - With a source: sending the agenda first, giving each item a time, stating who decides, and waiting a few seconds after a question. See the footnotes. The research on waiting was done in classrooms, not in customer meetings.
    - This handbook's advice: how to split the 30 minutes, minutes within 2 hours, the two kinds of items when nobody replies, and what to say when nobody speaks or someone uses wrong data.
    - The Falcon line example is fictional, and this handbook wrote the English sample sentences.

## Check yourself

1. In tomorrow's meeting, you need the customer to approve some money. What do you find out before the meeting? What goes into the agenda?
2. In the meeting, someone else says, "Ken will send the document on Monday." Ken says nothing. Is this settled? What do you do next?
3. The customer asks you, in the meeting, to promise a date you are not sure about. How do you answer in English?
4. The minutes have two items: Ken agreed in the meeting to send a document on Monday, and the customer adds a booster valve for RMB 8,000. Nobody replied to the minutes, and the deadline for corrections has passed. Which item can you act on, and which one can you not?
5. In front of their boss, the customer uses an old report to say that your yield is poor. What do you say in the meeting? What do you send afterward, and to whom?

??? note "Answers"
    Question 1: find out who has the authority to approve the money, and ask them to join. In the agenda, give it its own line: who decides what, with the amount and the change number.

    Question 2: no. The owner has to agree personally. If Ken is there, ask right away: *Ken, you'll send the document by 5 pm on Monday. Is that right?* If Ken is not, confirm it with Ken separately after the meeting.

    Question 3: *Let me check with the team and get back to you by noon tomorrow, your time.* Give the time of your answer, not the date they want.

    Question 4: you can act on Ken's document. The booster valve costs money, and no reply does not count as agreement: do not order it yet, keep working to the current version, and keep chasing the written reply.

    Question 5: take the concern seriously, do not argue, and say only when you will have the result. Check the numbers with the customer alone after the meeting. The same day, send them to everyone who was there, and say which version counts.

## Next step

Write the agenda email for your next meeting. Put the decision you need in the subject line, and send it one day ahead.

- After the meeting: [meeting minutes template](../reference/templates/meeting-minutes.md)

[^agenda]: [University of Minnesota Extension: Planning an effective meeting agenda](https://extension.umn.edu/leadership-development/planning-effective-meeting-agenda): send the agenda before the meeting, give each item a realistic time slot, and work out who makes each decision and how. It does not say how many days ahead.
[^wait]: [Kent State University: Wait Time](https://www.kent.edu/ctl/wait-time-making-space-authentic-learning), citing research by Mary Budd Rowe: when teachers waited 3 seconds or more after a question, students' answers and attitudes changed clearly, usually for the better.
