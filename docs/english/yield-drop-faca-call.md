# 客户电话：良率突然掉了，要用英文讲 FACA

> 分类：客户沟通 · 收录：2026-12-17

## 情境

试产（PVT）第二周，终测良率从 98.5% 掉到 97.8%（周一、周二两天）。今天周三，A 客户的质量工程师（QE）约了一个 30 分钟的英文电话，要听原因和对策。你是项目经理，昨天现场工程师说是「作业员放料没放到位」，但你查了设备日志，真正的原因不是这个。数字都是改写过的。

打电话前先把账算平，客户会当场按计算器：

| 两天终测 3,000 件 | 件数 | 占比 | 平时 |
|---|---|---|---|
| 漏锁螺丝（missing screw） | 18 | 0.6% | 约 0 |
| 其他不良合计 | 48 | 1.6% | 1.5% |
| 不良合计 | 66 | 2.2%，良率 97.8% | 1.5%，良率 98.5% |

良率掉了 0.7 个百分点，漏锁占 0.6 个，所以能说「大部分是它」。漏锁都出自站 2 的 B 电批，集中在周一夜里 3 小时；设备当时全判 OK，周二终测才发现，所以当晚没停线。

终测判好的 2,934 件也算可疑品，全部重查：已查 1,200 件，没再发现漏锁。还没查的 1,734 件里，有两个栈板已经出货，明早到客户现场查。

## 目标

- 客户听完知道：**发生了什么、可疑品挡住没有（已出货的也要说）、根因是什么、怎么改、哪天给证据**。
- 第一版结论错了，要自己先说出来，带着证据改，不让客户替你发现。
- 每个行动项都有负责人和日期，会后 2 小时内发纪要。

## 核心句型

⭐ 先背这 3 句。

按 FACA 的顺序说：事实 → 围堵 → 根因（发生 + 流出）→ 对策 → 验证 → 横向展开。每一段先说数字。

### 1. 开场，先给一句话结论

| 想表达 | 英文 |
|---|---|
| 一句话说清现状 | ⭐ *Here's the short version: yield dropped from 98.5% to 97.8% over two days. We found the cause, and the fix is in place. We're now checking all suspect units. Two pallets already shipped, and we'll check them at your site tomorrow.* |
| 说今天讲什么 | *I'll cover four things: what happened, containment, root cause, and next steps.* |

### 2. 事实（先说数字）

| 想表达 | 英文 |
|---|---|
| 不良数和比例 | *We found a missing screw on 18 out of 3,000 units. That's 0.6%.* |
| 集中在哪 | *All of them came from one screwdriver at station 2, within three hours on Monday night.* |
| 对良率的影响 | *The total drop is 0.7 points, so this one issue explains most of it. The other defects add up to 1.6%, close to the usual 1.5%.* |

### 3. 围堵（坏品挡住了没有）

| 想表达 | 英文 |
|---|---|
| 隔离和全检 | *We've quarantined the lot and are doing 100% inspection.* |
| 已查的结果 | *We're rechecking all 2,934 units that passed final test. So far we've done 1,200 and found no more missing screws.* |
| 已出货的怎么办 | *Two pallets already shipped. We'll check them at your site tomorrow morning and send you the result by noon, your time.* |

### 4. 根因：修正第一版结论

| 想表达 | 英文 |
|---|---|
| 主动修正 | ⭐ *I want to correct what we said yesterday. It wasn't operator error. Here's the evidence.* |
| 发生原因 | *A bent screw blocked the feed tube, so the machine ran the cycle with no screw. The torque curve is flat for all 18 units.* |
| 流出原因 | ⭐ *That's why it happened. Why it escaped: the machine only checked that the cycle finished. It didn't check that the torque went up.* |
| 还没完全确认时 | *Our current hypothesis is X. We're verifying Y and will share the result by Thursday.* |

### 5. 对策、验证、横向展开

| 想表达 | 英文 |
|---|---|
| 对策（流出） | *We've added a torque-rise check and a screw sensor at the feeder.* |
| 对策（发生） | *For the bent screw itself, we're checking the rest of that screw lot. You'll have the result by noon on Monday, your time.* |
| 验证 | *We'll run three days with the fix and send you the data by noon on Monday, your time.* |
| 横向展开 | *We'll roll out the same check to the other two lines with this feeder by Wednesday next week.* |

### 6. 收尾：复述行动项

| 想表达 | 英文 |
|---|---|
| 复述 | *To recap: containment report today, the pallet check by noon tomorrow, the screw lot result and the verification data by noon on Monday, and the other lines by Wednesday next week. Did I miss anything?* |
| 纪要 | *I'll send the minutes within two hours. Please send any corrections by noon on Friday, your time. After that, we'll work from this version.* |

## 示范对话

客户 QE 问，你答。**粗体**是你说的话。

> **QE:** Let's start with the yield drop. Where are we?
>
> **PM:** **Here's the short version: yield dropped from 98.5% to 97.8% over two days. We found the cause, and the fix is in place. We're now checking all suspect units. Two pallets already shipped, and we'll check them at your site tomorrow.**
>
> **QE:** What did you find?
>
> **PM:** **We found a missing screw on 18 out of 3,000 units. That's 0.6%. The total drop is 0.7 points, so this explains most of it.**
>
> **QE:** Yesterday you said operator error.
>
> **PM:** **I want to correct that. We checked the machine logs, and it wasn't operator error. Here's the evidence: the torque curve is flat for all 18 units. A bent screw blocked the feed tube.**
>
> **QE:** Why didn't the machine catch it?
>
> **PM:** **It only checked that the cycle finished. It didn't check that the torque went up. That's why it escaped, and we've added that check now.**
>
> **QE:** What about units already shipped?
>
> **PM:** **Two pallets shipped. We'll check them at your site tomorrow morning and send you the result by noon, your time.**
>
> **QE:** How do I know it won't happen again?
>
> **PM:** **If a screw is missing now, the machine rejects the unit and sounds an alarm. You'll have three days of data by noon on Monday, your time. Then we'll roll out the same check to the other two lines by Wednesday next week.**

## 关键词

| 中文 | 英文 | 备注 |
|---|---|---|
| 良率掉了 | yield dropped, a yield drop | *Yield dropped from X to Y.* |
| 围堵 | containment | *containment action* |
| 隔离待判 | quarantine | 口头也说 *put on hold* |
| 可疑品 | suspect units | 还没查完，不等于坏品 |
| 全检 | 100% inspection | 读 *one hundred percent inspection* |
| 送钉管 | feed tube | 把螺丝送到批头的管子 |
| 发生原因 | occurrence cause, why it happened | 两种说法都常用 |
| 流出原因 | escape cause, why it escaped | |
| 纠正措施 | corrective action | |
| 横向展开 | roll out, horizontal deployment | *roll it out to other lines* 更口语 |
| 假设 | hypothesis | 还没证实时用，不要说成 *root cause* |

## 易错点

| ❌ 常见说法 | ✅ 改成 | 为什么 |
|---|---|---|
| *We find 18 units …* | *We **found** 18 units …* | 已经发生的事用过去时。 |
| *The root cause is because …* | *The root cause is …* / *It happened because …* | *root cause* 和 *because* 意思重复，二选一。 |
| *The yield is drop.* | *The yield **dropped**.* / *There was a yield **drop**.* | *drop* 作动词要变时态；作名词前面要有 *a* 或 *the*。 |
| 根因只写 *operator mistake* | 再问一句 *Why did the system let it happen?* | 「作业员没做好」不是根因，客户会追问为什么没被挡住。 |

## 练一练

??? question "1. 用一两句话开场：良率两天内从 98.5% 掉到 97.8%，原因找到了，可疑品在查，有两个栈板已出货。"
    参考说法：*Here's the short version: yield dropped from 98.5% to 97.8% over two days. We found the cause, and we're checking all suspect units. Two pallets already shipped, and we'll check them at your site tomorrow.*

??? question "2. 昨天说是作业员问题，今天查日志发现是设备没判扭力。主动修正。"
    参考说法：*I want to correct what we said yesterday. It wasn't operator error. The machine didn't check that the torque went up. Here's the evidence.*

??? question "3. 改错：We find 18 bad units, the root cause is because feed tube block."
    参考说法：*We found 18 bad units. The root cause is a blocked feed tube.*（四处：*found*；两个句子不能只用逗号连；去掉 *because*；*a blocked feed tube*）

??? question "4. 角色扮演：同事扮客户 QE，连问三句，你用英文答。"
    - *How do I know this won't happen again?*
    - *Why should I trust your report now?*
    - *Who pays for the 100% inspection?*

    第三句没有标准答案。先说事实和你能决定的部分，不能当场定的说 *Let me check with my management and get back to you by noon tomorrow, your time.*

## 相关

- [写一份 FACA 报告](../core/how-to/write-faca.md)：报告的七个部分，电话就按这个顺序讲
- [FACA 报告模板](../core/reference/templates/faca.md)
- [产线刚停，30 分钟内通知客户](line-stop-notice.md)：原因还没查清时，第一次通知和定时更新怎么说
- [FA 结论被推翻](../hardware/cases/fa-conclusion-overturned.md)：这个情境的原案例
- [主持英文客户会议](../core/how-to/english-customer-meeting.md)：会前、会中、会后的流程
- [英文客户沟通句式](../core/reference/english-phrases.md)
