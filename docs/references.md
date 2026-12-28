---
description: 这本手册学了谁的想法，用了哪些行业标准、AI 做法和开源项目，各用在哪里。每一条都有链接，可以点开查。
---

# 参考与致谢

像论文后面的参考文献：我们学了谁的想法，用了哪些标准和开源项目，用在哪里。每一条都可以点开查。

这本手册由维护者和 AI 一起做。标着「AI 对照公开资料核对过」的页，是 AI 核对的，不表示有人审过。部分内容来自维护者在制造业的真实工作经验，已脱敏。

正文每一页用了哪些来源、写在哪一句旁边，见[每页的出处](sources.md)。

!!! note
    列在这里，只说明我们参考过或用过。对方没有审过、也没有认可这本手册，我们和他们没有合作关系。名称和商标归各自的所有者。

## 思想和方法

| 来源 | 学了什么，用在哪里 |
|---|---|
| [Yokoten: Capturing and Sharing Best Practices](https://www.lean.org/the-lean-post/articles/yokoten-capturing-and-sharing-best-practices/)，Lean Enterprise Institute | 横展：一处学到的，推广到别处，不照抄。手册的名字就来自它，见[关于本项目](about.md) |
| [Plan, Do, Check, Act](https://www.lean.org/lexicon-terms/pdca/)，Shewhart 和 Deming 的循环，LEI 的词条 | 做完一轮，看结果，再来一轮。前五章连成一圈，也是这个意思，见术语[PDCA](core/reference/glossary.md#plan_do_check_act) |
| [Diátaxis](https://diataxis.fr/)，Daniele Procida | 把内容分成教程、操作指南、参考、原理四种。[仓库的文件夹](https://github.com/coo1white/yokoten/tree/main/docs)照它分 |
| [The Stage-Gate Model: An Overview](https://www.stage-gate.com/blog/the-stage-gate-model-an-overview/)，Robert G. Cooper | 过门要有明确的结论：过、退回、暂停、终止，见[阶段门怎么设](core/explanation/stage-gates.md) |
| [TWI Job Instruction Card](https://www.lean.org/wp-content/uploads/2021/01/TWI-Job-Instruction-Card.pdf)，2006 年版，放在 Lean Enterprise Institute 网站上 | 主要步骤、关键点、理由，见[写 SOP](hardware/how-to/write-sop.md) |
| [After-Action Reviews](https://executiveeducation.wharton.upenn.edu/wp-content/uploads/2021/06/NanoTool-2021-07.pdf)，Todd Henshaw，沃顿商学院 | 复盘的四个问题，见[结案与复盘](hardware/tutorial/07-closeout.md) |
| [Principled Negotiation](https://www.pon.harvard.edu/daily/negotiation-skills-daily/principled-negotiation-focus-interests-create-value/)，Katie Shonk，哈佛法学院谈判项目，2026 | 谈利益，不争立场，见[让不归你管的人按时做完](core/how-to/get-others-to-deliver.md) |
| [The problem with '5 whys'](https://qualitysafety.bmj.com/content/early/2016/09/02/bmjqs-2016-005849.full)，Alan J. Card，BMJ Quality & Safety，2017 | 5 Whys 单独用会漏掉别的原因，见[根因思维](core/explanation/root-cause-thinking.md)。作者主张医疗行业的根因分析不要再用它，我们只取前面这一点 |

## 行业标准和行业协会

标准原文多数收费。我们没有买，只读了公开的部分，页面里写明了读的是哪一份。

| 来源 | 学了什么，用在哪里 |
|---|---|
| [Quality Core Tools](https://www.aiag.org/expertise-areas/quality/quality-core-tools)，AIAG | APQP、控制计划、PPAP、MSA、SPC 的正式名称和版本，MSA 的版本见 [AIAG 商店页](https://aiag.org/store/quality/publications)。没有读收费手册；PPAP 的具体要求来自几家公司公开的供应商手册，见[汇总 PPAP 资料](hardware/how-to/compile-ppap.md) |
| [AIAG & VDA FMEA](https://aiag.org/FMEA)，AIAG、VDA，2019 | 用措施优先级（AP）排先后，见[行业标准速查](hardware/reference/standards.md)和[术语表](core/reference/glossary.md)。没有读收费手册 |
| [What is 8D?](https://asq.org/quality-resources/eight-disciplines-8d)，ASQ | 八步的名称和每一步做什么，见[做一次 8D](core/how-to/run-8d.md) |
| [7 Basic Quality Tools](https://asq.org/quality-resources/seven-basic-quality-tools)，ASQ | 鱼骨图、层别法这类通用图的叫法，见[质量工具速查](hardware/reference/quality-tools.md) |
| [PMI Lexicon](https://www.pmi.org/standards/lexicon)，PMI | 项目管理术语的正式名称，见[术语表](core/reference/glossary.md)。我们用的是 4.0 版（2024）；官网现在是 5.0，要登录才看得到 |
| [ISO 9000:2015](https://www.iso.org/standard/45481.html)，ISO | 质量术语的正式名称，见[术语表](core/reference/glossary.md)。读的是网上的条文副本，不是官方文本。这一版 2026 年 5 月已被新版代替 |
| [Lean Lexicon](https://www.lean.org/explore-lean/lexicon-terms/)，Lean Enterprise Institute | 精益术语的正式名称，见[术语表](core/reference/glossary.md) |
| [IPC Standards Revision Table](https://www.electronics.org/ipc-document-revision-table)，Global Electronics Association（IPC） | 电子组装标准现行哪一版，见[行业标准速查](hardware/reference/standards.md) |
| [ISO 12100](https://www.iso.org/standard/51528.html) 和 [ISO 13849-1](https://www.iso.org/standard/73481.html)，ISO，2010、2023 | 问设备商要哪些安全证据，见[行业标准速查](hardware/reference/standards.md#machine-safety)。没有读收费原文 |
| [Process Classification Framework (PCF)](https://www.apqc.org/resource-library/resource-listing/apqc-process-classification-framework-pcf-cross-industry-pdf-12)，跨行业 7.4 版，APQC，2024 | 从预测到收款，每一步的正式名称，见[交付与回款](hardware/how-to/forecast-to-payment.md)。报价的两页用的是 8.0 版。APQC 要求写明的话在表下面 |

APQC 要求用到 PCF 的地方带上这段英文原话：

> APQC's Process Classification Framework® (PCF) is an open standard developed by APQC, a nonprofit that promotes benchmarking and best practices worldwide. The PCF is intended to facilitate organizational improvement through process management and benchmarking, regardless of industry, size, or geography. To download the full PCF or industry-specific versions of the PCF, as well as associated measures and benchmarking, please visit [www.apqc.org/pcf](https://www.apqc.org/pcf).

## AI 和写文档的做法

| 来源 | 学了什么，用在哪里 |
|---|---|
| [The /llms.txt file](https://llmstxt.org/)，Jeremy Howard，2024 | 给 AI 一份目录，每页另有一份 Markdown。见给 AI 的目录 |
| [AGENTS.md](https://agents.md/)，Agentic AI Foundation | 把给 AI 代理的规矩放在仓库的固定位置。见[仓库里的 AGENTS.md](https://github.com/coo1white/yokoten/blob/main/AGENTS.md) |
| [Localizing Kubernetes documentation](https://kubernetes.io/docs/contribute/localization/)，Kubernetes | 先改原文，再改译文。我们的原文是中文，见[参与贡献](https://github.com/coo1white/yokoten/blob/main/CONTRIBUTING.md) |

### 方向相同，后来才读到 { #same-direction }

下面几条是网站做好以后，2026 年 12 月 28 日才读的。它们不是我们的出处，但说的是同一个方向，有的接下来打算用。

| 来源 | 相同在哪里，打算怎么用 |
|---|---|
| “Write Once, Run Anywhere”，见 [The Java Platform](https://sunsite.icm.edu.pl/pub/java/javasoft-docs/papers/JavaPlatform.pdf)，Sun Microsystems，1996；Java 1995 年公开 | 维护者用它形容这本手册：内容写一次，人和 AI 都能用。打算把模板也只写一份，做成几种格式 |
| [Docs as Code](https://www.writethedocs.org/guide/docs-as-code/)，Write the Docs | 写文档用写代码的工具：版本管理、审查、自动检查。我们一直这样做 |
| [Coding agent setup](https://aistudio.google.com/docs/coding-agents)，Google | 同一份文档，网页给人看，Markdown 给 AI 读 |
| [Agent Skills](https://agentskills.io/)，Anthropic 发起的开放标准 | 一个技能做一次，支持它的 AI 都能用。打算把手册的方法做成技能包 |
| [Harness design for long-running application development](https://anthropic.com/engineering/harness-design-long-running-apps)，Prithvi Rajasekaran，Anthropic，2026 | 做的 AI 和评的 AI 分开。打算先用在网页设计上 |

## 开源项目

| 项目 | 许可 | 用在哪里 |
|---|---|---|
| [Astro](https://astro.build/) | MIT | 把文字做成网页 |
| [Pagefind](https://github.com/Pagefind/pagefind) | [MIT](https://github.com/coo1white/yokoten/blob/main/web/static/pagefind.LICENSE.txt) | 站内搜索 |
| [Mermaid](https://github.com/mermaid-js/mermaid) | [MIT](https://yokoten.app/assets/vendor/mermaid.LICENSE.txt)，[它带的其他包](https://yokoten.app/assets/vendor/mermaid-packages.LICENSE.txt) | 画流程图 |
| [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) | [MIT](https://yokoten.app/assets/vendor/ts-fsrs.LICENSE.txt) | 安排[练习](quiz/index.md)的复习时间 |
| [IBM Plex](https://github.com/ibm/plex) | [SIL OFL 1.1](https://github.com/coo1white/yokoten/blob/main/web/static/fonts/LICENSE-IBM-Plex.txt) | 西文和数字的字体 |
| [cheerio](https://cheerio.js.org/) | MIT | 做网页时读写 HTML |
| [jsdom](https://github.com/jsdom/jsdom)、[Playwright](https://playwright.dev/) | MIT、Apache-2.0 | 上线前的检查 |
| [MkDocs](https://www.mkdocs.org/)、[Material for MkDocs](https://squidfunk.github.io/mkdocs-material/) | BSD-2-Clause、MIT | 第一版网站，现在留作退路 |
| [Whisper](https://github.com/openai/whisper)、[Transformers.js](https://github.com/huggingface/transformers.js) | MIT、Apache-2.0 | 录音转文字。已经接好，线上还没开 |

链接失效、写错了，或者漏了谁，[告诉我们](https://github.com/coo1white/yokoten/issues/new?template=content.md)。
