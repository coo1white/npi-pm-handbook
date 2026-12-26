# 主持英文客户会议

**结果**：会议准时开完，客户清楚现状，每个行动项有人有日期，会后 2 小时内纪要发出，要客户拍板的事拿到书面回复。

句式大全见[英文客户沟通句式](../reference/english-phrases.md)，这里讲流程。

## 会前

1. **发议程**（Agenda）：提前一天，写清时间（带时区）、参会人、每个议题和时长、需要客户决定的事[^agenda]。先问清**这件事谁有权批**，请他到场。
2. **准备一页现状**（One-pager）：进度、关键问题 Top 3、需要客户支持的事。数据和图优先，少字。直接用[周报](../reference/templates/weekly-report.md)也行。
3. **预想难问题**：客户最可能追问什么？提前准备答案和数据。不会的先想好怎么说「我会后确认」。

议程邮件照这样写，例子和下一节是同一场会：

> **Subject: [Falcon] Weekly review, Friday, August 7, 14:00–14:30 (factory time): 1 decision needed**
>
> **Attendees:** Dana (Customer A), Ken (CM F), Li Wei and [your name] (Equipment Maker T)
>
> 1. Opening (2 min)
> 2. Schedule (6 min)
> 3. Top issues: air pressure, MES interface document (12 min)
> 4. **Decision needed from Dana:** booster valve, CR-005, RMB 8,000 (7 min)
> 5. Action items (3 min)

## 会中（30 分钟周会的结构）

例子接 Falcon 线第 13 周：现场调试，一周后 SAT。同一周的[周报](../reference/templates/weekly-report.md#example)和[纪要](../reference/templates/meeting-minutes.md#example)都有填好的英文版。

| 时间 | 环节 | 你说什么（示例） |
|---|---|---|
| 0–2 min | 开场、确认议程 | *Let's get started. Today we'll cover the schedule, the top issues, and one item that needs your decision.* |
| 2–8 min | 进度 | *Our overall status is yellow. SAT is still planned for August 14, but we have no buffer left.* |
| 8–20 min | 问题 | *The top issue is air pressure. We measured 0.45 MPa on site, and the line needs 0.5. We can fix it with a booster valve.* |
| 20–27 min | 需要决定的事 | *The valve costs RMB 8,000. We need your written approval by noon on Monday. Without it, SAT will slip.* |
| 27–30 min | 复述行动项 | *Let me recap the action items. Ken, you'll send the MES document by 5 pm on Monday. Is that right?* |

行动项要**负责人自己当场说「可以」**。别人替他答应的，会后单独确认。

## 听不懂、抢话、冷场

| 情况 | 怎么做 | 你说什么 |
|---|---|---|
| 没听懂 | 马上问，不要先说 *yes* 或 *OK*，对方会当成你同意了 | *Sorry, I didn't catch that. Could you say it again, a bit more slowly?* |
| 问了一遍还是没懂 | 请对方打字，数字、日期、型号尤其要写下来 | *Could you type that in the chat, please? I want to get it right.* |
| 大概懂了 | 用自己的话复述，让对方说对不对 | *Just to make sure I understand, you'd like us to … Is that correct?* |
| 几个人同时说 | 点名排顺序，后面的人记得叫回来 | *Sorry, can we go one at a time? Dana first, then Ken.* |
| 客户不出声 | 先等 5 秒左右（课堂研究发现，等 3 秒以上，学生的回答明显变好[^wait]；对方说外语，再多留一点），再点名问一个具体问题。不要问 *Any questions?* | *Dana, are you OK with starting SAT on August 13?* |
| 还是没有答复 | 问什么时候能答复，当场说明这件事还没定 | *No problem. When can you let us know? I'll keep it as an open item for now.* |

## 会后

1. 2 小时内发纪要：决定事项、等书面批准的事、行动项（负责人 + 日期）、遗留问题。用[会议纪要模板](../reference/templates/meeting-minutes.md)。
2. 对方没回复，算不算确认？看是哪一类：

    | 内容 | 对方没回复 | 纪要里怎么写 |
    |---|---|---|
    | 会上说过的事实、已经当场答应的行动项 | 过了更正期限，就按这版做 | *Please send any corrections by Monday, August 10, 12:00 (factory time). After that, we'll work from this version.* |
    | **花钱，改范围、日期或验收标准，接受风险** | **不算同意**。按现行版本做，继续追 | *Please reply "Approved" or "Not approved". No reply means not approved.* |

3. 第二类单独列一节，写清**要批什么、谁批、哪天几点前、批之前我们怎么做**。会上口头答应了也要补一封书面回复。谁有权批、变更怎么走，见[管好一次变更](change-control.md)。
4. 到期没回就去追，先打电话再补邮件：*Hi Dana, we still need your written approval for the booster valve. We can't order it until we have that.*

!!! warning "期限写具体时间，不写 EOD"
    双方不在一个时区时，*EOD*（下班前）说不清是谁的下班。写成 *by Monday, August 10, 12:00 (factory time)*。

## 几个习惯

- **数字先说**：*Yield is 98.6% against a target of 99%. The gap is mainly due to …* 比先讲过程好懂。
- **不当场承诺做不到的日期**：*Let me check with the team and get back to you by noon tomorrow, your time.*
- **坏消息配方案**：说完问题，马上说措施和新日期。
- **客户当众用错了数据**：会上先接住担忧，不争对错，不报没核对过的数，只说几点给结果：*Thanks for raising this. Let me go through the numbers with you right after this meeting. I'll send everyone the confirmed data by 5 pm today, your time.* 会后先和他一对一核对，当天把核对后的数据发给**所有与会人**：写明以哪一版为准，不点名谁用错了；是我方的数错了，就直接承认。客户正要拿这个数做决定，就请他等核对完再定。

!!! note "哪些有出处，哪些是本手册的建议"
    - 有出处的：先发议程、每项给时间、写清谁来定，和提问后多等几秒，见页末脚注。等待的研究做的是课堂，不是客户会议。
    - 本手册的建议：30 分钟的分法、2 小时内发纪要、没回复算不算同意的两类、遇到冷场和数据用错时怎么说。
    - Falcon 线的例子是虚构的；英文例句是本手册写的。

## 自测

1. 明天的会要请客户批一笔钱。会前先问清什么？议程里要写什么？
2. 会上有人替 Ken 说「他周一交文件」，Ken 本人没出声。这算定下来了吗？你接着做什么？
3. 客户当场要你承诺一个你不确定的日期，用英文怎么回答？
4. 纪要写了两条：Ken 当场答应周一交文件；客户加一个 8,000 元的增压阀。发出后没人回复，更正期限也过了。哪条可以按纪要做，哪条不行？
5. 客户当着他老板的面，拿一份旧报表说你们良率差。会上怎么说？会后发什么、发给谁？

??? note "答案"
    第 1 题：先问清这笔钱谁有权批，请到会上来。议程里单独写一条「需要谁决定什么」，写上金额和编号。

    第 2 题：不算，要负责人自己答应。Ken 在场就当场问他：*Ken, you'll send the document by 5 pm on Monday. Is that right?* 不在场就会后单独确认。

    第 3 题：*Let me check with the team and get back to you by noon tomorrow, your time.* 只给答复时间，不给日期。

    第 4 题：Ken 交文件可以按纪要做。增压阀要花钱，没回复不算同意：先不下单，按现行版本做，继续追书面回复。

    第 5 题：先接住担忧，不争对错，只说几点给结果。会后先和客户一对一核对，当天把核对后的数据发给所有与会人，写明以哪一版为准。

## 下一步

给下一场会写一封议程邮件，把「需要客户决定的事」写进标题，提前一天发。

- 会后用：[会议纪要模板](../reference/templates/meeting-minutes.md)

[^agenda]: [明尼苏达大学推广部：怎么排会议议程](https://extension.umn.edu/leadership-development/planning-effective-meeting-agenda)：会前发议程；给每一项安排实际的时间；想清楚每个决定由谁来做、怎么做。提前几天没有写。
[^wait]: [肯特州立大学：Wait Time](https://www.kent.edu/ctl/wait-time-making-space-authentic-learning)，引用 Mary Budd Rowe 的研究：老师提问后等 3 秒或更久，学生的回答和态度有明显变化，一般认为是变好。
