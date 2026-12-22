# 共享内核

**不管做硬件还是做软件，PM 要回答的问题是同一组**：现在能不能进下一阶段？谁同意了改？最大的风险是什么？问题关掉了没有？客户和老板看得懂吗？谁做、谁拍板？

这一栏收这些软硬件通用的东西。[硬件 NPI 线](../hardware/index.md)和[软件交付线](../software/index.md)各讲自己那一行的做法，遇到通用的部分都链回这里，不重复写。

## 第一次来，先看这三页

1. [阶段门怎么设](explanation/stage-gates.md)：项目怎么一步步往前走，谁说了算。
2. [开 MIL 会并推动闭环](how-to/run-mil.md)：每天的问题怎么管到关闭。
3. [管好一次变更](how-to/change-control.md)：有人说「顺便改一下」，怎么接。

看完再按手上的事去下面的表里挑。想先看一个完整项目，走[硬件教程](../hardware/tutorial/index.md)或[软件教程](../software/tutorial/index.md)。

## 六块内容

| 块 | 回答什么 | 从这里看 |
|---|---|---|
| 阶段门 | 什么证据够了才能往下走，谁拍板，有哪五种结论，怎么带风险放行；日期怎么排 | [阶段门怎么设](explanation/stage-gates.md)、[排项目进度计划](how-to/build-schedule.md)、[项目计划表](reference/templates/schedule.md) |
| 变更控制 | 改范围、需求、设计、日期、验收标准，谁批、怎么留痕 | [管好一次变更](how-to/change-control.md)、[变更申请模板](reference/templates/change-request.md)；硬件的 ECR/ECN 细节在[物料与变更管理速查](../hardware/reference/materials-and-changes.md) |
| 风险 | 提前看见风险、说清楚、让对的人决定接不接受 | [写量产风险报告](how-to/mass-production-risk-report.md)、[量产风险报告模板](reference/templates/risk-report.md)、[供应商要涨价，不签就停发](how-to/supplier-price-hike.md) |
| 问题清单与闭环 | 一个问题从发现到验证关闭，不靠人记 | [开 MIL 会并推动闭环](how-to/run-mil.md)、[MIL 模板](reference/templates/mil.md)、[写一份 FACA 报告](how-to/write-faca.md)、[为什么问题总关不掉](explanation/closed-loop.md)、[根因思维](explanation/root-cause-thinking.md) |
| 汇报与沟通 | 周报、会议纪要、英文客户会议 | [项目周报](reference/templates/weekly-report.md)和[会议纪要](reference/templates/meeting-minutes.md)（都有填好的英文例子）、[主持英文客户会议](how-to/english-customer-meeting.md)、[英文客户沟通句式](reference/english-phrases.md) |
| 团队 | 人怎么带；项目怎么接手；人和 AI 代理怎么分工 | [产线培训与小团队统筹](how-to/team-and-training.md)、[中途接手一个项目](how-to/take-over-project.md)、[技能矩阵与考核表](reference/templates/skill-matrix.md)、[人和 AI 代理怎么分工](explanation/humans-and-agents.md) |

## 先说清楚

- 这一栏的页面多数是从硬件线里抽出来的，**例子目前偏硬件**；阶段门、变更、闭环、根因思维、中途接手、人和 AI 代理分工这六页两边的例子都有。其他页在软件那边对应什么，先查[软硬件对照表](reference/crosswalk.md)。
- 术语以[术语中英对照](reference/glossary.md)为准，两条线共用一份。

## 按类型找

- [原理](explanation/index.md)：为什么这样做
- [操作指南](how-to/index.md)：一件事怎么做
- [参考](reference/index.md)：模板、术语、句式、对照表
