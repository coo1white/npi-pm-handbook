# 关于本项目

## 需求从哪来

本手册的目录不是拍脑袋定的。它以一份典型的 3C 自动化设备商「PM（3C 设备）」岗位 JD 为需求来源，拆成 13 条能力需求（R1–R13），每条都要有页面覆盖。另外，R18（转产、海外交付）来自一份海外外派岗位 JD；软件线的 S1–S10 来自维护者用 AI 代理做软件的实践。下表只列 JD 里的要求，完整追溯表在仓库的 [`project/requirements.md`](https://github.com/coo1white/npi-pm-handbook/blob/main/project/requirements.md)。

| JD 里的要求 | 去哪看 |
|---|---|
| 自动化产线 NPI 全流程，从导入到量产 | [教程](hardware/tutorial/index.md) |
| 进度计划、节点管控、项目报表 | [排项目进度计划](core/how-to/build-schedule.md)、[项目周报](core/reference/templates/weekly-report.md) |
| 英文客户会议、方案汇报 | [主持英文客户会议](core/how-to/english-customer-meeting.md)、[英文句式](core/reference/english-phrases.md) |
| MIL 问题攻坚 | [开 MIL 会并推动闭环](core/how-to/run-mil.md) |
| FACA 失效分析报告 | [写一份 FACA 报告](core/how-to/write-faca.md) |
| 成本分析与优化 | [做成本分析与降本](hardware/how-to/cost-down.md) |
| DFM/DFA 可制造性分析 | [做 DFM/DFA 检讨](hardware/how-to/dfm-dfa-review.md) |
| SOP、量产风险报告 | [写 SOP](hardware/how-to/write-sop.md)、[写量产风险报告](core/how-to/mass-production-risk-report.md) |
| 现场异常处理、产线管控 | [处理现场异常](hardware/how-to/handle-line-abnormality.md) |
| 人员培训、小团队统筹 | [产线培训与小团队统筹](core/how-to/team-and-training.md) |
| 转产、海外现场交付（来自海外外派岗位 JD） | [把产线转移到海外工厂](hardware/how-to/line-transfer.md)、[海外现场交付与驻场](hardware/how-to/overseas-site-delivery.md) |

## 脱敏约定

不出现真实客户名、代工厂名、项目代号和内部系统截图。客户写「A 客户」「N 客户」，代工厂写「代工厂 F」，设备商写「设备商 T」。案例数字都是改写或虚构的。CI 里有脱敏审计脚本，命中公开词表的改动合不进来；词表里没有的词和图片里的字它查不到，要靠人看。

## 发起人、维护者

我是 Nick，这本手册的发起人和维护者，消费电子制造端的项目经理，做过 PCBA/SMT 和 FATP，在越南工厂驻场一年，资料不全的项目也能推到量产。

这本手册里的方法，来自我在一个项目不同环节上做过的事：

- **测试**：在合同制造商（CM）做测试项目，负责测试配置分配、样机调度和良率报告
- **DFM 与 NPI**：在 CM 做 DFM，主持评审会，推动工程和品质敲定方案；在客户资料不全时还原工艺流程；汇总场内 PPAP 资料
- **客户项目**：在 CM 对接 PCBA 客户项目，参与跨部门小组，协调工程、生产、品质、仓库
- **制造现场**：在 CM 负责 SMT/PCBA 段，汇总不良数据，在现场跟进工艺改善直到关闭
- **设备交付**：作为设备供应商的项目经理驻在客户工厂。接手时没有交接，自己摸清设备和现场情况后推进交付，代表设备方参加客户的英文会议并答复

所以手册不站在某一个部门讲：同一件事，测试、工程、品质、客户、设备商各怎么看，尽量都写到。

为什么做这本手册：我想把自己真实遇到过的问题和解决办法分享出来，让更多新人愿意走进传统制造业，也少走一些弯路。

问题和办法来自真实工作；为了不泄露任何公司和客户的信息，书里的案例、人物和数字都是虚构或改写的。手册在 AI 协助下整理。有问题或想交流，欢迎在 [GitHub](https://github.com/coo1white) 开 issue。英文读者可以看 [English overview](en.md)。

## 参与

发现错误、想补主题或贡献案例，欢迎在 [GitHub](https://github.com/coo1white/npi-pm-handbook) 开 issue 或 PR，流程见 [CONTRIBUTING](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.md)。

内容采用 CC BY-SA 4.0：可转载、可改编，注明出处并以相同方式共享。
