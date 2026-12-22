# 会议纪要模板

会后 2 小时内发出。上半页是空白模板，下半页是[填好的英文客户版](#example)。会怎么开，见[主持英文客户会议](../../how-to/english-customer-meeting.md)。

```markdown
Subject: [项目名] Weekly Review Minutes — YYYY-MM-DD

- Attendees: 
- Absent: 

## 1. Decisions 决定事项（会上已定，写明谁同意）
1.

## 2. Waiting for Written Approval 等书面批准
花钱，改范围、日期或验收标准，接受风险，都写在这里。没有就写 None。

| # | What 批什么 | Approver 谁批 | Reply by 哪天几点前 | Until then 批之前怎么做 |
|---|---|---|---|---|
| P1 | | | | |

Please reply "Approved" or "Not approved" for each item. No reply means not approved.

## 3. Action Items 行动项
| # | Action | Owner（一个人） | Due | Status |
|---|---|---|---|---|
| 1 | | | | Open |

## 4. Discussion Notes 讨论要点
-

## 5. Open Items 遗留问题（没答复的也写）
-

Next meeting: YYYY-MM-DD HH:MM（时区）

Please send any corrections by YYYY-MM-DD HH:MM（时区）. After that, we will work from this version.
This does not apply to section 2. Those items need your written reply.
```

**第 2 节为什么单列**：客户没回纪要，不等于同意花钱、改日期或接受风险。没收到书面回复，就按现行版本做，见[管好一次变更](../../how-to/change-control.md)。

## 填好的例子：Falcon 线第 13 周周会 { #example }

虚构项目，人名和数字是示意。背景见同一周的[周报](weekly-report.md#example)；P2 是会上才提出的，所以周报里没有。

> **Subject: [Falcon] Weekly Review Minutes, Aug 7, 2026: 2 items need your approval**
>
> **Attendees:** Dana (Customer A), Ken (CM F), Li Wei and [your name] (Equipment Maker T)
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
> | 3 | Finish debugging the last 3 stations | Li Wei | Tue, Aug 11, 12:00 | Waiting for action 2 |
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
