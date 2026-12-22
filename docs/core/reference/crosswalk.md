# 软硬件对照表

这张表把硬件 NPI 线和软件交付线放在一起，**按「在验证什么」对齐**，而不是按名字像不像对齐。左右两列名字不同，但 PM 要回答的问题是同一个。

## 怎么读

- **先看中间一列**。它说的是两边共同要回答的问题。如果你熟悉一边，从中间那句话就能推出另一边该做什么。
- **对照不是等号**。最大的差别是：软件很多东西能回滚，硬件大多不能。表里「差别」一列专门写这一点。
- **链接只放已有的页**。没有链接的格子，是还没写到，或者写了还没补链接，欢迎补。
- 数字和例子都是示意，以你项目的合同和数据为准。

## 阶段

| 硬件 | 两边在验证的同一件事 | 软件 | 差别 |
|---|---|---|---|
| Proto 原型（[NPI 阶段](../../hardware/explanation/npi-phases.md)） | 这个想法做不做得出来 | 原型 / 技术验证（spike） | 软件的 spike 常常几天就能做完，可以多做几个比较 |
| EVT 工程验证 | 设计是否满足功能要求 | alpha 内部试用（[Kestrel 第 5 步](../../software/tutorial/05-alpha-beta.md)） | — |
| DVT 设计验证 | 是否满足全部规格、可靠性 | beta 外部用户试用（同一页） | 软件的「可靠性」= 崩溃率、性能、兼容性 |
| PVT 生产验证（[试产验证](../../hardware/tutorial/05-trial-run.md)） | **交付系统**能否稳定产出 | 发布候选（RC）+ 发布流水线（[Kestrel 第 6 步](../../software/tutorial/06-release.md)） | 硬件验证工厂，软件验证流水线：构建、签名、分发、回滚 |
| MP 量产 / 爬坡（[量产爬坡](../../hardware/tutorial/06-ramp.md)） | 产能和质量放大到计划规模 | 正式发布（GA）+ 灰度放量（[发布并能回滚](../../software/how-to/release-and-rollback.md)） | 软件放量出了问题能回滚，硬件出货了收不回 |
| FAT / SAT 验收（[验收检查表](../../hardware/reference/checklists/buyoff.md)） | 交付物在使用方的条件下达标 | 预发布环境（staging）验收 / 用户验收测试（UAT） | — |
| 阶段门（[阶段门怎么设](../explanation/stage-gates.md)） | 证据够不够进下一阶段 | 阶段门（同一页） | 软件门更小更频繁 |
| [量产准备度检查表](../../hardware/reference/checklists/mp-readiness.md) | 能不能放手交给日常运营 | [发布准备度检查表](../../software/reference/release-readiness.md) | — |

## 变更与物料

| 硬件 | 两边在管的同一件事 | 软件 | 差别 |
|---|---|---|---|
| ECR / ECN（[物料与变更](../../hardware/reference/materials-and-changes.md)） | 一个改动怎么提、怎么评、怎么生效（[管好一次变更](../how-to/change-control.md)） | Issue / RFC + PR 评审（[评审检查表](../../software/reference/pr-review-checklist.md)） | — |
| ECN 四问之一：生效点 | 从哪里开始用新版 | 版本号或功能开关 | 功能开关可以按用户比例生效 |
| ECN 四问之二：旧料处理 | 旧的东西怎么办 | 旧版本和旧数据兼容、数据迁移（[拆成两版发](../../software/how-to/release-and-rollback.md)） | 数据迁移往往不可逆，按硬件标准对待 |
| ECN 四问之三：文件同步 | 相关文件是否一起更新 | 文档、`CHANGELOG` 同步（[实例](https://github.com/coo1white/npi-pm-handbook/blob/main/CHANGELOG.md)） | — |
| ECN 四问之四：追溯 | 出了问题能不能查到是哪一版 | commit 和构建号可追溯 | — |
| BOM / AVL（[物料与变更](../../hardware/reference/materials-and-changes.md)） | 用了什么、允许用什么 | 依赖清单 / 允许使用的依赖（[实例](https://github.com/coo1white/npi-pm-handbook/blob/main/requirements.txt)） | — |
| 料件 EOL 停产 | 供应方不再支持 | 依赖停止维护 | 实例：本手册用的网站生成器 Material for MkDocs 2027-05-05 停止维护（日期见 [9.8.0 版发布说明](https://newreleases.io/project/pypi/mkdocs-material/release/9.8.0)，背景见[官方公告](https://github.com/squidfunk/mkdocs-material/issues/8523)），[决策记录](https://github.com/coo1white/npi-pm-handbook/blob/main/project/decisions.md)里已排了评估迁移 |
| 长交期料（[排项目计划](../how-to/build-schedule.md)） | 不在自己手里、时间长、要提前锁 | 外部审核和外部依赖：应用商店审核、签名证书、第三方接口（[产品定义模板](../../software/reference/product-definition-template.md)第 8 节） | — |

## 问题与质量

| 硬件 | 两边在管的同一件事 | 软件 | 差别 |
|---|---|---|---|
| MIL 问题总清单（[开 MIL 会](../how-to/run-mil.md)、[模板](templates/mil.md)） | 所有问题一张表，一人一题到关闭 | Issue 看板 | 同一套关闭标准：永久对策已落地、有验证、已标准化（软件是写进测试、CI 检查或运行手册） |
| 量产风险报告（[写法](../how-to/mass-production-risk-report.md)、[模板](templates/risk-report.md)） | 还剩哪些风险、谁同意带着走 | [发布准备度检查表](../../software/reference/release-readiness.md)里的「遗留问题与风险接受」 | 能快速回滚的，影响可以打低一些；回不去的按硬件标准打 |
| FACA / 8D（[写 FACA](../how-to/write-faca.md)） | 出了问题怎么找根因、防再发 | 事故复盘 postmortem，不追责（[处理线上故障](../../software/how-to/handle-incident.md)，有填好的 5 行复盘） | — |
| SOP 作业指导书（[写 SOP](../../hardware/how-to/write-sop.md)） | 把「怎么做」写下来，不靠人记 | 运行手册（runbook）和 `AGENTS.md`（[模板](../../software/reference/agents-md-template.md)） | `AGENTS.md` 是写给 AI 代理的 SOP，见[人和 AI 代理怎么分工](../explanation/humans-and-agents.md) |
| 防呆 / 在线检测（[SMT 与测试站](../../hardware/reference/smt-inspection.md)） | 不让不良流到下一站 | CI 质量门（[把 CI 当质量门](../../software/how-to/ci-as-quality-gate.md)） | — |
| 现场异常（[处理现场异常](../../hardware/how-to/handle-line-abnormality.md)） | 出了事先止血、再查因 | 线上故障处理：先回滚止血，再查因（[处理线上故障](../../software/how-to/handle-incident.md)） | 软件的「止血」常常就是回滚 |

## 产能与指标

| 硬件 | 两边在衡量的同一件事 | 软件 | 差别 |
|---|---|---|---|
| UPH / 良率 / OEE（[指标速查](../../hardware/reference/metrics.md)） | 交付系统的速度和稳定性 | DORA 五项（[交付指标](../../software/reference/delivery-metrics.md)）：变更前置时间、部署频率、失败部署恢复时间、变更失败率、部署返工率 | 问的是同一类问题，公式不能照搬：部署频率不是 UPH，变更失败率不是 1 − 直通率 |
| 瓶颈工站 / 线体平衡（[指标速查](../../hardware/reference/metrics.md)） | 整体速度由最慢的一站决定 | 人工评审是 AI 代理并行的瓶颈（[为什么瓶颈在验收](../../software/explanation/review-is-the-bottleneck.md)） | 加代理不加评审能力，只会堆积 PR |
| 驻场支持（[海外现场交付与驻场](../../hardware/how-to/overseas-site-delivery.md)） | 交付后有人随叫随到 | 值班（on-call，[发布准备度检查表](../../software/reference/release-readiness.md)的「支持」） | — |
| 项目周报（[模板](templates/weekly-report.md)） | 定期告诉相关方现状 | 定时汇报：只在完成、卡住、需要决定时报（[进度报告怎么做到可核对](../../software/how-to/verifiable-progress-report.md)） | 每个数字带来源和时间 |

## 方法

| 硬件 | 同一个方法 | 软件 |
|---|---|---|
| [跟着 Falcon 线走一遍 NPI](../../hardware/tutorial/index.md) | 用一个虚构项目把流程串起来 | [跟着 Kestrel 走一遍软件交付](../../software/tutorial/index.md) |
| 立项时定验收口径（[立项与需求](../../hardware/tutorial/01-kickoff.md)） | 验收标准在开工前写清楚 | [定义产品和验收标准](../../software/tutorial/01-define.md) |
| 多工站并行、一站一人负责 | 并行但不打架 | 一个代码区域一次只由一条线改（[跑一次蜂群](../../software/how-to/run-a-swarm.md)） |
| 收尾：移交、计划对实际、经验沉淀（[结案与复盘](../../hardware/tutorial/07-closeout.md)） | 学到的东西落到下次开工会用到的地方 | [复盘](../../software/tutorial/07-retro.md)：规则进 `AGENTS.md`，能写成检查的进 CI |
