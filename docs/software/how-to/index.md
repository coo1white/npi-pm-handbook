# 操作指南

一件事怎么做。假设你已经知道这件事是什么、为什么要做，这里只讲**步骤**。不清楚背景的先看[教程](../tutorial/index.md)或[原理](../explanation/index.md)。

下表按用到的先后排：开工前、每天、发布和出事。

| 我要… | 看这页 | 配套模板 |
|---|---|---|
| 把一个想法定义成能验收的产品 | [教程：定义产品和验收标准](../tutorial/01-define.md) | [产品定义模板](../reference/product-definition-template.md) |
| 第一个代理上场前，把仓库、账号、权限配好（给开发者，你看结果） | [开工前把仓库备好](prepare-repo.md) | — |
| 定好每条线能读什么、能写什么、能连哪 | [给 AI 代理划权限](agent-permissions.md) | [权限单](agent-permissions.md#5) |
| 让机器先挡住明显的错 | [把 CI 当质量门](ci-as-quality-gate.md) | [CI 质量门示例](../reference/ci-gate-examples.md) |
| 把一件事交给 AI 代理去做 | [给 AI 代理写任务卡](write-agent-task-card.md) | [任务卡模板](../reference/task-card-template.md) |
| 同时调度多个 AI 代理 | [跑一次蜂群](run-a-swarm.md) | [空白线状态表](run-a-swarm.md#line-table) |
| 判断一个 PR 能不能合 | [练习：这个 PR 能合吗](../tutorial/practice-review.md) | [PR 评审检查表](../reference/pr-review-checklist.md) |
| 管住同时跑几个代理的花费 | [控制代理的花费](control-agent-cost.md) | [三个数的算法](control-agent-cost.md#1) |
| 让进度报告经得起核对 | [进度报告怎么做到可核对](verifiable-progress-report.md) | 定时汇报模板在同一页；每周给相关方的用[项目周报模板](../../core/reference/templates/weekly-report.md)（通用） |
| 一条线没做完，换代理或换人接 | [交接说明怎么验收](../reference/handoff-template.md#accept) | [交接说明模板](../reference/handoff-template.md#template) |
| 推动一堆问题关闭 | [开 MIL 会并推动闭环](../../core/how-to/run-mil.md)（通用） | [MIL 模板](../../core/reference/templates/mil.md) |
| 中途有人要加功能、改验收标准或对外接口 | [管好一次变更](../../core/how-to/change-control.md)（通用） | [变更申请](../../core/reference/templates/change-request.md#example)，有 Kestrel 的例子 |
| 准备正式发布，出了问题能退回 | [发布一个版本并能回滚](release-and-rollback.md) | [发布准备度检查表](../reference/release-readiness.md) |
| 线上出了故障 | [处理线上故障](handle-incident.md) | [空白 5 行复盘](../tutorial/07-retro.md#five-lines) |
| 几个项目放在一个仓库里（有几个项目才看） | [单仓多项目怎么管](monorepo.md) | [AGENTS.md 模板](../reference/agents-md-template.md) |

另一条线里对应的是……[硬件线的操作指南](../../hardware/how-to/index.md)。
