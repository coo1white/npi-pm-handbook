# 第一次项目启动会：把范围、验收、日期和规则当场说定

> 分类：项目会议 · 收录：2026-12-22

## 情境

Falcon 线（虚构项目）开工第二天，2026 年 5 月 12 日，周二。你是设备商的项目经理，主持和客户的第一次启动会（kickoff），一小时。对面是 A 客户的项目经理 Dana 和代工厂 F 的 Ken，你这边有设备负责人 Li Wei。

**会前把要定的写成一页纸**，会上逐行过。节点取自[排项目进度计划](../core/how-to/build-schedule.md)，其余日期和数字是示意。

| 要定的 | 你提出的版本 |
|---|---|
| 范围 | 做：4 条线（每条 6 个工站）、安装、培训、接入 MES。不做：厂房的电、气、网络施工，改客户的 MES |
| 验收 | UPH ≥ 600：连续跑 4 小时，含停机，只数良品。直通率（FPY）≥ 99%：500 片真实物料，返工的不算过，来料不良单列。Cpk ≥ 1.33：50 片 |
| 首条线节点 | DR 5/29 · FAT 7/17 · 出货 7/24 · SAT 8/14 · 量产 8/28 |
| 要客户准备 | 现场条件表 5/22 · 500 片真实物料 7/3 |
| 批变更 | 会上问清：谁能批，多少钱以内，动节点归谁批 |

!!! warning "先和团队算过，再提 UPH 的测法"
    节拍正好 6 秒，一停机就不到 600。含停机、只数良品还要 600，按 OEE 85% 倒推，节拍要做到 6 × 0.85 = 5.1 秒，见[算例](../hardware/reference/metrics.md#uph-oee-example)。做不到就别在会上提。

## 目标

- 散会时，上面每一行都有结论：**同意，或者谁在哪天几点前答复**。
- 模糊的要求（*fast*、*high quality*）都变成数字，或者变成一条有日期的待办。
- 会上听到的新要求不当场答应。

## 核心句型

⭐ 先背这 3 句。

### 1. 开场和介绍

| 想表达 | 英文 |
|---|---|
| 介绍自己 | *Hi everyone, I'm [name], your project manager and main contact for this project.* |
| 今天要什么结果 | *By the end of this meeting, we want to agree on five things: scope, acceptance, dates, contacts, and how we work together.* |
| 介绍我方的人 | *This is Li Wei, who's responsible for the equipment.* |
| 请对方介绍 | *Could you each tell us your name and what you're responsible for?* |

### 2. 范围：做什么，不做什么

| 想表达 | 英文 |
|---|---|
| 做什么 | *The scope is four lines, with six stations each. It includes installation, training, and the connection to your MES.* |
| 不做什么 | *It doesn't include power, air, or network work in the building, or changes to the MES itself.* |
| 确认没漏 | ⭐ *Is anything missing from this list? If it's not on the list, it's not in scope.* |

### 3. 指标怎么测

| 想表达 | 英文 |
|---|---|
| UPH | *For UPH, we'll run the line for four hours, including stops. We only count good parts. The target is 600 an hour, so that's 2,400 good parts.* |
| 直通率 | *For first-pass yield, we'll run 500 real parts. Reworked parts don't count as good. We'll list bad incoming parts separately, and they don't count either way.* |
| 写下来，双方签 | *I'll send you the draft by 5 pm on Friday, May 15, factory time. Can we both sign the final version by Friday, June 5?* |

### 4. 日期，和要客户准备的

| 想表达 | 英文 |
|---|---|
| 首条线节点 | *For line 1, the design review is on May 29, FAT is on July 17, and SAT is on August 14. Mass production starts on August 28.* |
| 要物料 | ⭐ *To hold the FAT date, we need 500 real parts at our factory by Friday, July 3. Who can own that?* |
| 晚了会怎样 | *If the parts come late, we can't finish the yield test on time.* |

### 5. 谁批变更，问题走哪里

| 想表达 | 英文 |
|---|---|
| 谁能批 | ⭐ *Who can approve a change to the cost or the dates?* |
| 只认书面 | *We can't start a change without written approval. A chat message or a phone call isn't enough.* |
| 开会和周报 | *Let's meet every Wednesday at 3 pm, factory time, for 30 minutes. I'll send a report every Friday.* |
| 问题走哪里 | *All issues go on one list, the MIL. Each one has one owner and one due date.* |
| 急事 | *If it's a safety problem or the line is down, don't wait for the meeting. Call me right away.* |

急事是「只认书面」的例外：停线或安全问题，有权的人可以先口头批，再补书面，见[紧急变更](../core/how-to/change-control.md)。

### 6. 听到模糊要求：追问成数字

| 客户说 | 你问 |
|---|---|
| *We need fast changeover.* | *What's your target in minutes, from the last good part of one model to the first good part of the next?* |
| *It has to be high quality.* | *I agree. So far we have two quality targets: 99% yield and a Cpk of 1.33. Is there anything else you want to measure?* |
| *No scratches, please.* | *At what size does a scratch become a reject? Could you send us a few good and bad samples?* |
| *We need it as soon as possible.* | *What's the latest date that works for you? What happens on that date?* |
| *I don't have a number.* | *No problem. Who can give us one, and by when?* |

拿到数字也先别答应：*Thanks. Let me check with the team. I'll get back to you by noon on Friday, factory time.*

## 示范对话

**粗体**是你说的话。介绍和范围已经过完，从指标开始。

> **PM:** **Next is acceptance. For UPH, we'll run the line for four hours, including stops. We only count good parts. The target is 600 an hour, so that's 2,400 good parts. Are you OK with that?**
>
> **Dana:** Yes. But we also need fast changeover.
>
> **PM:** **OK. What's your target in minutes, from the last good part of one model to the first good part of the next?**
>
> **Dana:** Hmm, maybe 30 minutes?
>
> **PM:** **Thanks. I'll write down 30 minutes as your request. Let me check with the team, and I'll get back to you by noon on Friday, factory time. Now the dates. For line 1, FAT is on July 17. To hold that date, we need 500 real parts at our factory by July 3. Who can own that?**
>
> **Dana:** I can. July 3 is fine.
>
> **PM:** **Great. Ken, we also need the site information form: power, air, floor load, and network. Can you send it by 5 pm on Friday, May 22?**
>
> **Ken:** We'll try our best.
>
> **PM:** **Thanks. Is there anything that could make it late?**
>
> **Ken:** I need the network details from IT. Let's say Monday, May 25.
>
> **PM:** **5 pm on May 25 works for us. Dana, who can approve a change to the cost or the dates?**
>
> **Dana:** I can approve up to RMB 10,000 if the dates don't move. For anything else, it's our product owner.
>
> **PM:** **Got it. We can't start a change without written approval, from you or your product owner. Now let me recap. Dana, you'll get us the 500 parts by July 3. Ken, you'll send the site form by 5 pm on May 25. On Friday, I'll get back to you on the changeover time by noon and send the draft acceptance criteria by 5 pm. We'll meet every Wednesday at 3 pm, factory time. Dana, Ken, is that right?**
>
> **Dana and Ken:** Yes, that's right.
>
> **PM:** **Thank you. I'll send the notes today. Please send any corrections by noon on Thursday, factory time.**

会后 2 小时内发[纪要](../core/reference/templates/meeting-minutes.md)。范围、验收标准和谁能批，要对方书面确认，没回复不算同意。

## 关键词

| 中文 | 英文 | 备注 |
|---|---|---|
| 范围内 / 范围外 | in scope / out of scope | *Training is in scope.* |
| 唯一负责人 | owner, DRI | DRI = *directly responsible individual*，部分客户的叫法 |
| 换型时间 | changeover time | 上一型号最后一个良品，到下一型号第一个良品 |

## 易错点

| ❌ 常见说法 | ✅ 改成 | 为什么 |
|---|---|---|
| *How to call you?* | *What should I call you?* | *How to …* 不能单独当问句；问称呼用 *what*。 |
| *Who is responsible of the parts?* | *Who's responsible **for** the parts?* | *responsible* 后面接 *for*。 |
| *We will try our best.* | *We'll send it by 5 pm on Monday, May 25.* | 没有日期，对方没法排计划。 |

## 练一练

??? question "1. 客户说：The machine must be easy to maintain. 追问成一个数字。"
    参考说法：*Which part do you change most often, and how many minutes should the change take?*

??? question "2. 改错：How to call you? Are you responsible of the parts?"
    参考说法：*What should I call you? Are you responsible for the parts?*

## 相关

- [立项与需求](../hardware/tutorial/01-kickoff.md)：会前要拆的需求和交付物
- [FAT 当天逐项过验收结果](buyoff-meeting.md)：今天约好的测法，那天就照它判
- [客户随口说「再加个小功能」](customer-change-request.md)：范围定了以后怎么接新要求
- [主持英文客户会议](../core/how-to/english-customer-meeting.md)：听不懂、抢话、冷场怎么办
