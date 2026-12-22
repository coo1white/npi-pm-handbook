# MIL 问题清单模板

建议用表格工具（Excel / 在线表格），一行一个问题。下面是列定义和一行示例（Falcon 线 L1 试产第一周，示意）。严重度怎么定、什么时候能关，见[开 MIL 会并推动闭环](../../how-to/run-mil.md)。

| 列 | 说明 | 示例 |
|---|---|---|
| ID | 唯一编号，不复用 | MIL-041 |
| Date Found 发现日期 | | 2026-08-18 |
| Station 工站 | | ST2 锁螺丝 |
| Description 问题描述 | 现象 + 数据，不写猜测 | 扭力 NG 率 1.2%（24/2000），集中在夜班 |
| Category 分类 | 设备 / 来料 / 工艺 / 软件 / 作业 / 环境 | 设备 |
| Severity 严重度 | A 停线、安全或漏杀 / B 影响良率或 UPH / C 其他 | B |
| Containment 临时对策 | | 扭力 NG 品全部人工重锁 |
| Root Cause 根因 | 未确定写 TBD | 批头磨损，无寿命管控 |
| Corrective Action 永久对策 | | 加批头寿命计数，2 万次强制更换 |
| Owner 负责人 | 一个人 | 张工 |
| Original Due 原计划日 | 第一次定的日期，之后不改 | 2026-08-21 |
| Current Due 当前计划日 | 改期只改这一格 | 2026-08-31 |
| Due Changes 改期次数 | 次数 + 最近一次的理由 | 1（等寿命计数程序） |
| Status 状态 | Open / In Progress / Verifying / Closed / Reopened / Won't Fix | Verifying |
| Evidence 关闭证据 | 验证数据或报告链接 + 改了哪些文件 | 对策后 3 天 6000 片 0 NG，含夜班，批头用到 2 万次上限（目标 ≤ 0.1%，至少要 3000 片）；SOP、点检表已更新 |
| Customer Confirmed 客户确认 | Y / N / 不涉及 | N |
| Risk Acceptance 风险接受 | 带着过门或不修才填：风险、决策人、日期、有效期 | — |

「风险接受」填好的样子（另一条外观问题，示意）：

> 不修。风险：治具内侧有划痕，不接触产品，不影响功能。同意：A 客户产品负责人，2026-09-04。有效期：到量产满 3 个月复查；划痕扩大或碰到产品就重开。

## 状态流转

```mermaid
stateDiagram-v2
  state "In Progress" as InProgress
  state "Won't Fix" as WontFix
  [*] --> Open
  Open --> InProgress: 负责人开始查
  InProgress --> Verifying: 对策落地
  Verifying --> Closed: 验证达标并已标准化
  Verifying --> InProgress: 验证失败
  Closed --> Reopened: 复发
  Reopened --> InProgress
  Open --> WontFix: 决策人书面接受
  InProgress --> WontFix: 决策人书面接受
  WontFix --> Reopened: 情况变了
```

带着过门（有条件放行）不换状态：问题仍算未关，只是多填一格「风险接受」。
