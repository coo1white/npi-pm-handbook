# DFM 评审会：告诉客户的设计师「这样不好做」，拿到一个决定

> 分类：项目会议 · 收录：2026-12-22

## 情境

Falcon 线（虚构项目）第 3 周，5 月 26 日，周二。你是设备商的项目经理，要和 A 客户的产品设计师过 DFM/DFA 问题。周五（5 月 29 日）是设计评审（DR），签字后图纸定为 Rev.A，再改就要走 ECN，所以今天要定下来。三条问题如下，#3 取自[做 DFM/DFA 检讨](../hardware/how-to/dfm-dfa-review.md)，另外两条的数字是示意。# 是问题编号，不是孔号。

| # | 位置 | 现象 | 后果 | 建议 |
|---|---|---|---|---|
| 1 | 中框两个定位孔 | 孔位公差 ±0.1 mm | 点胶位置也只允许偏 ±0.1 mm，设备一点余量都没有 | 收到 ±0.05 mm |
| 2 | 靠侧壁的螺丝 | 空间宽 5.4 mm，批头套筒宽 5.0 mm，单边只剩 0.2 mm | 可能刮伤侧壁，**比例还没有数据** | 加宽到 6.0 mm，单边 0.5 mm |
| 3 | 中框右侧螺丝孔 | 孔中心离边 1.2 mm，锁付时边缘变形 0.05 mm | 点胶偏位，良率损失 1–2% | 内移到至少 2.0 mm |

## 目标

- 每条都按同一个顺序说：**位置 → 现象 → 后果和数字 → 建议 → 要的决定**。
- 每条离开时都有三种决定之一：**改设计；不改，设备侧想办法；不改，接受风险**。「我们再看看」不算决定。
- 对事不对人：说「这个孔机器不好锁」，不说「你设计错了」。

## 核心句型

⭐ 先背这 3 句。

除了标明的，都是对客户的设计师说的。

### 1. 提一条问题：五句话

| 顺序 | 英文 |
|---|---|
| 开场 | *We have three issues, and we need a decision on each one today. Let's start with the most serious, number 3.* |
| 位置 | *It's this screw hole, on the right side of the frame.* |
| 现象 | *The center of the hole is only 1.2 mm from the edge. When we drive the screw, the edge bends by 0.05 mm.* |
| 后果和数字 | *That moves the glue, and we expect to lose 1 to 2 points of yield. At 600 parts an hour, that's 6 to 12 bad parts every hour.* |
| 建议 | *We suggest moving the hole in by 0.8 mm, so it's 2.0 mm from the edge.* |
| 要的决定 | ⭐ *Can you change it? If not, we have a plan B on the machine side.* |

### 2. 三种决定：当场怎么确认，纪要怎么写

| 决定 | 当场确认 | 纪要里写清 |
|---|---|---|
| 改设计 | *Great. Which drawing revision will have the change, and when can we get it?* | 改什么、图纸版本、日期 |
| 不改，设备侧想办法 | *OK, the hole stays. We'll add a fixture to hold the edge down. The cost is still open. We'll send you a quote by Friday.* | 做什么、谁出钱、怎么算有效、无效怎么办 |
| 不改，接受风险 | *OK, no change. So you'll accept scratches on up to 1% of the parts, and we'll list them separately from the yield. Is that right?* | 接受什么、上限多少、验收怎么算、谁批准 |

「不改设计」和「谁出钱」是两个决定。没在内部批过，不说「费用我们出」，先说哪天报价，见[费用谁出](../hardware/how-to/dfm-dfa-review.md#who-pays)。接受风险会影响验收，设计师往往定不了，要多问一句：*Who needs to approve that on your side?*

### 3. 设计师不想改

先接住，再问一个能查的问题，不争对错。

| 对方说 | 你接 |
|---|---|
| *We've always done it this way.* | *That's useful to know. Was the last model built by hand or by machine?* |
| *The last model had no problem.* | *Good. How far was the hole from the edge? And was there glue next to it?* |
| *We can't change the appearance.* | *Understood. The outside stays as it is. Can we change anything on the inside?* |
| *It's too late to change.* | *I see. Then we have two options: we fix it on the machine side, or you accept the risk. Which one do you prefer?* |

### 4. 没有数据：不猜，提出打样或 DOE

| 想表达 | 英文 |
|---|---|
| 承认没有数据 | ⭐ *We don't have data on this yet, so I can't give you a scratch rate.* |
| 提出打样 | *Let's test it. If you send us 300 sample parts by Monday, June 1, we'll have the result by Friday, June 5.* |
| 提出 DOE | *We'll run a small DOE: three clamp forces, 30 parts each. The target is less than 0.02 mm of bending.* |
| 先约好怎么看结果 | *If it's over 1%, we'll come back to you and discuss the design again.* |

### 5. 收尾：复述决定

| 想表达 | 英文 |
|---|---|
| 逐条复述 | ⭐ *Let me read back the decisions. Number 1: you change the drawing. Number 2: no change, you accept the risk. Number 3: no change, we add a fixture.* |
| 查漏、会后 | *Did I get that right? I'll send the notes today. After the design review on Friday, any change needs an ECN.* |

## 示范对话

**粗体**是你说的话。

> **PM:** **Let's start with number 3, the screw hole on the right side of the frame. The center of the hole is only 1.2 mm from the edge. When we drive the screw, the edge bends by 0.05 mm. That moves the glue, and we expect to lose 1 to 2 points of yield. We suggest moving the hole in by 0.8 mm. Can you change it?**
>
> **Designer:** We've always done it this way. The last model had no problem.
>
> **PM:** **That's useful to know. Was there glue next to the hole on that model?**
>
> **Designer:** No, that part is new. But I can't move the hole. There's an antenna behind it.
>
> **PM:** **Understood. Then the hole stays. We'll add a fixture to hold the edge down. We'll test the idea with a simple clamp by June 5. If the edge still bends 0.02 mm or more, we'll come back to you. The cost is still open. We'll send you a quote by Friday, and we won't build the fixture until we both agree in writing. Is that OK?**
>
> **Designer:** Yes, that's fine.
>
> **PM:** **Next, number 2, the screw by the side wall. There's only 0.2 mm of clearance on each side of the driver. It may scratch the wall. Can you make the space 6.0 mm wide?**
>
> **Designer:** No, that changes the appearance. How often will it scratch?
>
> **PM:** **We don't have data yet, and I don't want to guess. If you send us 300 parts by Monday, we'll have the result by June 5.**
>
> **Designer:** OK, I'll send them. But the wall stays. We can live with a few scratches there.
>
> **PM:** **So you'll accept scratches on up to 1% of the parts, and we'll list them separately from the yield. Who needs to approve that on your side?**
>
> **Designer:** Our project manager.
>
> **PM:** **Then I'll keep it open until we get that approval by email. Can we have it by Thursday? Last one, number 1. The tolerance on the locating holes is plus or minus 0.1. The tolerance on the glue position is also plus or minus 0.1, so there's no room left for the machine. Can you tighten the holes to plus or minus 0.05?**
>
> **Designer:** Yes. It'll be in the Rev.A drawing. You'll have it on Thursday.
>
> **PM:** **Great. Let me read back the decisions. Number 1: you change the holes in the Rev.A drawing by Thursday. Number 2: no change, you accept scratches on up to 1% of the parts. That one is still waiting for approval. Number 3: no change, we add a fixture. You'll get our quote by Friday and the clamp test result by June 5. Did I get that right?**

会后当天发出的记录（英文原样可抄）：

| # | Decision | Details | Owner | Due |
|---|---|---|---|---|
| 1 | Change design | Locating holes: ±0.1 → ±0.05 mm, in the Rev.A drawing | Customer (design) | May 28 |
| 2 | No change, accept risk | Scratches on the side wall on up to 1% of the parts, listed separately from yield. **Open until approved by email.** | Customer (PM) | May 28 |
| 2 | Test | 300 parts, sent by June 1. If over 1%, discuss the design again. | Supplier | June 5 |
| 3 | No change, fix on machine side | Hold-down fixture. Test with a simple clamp first. Target: edge bends less than 0.02 mm. If not, discuss the hole again. **Cost open: no build until both sides agree in writing.** | Supplier | Quote: May 29<br>Test: June 5 |

## 关键词：常用说法和读法

| 中文 | 英文 | 备注 |
|---|---|---|
| 公差太严 / 太松 | *The tolerance is too tight / too loose.* | 收紧 *tighten it to …*；放宽 *open it up to …* |
| 间隙 | clearance, gap | 给工具或零件留的活动空间用 *clearance*；两个零件之间看得见的缝用 *gap* |
| 卡扣 | snap, snap-fit | *We can't tell if the snap is fully closed.* |
| 螺丝够不着 | *The driver can't reach this screw.* | *There's a wall in the way.* |
| 装配方向 | *Can all the parts go in from the top?* | 要翻面：*We have to flip the part twice.* |
| 会装反 | *This part can go in backwards.* | *Could you add a notch?*（加个缺口防呆） |
| 0.05 mm | *zero point zero five millimeters* | 口语也说 *point oh five*；车间说的「5 丝」就是它（1 丝 = 0.01 mm），不能直译 |
| ±0.1 mm | *plus or minus zero point one millimeters* | 别只说 *a tenth*：美国机加工行话里它是 0.0001 英寸 |

## 易错点

| ❌ 常见说法 | ✅ 改成 | 为什么 |
|---|---|---|
| *Your design is wrong.* | *It's hard to drive a screw into this hole by machine.* | 说特征和后果，不评价人。 |
| *It is difficult to assembly.* | *It's difficult to **assemble**.* | *assembly* 是名词，*to* 后面用动词 *assemble*。 |
| *The tolerance is too strict.* | *The tolerance is too **tight**.* | 公差的「严」说 *tight*，「松」说 *loose*。 |

## 练一练

??? question "1. 用五句话提一条：左侧卡扣，扣上时没有声音也看不见，机器判断不了有没有扣到位；打样 200 片有 4 片没扣好；建议开一个检查窗口。"
    参考说法：*It's the snap on the left side. We can't see or hear it close, so the machine can't tell if it's fully closed. In our test, the snap wasn't fully closed on 4 out of 200 parts. That's 2%. We suggest adding a small window, so the camera can check it. Can you add one?*

??? question "2. 设计师说：We'll think about it. 你怎么接？"
    参考说法：*Sure. What do you need from us to decide? The design review is on Friday, so can you let me know by noon on Thursday, your time?*

## 相关

- [做 DFM/DFA 检讨](../hardware/how-to/dfm-dfa-review.md)：检查项和报告怎么写
- [方案检讨与 DFM](../hardware/tutorial/02-design-review.md)：Falcon 线这一步的全貌
- [客户随口说「再加个小功能」](customer-change-request.md)：DR 签字以后才提的改动（移的是左侧另一个孔）
- [和客户过问题清单](mil-review-meeting.md)：决定之后的行动项怎么跟
- [数字和术语怎么读](say-numbers-and-terms.md)：百分比、大数、日期怎么念
