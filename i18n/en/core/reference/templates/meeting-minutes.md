---
source: core/reference/templates/meeting-minutes.md
source_sha: 3cbbb1c88f75
description: "Meeting minutes template in English for customer project meetings: decisions, items waiting for written approval, action items with owners and due dates, open items, and a completed example."
---

# Meeting minutes template

Send them within 2 hours after the meeting. The first half of this page is the blank template. The second half is a [completed customer version](#example). For how to run the meeting, see [Run a customer meeting in English](../../how-to/english-customer-meeting.md). "Falcon" is this handbook's example project: put your own project name there.

```markdown
Subject: [Falcon] Weekly Review Minutes — YYYY-MM-DD

Attendees: 
Absent: 

## 1. Decisions (settled in the meeting; write who agreed)
1.

## 2. Waiting for Written Approval
Everything that spends money, changes scope, dates or acceptance criteria, or accepts a risk goes here. If there is nothing, write None.

| # | What | Approver | Reply by (day and time) | Until then |
|---|---|---|---|---|
| P1 | | | | |

Please reply "Approved" or "Not approved" for each item. No reply means not approved.

## 3. Action Items
| # | Action | Owner (one person) | Due | Status |
|---|---|---|---|---|
| 1 | | | | Open |

## 4. Discussion Notes
-

## 5. Open Items (include questions nobody answered)
-

Next meeting: YYYY-MM-DD HH:MM (time zone)

Please send any corrections by YYYY-MM-DD HH:MM (time zone). After that, we will work from this version.
This does not apply to section 2. Those items need your written reply.
```

**Why section 2 stands on its own**: a customer who does not reply to the minutes has not agreed to spend money, move a date or accept a risk. Without a written reply, keep working to the current version. See [Manage a change](../../how-to/change-control.md).

## Completed example: Falcon line, week 13 weekly meeting { #example }

A fictional project; the names and numbers are illustrative. For the background, see the [weekly report](weekly-report.md#example) of the same week. P2 came up only in the meeting, so it is not in the weekly report. SAT = site acceptance test. MES = manufacturing execution system. CR = change request.

> **Subject: [Falcon] Weekly Review Minutes, Aug 7, 2026: 2 items need your approval**
>
> **Attendees:** Dana (Customer A), Ken (Factory F), Li Wei and [your name] (Equipment Supplier T)
>
> **Absent:** None
>
> **1. Decisions**
>
> 1. SAT starts on Thursday, Aug 13, at 9:00. Agreed by Dana and Ken.
> 2. Li Wei sends a daily update by 18:00 until SAT is finished. Agreed by all.
>
> **2. Waiting for written approval**
>
> | # | What | Approver | Reply by | Until then |
> |---|---|---|---|---|
> | P1 | CR-005: add a booster valve. Cost: RMB 8,000, paid by Customer A. | Dana | Mon, Aug 10, 12:00 | We will not order the valve. The full-line run can't start. |
> | P2 | If the MES document does not arrive on Aug 10, run SAT without the MES test and do that test by Aug 21. Risk: we may find MES problems only one week before mass production. | Dana | Tue, Aug 11, 12:00 | The MES test stays in the SAT scope. |
>
> Please reply "Approved" or "Not approved" for each item. No reply means not approved.
>
> **3. Action items**
>
> | # | Action | Owner | Due | Status |
> |---|---|---|---|---|
> | 1 | Send the MES interface document | Ken | Mon, Aug 10, 17:00 | Open |
> | 2 | Install the booster valve (in stock locally, takes half a day) | Li Wei | Mon, Aug 10, 18:00 | Waiting for P1 |
> | 3 | Finish debugging the last 3 stations | Li Wei | Mon, Aug 10, 18:00 | Open |
> | 4 | Confirm that 5,000 real parts will be on site by Aug 11 | Ken | Mon, Aug 10, 12:00 | Open |
>
> **4. Discussion notes**
>
> - Air pressure on site is 0.45 MPa. The line needs 0.5 MPa. Ken said the factory can't raise the main supply before SAT.
>
> **5. Open items**
>
> - Operator training date: no answer in the meeting. We will ask again on Aug 10.
>
> **Next meeting:** Monday, Aug 10, 15:00 (factory time), 15 minutes
>
> Please send any corrections by Monday, Aug 10, 12:00 (factory time). After that, we will work from this version. This does not apply to section 2. Those items need your written reply.
