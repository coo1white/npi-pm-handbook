---
source: english/mil-review-meeting.md
source_sha: 04c4699f93f2
description: "English for running a 15-minute issue-list (MIL) meeting with the customer: new, late and ready-to-close items, with phrases and two conversations."
---

# Go through the issue list with the customer: run a 15-minute MIL meeting in English

> Category: project meetings · Added: 2026-12-22

## Situation

The Falcon line (a fictional project) is in its pilot build. There are 21 open issues on the MIL (master issue list). Every day, Customer A's PM (project manager) and quality engineer go through it with you online (they are in your time zone), and you have only 15 minutes. You are the PM, and you run the meeting in English. All numbers are illustrative and match the examples in [Run a MIL meeting and drive issues to closure](../core/how-to/run-mil.md) and the [MIL template](../core/reference/templates/mil.md).

## Goals

- Cover only three kinds of issues: **new, overdue, and ready to close**. Do not read out the ones that are moving normally.
- Every issue leaves the meeting with **one owner and one date**.
- To close an issue, show the data first, and let the customer say yes. If the customer does not agree, ask right then what they need to see.

## Key phrases

⭐ Learn these 3 sentences first.

### 1. Opening: the numbers first, then the three kinds

*We have 21 open items, up from 18 last time. One is an A item, and two are late. We have 15 minutes, so let's cover three things only: new items, late items, and items we'd like to close.*

### 2. New: set the owner and the date

| What you want to say | English | Say it to |
|---|---|---|
| What you see, with data | *The feeder at station 1 jams about three times an hour. UPH is down to 520.* | Customer |
| Set the severity | *We rate this as a B item. Do you agree?* | Customer |
| Give the owner and the date | *Leo from our equipment team owns it. It's due on Thursday.* | Customer |
| When nobody takes it | ⭐ *Who can own this one? I need one name and one date.* | Team |

UPH = units per hour.

### 3. Late: the reason, the new date, the support you need

| What you want to say | English |
|---|---|
| Say directly that it is late | *MIL-041 is late. It was due on August 21.* |
| The reason in one sentence | *The counter that tracks bit life isn't running yet. We're waiting for the software.* |
| The new date | *The new date is August 31. This is the first time we've moved it.* |
| How the product is protected until then | *Until then, if a unit fails the torque check, we re-tighten it by hand.* |
| Ask for support | *We need one thing from you: please keep the night shift running this week. Can you confirm by noon today?* |

### 4. Asking to close: show the data first

| What you want to say | English |
|---|---|
| Bring it up | ⭐ *We'd like to close MIL-041. Here's the data.* |
| Before and after the fix | *Before the fix, 24 out of 2,000 units failed. That's 1.2%. After the fix, we ran 6,000 units over three days with zero failures.* |
| Is the number of units enough? | *The target is 0.1% or less. To show that, we need 3,000 units with zero failures. We ran 6,000.* |
| Ask the customer to confirm | *Are you OK with closing it?* |

### 5. When the customer does not agree to close

Do not argue. Turn "I'm not comfortable" into a condition you can write down: accept it → ask for the condition → give a date → state the current status.

| What you want to say | English |
|---|---|
| Accept it | *Understood. We'll keep it open.* |
| Ask for the condition | ⭐ *What do you need to see to close it?* |
| Agree on it | *So if we run two more night shifts with zero failures, we can close it. Is that right?* |
| Put it on the list; the status stays | *I'll add that condition to the list. For now, the status is still Verifying, and we'll keep re-tightening by hand.* |

### 6. Getting back on topic, and closing the meeting

| What you want to say | English |
|---|---|
| Move it to a separate call, and set the time now | *That's a good point, but it needs more time. Let's take it offline. I'll set up a call with you and Leo at 2 pm today.* |
| Go back to the list | *Back to the list. The next item is MIL-041.* |
| Repeat: who, what, by when | *To recap: Leo will fix the feeder by Thursday. The counter goes live tomorrow. You'll confirm the night shift by noon.* |
| Check for gaps; what happens next | *Did I miss anything? I'll send the updated list within 10 minutes.* |

## Example conversation

The same issue, MIL-041: on Monday it is late, and on Friday you ask to close it. Only the main parts are shown, not every issue. Your lines are in **bold**.

### Monday, August 24: new and late items

> **PM:** **Let's get started. We have 21 open items, up from 18 last time. Two are late. We'll cover new items and late items. We have nothing to close today.**
>
> **PM:** **First, a new one. The feeder at station 1 jams about three times an hour, and UPH is down to 520. It's a B item. Leo from our equipment team owns it, and it's due on Thursday.**
>
> **Customer:** Maybe it's the tray. Actually, I have some questions about the whole tray design.
>
> **PM:** **That's a good point, but it needs more time. Let's take it offline. I'll set up a call with you and Leo at 2 pm today. Back to the list. Next is MIL-041, the torque failures at station 2. This one is late. It was due on August 21.**
>
> **Customer:** What happened?
>
> **PM:** **The counter that tracks bit life isn't running yet. We're getting the software today. The new date is August 31.**
>
> **Customer:** Why do you need another week?
>
> **PM:** **The counter goes live tomorrow morning. Then we need three days of data, including nights. Until then, if a unit fails the torque check, we re-tighten it by hand. We need one thing from you: please keep the night shift running this week. Can you confirm by noon today?**
>
> **Customer:** OK, I'll check.
>
> **PM:** **Thanks. To recap: Leo will fix the feeder by Thursday. The counter goes live tomorrow. You'll confirm the night shift by noon. Did I miss anything?**

### Friday, August 28: you ask to close it, and the customer does not agree

> **PM:** **We'd like to close MIL-041. Before the fix, 24 out of 2,000 units failed. That's 1.2%. After the fix, we ran 6,000 units over three days with zero failures. The target is 0.1% or less.**
>
> **Customer:** Most of the failures were on the night shift. Did you test that?
>
> **PM:** **Yes. The data includes the night shift, and we ran the bit up to its 20,000-cycle limit.**
>
> **Customer:** I'm still not comfortable. I don't want to close it yet.
>
> **PM:** **Understood. We'll keep it open. What do you need to see to close it?**
>
> **Customer:** Two more night shifts with zero failures.
>
> **PM:** **OK. We'll run tonight and tomorrow night, and I'll send you the data on Monday, August 31. If it's still zero, can we close it then?**
>
> **Customer:** Yes, that works.
>
> **PM:** **Great. I'll add that condition to the list. Until then, the status is still Verifying, and we'll keep re-tightening by hand.**

## Key terms

| Term | What it means | Notes |
|---|---|---|
| open item | An issue that is not closed yet | *21 open items* |
| owner, DRI | The one person who is responsible | DRI = Directly Responsible Individual, used by some customers |
| due date, ECD | The planned day of completion | ECD = Estimated Completion Date |
| verifying | The fix is in place, and you are collecting data to prove it | Some customers write *monitoring*. Check first that you both mean the same thing |
| closure criteria | What has to be true before the issue can close | *Criteria* is plural. In speech: *what you need to see to close it* |
| go live | Start working for real | |
| bit-life counter | Counts how many screws a bit has driven | The first time, say what it does: *the counter that tracks bit life* |

## Common mistakes

| ❌ Often said | ✅ Better | Why |
|---|---|---|
| *We suggest to close this item.* | *We suggest **closing** this item.* / *We'd like **to close** this item.* | *Suggest* takes *-ing*, not *to do*. |
| *We will finish it until Thursday.* | *We'll finish it **by** Thursday.* | Use *by* for "no later than Thursday". *Until* means it goes on up to that point: *We'll keep checking until Thursday.* |
| *Let's discuss about it offline.* | *Let's **discuss it** offline.* | *Discuss* takes the topic directly, with no *about*. |
| *This item is closed.* (before the customer has said yes) | *We'd like to close this item. Here's the data.* | If an issue involves the customer, it closes only when the customer confirms. If you announce it first and show the data later, it sounds as if you are only informing them of a decision you have already made. |

## Practice

??? question "1. The customer asks: The fixture is fixed. Can we close this one? What you know: it is an A item, and the defect rate was 0.6% before the fix. You have run only 100 units, and you need 5,000 units over 3 days."
    Possible answer: *Not yet. We've only run 100 units. This is an A item, so we need 5,000 units over three days with zero failures. The status is still Verifying.*

    When you do not have enough data, it is better to say so yourself than to wait until the customer asks. For how to work out the 5,000 units, see the [severity table](../core/how-to/run-mil.md#set-the-severity-first).

??? question "2. Correct this sentence: We suggest to close it, we will send the data until Monday."
    Possible answer: *We suggest closing it. We'll send the data by Monday.* (Three corrections: *closing*, *by*, and two complete sentences cannot be joined with only a comma.)

## Related pages

- [Run a MIL meeting and drive issues to closure](../core/how-to/run-mil.md): how to split 15 minutes, severity, closure criteria
- [Run a customer meeting in English](../core/how-to/english-customer-meeting.md): how to run a 30-minute weekly meeting
- [An issue is stuck: escalate it in English](escalate-an-issue.md): a late item reaches the time limit with no progress
- [The customer raises a concern](customer-concern-response.md): the customer keeps asking, and you do not have the answer yet
