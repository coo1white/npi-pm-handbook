# 需求追溯表

手册分三块：**共享内核**（`docs/core/`）、**硬件线**（`docs/hardware/`）、**软件线**（`docs/software/`）。两条线各有自己的需求来源；共享内核的页面被两条线的需求共同引用，不单独立需求。每条需求必须有页面覆盖。新增页面时在「覆盖页面」里登记路径（相对 `docs/`）；状态：✅ 已写、🟡 骨架/待充实、⬜ 未开始。

## 硬件线（来源：岗位 JD）

需求来源：3C 自动化设备商「PM（3C 设备）」岗位的典型 JD（2026-12，脱敏）。每条岗位要求或工作内容拆成一条能力需求 R*。2026-12 改版后页面路径已按新目录更新。

| 编号 | 能力需求（来自 JD） | 覆盖页面 | 自测卡组 | 状态 |
|---|---|---|---|---|
| R1 | 自动化产线 NPI 全流程，独立负责新项目从导入到量产落地：设备架线、调试、验证、试产、量产爬坡 | `hardware/tutorial/01-kickoff.md`…`07-closeout.md`；`hardware/explanation/npi-phases.md`；`core/explanation/stage-gates.md`；`hardware/how-to/run-buyoff-test.md`；`hardware/reference/checklists/buyoff.md`、`mp-readiness.md`；`hardware/reference/machine-safety.md`；`hardware/reference/templates/qa-list.md`、`compliance-matrix.md`、`buyoff-report.md`；`hardware/how-to/compile-ppap.md`；`hardware/heron/`（一个虚构项目的整套文件） | `npi.tsv` | ✅ |
| R2 | 制定项目进度计划、管控节点、协调内外部资源，跟进落地与复盘 | `core/how-to/build-schedule.md`、`change-control.md`、`take-over-project.md`、`scope-statement.md`、`get-others-to-deliver.md`；`core/reference/decision-rights.md`；`core/reference/templates/schedule.md`、`weekly-report.md`、`change-request.md`；`hardware/tutorial/07-closeout.md`；`hardware/cases/ecn-mid-build.md` | `pm.tsv` | ✅ |
| R3 | 英文客户会议、需求对接、方案检讨与汇报；熟悉 A 客户项目体系 | `core/how-to/english-customer-meeting.md`；`core/reference/english-phrases.md`、`glossary.md`；`core/reference/templates/meeting-minutes.md`、`weekly-report.md`（带英文例子）；`hardware/explanation/npi-phases.md`；`english/`（按情境的句型和常见错误） | `english.tsv` | ✅ |
| R4 | MIL 问题攻坚：牵头跨部门攻克制程、设备、品质问题，落地改善对策 | `core/how-to/run-mil.md`；`core/reference/templates/mil.md`；`core/explanation/closed-loop.md` | `quality.tsv` | ✅ |
| R5 | 现场不良、客诉异常做根因分析，独立输出 FACA 失效分析报告，推动闭环 | `core/how-to/write-faca.md`、`run-8d.md`；`core/reference/templates/faca.md`；`core/explanation/root-cause-thinking.md`；`hardware/cases/fa-conclusion-overturned.md`、`8d-rejected-twice.md` | `quality.tsv` | ✅ |
| R6 | 技术方案检讨、可行性评估 | `hardware/how-to/read-rfq.md`；`hardware/tutorial/02-design-review.md`；`hardware/reference/checklists/tech-review.md` | `npi.tsv` | ✅ |
| R7 | 项目成本分析与成本优化 | `hardware/how-to/cost-down.md`、`quote-and-handover.md`、`price-down-brief.md`；`core/how-to/supplier-price-hike.md`；`hardware/explanation/cost-structure.md` | `pm.tsv` | ✅ |
| R8 | DFM/DFA 可制造性分析，优化生产工艺，建立标准化作业流程 | `hardware/how-to/dfm-dfa-review.md`；`hardware/tutorial/02-design-review.md` | `npi.tsv` | ✅ |
| R9 | 编制 SOP、量产风险报告等工程文档 | `hardware/how-to/write-sop.md`、`core/how-to/mass-production-risk-report.md`、`risk-register.md`；`hardware/reference/templates/sop.md`、`core/reference/templates/risk-report.md` | `pm.tsv` | ✅ |
| R10 | 现场异常处理、产线管控、优化制程、解决量产异常 | `hardware/how-to/handle-line-abnormality.md`、`line-down-response.md`、`work-with-quality.md`、`spot-weak-answers.md`；`hardware/reference/quality-tools.md`、`worked-examples.md`、`quality-roles.md`、`quality-decisions.md`；`hardware/tutorial/06-ramp.md`；`hardware/cases/yield-stuck-at-92.md`、`uph-gap-before-buyoff.md` | `quality.tsv` | ✅ |
| R11 | 产线操作培训、人员培训、沉淀项目经验 | `core/how-to/team-and-training.md`；`core/reference/templates/skill-matrix.md`；`hardware/tutorial/07-closeout.md`；`hardware/cases/` | `pm.tsv` | ✅ |
| R12 | 小型团队统筹：日常管理、任务分配、进度复盘 | `core/how-to/team-and-training.md`；`core/reference/templates/skill-matrix.md`、`weekly-report.md`；`core/explanation/humans-and-agents.md` | `pm.tsv` | ✅ |
| R13 | 工程报表：进度计划、工程报表、FACA 报告熟练制作 | `core/reference/templates/`（全部）；`hardware/reference/templates/build-daily-report.md`；`hardware/reference/metrics.md`、`worked-examples.md` | `npi.tsv` | ✅ |
| R18 | （来源：海外外派 NPI / 转产 PM 岗位 JD）产线转移（转产）与海外现场交付：基线冻结、拆机运输清关、复机对比验证、客户再认证、驻场与撤场移交 | `hardware/how-to/line-transfer.md`、`overseas-site-delivery.md`、`plan-spare-parts.md`；`hardware/reference/checklists/line-transfer.md`；`hardware/reference/templates/transfer-schedule.md`、`site-daily-report.md`；`hardware/cases/yield-drop-after-transfer.md`、`handover-after-site-exit.md`、`used-machine-import.md`；`hardware/tutorial/04-install-sat.md` | `npi.tsv` `pm.tsv` | ✅ |
| R19 | （来源：维护者 2026-12-26 定的九章目录，第 4 章「持续交付」）交付与回款：从客户预测、备料、谈价、排产、排交付计划到签收、开票、收款，认出灰色地带 | `hardware/how-to/forecast-to-payment.md`、`plan-materials.md`、`price-review.md`、`plan-production.md`、`delivery-plan.md`、`receipt-to-payment.md`、`grey-areas.md` | （无） | ✅ |
| R20 | （来源：商务 PM 岗位的常见要求，脱敏归纳）商务项目管理：做客户和公司之间的那一个口，谈报价、降价、交期、客诉，从报价管到回款；协议、停产、季度评审三个场景还没写 | `hardware/how-to/business-pm.md`；`english/business-quote.md`、`business-price-down.md`、`business-pull-in.md`、`business-complaint.md`；`hardware/how-to/price-down-brief.md`、`price-review.md`、`forecast-to-payment.md` | `english.tsv` | 🟡 |

## 软件线（来源：维护者用 AI 代理做软件产品的实践，脱敏）

需求来源：维护者用 AI 编码代理做软件产品的实践，脱敏后写成通用做法；贯穿的虚构项目是「Kestrel」。不写真实产品名、公司名和内部系统。每条需求先登记，页面写出来改 🟡，维护者核对过改 ✅。2026-12-26 起这条线不再更新：页面原地址还能看，不在菜单和搜索里，软件题和软件卡也不进做题页。

| 编号 | 能力需求 | 覆盖页面 | 自测卡组 | 状态 |
|---|---|---|---|---|
| S1 | 从一个想法定义出可交付的问题：用户、范围、验收标准、第一个阶段门 | `software/tutorial/index.md`、`software/tutorial/01-define.md`；`software/reference/product-definition-template.md`；`core/explanation/stage-gates.md` | `software.tsv` | 🟡 |
| S2 | 把工作拆成 AI 代理能独立完成、人能快速验收的任务卡 | `software/how-to/write-agent-task-card.md`；`software/reference/task-card-template.md`、`handoff-template.md`；`software/tutorial/02-cards-and-lines.md` | `software.tsv` | 🟡 |
| S3 | 组织多个代理并行开发（swarm）：分工、隔离、合并顺序、停手条件 | `software/how-to/prepare-repo.md`、`run-a-swarm.md`、`agent-permissions.md`、`control-agent-cost.md`；`software/tutorial/03-parallel.md`；`software/reference/handoff-template.md`；`core/explanation/humans-and-agents.md`；`software/cases/two-agents-one-file.md`、`injected-text-in-attachment.md` | `software.tsv` | 🟡 |
| S4 | 把 CI 当质量门：哪些检查挡合并、失败了谁处理 | `software/how-to/ci-as-quality-gate.md`、`prepare-repo.md`；`software/tutorial/04-gate-and-merge.md`、`practice-review.md`；`software/reference/pr-review-checklist.md`、`ci-gate-examples.md` | `software.tsv` | 🟡 |
| S5 | 判断能不能发布：发布就绪检查、回滚方案、带风险发布的书面通道 | `software/reference/release-readiness.md`；`software/tutorial/05-alpha-beta.md`、`software/tutorial/06-release.md`；`core/explanation/stage-gates.md` | `software.tsv` | 🟡 |
| S6 | 理解代理时代的瓶颈在评审和判断，并从真实翻车里复盘 | `software/explanation/review-is-the-bottleneck.md`；`software/tutorial/07-retro.md`；`software/cases/stale-progress-report.md`、`two-agents-one-file.md`、`rule-in-five-places.md` | `software.tsv` | 🟡 |
| S7 | 发布一个版本并能回滚：回滚条件发布前写好、不可逆改动拆开发、灰度放量 | `software/how-to/release-and-rollback.md`；`software/tutorial/06-release.md`；`software/reference/release-readiness.md`、`delivery-metrics.md`；`software/cases/two-agents-one-file.md` | `software.tsv` | 🟡 |
| S8 | 处理线上故障：先止血（回滚）、30 分钟内通知、找变化点、复盘并写进检查 | `software/how-to/handle-incident.md`；`software/reference/delivery-metrics.md`；`software/cases/injected-text-in-attachment.md` | `software.tsv` | 🟡 |
| S9 | 管单仓多项目：一次改动一个文件夹、分阶段搬迁、公开文件夹单向发布、首次公开前扫完整历史 | `software/how-to/monorepo.md`；`software/reference/agents-md-template.md`、`pr-review-checklist.md`；`software/cases/rule-in-five-places.md` | `software.tsv` | 🟡 |
| S10 | 进度报告可核对：汇报前取最新数据、数字带来源和时间、矛盾先核实 | `software/how-to/verifiable-progress-report.md`；`software/cases/stale-progress-report.md`；`core/reference/templates/weekly-report.md` | `software.tsv` | 🟡 |

## 题库与练习

| 编号 | 需求 | 覆盖 | 状态 |
|---|---|---|---|
| R14 | 题库开源化：把维护者的 50 题题库搬进仓库，个人信息改写为通用题，继续扩充 | `questions/`（其中 49 道来自原题，其余是新出的；总题数不写在这里，`python scripts/qb/build.py` 会数；网站首页的数不含软件题）；练习「面试怎么答」；参考「质量工具速查」「SMT 与测试站速查」「物料与变更管理速查」「行业标准速查」；扩展「AI 服务器」 | ✅ |
| R15 | 用户在线做题，免费、免注册 | 练习「在线做题与复习」：按维度/难度/题型筛选、随机 10 题、错题本、即时解析和面试官追问、回链到手册章节、每个主题最近一次答对几题（六个主题，不含软件题） | ✅ |
| R16 | 不装软件也能间隔复习 | 「今日复习」：题库 + 自测卡用 FSRS 排程，每天新卡数可调，连续学习天数，记录导出导入；练习「入职前 4 周每日练习」 | ✅ |
| R17 | 题目质量可追踪 | 每题带「待校验 / AI 已核对 / 已校验」状态；issue 模板「题目勘误 / 出题」 | ✅ 新增的题先标「待校验」，没写过它的 AI 独立核对后标「AI 已核对」，从业者或维护者看过才标「已校验」。q001–q118 原来标「已校验」，其实只有 AI 核对过，2026-12-26 改成「AI 已核对」；现在没有一道题是「已校验」，**还没有从业者看过**；现在是哪种看每道题的 `status` |

## 下一批（待排期）

- 英文：一场完整 weekly review 的逐字示例
