# 立项 Q&A 清单模板

读完 ERS（Equipment Requirement Specification，设备需求规格），把没写的、写得含糊的整理成一张问题表，请客户书面回答。这张表就是 Q&A 清单。

它和[逐条回复表](compliance-matrix.md)是前后两步：

| 对比项 | Q&A 清单 | 逐条回复表 |
|---|---|---|
| 写什么 | 我们还不知道的 | 我们答应的 |
| 什么时候 | 收到 ERS 后几天内，报价前 | 报价时出第一版，DR（设计评审）时把没关闭的逐行过 |
| 用来做什么 | 要到答案 | FAT/SAT 验收的依据 |

影响验收和报价的答案，要搬进逐条回复表。只留在 Q&A 里，验收时没人会翻。

## 空白模板

```markdown
Project 项目：        ERS version ERS 版本：        Q&A version 本表版本：
Sent 发出：           Reply by 请在这天前回复：

| # | ERS says ERS 怎么写 | Question 问题 | If no reply, we assume 没回就先按这个 | Who answers 谁答 | Answer 答复（原话 + 日期） | Status 状态 → 去向 |
|---|---|---|---|---|---|---|
| Q1 | | | | | | |
```

| 列 | 怎么填 |
|---|---|
| ERS 怎么写 | 照抄。没写的填「没写」 |
| 问题 | 一行一件事，一个人答得完。同一个指标的口径（如 Q2）可以放一行 |
| 没回就先按这个 | 我方的假设，再加一句「不是这样会影响什么」 |
| 谁答 | 具体到岗位，最好是人名。A 客户答不了的，写代工厂 F 的谁 |
| 答复 | 抄原话，不替客户补全。电话里答的，发邮件请对方确认后再填 |
| 状态 → 去向 | 已关闭 / 没答全 / 没回；答案搬到了哪里 |

编号发出去以后不改、不复用。新问题接着往下排。

## 填好的样例：Falcon 线 {#falcon-example}

第 1 周收到 ERS，周二开[启动会](../../../english/kickoff-meeting.md)，周三发出这张表，请客户第 2 周周二前回，周五要报价。下面是第 3 周 DR 前的状态。（内容为虚构）

「第几行」指[逐条回复表](compliance-matrix.md)里的行号。UPH、Cpk、漏杀这几条，我方先提测法，直接写进那张表请客户点头，这里不再列。

=== "中文"

    | # | ERS 怎么写 | 问题 | 没回就先按这个 | 谁答 | 答复 | 状态 → 去向 |
    |---|---|---|---|---|---|---|
    | Q1 | 没写来料公差 | 3D 图上没有公差。螺丝孔相对定位孔的位置公差是多少？请发 2D 图 | ±0.10 mm。更宽的话，价格和 CT 可能要改 | A 客户，产品工程师 | 「±0.10 mm，2D 图 A 版见附件」（第 2 周） | 已关闭 → 第 3 行 |
    | Q2 | 良率 99% | 这是不是直通率（FPY），而且来料超差的件不计入？ | 两个都是 | A 客户，品质 | 「是。来料不良双方当场判」（第 2 周） | 已关闭 → 第 3 行 |
    | Q3 | 没写 FAT 用料 | FAT 跑良率要 500 件真实物料。启动会上说 7 月 3 日（第 8 周周五）前到我方工厂，请书面确认日期 | 7 月 3 日前到。晚到的话，良率和 Cpk 只能后补 | A 客户，项目经理 | 「500 件没问题，日期等 DVT（设计验证测试）排期」（第 2 周） | **没答全**：缺日期 → 数量进第 3 行，日期进 MIL |
    | Q4 | 没写来料包装 | 零件到线边时怎么包装？一盘几件？ | 托盘，每盘 30 件。散装的话，上料站要重做方案 | 代工厂 F，工艺 | 「托盘，每盘 30 件，图纸见附件」（第 2 周） | 已关闭 → 上料站方案 |
    | Q5 | 没写每天排产几小时 | 每天计划生产几小时？ | 20 小时。排得更满，保养排不进去，备件也要多备 | 代工厂 F，生产 | 「20 小时」（第 2 周） | 已关闭 → 保养和备件计划 |
    | Q6 | 没写换型 | 启动会上提到要快速换型。这条线还会跑哪几款？ | 只跑这一款。以后加款，治具和程序另报价 | A 客户，项目经理 | 「本项目只跑一款」（第 2 周） | 已关闭 → 第 10 行 |
    | Q7 | 与工厂 MES 对接 | MES 接口文档哪天能给？ | 第 11 周前。晚了，MES 联调跟着晚 | 代工厂 F，IT | 问了三次，没回 | **没回** → 第 7 行，未关闭 |
    | Q8 | 现场水电气按常规配置 | 设备进气口的气压有没有 0.50 MPa？ | ≥ 0.50 MPa。不够就要加增压阀，不在报价里 | 代工厂 F，设施 | 「符合」（第 3 周） | **没答全**：没有数值 → 第 8 行，未关闭 |
    | Q9 | 没写搬运路线 | 从卸货口到线位，最窄的门多宽、多高？ | 宽 2.0 m、高 2.3 m，设备每段做到宽 ≤ 1.8 m、高 ≤ 2.1 m。门更小就要多拆几段，价格和架线时间会变 | 代工厂 F，设施 | 「宽 2.0 m，高 2.3 m，平面图和照片见附件」（第 2 周） | 已关闭 → 布局图 |
    | Q10 | 设备安全符合国际标准 | 装机国有哪些强制的安全要求？请给清单 | 只按 ISO 12100 和 ISO 13849-1 做。当地另有要求，费用和交期另算 | A 客户，EHS（环境、健康与安全） | 「标准同意，当地要求在查」（第 3 周） | **没答全**：缺清单 → 第 9 行，DR 当天要 |

=== "English（发给客户的）"

    | # | ERS says | Question | If no reply, we assume | Who answers | Answer | Status |
    |---|---|---|---|---|---|---|
    | Q1 | No tolerance for incoming parts | The 3D model has no tolerances. What is the position tolerance of the screw holes, measured from the locating hole? Please send the 2D drawing. | ±0.10 mm. If it is wider, price and cycle time may change. | Customer A, product engineer | "±0.10 mm. 2D drawing Rev A attached." (week 2) | Closed |
    | Q2 | Yield 99% | Is this first pass yield (FPY), with out-of-tolerance incoming parts not counted? | Yes to both. | Customer A, quality | "Yes. We judge bad incoming parts together, on the spot." (week 2) | Closed |
    | Q3 | Nothing about parts for FAT | The yield run at FAT needs 500 real parts. At the kickoff you said they would reach our factory by Friday, July 3 (week 8). Please confirm the date in writing. | July 3. If they come later, the yield and Cpk tests will be late too. | Customer A, project manager | "500 pcs is fine. The date depends on the DVT schedule." (week 2) | **Partly answered**: no date |
    | Q4 | Nothing about packaging | How are the parts packed when they reach the line? How many per tray? | Trays, 30 parts each. If parts come loose, we need a new design for the loading station. | Factory F, process | "Trays, 30 pcs. Drawing attached." (week 2) | Closed |
    | Q5 | Nothing about hours per day | How many hours a day do you plan to run the line? | 20 hours. If it is more, there is not enough time for maintenance, and you will need more spare parts. | Factory F, production | "20 hours." (week 2) | Closed |
    | Q6 | Nothing about changeover | At the kickoff you asked for fast changeover. Which other models will this line run? | None. Fixtures and programs for a new model are quoted separately. | Customer A, project manager | "One model only for this project." (week 2) | Closed |
    | Q7 | Connect to the factory MES | On what date can we get the MES interface document? | By week 11. If it is late, the MES test is late too. | Factory F, IT | Asked three times, no reply | **No reply** |
    | Q8 | Site water, power and air in the usual configuration | Is the air pressure at the machine inlet at least 0.50 MPa? | Yes, 0.50 MPa or higher. If it is lower, we need booster valves, which are not in the price. | Factory F, facilities | "OK." (week 3) | **Partly answered**: no value |
    | Q9 | Nothing about the route into the building | From the dock to the line, how wide and how high is the smallest door? | 2.0 m wide and 2.3 m high. We keep each machine section within 1.8 m wide and 2.1 m high. If the door is smaller, we split the machine into more sections, and price and installation time may change. | Factory F, facilities | "2.0 m wide, 2.3 m high. Layout and photos attached." (week 2) | Closed |
    | Q10 | Equipment safety to international standards | Which safety requirements are mandatory in the country of installation? Please send us the list. | ISO 12100 and ISO 13849-1 only. Any local requirements are extra cost and time. | Customer A, EHS (environment, health and safety) | "Standards are fine. We are checking the local requirements." (week 3) | **Partly answered**: no list |

### 没关掉的 4 行，3 行后来出了事

- **Q3 缺日期**：启动会上口头答应了 7 月 3 日，一要书面确认就没了日期。FAT 时客户的物料没到，只能先用仿制件跑 UPH，真实物料到了再补良率和 Cpk，见[教程 3](../../tutorial/03-build-fat.md)。
- **Q7 没人回**：设备进场了，还在等接口文档，见[那天的日报](site-daily-report.md)。
- **Q8 只有「符合」**：到现场一量，只有 0.45 MPa，见[差异确认单](site-daily-report.md#scn-example)。

Q8 第一次就没问好。问「有没有 0.50」，对方回一句「符合」就算答了。[提醒邮件](#reminder)里改成了要一个数、一张压力表照片，对方还是只回「符合」。所以关不关闭，看答复里**有没有要的那个数**，不看对方回没回。

## 好问题和坏问题差在哪

| 坏问题 | 会等来什么 | 好问题 | 差别 |
|---|---|---|---|
| 请提供来料规格 | 一份几十页的文件，或者没人回 | 螺丝孔相对定位孔的位置公差是多少？没回先按 ±0.10 mm | 只要一个数，还说了没回会怎样 |
| 良率怎么算？ | 「按行业惯例」 | 99% 是不是直通率，来料超差的不计入？ | 我方先给答案，对方只要回「是」或改一处 |
| 现场气压够不够？ | 「符合」 | 生产时最低多少 MPa？附压力表照片 | 要数值和证据 |
| 换型、MES、包装有什么要求？ | 只回最容易的那一个 | 拆成三行，各写谁答 | 一行一件事，一个人答 |
| ERS 里写过的事又问一遍 | 客户觉得你没读 | 先查 ERS、图纸和附件，查不到再问 | 不浪费对方的耐心 |

一条够用的判断：

- **问口径**（怎么算、怎么判）：给出我方的写法，让对方回「是 / 不是」。
- **问事实**（气压、门宽、公差）：不要给是非题，要数值、单位和证据。

## 没人回怎么办

1. **先看问对人没有**。A 客户的设备工程师答不了代工厂 F 的 MES。先只问一件最小的事：「这件事归谁管？」
2. **到期前一天提醒，一个人一封，只写该他答的那条**。不要把整张表再发一遍。写法见[下面的邮件](#reminder)。
3. **到期还没回，打电话**，逐条过。挂了电话马上发邮件写下结论，请对方回一句确认。没回确认的，状态不改。怎么一封比一封硬，见[写英文邮件催](../../../english/follow-up-email.md)。
4. **报价照常发，带上假设**。没答的每一条都写进报价的「报价假设」，写明不是这样时，价格和交期要重谈。
5. **到了必须有答案的那一步，升级**。DR 时还没关的，进 [MIL](../../../core/reference/templates/mil.md)，定一个人、一个日期；再不动，请双方主管出面。

!!! warning "没回不等于同意"
    「没回就先按这个」只能让我方先往下做，不能当成客户答应了。只有客户书面确认过的，验收时才站得住。Q&A 清单算不算合同附件，和 ERS 说法不一样时以哪份为准，报价前请商务确认。

### 假设能用到哪一步

每个假设都要有到期点。过了这一步还没有答案，就停下来要，不要继续猜。Falcon 线是这样定的：

| 没答的事 | 可以先按假设做 | 到这一步必须有答案 |
|---|---|---|
| 公差、包装、换型、门宽：会改方案和价格 | 报价 | DR，方案冻结前 |
| 当地强制安全要求 | 报价 | DR 当天 |
| 真实物料哪天到 | 报价、排计划 | DR 当天，日期进计划 |
| MES 接口文档 | 设备侧的程序 | 第 11 周，出货前 |
| 现场气压实测值 | 设计和制造 | 出货前 |

气压写了到期点，但出货前没人去卡，照样发了货。所以到期点要写进 MIL，也要放进出货检查。

### 提醒邮件：第 2 周周一 {#reminder}

Q7、Q8、Q10 没回，该答的是三个人，就发三封，各抄送 A 客户的项目经理。下面是 Q8 那封，发给代工厂 F 的设施工程师。

=== "English（发给客户的）"

    ```text
    Subject: Please reply by Tue, May 19: air pressure for Line 1 (Q8)

    Hi [name],

    We need one number from you: what is the lowest air pressure, in MPa,
    at the point where Line 1 will connect? Please measure it while the
    factory is running, and send a photo of the gauge.

    Please reply by 5 pm on Tuesday, May 19, your time. We send the quote
    on Friday. The rest of the site information form can wait until Monday,
    May 25, as agreed with Ken at the kickoff.

    If we don't have the number by Tuesday, we will quote for 0.50 MPa or
    higher and say so in the quote. If the real pressure is lower, the
    line will need booster valves. They are not in the price.

    If this is not your area, who should I ask?

    Best regards,
    [name]
    ```

=== "中文"

    ```text
    主题：请在 5 月 19 日周二前回复：1 号线的气压（Q8）

    [姓名] 你好：

    我们只要一个数：生产的时候，1 号线接气的位置，气压最低是多少 MPa？
    请在工厂生产时量，附一张压力表的照片。

    请在你们当地时间 5 月 19 日周二 17:00 前回复。周五我们要发报价。
    现场条件表里的其他内容，还是按启动会上和 Ken 说好的，5 月 25 日周一给。

    到时没有这个数，我们就按 0.50 MPa 或以上报价，并写进报价单。
    实际低于这个值，就要加增压阀，这部分不在报价里。

    如果这件事不归你管，请告诉我该找谁。

    谢谢！
    [姓名]
    ```

另外两封也把问题改小了：

| 对比项 | 原来问的 | 提醒时先要的 |
|---|---|---|
| Q7 | 接口文档哪天能给 | 谁负责 MES 接口，一个姓名和邮箱 |
| Q10 | 当地强制要求的清单 | 哪天能给清单 |

对方花两分钟就能回，才会回。拿到人名和日期，再接着追文档和清单。

## 发出前自查

- [ ] ERS、图纸和附件里都查过，确实没写
- [ ] 一行一件事，写了谁答
- [ ] 每行都有我方的假设，和「不是这样会影响什么」
- [ ] 问事实的，要了数值、单位和证据
- [ ] 影响价格的排前面；太多就分两批，先发报价前必须知道的
- [ ] 写了回复日期，离报价日至少留 3 天（经验值）
