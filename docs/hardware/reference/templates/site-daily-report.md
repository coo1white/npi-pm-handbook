# 现场日报与条件差异确认单模板

两张单子，都直接写英文发给客户，中文只给自己对照。

- **现场日报**：每天下班前发，一屏看完。客户最想看的是「离 SAT 还差什么、需要我做什么」。
- **现场条件差异确认单**：现场和约定的不一样时用，一件事一张，当天发。日报每天翻篇，确认单要留到结案。

怎么用见[现场架线与验收](../../tutorial/04-install-sat.md)和[海外现场交付与驻场](../../how-to/overseas-site-delivery.md)。

## 现场日报：空白模板

```markdown
Subject: [Project] Site Daily – Day N (Week NN, Day) – 一句话结论

Status 总体状态: 🟢 On track / 🟡 At risk / 🔴 Late
SAT date SAT 日期: 基线 → 现在预测

## 1. What we need from you 需要客户支持
| # | What 什么事 | Who 谁 | By when 最晚什么时候 | If late 晚了会怎样 |
|---|---|---|---|---|

## 2. Done today 今天完成
-

## 3. Issues 问题
| MIL # | Issue 问题（现象 + 数据） | What we're doing 对策 | Owner 负责人 | Due 日期 |
|---|---|---|---|---|

## 4. Plan for tomorrow 明天计划
-

## 5. Left before SAT 离 SAT 还差什么
| Item 事项 | Status 状态 | Due 日期 |
|---|---|---|
```

「需要客户支持」放最前面。客户只看前三行，也知道自己要做什么。

试产开始后，每晚要报的变成产量和 NG，换用[试产 NG 日报](build-daily-report.md)。

## 现场条件差异确认单：空白模板

```markdown
# Site Condition Notice 现场条件差异确认单

| No. 编号 | | Date found 发现日期 | |
|---|---|---|---|
| Line / station 线别 / 工站 | | Raised by 提出人 | |

1. Agreed 约定（数值 + 出自哪份文件）:
2. Measured 实测（数值、位置、时间、仪表、照片）:
3. Impact 影响（质量 / 进度 / 安全）:
4. Temporary fix 临时方案（谁做、什么时候好、怎么算有效）:
5. Permanent fix 永久方案（选项 + 我方建议）:
6. Cost 费用（变更编号、多少、谁先垫、谁承担、还没定的写 Open）:
7. Decision needed 需要客户决定什么、最晚什么时候、晚了会怎样:

| Sign-off 签字 | Name 姓名 | Date 日期 |
|---|---|---|
| A. Facts confirmed 事实确认（第 1、2 项） | | |
| B. Fix approved 方案同意（第 4、5 项） | | |
| C. Cost agreed 费用同意（第 6 项） | | |
```

**签字分三栏**：事实当天就能签，费用往往要谈几天。合成一栏，客户会因为费用没定，连「气压是 0.45」都不签。

## 填好的样例：Falcon 线，气压 0.45 MPa 那天

背景：2026 年 8 月 6 日，第 13 周周四，进场第 4 天，1 号线接气。约定进气口气压 ≥ 0.50 MPa，客户出货前只回了「符合」，没给数值。第二天就是周会，同一件事在[周报](../../../core/reference/templates/weekly-report.md#example)和[纪要](../../../core/reference/templates/meeting-minutes.md#example)里怎么写，可以对着看。人名和金额都是虚构的。样例是邮件里的纯文字写法，栏目和空白模板一样。

### 日报

```text
Subject: [Falcon] Site Daily – Day 4 (W13, Thu, Aug 6) – Low air pressure, OK needed by Mon noon

Status: At risk
SAT date: Aug 14, no change if we get your OK by Mon, Aug 10, 12:00

1. WHAT WE NEED FROM YOU
   a) Approve a booster valve for Line 1 (CR-005, RMB 8,000).
      Who: Dana, Customer A. By: Mon, Aug 10, 12:00.
      If late: SAT slips by one day for each day we wait.
   b) Send us the MES interface document. We asked for it on Jul 24.
      Who: Ken, CM F. By: Mon, Aug 10, 17:00.
      If late: we can't test the MES connection before SAT.

2. DONE TODAY
   - Powered on all 6 stations. Voltage is within spec.
   - Finished debugging the loading and unloading stations (2 of 6).
   - Connected air. Pressure is too low (see 3).

3. ISSUES
   MIL-031  Air pressure at the Line 1 inlet is 0.45 MPa. We agreed on
            0.50 or higher. The screw, dispensing and pressure-holding
            stations need 0.50 to run.
            Fix: add a booster valve. Details are in notice SCN-001, attached.
            Owner: Li Wei, Equipment Maker T. Due: Mon, Aug 10.

4. PLAN FOR TOMORROW
   - Debug the AOI station. It doesn't need 0.50 MPa.
   - Go through notice SCN-001 with you in the weekly review.

5. LEFT BEFORE SAT
   - Air at 0.50 MPa or higher        Open         Aug 10
   - Debug all 6 stations             2 of 6 done  Aug 10
   - Run the full line, real parts    Not started  Aug 11-12
   - 600 good units/hour for 4 hours  Not started  Aug 12
   - MES test                         Blocked      Aug 12
```

??? note "中文对照"
    **主题**：[Falcon] 现场日报，第 4 天（第 13 周周四，8 月 6 日）：气压偏低，请在周一中午前批准

    **状态**：有风险。**SAT**：8 月 14 日；周一（8 月 10 日）12:00 前批准就不变

    **1. 需要客户支持**

    - a) 批准给 1 号线加一个增压阀（CR-005，8,000 元）。A 客户 Dana，8 月 10 日周一 12:00 前。晚一天，SAT 就推一天
    - b) 提供 MES 接口文档，7 月 24 日就要过。代工厂 F 的 Ken，8 月 10 日周一 17:00 前。晚了，SAT 前没法测 MES

    **2. 今天完成**：6 个工站全部通电，电压在规格内；上料、下料两站调完（2/6）；接好气，气压偏低（见第 3 项）

    **3. 问题**：MIL-031，1 号线进气口气压 0.45 MPa，约定 ≥ 0.50 MPa，锁螺丝、点胶、保压三站要到 0.50 才能跑。对策：加增压阀，详见附件 SCN-001。负责人：设备商 T 的李伟，8 月 10 日周一前

    **4. 明天计划**：调 AOI 站，它不需要 0.50 MPa；周会上一起过 SCN-001

    **5. 离 SAT 还差什么**：气压到 0.50 MPa 以上（未完成，8 月 10 日）；6 个工站调完（完成 2 个，8 月 10 日）；用真实物料跑整线（未开始，8 月 11–12 日）；良品 UPH 连续 4 小时到 600（未开始，8 月 12 日）；MES 测试（卡住，8 月 12 日）

### 差异确认单 {#scn-example}

周四随日报发出，下面是当天的样子：事实已经签了，方案和费用在等客户批。

```text
SITE CONDITION NOTICE
No.: SCN-001            Date found: Thu, Aug 6, 2026
Line: Falcon Line 1     Raised by: PM, Equipment Maker T

1. AGREED
   0.50 MPa or higher at the machine air inlet.
   Source: ERS reply, item 8. Your answer was "OK", with no reading.

2. MEASURED
   0.45 MPa on average at the Line 1 inlet.
   09:00  0.46     13:00  0.44     17:00  0.45
   Gauge: within its calibration date. Photos attached.
   Your facility engineer was there for all three readings.

3. IMPACT
   Quality:  Press force is about 10% below design. Low force can weaken
             the glue bond, and AOI can't detect that. The screw and
             dispensing stations are also below their limit of 0.50 MPa.
   Schedule: We can't finish debugging these three stations until this
             is fixed. The full-line run on Aug 11 can't start.
   Safety:   None found at this pressure.

4. TEMPORARY FIX
   Equipment Maker T adds one booster valve. It is in stock locally and
   takes half a day. Ready by Mon, Aug 10, 18:00 if approved by 12:00.
   We will shut off and bleed the air before we fit it.
   Done means: 0.50 to 0.60 MPa at all three stations for 4 hours,
   during the full-line run on Aug 11.
   A booster uses extra plant air. Please check that your compressor can
   cover it.

5. PERMANENT FIX
   Option A: CM F raises the supply to 0.50 MPa or higher.
   Option B: Keep the booster. Add it to the maintenance plan and
             keep one spare.
   We recommend B for now. Lines 2 to 4 use the same air supply, so they
   will need boosters too. We will quote those separately.

6. COST
   RMB 8,000 for Line 1 (CR-005). The agreed pressure was 0.50 MPa,
   so we ask Customer A to pay.
   We will not order the valve before we have written approval.

7. DECISION NEEDED
   Approve items 4 and 6 by Mon, Aug 10, 12:00.
   Each day of delay pushes SAT back by one day.

SIGN-OFF
   A. Facts confirmed (items 1, 2):  signed, Ken, CM F, Aug 6
   B. Fix approved (items 4, 5):     open, Dana, Customer A
   C. Cost agreed (item 6):          open, Dana, Customer A
```

??? note "中文对照"
    1. **约定**：设备进气口 ≥ 0.50 MPa。出处：ERS 回复第 8 条，客户答「符合」，没给数值
    2. **实测**：1 号线进气口平均 0.45 MPa。09:00 是 0.46，13:00 是 0.44，17:00 是 0.45。压力表在校准有效期内，附照片。三次读数工厂的设施工程师都在场
    3. **影响**：质量，保压压力比设计低约 10%，胶可能粘不牢，AOI 看不出来，锁螺丝和点胶两站也低于 0.50 的下限；进度，解决之前这三站调不完，8 月 11 日的整线试跑开不了；安全，这个气压下没有发现问题
    4. **临时方案**：设备商 T 加一个增压阀，当地有现货，半天装好。周一（8 月 10 日）12:00 前批准，18:00 前装好。安装前先断气、泄压。完成标准：8 月 11 日整线试跑时，三站气压连续 4 小时在 0.50–0.60 MPa。增压阀会多用厂里的气，请确认空压机够用
    5. **永久方案**：A，代工厂 F 把供气提到 0.50 MPa 以上；B，保留增压阀，列入保养计划，备一个备件。目前建议 B。2–4 号线用同一路气，也要加，另外报价
    6. **费用**：1 号线 8,000 元（CR-005）。约定的是 0.50 MPa，所以请 A 客户承担。没收到书面批准，不下单
    7. **需要决定**：8 月 10 日周一 12:00 前批准第 4、6 项。晚一天，SAT 推一天

    **签字**：A 事实，代工厂 F 的 Ken 8 月 6 日已签；B 方案、C 费用，等 A 客户的 Dana

## 这两张好在哪

- **标题就是结论**。客户不打开邮件，也知道气压低、周一中午前要批准。
- **每个请求都有人、有时间、有后果**。写「请尽快支持」，等于没写。
- **一天量三次**。厂里别的设备一开，气压就会掉，只量一次，客户会说「那是刚好」。装好增压阀后，也要在整线动作时量。
- **请工厂的人在场看读数**。事实一起量的，后面只用谈方案。
- **费用写明请谁出、凭什么**，也写明没批之前不下单。要是商量好我方先垫，就写「先垫，最终谁承担未定」，不写这句，垫了就容易变成我方承担。
- **影响只写算得出、看得到的**。气缸直接压的工站，压紧力和气压成正比：0.45 ÷ 0.50 = 90%，所以是低约 10%。不写「会造成大量不良」。
- **一条线的问题，顺手查其他线**。四条线用同一路气，一次提醒清楚。
- **临时措施的副作用也写上**。增压阀靠压缩空气驱动，进气量比出气量大[^vba]，会多占厂里的气。到 SAT 时它还是临时的，所以又进了[验收报告的遗留清单](buyoff-report.md#sat-example)，写明谁在哪天改成固定安装。

!!! warning "发给谁、怎么发，看合同"
    有些合同规定了书面通知的期限、收件人和方式。日报和聊天消息不一定算正式通知，进场前先问清楚。

## 英文怎么写更清楚

| 少这样写 | 改成 | 为什么 |
|---|---|---|
| *Your air pressure has a problem.* | *Air pressure at the Line 1 inlet is 0.45 MPa. We agreed on 0.50 or higher.* | 说数字，不说「你的问题」 |
| *Please kindly support ASAP.* | *Please approve the booster by Monday noon.* | 说清做什么、什么时候 |
| *We will try our best to finish.* | *It will be ready by 6 p.m. on Monday if you approve it by noon that day.* | 给时间和前提 |
| *The document is still not provided by your side.* | *We still need the MES interface document. We asked for it on July 24.* | 不指责，只说还缺什么 |
| *SAT will be delayed because of you.* | *Each day of delay pushes SAT back by one day.* | 说后果，不说是谁害的 |

更多句子见[英文客户沟通句式](../../../core/reference/english-phrases.md)。

[^vba]: SMC 增压阀 [VBA 系列样本](https://ca01.smcworld.com/catalog/BEST-5-5-en/pdf/5-p0921-0943-vba_en.pdf)：进气侧要同时供出气和驱动用气，增压到 2 倍时，进气量约为出气量的 2 倍。
