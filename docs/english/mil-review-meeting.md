# 和客户过问题清单：用英文主持 15 分钟的 MIL 会

> 分类：项目会议 · 收录：2026-12-22

## 情境

Falcon 线（虚构项目）在试产。问题清单（MIL, Master Issue List）上有 21 条未关，A 客户的项目经理和质量工程师每天上线和你过一遍（和你同一个时区），只有 15 分钟。你是项目经理，用英文主持。数字都是示意，和[开 MIL 会并推动闭环](../core/how-to/run-mil.md)、[MIL 模板](../core/reference/templates/mil.md)里的例子一致。

## 目标

- 只过三类：**新增、逾期、申请关闭**。正常推进的不念。
- 每条离开时都有**一个负责人、一个日期**。
- 要关的先给数据，由客户点头。客户不同意，就当场问清楚「看到什么才能关」。

## 核心句型

⭐ 先背这 3 句。

### 1. 开场：先报数，再定三类

*We have 21 open items, up from 18 last time. One is an A item, and two are late. We have 15 minutes, so let's cover three things only: new items, late items, and items we'd like to close.*

### 2. 新增：定负责人和日期

| 想表达 | 英文 | 对谁说 |
|---|---|---|
| 说现象和数据 | *The feeder at station 1 jams about three times an hour. UPH is down to 520.* | 客户 |
| 定严重度 | *We rate this as a B item. Do you agree?* | 客户 |
| 报负责人和日期 | *Li from our equipment team owns it. It's due on Thursday.* | 客户 |
| 没人认领时 | ⭐ *Who can own this one? I need one name and one date.* | 团队 |

### 3. 逾期：原因、新日期、要什么支持

| 想表达 | 英文 |
|---|---|
| 直接说晚了 | *MIL-041 is late. It was due on August 21.* |
| 一句话原因 | *The counter that tracks bit life isn't running yet. We're waiting for the software.* |
| 新日期 | *The new date is August 31. This is the first time we've moved it.* |
| 晚的这几天怎么保护产品 | *Until then, if a unit fails the torque check, we re-tighten it by hand.* |
| 要支持 | *We need one thing from you: please keep the night shift running this week. Can you confirm by noon today?* |

### 4. 申请关闭：先拿数据

| 想表达 | 英文 |
|---|---|
| 提出来 | ⭐ *We'd like to close MIL-041. Here's the data.* |
| 对策前后 | *Before the fix, 24 out of 2,000 units failed. That's 1.2%. After the fix, we ran 6,000 units over three days with zero failures.* |
| 数量够不够 | *The target is 0.1% or less. To show that, we need 3,000 units with zero failures. We ran 6,000.* |
| 请客户确认 | *Are you OK with closing it?* |

### 5. 客户不同意关闭

不争，把「不放心」变成一个写得下来的条件：接住 → 问条件 → 给日期 → 说清楚现在的状态。

| 想表达 | 英文 |
|---|---|
| 接住 | *Understood. We'll keep it open.* |
| 问条件 | ⭐ *What do you need to see to close it?* |
| 约定下来 | *So if we run two more night shifts with zero failures, we can close it. Is that right?* |
| 写进清单，状态不变 | *I'll add that condition to the list. For now, the status is still Verifying, and we'll keep re-tightening by hand.* |

### 6. 跑题拉回，收尾复述

| 想表达 | 英文 |
|---|---|
| 换个时间单独谈，马上约好 | *That's a good point, but it needs more time. Let's take it offline. I'll set up a call with you and Li at 2 pm today.* |
| 回到清单 | *Back to the list. The next item is MIL-041.* |
| 复述：谁、做什么、什么时候 | *To recap: Li will fix the feeder by Thursday. The counter goes live tomorrow. You'll confirm the night shift by noon.* |
| 查漏、会后 | *Did I miss anything? I'll send the updated list within 10 minutes.* |

## 示范对话

同一条 MIL-041，周一说逾期，周五申请关闭。只摘重点，没有每条都写。**粗体**是你说的话。

### 周一，8 月 24 日：新增和逾期

> **PM:** **Let's get started. We have 21 open items, up from 18 last time. Two are late. We'll cover new items and late items. We have nothing to close today.**
>
> **PM:** **First, a new one. The feeder at station 1 jams about three times an hour, and UPH is down to 520. It's a B item. Li from our equipment team owns it, and it's due on Thursday.**
>
> **Customer:** Maybe it's the tray. Actually, I have some questions about the whole tray design.
>
> **PM:** **That's a good point, but it needs more time. Let's take it offline. I'll set up a call with you and Li at 2 pm today. Back to the list. Next is MIL-041, the torque failures at station 2. This one is late. It was due on August 21.**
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
> **PM:** **Thanks. To recap: Li will fix the feeder by Thursday. The counter goes live tomorrow. You'll confirm the night shift by noon. Did I miss anything?**

### 周五，8 月 28 日：申请关闭，客户不同意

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

## 关键词

| 中文 | 英文 | 备注 |
|---|---|---|
| 未关的问题 | open item | *21 open items* |
| 负责人 | owner, DRI | DRI = Directly Responsible Individual，有的客户这么叫 |
| 计划完成日 | due date, ECD | ECD = Estimated Completion Date |
| 验证中 | verifying | 有的客户写 *monitoring*，先对齐是不是同一个意思 |
| 关闭标准 | closing condition | 有的客户写 *closure criteria*。嘴上说 *what you need to see to close it* |
| 上线启用 | go live | |
| 批头寿命计数 | bit life counter | 第一次提要说清是干什么的：*the counter that tracks bit life* |

## 易错点

| ❌ 常见说法 | ✅ 改成 | 为什么 |
|---|---|---|
| *We suggest to close this item.* | *We suggest **closing** this item.* / *We'd like **to close** this item.* | *suggest* 后面接 *-ing*，不接 *to do*。 |
| *We will finish it until Thursday.* | *We'll finish it **by** Thursday.* | 「周四前做完」用 *by*。*until* 是「一直持续到」：*We'll keep checking until Thursday.* |
| *Let's discuss about it offline.* | *Let's **discuss it** offline.* | *discuss* 直接接要谈的事，不加 *about*。 |
| *This item is closed.*（客户还没点头） | *We'd like to close this item. Here's the data.* | 涉及客户的问题，客户确认了才算关。先宣布再给数据，听起来像在通知对方。 |

## 练一练

??? question "1. 客户问：治具改好了，这条能关了吗？这是 A 类，对策前不良率 0.6%，目前只跑了 100 片，要跑 5000 片、3 天。"
    参考说法：*Not yet. We've only run 100 units. This is an A item, so we need 5,000 units over three days with zero failures. The status is still Verifying.*

    数据不够时，自己先说不关，比被客户问出来好。5000 片怎么算的，见[严重度表](../core/how-to/run-mil.md)。

??? question "2. 改错：We suggest to close it, we will send the data until Monday."
    参考说法：*We suggest closing it. We'll send the data by Monday.*（三处：*closing*、*by*，两个句子不能只用逗号连）

## 相关

- [开 MIL 会并推动闭环](../core/how-to/run-mil.md)：15 分钟怎么分、严重度、关闭标准
- [主持英文客户会议](../core/how-to/english-customer-meeting.md)：30 分钟周会的流程
- [问题推不动了：用英文升级](escalate-an-issue.md)：逾期条目到了时限还没进展
- [客户提出疑虑，怎么回应](customer-concern-response.md)：客户追问、你还没有答案时
