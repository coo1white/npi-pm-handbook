# 客户随口说「再加个小功能」：接住，但走变更

> 分类：客户沟通 · 收录：2026-12-22

## 情境

周三的周会电话上，A 客户的设备工程师顺口说：「中框第 3 个螺丝孔往里移 1.5 mm，你们顺便改一下。」方案第 3 周已经签核，图纸是 Rev.A。你是项目经理，要用英文接住这句话。第 3 个孔在中框左侧。[DFM 评审](dfm-review.md)时说不能移的是右侧那个（后面有天线），不是同一个孔。

加一个扫码功能、改一个孔位，接法都一样。例子是[变更申请模板](../core/reference/templates/change-request.md#example)里的 CR-004，数字为示意，日期按 2026 年日历。

## 目标

- 不当场答应，也不直接说不。客户挂电话时知道：你听懂了、**哪天几点**给答复、答复之前按 Rev.A 做。
- 答复时一次讲全：时间、费用、风险，加两个选项和你的推荐。
- 有权定日期和费用的人书面同意，你才动手。

## 核心句型

⭐ 先背这 3 句。

### 1. 当场接住

顺序：复述 → 问原因 → 说要评估 → 给答复时间 → 说现在按哪版做 → 问谁批。

| 想表达 | 英文 |
|---|---|
| 复述要改什么 | ⭐ *Let me make sure I got it. You want to move the third screw hole in by 1.5 mm. Everything else stays the same. Is that right?* |
| 复述（加功能） | *So you'd like to add a barcode scan at this station. Is that right?* |
| 问原因 | *Can you tell me what's behind the change?* |
| 说要评估 | *It sounds small, but it may affect the fixtures and the tests. Let me check with the team first.* |
| 给答复时间 | ⭐ *I'll get back to you on the cost, the timing, and the risk by noon tomorrow, our time.* |
| 现在按哪版做 | ⭐ *Until we have written approval, we'll keep working to Rev.A.* |
| 问谁批 | *Who on your side can approve a change to the schedule and the cost?* |

提需求的工程师，不一定有权批日期和费用。

### 2. 报影响，给两个选项

周四中午前打过去，讲影响和费用明细；报价周五由商务发。

| 想表达 | 英文 |
|---|---|
| 时间 | *It adds two working days. FAT stays on July 17, but our buffer before FAT drops from three days to one.* |
| 费用：讲明细，不报价 | *The cost comes from four things: engineering work, two new fixtures, a rush fee, and repeat tests. Our sales team will send you the quote by noon on Friday.* |
| 风险 | *The main risk is the new fixtures. If they're more than one day late, FAT will move.* |
| 选项 A | *Option A: we remake the fixtures now, and run FAT with Rev.B parts.* |
| 选项 B | *Option B: we run FAT with Rev.A parts and change the fixtures on site. That keeps the buffer, but it costs more, and we'd have to repeat the tests there.* |
| 推荐 | *We recommend Option A, because you'd see the final design at FAT.* |
| 要书面决定 | *Once you have the quote, could you give us a written decision by noon on Tuesday, June 16?* |

内部算出的成本是 3.1 万元。这是成本，不是报价，**不要在电话里说出来**；报价由商务发。

### 3. 客户推回来

| 客户说 | 你答 | 要点 |
|---|---|---|
| *You're charging us for such a small change?* | *I understand. It's only 1.5 mm on the drawing. For us, it means two new fixtures and repeat tests.* | 先认同感受，再说实际要做什么 |
| | *I can't confirm the price on this call. The quote will list each item, so you can see what it covers.* | 不说「免费」，也不说「一定要收」 |
| | *If the cost is a concern, let me know, and I'll take that back to our sales team.* | 只答应转达，不答应降价 |
| *Just start now. We'll do the paperwork later.* | *I know you want this fast. We can't start the change without written approval. Once you have the quote, a short email from the person who can approve it is enough.* | 说清只差什么：报价，加有权的人一封邮件 |
| | *We'll finish the impact check first, so we're ready to start as soon as it's approved.* | 给一件现在就能做的事 |
| *Can't you just say yes?* | *I don't want to say yes today and then miss the FAT date.* | 理由是保护他的日期 |

只有不马上改、损失会继续扩大（停线、安全），才能先口头批、后补手续，而且仍要有权的人先同意：*Is your line down right now? If so, who can approve this over the phone?* 见[紧急变更](../core/how-to/change-control.md)。

## 示范对话（周三，电话）

**粗体**是你说的话。

> **Customer:** Oh, one more thing. Can you move the third screw hole in by 1.5 mm? It's a small change.
>
> **PM:** **Let me make sure I got it. The third hole moves in by 1.5 mm, and everything else stays the same. Is that right?**
>
> **Customer:** Yes. We saw cracks near that hole in the drop test.
>
> **PM:** **Thanks, that helps. It may affect the fixtures and the tests, so let me check with the team. I'll get back to you on the cost, the timing, and the risk by noon tomorrow, our time.**
>
> **Customer:** Cost? For 1.5 mm?
>
> **PM:** **I understand. It's small on the drawing, but we may need new fixtures. I don't have a number today, and I don't want to guess.**
>
> **Customer:** Can you just start now? We'll do the paperwork later.
>
> **PM:** **We can't start the change without written approval. Once you have the quote, a short email from the person who can approve it is enough. Until then, we'll keep working to Rev.A. Who on your side can approve the schedule and the cost?**
>
> **Customer:** That's our product owner.
>
> **PM:** **Great. I'll send you both a short email today, so we all have the same information.**

## 短邮件

**当天**先发四句，抄送有权批的人：*You asked us to move the third screw hole, on the left side of the mid-frame, in by 1.5 mm. We're checking the impact and will reply by noon on Thursday, June 11, factory time. Until we have written approval, we'll keep working to Rev.A. If I got anything wrong, please tell me today.*

**周五**报价出来，再发这封给有权批的人，抄送提需求的工程师：

> **Subject:** CR-004: your decision needed by June 16 (move screw hole 3, Rev.A to Rev.B)
>
> Hi [Name],
>
> Here is the change your team asked for on Wednesday, and what it means for the project.
>
> - **Change:** screw hole 3, on the left side of the mid-frame, moves in by 1.5 mm, away from the edge; nothing else changes
> - **Reason:** cracks near the hole in your drop test
> - **Schedule:** two more working days; FAT stays on July 17, with one day of buffer left
> - **Cost:** see the attached quote from our sales team
> - **Risk:** if the new fixtures are more than one day late, FAT will move
> - **What we need from you:** Rev.B mid-frames by Wednesday, July 8
>
> We recommend **Option A**: remake the fixtures now and run FAT with Rev.B parts. Option B is to run FAT with Rev.A parts and change the fixtures on site. It keeps the buffer, but it costs more, and we'd have to repeat the tests there.
>
> **Please reply "Approved, Option A" or "Not approved" by noon on Tuesday, June 16 (factory time).** Your approval covers both the schedule and the quote. If you prefer Option B, tell us, and we'll send a new quote. Until we have it, we'll keep working to Rev.A.
>
> Best regards,
> [Your name]

没回复不等于同意。到期去[追](follow-up-email.md)，继续按 Rev.A 做。

## 关键词

| 中文 | 英文 | 备注 |
|---|---|---|
| 变更申请 | change request (CR) | 硬件客户也常说 ECR；批准后发 ECN |
| 影响 | impact | *the impact on time, cost, and risk* |
| 按某一版做 | work to Rev.A | |
| 报价 | quote | 由商务发；*estimate* 只是估计 |
| 加急费 | rush fee | |
| 书面批准 | written approval | 邮件也算；合同另有规定的按合同 |

## 易错点

| ❌ 常见说法 | ✅ 改成 | 为什么 |
|---|---|---|
| *No problem, we can do it.* | *It may be possible. Let me check the impact first.* | 你想说「技术上能做」，客户听到的是「答应了，不加钱」。 |
| *It will take more two days.* | *It will take **two more** days.* | 数字放在 *more* 前面。 |
| *Move the hole 1.5 mm to inside.* | *Move the hole **in by** 1.5 mm.* | 往里移说 *in*，不说 *to inside*。移动多少用 *by*；移到哪里用 *to*。 |
| *You changed the design, so you must pay.* | *This is a change to the signed-off design. We'll send you a quote.* | 说事实和下一步，不追究是谁的错。 |

## 练一练

??? question "1. 客户说：Can you add a barcode scan? It's a small thing. 用三句话接住：复述、要评估、周四中午前答复。"
    参考说法：*So you'd like to add a barcode scan at this station. Let me check the impact on time and cost with the team. I'll get back to you by noon on Thursday, our time.*

??? question "2. 客户说：Start now, we'll sign later. 用两句话回应。"
    参考说法：*We can't start until the right person approves the quote in writing. Until then, we'll keep working to Rev.A.*

??? question "3. 改错：The change need more three days, we will charge you."
    参考说法：*The change needs three more days. Our sales team will send you a quote.*（*needs*；*three more*；两句不能只用逗号连；费用交给报价说）

## 相关

- [第一次项目启动会](kickoff-meeting.md)：范围和谁能批变更，开头就说定
- [管好一次变更](../core/how-to/change-control.md)：五步流程、谁能批、收费谈到哪；配[变更申请模板](../core/reference/templates/change-request.md)
- [我们这边要晚了，主动告诉客户](report-a-delay.md)：分批、减范围怎么请客户同意
