# FAT 当天：和客户逐项过验收结果，拿到签字

> 分类：项目会议 · 收录：2026-12-22

## 情境

Falcon 线（虚构项目）做出厂验收测试（FAT, Factory Acceptance Test），今天是第二天，7 月 24 日，周五（比原计划晚一周）。测试跑完了，你是设备商的项目经理，要和 A 客户的项目经理坐下来逐项过结果，请对方签字。四个性能指标里有一个没达标。现场验收（SAT）也是这个说法，把 *FAT* 换成 *SAT* 就行。

**开会前先把这张表算好**，没过的自己先知道。目标取自[教程的项目背景](../hardware/tutorial/index.md)，实测数字是示意。OEE 要在量产条件下连续跑才算得出，留到爬坡阶段判。

| 项目 | 目标 | 实测 | 怎么算的 | 结果 |
|---|---|---|---|---|
| UPH | ≥ 600 | 608 | 连续 4 小时做出良品 2,432 片，含停机（用我方仿制件） | 过 |
| 直通率 FPY | ≥ 99.0% | 99.2% | 客户真实物料 500 片，3 片来料超差单列；493 ÷ 497 | 过 |
| 锁付扭力 Cpk | ≥ 1.33 | 1.52 | 50 片 | 过 |
| 胶线宽度 Cpk | ≥ 1.33 | 1.21 | 50 片，都在规格内，但余量不够 | **没过** |

## 目标

- 每一项都按同一个顺序报：**目标 → 实测 → 过没过**。没过的自己先说。
- 会议结束时拿到三种结果之一：**签字、有条件签字、一张写清「还差什么」的单子**。不带着「回头再说」散会。
- 客户当场加的要求不当场答应，也不让它挡住今天的签字。

## 核心句型

⭐ 先背这 3 句。

都是对客户说的。

### 1. 开场：先定按哪一版判

| 想表达 | 英文 |
|---|---|
| 今天要什么结果 | *The goal today is to go through the results and sign the FAT report.* |
| 判定标准是哪一版 | *We'll use Rev. B of the acceptance criteria. We both signed it on June 5. Is that the version you have?* |
| 谁来签 | *Who's signing for your side today?* |
| 先说有一项没过 | *Three of the four performance items pass. One doesn't, and I'll show you the plan for it.* |

### 2. 逐项报结果

| 想表达 | 英文 |
|---|---|
| 过了，带上数字来源 | *UPH: the target is 600. We measured 608. That's 2,432 good parts in four hours, including stops. It passes.* |
| 说清用的什么料 | *We used our own sample parts for UPH, and your real parts for yield.* |
| 没过 | ⭐ *Glue width Cpk: the target is 1.33. We measured 1.21. It doesn't pass.* |
| 确认再往下走 | *Are you OK with this one? Great, let's move on.* |

### 3. 对测试方法有争议：回到约定的测法

不争谁对，先翻文件。文件写了，照文件；我们没照做，就重测；文件没写，先把测法写下来再测。

| 想表达 | 英文 |
|---|---|
| 回到文件 | ⭐ *Let's go back to the test method we agreed on. It's in section 4.2.* |
| 念出那一条 | *It says bad incoming parts are listed separately. They don't count toward the yield.* |
| 给证据 | *These three parts were out of tolerance when they came in. You can measure them yourself.* |
| 我们没照做时 | *You're right. We didn't follow the method. We'll run it again this afternoon.* |
| 文件没写时 | *The document doesn't cover this. Let's agree on the method first, write it down, and then test.* |

### 4. 客户当场加新要求：走变更

不说 *No problem*，听起来就是答应了，接法见[客户随口说「再加个小功能」](customer-change-request.md)。先复述：*So you'd like a barcode scanner at the unloading station. Is that right?* 再说三句：

- 不在范围内：*I'm not saying no. But it's not in Rev. B, so it's a change request.*
- 给答复时间：*I'll send you the cost and the timing by noon on Tuesday, July 28.*
- 和今天的签字分开：*Can we keep it separate from today's sign-off?*

### 5. 一项没过：谈有条件签字

顺序：差多少 → 原因和对策 → 负责人、日期、关闭标准 → 没关之前怎么办 → 请客户书面接受风险。

| 想表达 | 英文 |
|---|---|
| 提出来 | ⭐ *Could you sign today, with one open item?* |
| 原因和对策 | *The nozzle is worn. A new one arrives on Monday.* |
| 负责人和日期 | *Leo from our equipment team owns it. It's due on Wednesday, July 29.* |
| 关闭标准 | *We'll close it when the Cpk is at least 1.33 on 50 real parts, and you confirm by email.* |
| 没关之前怎么办（临时措施） | *Until then, the dispensing station stays in our factory.* |
| 要是还不过 | *If it still doesn't pass, we won't ship that station on July 31. I'll call you the same day.* |
| 要书面 | *I'll put it in the report. Please check the wording before you sign.* |

这个例子把日期定在出货（7 月 31 日）之前，因为 SAT 还要再验 Cpk：下一阶段正要验证的东西，不能带着走。人身安全和法规问题也不能带，先改好。见[阶段门怎么设](../core/explanation/stage-gates.md)的「有条件放行」。

### 6. 客户不肯签：问清缺什么

| 想表达 | 英文 |
|---|---|
| 接住，再问 | *I understand. What do you need to see before you can sign?* |
| 对方没有权签 | *Who can sign it, and when can we talk to them?* |
| 约定下来 | *So if we show you the raw data, you can sign today. Is that right?* |
| 今天确实签不了 | *Then could you sign the test records? That only confirms what we measured today. It doesn't mean you accept the line.* |

## 示范对话

**粗体**是你说的话。安全、GR&R、AOI、文档已经过完，UPH 和扭力也过了；开场已经说过有一项没过。从良率开始。

> **PM:** **Next is yield. The target is 99%. We measured 99.2%. It passes.**
>
> **Customer:** Wait. You ran 500 parts and got 493 good ones. That's 98.6%. It fails.
>
> **PM:** **Let's go back to the test method we agreed on, section 4.2. Bad incoming parts are listed separately. Three parts came in with screw holes out of tolerance. So it's 493 out of 497. That's 99.2%. The three parts are here. You can measure them yourself.**
>
> **Customer:** Let me check... OK, I agree.
>
> **PM:** **Thanks. The last one is glue width Cpk. The target is 1.33, and we measured 1.21. It doesn't pass.**
>
> **Customer:** So are the parts bad?
>
> **PM:** **No. All 50 parts are in spec, but the margin is too small. The nozzle is worn. A new one arrives on Monday, and we'll run 50 more real parts on Wednesday. Could you send us the parts by noon on Tuesday?**
>
> **Customer:** Yes, we can. And one more thing. Can you add a barcode scanner at the unloading station before you ship?
>
> **PM:** **I'm not saying no. But it's not in Rev. B, so it's a change request. I'll send you the cost and the timing by noon on Tuesday. Can we keep it separate from today's sign-off?**
>
> **Customer:** Fine. But I can't sign with a failed item. How do I know the line won't ship with this problem?
>
> **PM:** **It won't. The dispensing station stays here until you confirm the new data. Leo owns the item, and it's due on Wednesday, July 29. If I put that in the report, could you sign today?**
>
> **Customer:** Yes, if it's in writing.（看过报告上的措辞，签字）
>
> **PM:** **Thank you. To recap: the FAT is signed with one open item, the glue width Cpk. You'll send 50 parts by noon on Tuesday. Leo will close the item by Wednesday. The scanner is a separate change request, and you'll have our answer by noon on Tuesday. Did I miss anything?**

收尾照最后一段说：结论 → 谁、做什么、什么时候 → 变更单独列。签好的报告当天发出。

## 写进报告的遗留项

口头说好的，签字前要写进报告。照这样填：

> **Result: accepted with one open item**
>
> | Field | Content |
> |---|---|
> | Open item | Glue width Cpk is 1.21 (50 parts). The target is 1.33. |
> | Risk | If the Cpk stays low, the glue width may go out of spec in production |
> | Action | Replace the nozzle and run 50 more real parts |
> | Owner | Leo, Equipment Maker T |
> | Due date | Wednesday, July 29 |
> | Closure criteria | Cpk ≥ 1.33 on 50 real parts, and Customer A confirms by email |
> | Until closed | The dispensing station does not ship |
>
> I accept the FAT result with the open item and the risk above.
>
> Customer A: (name, signature, date)

有条件签字算不算「验收通过」、能不能触发付款，看合同，会前先问商务。

## 关键词

| 中文 | 英文 | 备注 |
|---|---|---|
| 验收、签字认可 | buyoff, sign-off | 动词是 *sign off on the FAT* |
| 验收标准 | acceptance criteria | 复数，单数是 *criterion* |
| 有条件签字 | conditional sign-off, sign with open items | 后一种更口语 |
| 遗留项 | open item, punch list item | *punch list* 是遗留项清单 |
| 关闭标准 | closure criteria | 看到什么数据就能关。*criteria* 是复数 |
| 规格内 / 超差 | in spec / out of tolerance | |
| 余量 | margin | 离规格边界还有多远 |
| 磨损的喷嘴 | worn nozzle | |

## 易错点

| ❌ 常见说法 | ✅ 改成 | 为什么 |
|---|---|---|
| *The Cpk is not pass.* | *The Cpk **doesn't** pass.* / *The Cpk **didn't** pass.* | *pass* 在这里是动词，否定用 *doesn't / didn't*，不用 *is not*。同理，*UPH is reach the target* 改成 *UPH meets the target*。 |
| *Please sign on the FAT report.* | *Please **sign** the FAT report.* | 签文件直接说 *sign it*。表示「认可」用 *sign off on it*。 |

## 练一练

??? question "1. 跑了 200 片，5 片不良，其中 2 片是来料超差。约定来料不良单列，目标 98%。客户说：That's 97.5%. It fails. 你怎么答？"
    参考说法：*Let's go back to the method we agreed on. Bad incoming parts are listed separately, and we had two. So it's 195 out of 198. That's 98.5%. It passes.*

??? question "2. 改错：The yield is not pass, please sign on the report first, we fix it later."
    参考说法：*The yield doesn't pass. Could you sign the report with one open item? We'll fix it by Wednesday, July 29.*（*doesn't pass*、*sign the report*，三句话不能只用逗号连；*later* 换成日期）

## 相关

- [FAT/SAT 验收检查表](../hardware/reference/checklists/buyoff.md)：会前按它自己先跑一遍；测法在[第一次项目启动会](kickoff-meeting.md)就要说定
- [制造与出厂验收（FAT）](../hardware/tutorial/03-build-fat.md)、[现场架线与验收（SAT）](../hardware/tutorial/04-install-sat.md)
- [管好一次变更](../core/how-to/change-control.md)：客户改需求、口头要改，怎么办
- [和客户过问题清单](mil-review-meeting.md)：遗留项签完字，进 MIL 继续跟
