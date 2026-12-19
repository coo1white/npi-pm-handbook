# 共享内核

**不管做硬件还是做软件，PM 要回答的问题是同一组**：现在能不能进下一阶段？谁同意了改？最大的风险是什么？问题关掉了没有？客户和老板看得懂吗？谁做、谁拍板？

这一栏收这些软硬件通用的东西。[硬件 NPI 线](../hardware/index.md)和[软件交付线](../software/index.md)各讲自己那一行的做法，遇到通用的部分都链回这里，不重复写。

## 六块内容

| 块 | 回答什么 | 从这里看 |
|---|---|---|
| 阶段门 | 什么证据够了才能往下走，谁拍板，怎么带风险放行 | [阶段门怎么设](explanation/stage-gates.md) |
| 变更控制 | 改需求、改设计、改范围，谁批、怎么留痕 | [软硬件对照表 · 变更与物料](reference/crosswalk.md)、[阶段门怎么设](explanation/stage-gates.md)；硬件的 ECR/ECN 细节在[物料与变更管理速查](../hardware/reference/materials-and-changes.md)。通用的变更控制页还没写 |
| 风险 | 提前看见风险、说清楚、让对的人决定接不接受 | [写量产风险报告](how-to/mass-production-risk-report.md)、[量产风险报告模板](reference/templates/risk-report.md) |
| 问题清单与闭环 | 一个问题从发现到验证关闭，不靠人记 | [开 MIL 会并推动闭环](how-to/run-mil.md)、[写一份 FACA 报告](how-to/write-faca.md)、[为什么问题总关不掉](explanation/closed-loop.md)、[根因思维](explanation/root-cause-thinking.md) |
| 汇报与沟通 | 周报、会议纪要、英文客户会议 | [项目周报](reference/templates/weekly-report.md)、[主持英文客户会议](how-to/english-customer-meeting.md)、[英文客户沟通句式](reference/english-phrases.md) |
| 团队 | 人怎么带；人和 AI 代理怎么分工 | [产线培训与小团队统筹](how-to/team-and-training.md)、[人和 AI 代理怎么分工](explanation/humans-and-agents.md) |

## 先说清楚

- 这一栏的页面多数是从硬件线里抽出来的，**例子目前偏硬件**。软件那一侧对应什么，先查[软硬件对照表](reference/crosswalk.md)。
- 术语以[术语中英对照](reference/glossary.md)为准，两条线共用一份。

## 按类型找

- [原理](explanation/index.md)：为什么这样做
- [操作指南](how-to/index.md)：一件事怎么做
- [参考](reference/index.md)：模板、术语、句式、对照表
