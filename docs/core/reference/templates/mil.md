# MIL 问题清单模板

建议用表格工具（Excel / 在线表格），一行一个问题。下面是列定义和一行示例。

| 列 | 说明 | 示例 |
|---|---|---|
| ID | 唯一编号，不复用 | MIL-012 |
| Date Found 发现日期 | | 2026-03-02 |
| Station 工站 | | ST2 锁螺丝 |
| Description 问题描述 | 现象 + 数据，不写猜测 | 扭力 NG 率 1.2%（24/2000），集中在夜班 |
| Category 分类 | 设备 / 来料 / 工艺 / 软件 / 作业 / 环境 | 设备 |
| Severity 严重度 | A 停线或漏杀 / B 影响良率或 UPH / C 其他 | B |
| Containment 临时对策 | | 扭力 NG 品全部人工复锁 |
| Root Cause 根因 | 未确定写 TBD | 批头磨损，无寿命管控 |
| Corrective Action 永久对策 | | 加批头寿命计数，2 万次强制更换 |
| Owner 负责人 | 一个人 | 张工 |
| Due Date 计划关闭日 | | 2026-03-06 |
| Status 状态 | Open / In Progress / Verifying / Closed / Reopened | Verifying |
| Evidence 关闭证据 | 数据或报告链接 | 对策后 3 天 6000 片 0 NG |
| Customer Confirmed 客户确认 | Y/N | N |

## 状态流转

```mermaid
stateDiagram-v2
  [*] --> Open
  Open --> InProgress: 分配负责人
  InProgress --> Verifying: 对策落地
  Verifying --> Closed: 验证达标
  Verifying --> InProgress: 验证失败
  Closed --> Reopened: 复发
  Reopened --> InProgress
```
