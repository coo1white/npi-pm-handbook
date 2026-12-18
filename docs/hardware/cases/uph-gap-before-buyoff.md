# 验收前一周的 UPH 缺口

> 标签：SAT · 进度管控 · 客户沟通 · R2 R3

## 情境

海外现场，距离 SAT 还有 7 天。合同 UPH 要求 600，实测稳定在 540。客户的 PVT build 在 SAT 后第三天开始，如果 SAT 不过，客户要临时加人工线。客户产线经理只说英文，每天下午要进度。

## 判断

选项：

1. 先不说，全力追，追上了皆大欢喜
2. 跟客户说 UPH 定义有分歧，争取按理论 CT 验收
3. **当天就告诉客户缺口、原因和追赶计划，同时全力追**

选 3。原因：1 的风险是追不上时客户只剩 3 天应对；2 在合同已写明实测 4 小时的情况下站不住，只会伤关系。

## 做法

1. 用一天时间拆 60 UPH 的缺口：
    - 瓶颈工站点胶 CT 6.4 s（目标 6.0 s）：占约 35 UPH
    - 上料等待（作业员补料不及时）：占约 15 UPH
    - 小停机（传感器误触发）：占约 10 UPH
2. 当天下午英文汇报：

    > *UPH is currently 540 against a target of 600. The gap breaks down into three parts: the dispensing station, material loading, and minor stops. Here's our plan for each. We expect to reach 600 by Thursday, two days before SAT. I'll update you every afternoon. If we're not at 580 by Wednesday, I'll let you know immediately so you have time to prepare a backup.*

3. 三条线并行：
    - 点胶：优化点胶路径和 Z 轴抬升高度，CT 降到 5.9 s
    - 上料：加一个缓存料位，和客户产线经理商量补料员排班
    - 小停机：调整传感器位置和滤波时间
4. 每天下午按同一格式更新：昨天 UPH、今天做了什么、明天计划、风险。

## 结果

- 周三 585，周四 612，周六 SAT 连续 4 小时实测 605，通过。
- 客户产线经理在 SAT 后的会上提了一句：每天的更新让他们能提前准备，没被突然袭击。

## 复盘

- **做对了**：先拆缺口再追；坏消息当天说，带着方案和「最晚什么时候告诉你备案」。
- **重来会怎么做**：内部预验收时就该按客户现场的上料方式跑，上料等待在厂内暴露不出来。
- **原则**：给客户一个「最晚通知点」（*If we're not at X by Wednesday…*），把他的风险也管起来。
