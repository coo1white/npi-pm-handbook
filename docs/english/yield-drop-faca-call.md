# 客户电话：良率突然掉了，要用英文讲 FACA

> 分类：客户沟通 · 收录：2026-12-17

## 情境

试产（PVT）第二周，终测良率两天内从 98.5% 掉到 95.1%。A 客户的质量工程师（QE）约了一个 30 分钟的英文电话，要听原因和对策。你是项目经理，昨天现场工程师说是「作业员放料没放到位」，但你查了设备日志，真正的原因不是这个。数字都是改写过的。

## 目标

- 客户听完知道：**发生了什么、坏品挡住没有、根因是什么、怎么改、哪天给证据**。
- 第一版结论错了，要自己先说出来，带着证据改，不让客户替你发现。
- 每个行动项都有负责人和日期，会后 2 小时内发纪要。

## 核心句型

按 FACA 的顺序说：事实 → 围堵 → 根因（发生 + 流出）→ 对策 → 验证 → 横向展开。每一段先说数字。

### 1. 开场，先给一句话结论

| 想表达 | 英文 |
|---|---|
| 一句话说清现状 | *Here's the short version: yield dropped from 98.5% to 95.1% over two days. We found the cause, the bad units are contained, and the fix is in place.* |
| 说今天讲什么 | *I'll cover four things: what happened, containment, root cause, and next steps.* |

### 2. 事实（先说数字）

| 想表达 | 英文 |
|---|---|
| 不良数和比例 | *We found 18 units with a missing screw out of 3,000. That's 0.6%.* |
| 集中在哪 | *All of them came from station 2, within three hours on Tuesday night.* |
| 对良率的影响 | *This one issue explains most of the drop. The other NG types are at normal levels.* |

### 3. 围堵（坏品挡住了没有）

| 想表达 | 英文 |
|---|---|
| 隔离和全检 | *We've quarantined the lot and are doing 100% inspection.* |
| 已查的结果 | *So far we've checked 1,200 units and found zero more failures.* |
| 已出货的怎么办 | *Two pallets already shipped. We'll check them at your site tomorrow morning.* |

### 4. 根因：修正第一版结论

| 想表达 | 英文 |
|---|---|
| 主动修正 | *I want to correct what we said yesterday. It wasn't operator error. Here's the evidence.* |
| 发生原因 | *A bent screw blocked the feed tube, so the machine screwed into air. The torque curve is flat for all 18 units.* |
| 流出原因 | *That's why it happened. Why it escaped: the machine only checked that the motion finished. It didn't check that torque went up.* |
| 还没完全确认时 | *Our current hypothesis is X. We're verifying Y and will share the result by Thursday.* |

### 5. 对策、验证、横向展开

| 想表达 | 英文 |
|---|---|
| 对策 | *As a corrective action, we've added a torque-rise check and a screw sensor at the feeder.* |
| 验证 | *We'll run three days with the fix and send you the data by Friday.* |
| 横向展开 | *We'll roll the same check out to the two other lines with this feeder by next Wednesday.* |

### 6. 收尾：复述行动项

| 想表达 | 英文 |
|---|---|
| 复述 | *To recap: containment report today, verification data by Friday, other lines by next Wednesday. Did I miss anything?* |
| 纪要 | *I'll send the minutes within two hours. Please let me know by end of day if anything is wrong.* |

## 示范对话

客户 QE 问，你答。**粗体**是你说的话。

> **QE:** Let's start with the yield drop. Where are we?
>
> **PM:** **Here's the short version: yield dropped from 98.5% to 95.1% over two days. We found the cause, the bad units are contained, and the fix is in place.**
>
> **QE:** Yesterday you said operator error.
>
> **PM:** **I want to correct that. After checking the machine logs, it wasn't operator error. Here's the evidence: the torque curve is flat for all 18 units. A bent screw blocked the feed tube.**
>
> **QE:** Why didn't the machine catch it?
>
> **PM:** **The machine only checked that the motion finished. It didn't check that torque went up. That's the escape cause, and that's what we fixed.**
>
> **QE:** What about units already shipped?
>
> **PM:** **Two pallets shipped. We'll check them at your site tomorrow morning and send the result by noon.**
>
> **QE:** How do I know it won't happen again?
>
> **PM:** **We added a torque-rise check and a screw sensor. We'll send three days of data by Friday, and roll it out to the two other lines by next Wednesday.**

## 关键词

| 中文 | 英文 | 备注 |
|---|---|---|
| 良率掉了 | yield dropped, a yield drop | *Yield dropped from X to Y.* |
| 围堵 | containment | *containment action* |
| 隔离 | quarantine | *quarantine the lot* |
| 全检 | 100% inspection | 读 *one hundred percent inspection* |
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
| *The yield is drop.* | *The yield **dropped**.* / *There was a yield **drop**.* | *drop* 作动词要变时态；作名词前面要有 *a*。 |
| 根因只写 *operator mistake* | 再问一句 *Why did the system let it happen?* | 「作业员没做好」不是根因，客户会追问为什么没被挡住。 |

同一批错误登记到[常见错误](common-mistakes.md)。

## 练一练

??? question "1. 用一句话开场：良率两天内从 98.5% 掉到 95.1%，原因找到了，坏品挡住了。"
    参考说法：*Here's the short version: yield dropped from 98.5% to 95.1% over two days. We found the cause and the bad units are contained.*

??? question "2. 昨天说是作业员问题，今天查日志发现是设备没判扭力。主动修正。"
    参考说法：*I want to correct what we said yesterday. It wasn't operator error. The machine didn't check that torque went up. Here's the evidence.*

??? question "3. 改错：We find 18 units, the root cause is because feed tube block."
    参考说法：*We found 18 units. The root cause is a blocked feed tube.*（三处：*found*、去掉 *because*、*a blocked feed tube*）

??? question "4. 角色扮演：同事扮客户 QE，连问三句，你用英文答。"
    - *How do I know this won't happen again?*
    - *Why should I trust your report now?*
    - *Who pays for the 100% inspection?*

    第三句没有标准答案。先说事实和你能决定的部分，不能当场定的说 *Let me check with my management and get back to you by tomorrow.*

## 相关

- [写一份 FACA 报告](../core/how-to/write-faca.md)：报告的七个部分，电话就按这个顺序讲
- [FACA 报告模板](../core/reference/templates/faca.md)
- [FA 结论被推翻](../hardware/cases/fa-conclusion-overturned.md)：这个情境的原案例
- [主持英文客户会议](../core/how-to/english-customer-meeting.md)：会前、会中、会后的流程
- [英文客户沟通句式](../core/reference/english-phrases.md)
