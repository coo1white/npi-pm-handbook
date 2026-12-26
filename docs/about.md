# 关于本项目

名字来自精益生产的说法 yokoten（横展，日文「横展開」yokotenkai），[丰田用得很多](https://www.lean.org/the-lean-post/articles/yokoten-capturing-and-sharing-best-practices/)：一个地方学到的，推广到别的地方；不是照抄，各处先弄懂，再按自己的情况调整。

## 需求从哪来

本手册的目录不是拍脑袋定的。它以一份典型的 3C 自动化设备商「PM（3C 设备）」岗位 JD 为需求来源，拆成 13 条能力需求（R1–R13），每条都要有页面覆盖。另外，R18（转产、海外交付）来自一份海外外派岗位 JD；R19（交付与回款）来自维护者定的九章目录；软件线的 S1–S10 来自维护者用 AI 代理做软件的实践。下表只列 JD 里的要求，完整追溯表在仓库的 [`project/requirements.md`](https://github.com/coo1white/npi-pm-handbook/blob/main/project/requirements.md)。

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

## 维护者

由 [@coo1white](https://github.com/coo1white) 发起并维护：在 3C 自动化产线做 NPI 和转产项目的项目经理。英文读者可以看[英文站](en.md)。

## 参与

发现错误、想补主题或贡献案例，欢迎在 [GitHub](https://github.com/coo1white/npi-pm-handbook) 开 issue 或 PR，流程见 [CONTRIBUTING](https://github.com/coo1white/npi-pm-handbook/blob/main/CONTRIBUTING.md)。

内容采用 CC BY-SA 4.0：可转载、可改编，注明出处并以相同方式共享。
