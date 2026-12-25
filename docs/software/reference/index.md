# 参考

模板、检查表、对照表。拿来就能用，不讲为什么。

| 用途 | 页面 |
|---|---|
| 开工前写一页产品定义 | [产品定义模板](product-definition-template.md) |
| 给 AI 代理写规则文件 | [AGENTS.md 模板](agents-md-template.md) |
| 给仓库加五项能照抄的检查，和一条总命令（给开发者） | [CI 质量门示例](ci-gate-examples.md) |
| 给 AI 代理派活：审查、写代码、写对照摘要 | [任务卡模板](task-card-template.md) |
| 评审一个 PR | [PR 评审检查表](pr-review-checklist.md) |
| 一条线没做完，换代理或换人接 | [交接说明模板](handoff-template.md) |
| 正式发布前逐项检查 | [发布准备度检查表](release-readiness.md) |
| 看交付快不快、稳不稳、贵不贵（发过几版再看） | [交付指标](delivery-metrics.md) |
| 硬件和软件的概念一一对上 | [软硬件对照表](../../core/reference/crosswalk.md)（通用） |
| 术语中英对照 | [术语表](../../core/reference/glossary.md)（通用） |

## 真实的小项目实例

本手册的仓库本身是一个公开的、规范运行的小型软件项目。下面这些文件可以直接参考：

| 做法 | 文件 |
|---|---|
| PR 模板：改了什么、对应需求、自查 | [pull_request_template.md](https://github.com/coo1white/npi-pm-handbook/blob/main/.github/pull_request_template.md) |
| 贡献流程：分支命名、本地检查、只走 PR | [CONTRIBUTING.md](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.md) |
| CI 质量门：每个 PR 跑一遍内容检查，失败分【内容】和【环境】；翻译检查只提醒 | [ci.yml](https://github.com/coo1white/npi-pm-handbook/blob/main/.github/workflows/ci.yml) |
| 决策记录：一行一条，被推翻的划掉并指向新条目 | [decisions.md](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md) |
| 5 行复盘：不追责，只找怎么防 | [lessons.md](https://github.com/coo1white/npi-pm-handbook/blob/main/project/lessons.md) |
| 发布记录 | [CHANGELOG.md](https://github.com/coo1white/npi-pm-handbook/blob/main/CHANGELOG.md) |
| 依赖清单 | [requirements.txt](https://github.com/coo1white/npi-pm-handbook/blob/main/requirements.txt) |

另一条线里对应的是……[硬件线的参考](../../hardware/reference/index.md)。
