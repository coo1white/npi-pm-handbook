# 产线刚停，30 分钟内用英文通知客户

> 分类：现场异常 · 收录：2026-12-22

## 情境

周三 14:20，2 号线连续 3 件溢胶（glue overflow），到了和客户约定的停线标准：**连续 3 件不良，或 1 小时内累计 5 件不良，只算同一道工序、同一种不良**。你停了线。原因还不知道，但 14:50 前要通知 A 客户，然后按时更新，直到复线。

A 客户的项目经理在欧洲，比工厂晚 5 小时（冬令时晚 6 小时）；他们的质量工程师在现场。数字都是示意，时间线如下（日期按 2027 年日历）：

| 工厂时间（ICT, UTC+7） | 客户时间（CEST, UTC+2） | 发生了什么 |
|---|---|---|
| 14:00 | 09:00 | 整点抽检合格，这是最后一次确认是好的 |
| 14:20 | 09:20 | 连续 3 件溢胶，停线 |
| 14:35 | 09:35 | 打电话通知 |
| 14:45 | 09:45 | 发文字通知 |
| 15:30 | 10:30 | 第 1 次更新 |
| 16:30 | 11:30 | 第 2 次更新 |
| 17:20 | 12:20 | 首件合格，批准复线 |
| 17:30 | 12:30 | 复线 |
| 17:40 | 12:40 | 发复线通知 |

## 目标

- 第一次通知说清四件事：**现象、影响范围、已做的动作、下次更新时间**。原因不知道，就说不知道。
- 到点就更新，没有进展也发。别让客户来催。
- 复线通知写清三件事：谁批准的、首件结果、加严检查到什么时候。

## 核心句型

⭐ 先背这 3 句。

### 1. 第一次通知：四件事

顺序：现象 → 影响范围 → 已做的动作 → 下次更新时间。原因不知道，就直说 ⭐ *We don't know the cause yet.*

范围怎么定：从最后一次确认是好的，到停线，中间做的全算，见[围堵怎么写](../core/how-to/write-faca.md)。查过了才能说 ⭐ *They're all on hold, and none have shipped.* 没查完就说 *We're still checking if any have shipped.* 已经有货到了客户那边，就请对方马上扣下：*60 of them have already reached you. Please put them on hold now. I'll send you the serial numbers in ten minutes.* 邮件写法见[处理现场异常](../hardware/how-to/handle-line-abnormality.md)的第一封邮件。

客户那边是半夜，文字通知也照样在 30 分钟内发。电话先打给事先约好的人，如客户的现场质量工程师；等项目经理上班，再给他们打一次。

**电话版**（约 30 秒，说完停下来听客户问。文字里写 14:20，口头说 *two-twenty*）：

> *Hi, this is [Name] from the factory. Line 2 is down. It stopped at 2:20 our time, about 15 minutes ago. We found glue overflow on three units in a row. About 100 units may be affected. That's everything we've made since the last good check. They're all on hold, and none have shipped. We don't know the cause yet. I'll send you this in writing in ten minutes. The next update is at 10:30 your time.*

**即时消息版**（挂了电话就发，客户能直接转给老板）：

> **Line 2 stopped: notice #1, Wed April 21, 14:45 ICT / 09:45 CEST**
>
> - **What happened:** glue overflow on 3 units in a row at 14:20 ICT. Line stopped.
> - **Affected:** about 100 units, made between 14:00 and 14:20 ICT. None shipped.
> - **Done so far:** all 100 units are on hold. We're checking every one.
> - **Cause:** not known yet.
> - **Next update:** 15:30 ICT / 10:30 CEST

### 2. 定时更新

每次发新的一条，编号加一。先说线停着还是开着。

| 情况 | 英文 |
|---|---|
| 有进展（15:30） | *Update #2. The line is still down. We've checked all 100 units: 12 are bad, and 88 are good. All 100 stay on hold. Next update at 16:30 ICT / 11:30 CEST.* |
| 有怀疑，没证实（16:30） | *Update #3. The line is still down. All 12 bad units were made after a needle change at 14:15. We think it's linked, but we haven't proved it yet. We'll run five trial units next. Next update at 17:40 ICT / 12:40 CEST.* |
| 没有进展也要发 | *No change since the last update. The line is still down, and we're still testing. Next update at 16:30 ICT / 11:30 CEST.* |

### 3. 客户追问

| 客户问 | 你答 | 别说 |
|---|---|---|
| *Will this affect my shipment?* | *Not if we restart by noon tomorrow, our time. We need 500 more units for Friday. That's about two hours of running.* | *No problem.* |
| | （没算过）*I don't know yet. I'll check our stock and tell you by 10:30 your time.* | |
| *Whose fault is it?* | *It's too early to say. It's our line, so we're handling it. When we have the evidence, I'll share it with you.* | *It's the operator.* / *It's the material.* |
| *When will the line restart?* | ⭐ *I can't give you a time yet. Three things have to happen first. We finish the check, the first five units pass, and your engineer approves.* | *Soon.* / *Maybe in one hour.* |

追问变成长谈，用[客户提出疑虑](customer-concern-response.md)的 B 路线。

### 4. 和现场外籍技术员说话

一句话只说一个动作。说完请对方复述，不要问 *Do you understand?*，对方多半会说 *yes*。

| 要他做什么 | 英文 |
|---|---|
| 有人有危险 | *Press the E-stop! Is anyone hurt?* |
| 停 | *Stop the line, please. Don't restart it until I say so.* |
| 别动 | *Don't touch anything. Leave it as it is.* |
| 别清报警 | *Don't clear the alarm. We need the log.* |
| 隔离 | *Put these units on hold. Red tag, red box. Don't mix them with good units.* |
| 拍照 | *Take photos first, then move the parts. One from far away, one close up, with a ruler.* |
| 请他复述 | *Can you tell me what you'll do first?* |
| 换班交接 | *The line restarted at 5:30. We changed one thing: the glue needle at station 3.* |
| | *These 100 units are on hold. Don't use them.* |
| | *Check every unit for glue overflow. If you find a bad one, call me. If you find three in a row with glue overflow, or five in one hour, stop the line.* |

### 5. 复线通知

先首件合格，再批准，再复线，最后发通知。谁有权批准，事先和客户约好。

> **Line 2 restarted: notice #4, Wed April 21, 17:40 ICT / 12:40 CEST**
>
> - **Restarted:** 17:30 ICT / 12:30 CEST. The line was down for 3 hours and 10 minutes.
> - **Approved by:** our quality manager and your on-site quality engineer, at 17:20 ICT.
> - **First units:** we changed the needle and checked its position. The first 5 units all passed.
> - **Extra check:** we're checking 100% of units for glue overflow until the permanent fix is proven. That will be Monday, April 26 at the earliest. We'll ask you before we stop.
> - **On hold:** 12 bad units and 88 good units. We won't ship the 88 without your OK.
> - **Friday's shipment:** no change.
> - **Root cause:** not confirmed yet. Next update by Friday, April 23, 17:00 ICT / 12:00 CEST.

复线不等于结案。根因报告怎么讲，见[良率掉了，用英文讲 FACA](yield-drop-faca-call.md)。

## 示范对话（14:35 的电话，接着电话版往下）

**粗体**是你说的话。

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

## 关键词

| 中文 | 英文 | 备注 |
|---|---|---|
| 停线 | line stop, the line is down | *down* 是「停着」，不是「下降」 |
| 复线 | restart, resume production | |
| 隔离待判 | put on hold | 正式报告里也写 *quarantine* |
| 可疑品 | suspect units | 查完之前不要叫 *bad units* |
| 首件 | first units, first article | 正式的首件检验是 *first article inspection (FAI)* |
| 加严检查 | extra check, tightened inspection | 说清查什么、查到什么时候 |
| 换班交接 | shift handover | |

## 易错点

| ❌ 常见说法 | ✅ 改成 | 为什么 |
|---|---|---|
| *The line is stop.* | *The line **stopped** at 14:20.* / *The line **is down**.* | *stop* 是动词，说已经发生的事用过去式；说现在停着，用 *is down*。 |
| *We stopped **to run** the line.* | *We stopped **running** the line.* | *stop doing* 是停下这件事；*stop to do* 是停下来去做这件事，意思正好反了。 |
| *Three **continuous** defects.* | *Three defects **in a row**.* | *continuous* 是「不间断」，如 *continuous flow*。一件接一件，用 *in a row* 或 *consecutive*。 |
| *Don't move!*（想说东西别动） | *Don't **touch** anything.* | *Don't move!* 是叫人站住不许动。 |
| *Next update at 15:30.*（没写时区） | *15:30 ICT / 10:30 CEST* | 客户会按自己的时间等。口头说 *our time / your time*。 |

## 练一练

??? question "1. 15:10，1 号线连续 3 件漏螺丝，停线。最后一次抽检合格是 15:00，之后做了 50 件，都已隔离，没出货。原因不明，16:00 再更新。客户比你晚 5 小时。用电话说完。"
    参考说法：*Line 1 is down. It stopped at 3:10 our time. We found three units in a row with missing screws. About 50 units may be affected. They're all on hold, and none have shipped. We don't know the cause yet. The next update is at 11:00 your time.*

??? question "2. 改错：The line is stop because three continuous defects, we will recover soon."
    参考说法：*We stopped the line because we found three units in a row with the same defect. I can't give you a restart time yet. The next update is at 15:30 ICT / 10:30 CEST.*（*stopped*、*in a row*；两句话不能只用逗号连；*soon* 换成确定的更新时间）

??? question "3. 夜班技术员来接班。交接三件事：换过 3 号站针头；红箱里的不能用；到停线标准就停。"
    参考说法：*We changed the glue needle at station 3. Don't use the units in the red box. If you find three units in a row with the same defect, or five in one hour, stop the line.* 最后加一句：*Can you tell me what you'll check first?*

## 相关

- [处理现场异常](../hardware/how-to/handle-line-abnormality.md)：停线、通知、找变化点的完整流程
- [客户提出疑虑](customer-concern-response.md)：客户先发现问题，或者原因要查好几天
- [良率掉了，用英文讲 FACA](yield-drop-faca-call.md)：根因查清以后怎么讲
- [我们这边要晚了，主动告诉客户](report-a-delay.md)：停线真的影响了交期
