# 我们这边要晚了，主动告诉客户

> 分类：进度汇报 · 收录：2026-12-22

## 情境

你负责的产线，两个点胶阀（dispensing valve）晚到一周，FAT 赶不上原定日期。今天是 7 月 13 日，周二，你要主动打给 A 客户的项目经理，挂了电话再补一封邮件。数字是示意，星期几按 2027 年日历。

**打电话前先算完这张表**，算法见[排项目进度计划](../core/how-to/build-schedule.md)。缓冲能吃掉的延误，日期不变，按风险报；吃不掉，才按这一页说。这个例子里缓冲已经用完。

| 节点 | 原计划 | 不追赶 | 追赶后（告诉客户的） |
|---|---|---|---|
| 点胶阀到货 | 7/12 周一 | 7/19 周一 | 7/19 周一 |
| FAT | 7/22 周四 | 7/29 周四 | **7/27 周二**（周末 7/24、7/25 加班，抢回 2 天） |
| 产线可用 | 8/6 周五 | 8/13 周五 | 8/11 周三 |
| 客户 PVT build | 8/16 周一 | 8/16 周一，没有余量 | 8/16 周一，余量从 5 个工作日减到 2 个 |

## 目标

- 客户在一分钟内听到六件事：**坏消息 → 一句原因 → 新日期 → 追赶措施 → 对他的 build 的影响 → 多久更新一次**。
- 新日期只给一次，给了就守得住。没把握就先不给，改给「哪天能定」。
- 客户知道自己要做什么：改行程、回复同意，或者什么都不用做。

## 核心句型

⭐ 先背这 3 句。

### 1. 延期怎么说：六步讲完

| 步骤 | 英文 |
|---|---|
| 坏消息 | ⭐ *I'm calling with bad news: we won't make the FAT date of July 22.* |
| 一句原因 | *Two dispensing valves are coming a week late.* |
| 新日期 | ⭐ *The new FAT date is Tuesday, July 27. That's three working days late.* |
| 追赶措施 | *We're testing the other stations now, and we'll work through the weekend of July 24. That saves us two days.* |
| 影响：build 不动 | ⭐ *Your PVT build still starts on August 16. But our buffer before the build drops from five working days to two.* |
| 影响：build 要动 | *This does affect your build. The earliest start is now Wednesday, August 18, two days late.* |
| 多久更新 | *I'll send you a short update every day at 5 pm, your time, until the valves are here.* |
| 要客户做什么 | *Can your team still join us on the 27th?* |

build 不动，也要说余量少了多少。只说 *not affected*，下次再晚就没法解释。

### 2. 客户追问

| 客户问 | 你答 | 要点 |
|---|---|---|
| *Why are you only telling me now?* | *We heard about a possible delay last Thursday. I waited for the supplier to confirm it. I should have called you that day, and I'm sorry. From now on, I'll tell you the same day.* | 说实话，认一次错，再说以后怎么改 |
| *Can't you keep the original date?* | *Not for the full FAT. I could say yes today, but we'd still miss it.* | 先直接回答，再给能做到的 |
| | *What we can do on July 22 is run every station except gluing.* | |
| *How do I know it won't slip again?* | *I can't promise zero risk. The one open item is the valves. They ship on Friday, and I'll send you the tracking number.* | 说清还剩什么风险、客户能看到什么证据 |
| | *If they're not here by noon on Monday, July 19, the FAT will move again, and I'll call you that day.* | 说清什么情况下日期会再变 |

### 3. 还没有新日期

| 想表达 | 英文 |
|---|---|
| 直说还没有 | *We'll miss July 22, but I don't have a firm new date yet.* |
| 给范围，说明不是承诺 | *Right now, it looks like we'll be three to five working days late. That's an estimate, not a commitment.* |
| 卡在哪 | *It depends on when the valves ship. The supplier will tell us tomorrow.* |
| 哪天能定 | *You'll have a firm date from me by noon on Thursday, July 15, your time.* |

到了周四中午还定不下来，也要按时打过去，说清楚还差什么、下一次什么时候给。

### 4. 请客户同意分批或减范围

| 想表达 | 英文 |
|---|---|
| 分批 | *Could we split the FAT into two steps? Step one is on July 22, without the gluing station. Step two is on July 27, with the full line.* |
| 减范围 | *Could we test the auto-changeover after the FAT? I don't think you need it for the August build. Is that right?* |
| 他得到什么 | *That way, your team sees most of the line on the original date.* |
| 代价 | *The downside is that your team has to join twice. The second time could be by video.* |
| 要书面答复 | *If you agree, could you send me a short email by noon on Thursday?* |
| 不同意也行 | *If that doesn't work for you, no problem. We can do the full FAT on July 27.* |

范围和日期都是双方确认过的，改了就是变更：客户书面同意之前，按原来的范围做，见[管好一次变更](../core/how-to/change-control.md)。

## 示范对话（电话）

**粗体**是你说的话。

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

## 短邮件

电话之后一小时内发。标题就写结论，客户转发给老板时不用再解释。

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

不写 *If we don't hear from you, we'll plan for July 27*：改日期要客户书面同意，不回不算同意，见[写邮件催答复](follow-up-email.md)。

## 关键词

| 中文 | 英文 | 备注 |
|---|---|---|
| 赶不上（日期） | miss the date, won't make the date | |
| 确定的日期 | firm date | 对应的「估计」是 *estimate* |
| 抢回两天 | save two days, make up two days | |
| 余量、缓冲 | buffer | *We have two working days of buffer.* |

## 易错点

| ❌ 常见说法 | ✅ 改成 | 为什么 |
|---|---|---|
| *The FAT will delay three days.* | *The FAT will **be** three days **late**.* / *The FAT will **be delayed by** three days.* | *delay* 是「使……延误」，FAT 是被延误的，要用被动，或者直接用 *late*。 |
| *The FAT is delayed **for** July 27.* | *The FAT has moved **to** July 27.* / *The FAT is delayed **by** three days.* | 改到哪天说 *moved to*，晚了多久说 *delayed by*。 |
| *It's the supplier's fault.* | *Two parts from our supplier are late. That's ours to fix.* | 供应商是你选的。客户要的是谁来解决，不是谁的错。 |

## 练一练

??? question "1. SAT 原定 8 月 20 日周五，控制器晚到，要晚两个工作日。用两句话说：坏消息带原因、新日期。"
    参考说法：*I'm calling with bad news: the SAT will be two working days late because we're still waiting for a controller. The new date is Tuesday, August 24.*（中间隔了周末，所以是周二，不是周日）

??? question "2. 改错：The FAT will delay, I will tell you the new date until Friday."
    参考说法：*The FAT will be delayed. I'll tell you the new date by Friday.*（三处：*be delayed*；「周五前给」用 *by*，不用 *until*；两个句子不能只用逗号连）

## 相关

- [供应商说零件要晚一周到](supplier-delay.md)：同一件事，对供应商和内部怎么说
- [客户提出疑虑](customer-concern-response.md)：客户先来问，而你还没有答案
- [排项目进度计划](../core/how-to/build-schedule.md)：新日期怎么算，有哪几种追赶手段
- [管好一次变更](../core/how-to/change-control.md)：分批、减范围怎么走书面确认
