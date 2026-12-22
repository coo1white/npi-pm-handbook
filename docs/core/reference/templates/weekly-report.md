# 项目周报模板

一页。客户和管理层 1 分钟内要能看懂状态。上半页是空白模板，下半页是[填好的英文客户版](#example)。

```markdown
# <项目名> Weekly Report — Week NN（YYYY-MM-DD）
数据截至 Data as of：YYYY-MM-DD HH:MM（时区）

## 1. Overall Status 总体状态：🟢 On Track / 🟡 At Risk / 🔴 Delayed
一句话说明原因。缓冲还剩 __ 天（共 __ 天）。

## 2. Milestones 里程碑
| 里程碑 | 基线日期 | 预测日期 | 状态 |
|---|---|---|---|
| DR | | | |
| FAT | | | |
| 出货 | | | |
| SAT | | | |
| MP（开始量产） | | | |
| 满产 | | | |

## 3. This Week 本周完成
-

## 4. Next Week 下周计划
-

## 5. Key Metrics 关键指标（调试 / 试产 / 爬坡期）
| 指标 | 目标 | 本周 | 上周 | 来源，时间 |
|---|---|---|---|---|
| UPH | | | | |
| Yield | | | | |
| OEE | | | | |
| MIL Open | — | | | |

## 6. Top Issues 重点问题（≤ 3 条）
| 问题 | 影响 | 对策 | 负责人 | 日期 |
|---|---|---|---|---|

未关闭的变更：__ 个，累计影响 __ 天、__ 元

## 7. Support Needed 需要的支持（谁、做什么、哪天几点前、不做会怎样）
- 需要客户：
- 需要内部（只写在内部版）：
```

## 红黄绿怎么判

看**对客户承诺的里程碑**和它前面的缓冲。缓冲放在哪，见[排项目进度计划](../../how-to/build-schedule.md)。分界是经验值，项目开始时和客户对齐。

| 颜色 | 什么情况 | 必须同时写 |
|---|---|---|
| 🟢 On Track | 预测日期不晚于基线，缓冲还剩一半以上 | 缓冲剩几天 |
| 🟡 At Risk | 日期还保得住，但缓冲剩不到一半，或要别人帮忙、拍板才保得住 | 补救计划，要谁在哪天前做什么 |
| 🔴 Delayed | 预测日期已经晚于基线，或有 A 类问题还没有生效的临时对策 | 新日期、追赶措施、要谁决定 |

- **总体颜色取还没完成的里程碑里最差的那个**。已经完成的写 Done，晚了几天照实写。
- 延误只改预测日期，不改基线日期。改基线要走[变更](../../how-to/change-control.md)。
- 该黄就报黄。一直报绿、最后一周变红，客户就没有时间准备了。

## 怎么写周报：填之前先看

- **每个数字带来源和时间**，没测就写没测，不拿旧数充新数。规则见[进度报告怎么做到可核对](../../../software/how-to/verifiable-progress-report.md)。
- **内外分开**：内部的人手、成本、和供应商的纠纷，不放进客户版。
- **软件项目**：里程碑换成进 alpha、进 beta、出 beta、正式发布；指标换成产品定义里的验收标准，加上没关的阻断级问题数；上面判红的「A 类」看阻断级。

## 填好的例子：Falcon 线第 13 周，英文客户版 { #example }

虚构项目，写的是首条线 L1。基线日期取自[排项目进度计划](../../how-to/build-schedule.md)的 Falcon 线计划；伺服电机晚到，FAT 晚了一周（5 个工作日），SAT 前的 3 天缓冲已经用完，另外 2 天靠现场并行调试抢回。其余数字和人名是示意。

> **Subject: [Falcon] Weekly Report W13, Aug 7, 2026: At Risk**
>
> Data as of Friday, Aug 7, 12:00 (factory time)
>
> **1. Overall status: 🟡 At Risk**
>
> SAT is still planned for Aug 14, but we have no buffer left (0 of 3 days). The late servo motors used it up.
>
> **2. Milestones**
>
> | Milestone | Baseline | Forecast | Status |
> |---|---|---|---|
> | Design review | May 29 | May 29 | Done |
> | FAT | Jul 17 | Jul 24 | Done, one week late |
> | Shipment | Jul 24 | Jul 31 | Done, one week late |
> | SAT | Aug 14 | Aug 14 | 🟡 At Risk |
> | Mass production | Aug 28 | Aug 28 | 🟡 At Risk, no buffer after SAT |
>
> **3. This week**
>
> - All 6 stations are installed and powered on. 3 of 6 are fully debugged (site log, Aug 7).
>
> **4. Next week**
>
> - Aug 10: install the booster valve once CR-005 is approved.
> - Aug 11: finish debugging the other 3 stations by 12:00, then link all 6 stations.
> - Aug 12: run the full line for 4 hours with real parts.
> - Aug 13–14: SAT.
>
> **5. Key metrics**
>
> | Metric | Target | This week | Last result | Source |
> |---|---|---|---|---|
> | UPH | 600 | Not measured on site yet | 608 at FAT | FAT report, Jul 24 |
> | Screw torque Cpk | 1.33 | Not measured on site yet | 1.52 at FAT | FAT report, Jul 24 |
> | Open MIL items | – | 9 (no class A) | 12 last week | MIL export, Aug 7, 12:00 |
>
> **6. Top issues**
>
> | Issue | Impact | Action | Owner | Due |
> |---|---|---|---|---|
> | MIL-031: Air pressure on site is 0.45 MPa. The line needs 0.5 MPa. | We can't start the full-line run on Aug 12. | Install a booster valve (CR-005, needs your approval) | Li Wei, Equipment Maker T | Aug 10 |
> | MIL-032: We don't have the MES interface document. We asked for it on Jul 24. | We can't test the MES connection before SAT. | Send the document | Ken, CM F | Aug 10 |
>
> Open changes: 1 (CR-005). Total impact: RMB 8,000, and no delay if it is approved on time.
>
> **7. Support needed**
>
> 1. **Dana, Customer A:** Please approve CR-005 in writing by Monday, Aug 10, 12:00. After that, SAT will slip by one day for each day we wait.
> 2. **Ken, CM F:** Please send the MES interface document by Monday, Aug 10, 17:00.

**为什么是黄不是绿**：预测日期没变，但缓冲是 0，还要客户拍板。**为什么不是红**：SAT 的预测日期还没晚于基线。周一中午没批下来，就要改预测日期，报红。
