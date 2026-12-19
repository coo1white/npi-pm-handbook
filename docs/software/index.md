# 软件交付线

这条线讲**怎么把一个软件产品从想法带到正式发布**，重点放在一种新的做法上：一个 PM 带着几个人，同时调度多个 AI 编码代理（AI coding agent）并行干活。有的工具把这种并行代理叫「agent teams」或「swarm」（蜂群）。

**结论先说**：工具变了，项目管理的骨架没变。定义、验收标准、问题清单、阶段门、复盘，硬件线上用的那一套在这里照样用。变的是瓶颈的位置：写代码变便宜了，**判断「做对没有」变成了最贵的一步**。

## 这条线和硬件线的关系

两条线共用一套核心方法，放在「通用」部分：

- [阶段门怎么设](../core/explanation/stage-gates.md)：两条线的门用同一个结构
- [人和 AI 代理怎么分工](../core/explanation/humans-and-agents.md)：什么能交出去，什么不能
- [软硬件对照表](../core/reference/crosswalk.md)：EVT 对应什么，ECN 对应什么，按「在验证什么」一一对上
- [开 MIL 会并推动闭环](../core/how-to/run-mil.md)、[写 FACA 报告](../core/how-to/write-faca.md)：问题清单和根因分析两边通用

熟悉硬件 NPI 的读者，建议先看对照表，再读这条线。

## 七步方法

这条线里反复出现的是一套七步做法。每一步在哪一页展开：

| 步骤 | 一句话 | 展开在 |
|---|---|---|
| 1. 定义 | PM 写产品定义和验收标准，不外包 | [教程第 1 步](tutorial/01-define.md) |
| 2. 审查 | 派几个只读的审查代理，按区域看现状，各交 4–5 条建议 | [跑一次蜂群](how-to/run-a-swarm.md) |
| 3. 开线 | 每条建议写成一张任务卡，一条线一个分支 | [给 AI 代理写任务卡](how-to/write-agent-task-card.md) |
| 4. 并行 | 一个代码区域一次只由一条线改；冲突靠排队避免，不靠事后合并 | [跑一次蜂群](how-to/run-a-swarm.md) |
| 5. 把关 | 先过 CI，再由主代理对照完成标准查，最后人读摘要决定合并 | [把 CI 当质量门](how-to/ci-as-quality-gate.md) |
| 6. 试用 | 从三个角度用产品：第一次用的人、只看命令行输出和文档的代理、接手别人工作的人或代理 | [跑一次蜂群](how-to/run-a-swarm.md) |
| 7. 汇报 | 定时检查，只在完成、卡住、需要决定时报；每个数字带来源和时间 | [案例：进度报错了](cases/stale-progress-report.md) |

## 栏目

- [教程](tutorial/index.md)：跟着虚构项目 Kestrel 走完 7 步，从定义到复盘
- [操作指南](how-to/index.md)：写任务卡、跑蜂群、设 CI 质量门、发布与回滚、处理线上故障、单仓多项目、可核对的进度报告
- [参考](reference/index.md)：发布准备度检查表、任务卡模板、PR 评审检查表、AGENTS.md 模板、交付指标
- [原理](explanation/index.md)：为什么瓶颈从写代码移到了验收
- [案例](cases/index.md)：进度报错了、两个代理同时改一个文件、同一条规则散在五处

另一条线里对应的是……[硬件 NPI 教程：跟着 Falcon 线走一遍](../hardware/tutorial/index.md)。
