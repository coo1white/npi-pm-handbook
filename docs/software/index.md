# 软件交付线

这条线讲**怎么把一个软件产品从想法带到正式发布**，重点放在一种新的做法上：一个 PM 带着几个人，同时调度多个 AI 编码代理（AI coding agent）并行干活。有的工具把这种并行代理叫「agent teams」或「swarm」（蜂群）。

**结论先说**：工具变了，项目管理的骨架没变。定义、验收标准、问题清单、阶段门、复盘，硬件线上用的那一套在这里照样用。变的是瓶颈的位置：写代码变便宜了，**判断「做对没有」变成了最贵的一步**。

## 这条线和硬件线的关系

两条线共用一套核心方法，放在[共享内核](../core/index.md)：

- [阶段门怎么设](../core/explanation/stage-gates.md)：两条线的门用同一个结构
- [人和 AI 代理怎么分工](../core/explanation/humans-and-agents.md)：什么能交出去，什么不能
- [软硬件对照表](../core/reference/crosswalk.md)：EVT 对应什么，ECN 对应什么。不用先读，想对某个词时再查
- [开 MIL 会并推动闭环](../core/how-to/run-mil.md)、[写 FACA 报告](../core/how-to/write-faca.md)、[管好一次变更](../core/how-to/change-control.md)：问题清单、根因分析和变更两边通用

仓库、分支、PR、CI 这几个词不熟，先花两分钟看[教程首页的小词表](tutorial/index.md#words)。接手的是已经在跑的产品，照[教程首页](tutorial/index.md)最后的第一周读法走。

## 栏目

教程讲一个产品从头到尾走一遍；其中**一轮**怎么转，见[跑一次蜂群](how-to/run-a-swarm.md)。

- [教程](tutorial/index.md)：跟着虚构项目 Kestrel 走完 7 步，从定义到复盘，另有一页[评审练习](tutorial/practice-review.md)
- [操作指南](how-to/index.md)：[备仓库](how-to/prepare-repo.md)、[划权限](how-to/agent-permissions.md)、设 CI 质量门、[写任务卡](how-to/write-agent-task-card.md)、[跑蜂群](how-to/run-a-swarm.md)、控制花费、可核对的进度报告、[发布与回滚](how-to/release-and-rollback.md)、[处理线上故障](how-to/handle-incident.md)、单仓多项目（几个项目共用一个仓库才看）
- [参考](reference/index.md)：[产品定义模板](reference/product-definition-template.md)、AGENTS.md 模板、CI 质量门示例、[任务卡模板](reference/task-card-template.md)、[PR 评审检查表](reference/pr-review-checklist.md)、交接说明模板、发布准备度检查表、交付指标（发过几版再看）
- [原理](explanation/index.md)：为什么瓶颈从写代码移到了验收
- [案例](cases/index.md)：进度报错了、两个代理同时改一个文件、同一条规则散在五处、附件里夹了一段话

另一条线里对应的是……[硬件 NPI 教程：跟着 Falcon 线走一遍](../hardware/tutorial/index.md)。
