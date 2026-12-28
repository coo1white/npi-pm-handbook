---
source: references.md
source_sha: 6608f61aaddf
description: "Whose ideas this handbook learned from, and which industry standards, AI practices and open source projects it uses, with where. Every entry has a link."
---

# References and credits

Like the references of a paper: whose ideas we learned from, which standards and open source projects we use, and where. Every entry has a link you can check.

The maintainer and AI make this handbook together. Pages marked "Checked by AI against public sources" were checked by AI; it does not mean a person reviewed them. Some of the content comes from the maintainer's real work experience in manufacturing, anonymized.

For the sources of each page, and the sentence each one stands beside, see [Sources by page](sources.md).

!!! note
    A name on this page only means that we read it or use it. Nobody listed here has reviewed or endorsed this handbook, and we have no partnership with them. Names and trademarks belong to their owners.

## Ideas and methods

| Source | What we learned, and where it is used |
|---|---|
| [Yokoten: Capturing and Sharing Best Practices](https://www.lean.org/the-lean-post/articles/yokoten-capturing-and-sharing-best-practices/), Lean Enterprise Institute | Yokoten: spread what one place learned to other places, without blind copying. The handbook takes its name from it: [About this project](about.md) |
| [Plan, Do, Check, Act](https://www.lean.org/lexicon-terms/pdca/), the cycle of Shewhart and Deming, entry by LEI | Do a round, look at the result, go round again. The first five chapters form a loop in the same spirit. See [PDCA](core/reference/glossary.md#plan_do_check_act) in the glossary |
| [Diátaxis](https://diataxis.fr/), Daniele Procida | Four kinds of content: tutorials, how-to guides, reference and explanation. The [folders of the repository](https://github.com/coo1white/yokoten/tree/main/docs) follow it |
| [The Stage-Gate Model: An Overview](https://www.stage-gate.com/blog/the-stage-gate-model-an-overview/), Robert G. Cooper | A gate ends in a clear decision: go, recycle, hold or kill. See [How to set up stage gates](core/explanation/stage-gates.md) |
| [TWI Job Instruction Card](https://www.lean.org/wp-content/uploads/2021/01/TWI-Job-Instruction-Card.pdf), 2006 edition, on the website of the Lean Enterprise Institute | Important steps, key points, reasons. See [Write an SOP](hardware/how-to/write-sop.md) |
| [After-Action Reviews](https://executiveeducation.wharton.upenn.edu/wp-content/uploads/2021/06/NanoTool-2021-07.pdf), Todd Henshaw, Wharton | The four questions of a review. See [Close-out and review](hardware/tutorial/07-closeout.md) |
| [Principled Negotiation](https://www.pon.harvard.edu/daily/negotiation-skills-daily/principled-negotiation-focus-interests-create-value/), Katie Shonk, Program on Negotiation at Harvard Law School, 2026 | Talk about interests, not positions. See [Get people who don't report to you to deliver](core/how-to/get-others-to-deliver.md) |
| [The problem with '5 whys'](https://qualitysafety.bmj.com/content/early/2016/09/02/bmjqs-2016-005849.full), Alan J. Card, BMJ Quality & Safety, 2017 | On its own, 5 Whys can miss other causes. See [Root-cause thinking](core/explanation/root-cause-thinking.md). The author wants it dropped for root cause analysis in healthcare; we take only the first point |

## Industry standards and associations

Most standards are paid. We did not buy them. We read only public parts, and the page says which document we read.

| Source | What we learned, and where it is used |
|---|---|
| [Quality Core Tools](https://www.aiag.org/expertise-areas/quality/quality-core-tools), AIAG | Official names and editions of APQP, control plan, PPAP, MSA and SPC; the MSA edition is from [AIAG's store page](https://aiag.org/store/quality/publications). We did not read the paid manuals. The PPAP details come from supplier manuals that several companies publish: [Compile the PPAP documents](https://yokoten.app/hardware/how-to/compile-ppap/) (in Chinese) |
| [AIAG & VDA FMEA](https://aiag.org/FMEA), AIAG and VDA, 2019 | Action Priority (AP) decides what comes first. See [Industry standards quick reference](hardware/reference/standards.md) and the [glossary](core/reference/glossary.md). We did not read the paid handbook |
| [What is 8D?](https://asq.org/quality-resources/eight-disciplines-8d), ASQ | The eight steps, their names and what each one does. See [Run an 8D](core/how-to/run-8d.md) |
| [7 Basic Quality Tools](https://asq.org/quality-resources/seven-basic-quality-tools), ASQ | The common names of standard charts, such as fishbone and stratification. See [Quality tools quick reference](hardware/reference/quality-tools.md) |
| [PMI Lexicon](https://www.pmi.org/standards/lexicon), PMI | Official names of project management terms, used in the [glossary](core/reference/glossary.md). We used version 4.0 (2024). The website now has 5.0, and you need to sign in to read it |
| [ISO 9000:2015](https://www.iso.org/standard/45481.html), ISO | Official names of quality terms, used in the [glossary](core/reference/glossary.md). We read an online copy of the clause, not the official text. A new edition replaced this one in May 2026 |
| [Lean Lexicon](https://www.lean.org/explore-lean/lexicon-terms/), Lean Enterprise Institute | Official names of lean terms, used in the [glossary](core/reference/glossary.md) |
| [IPC Standards Revision Table](https://www.electronics.org/ipc-document-revision-table), Global Electronics Association (IPC) | The current edition of each electronics assembly standard. See [Industry standards quick reference](hardware/reference/standards.md) |
| [ISO 12100](https://www.iso.org/standard/51528.html) and [ISO 13849-1](https://www.iso.org/standard/73481.html), ISO, 2010 and 2023 | Which safety evidence to ask an equipment maker for. See [Industry standards quick reference](hardware/reference/standards.md#machine-safety). We did not read the paid text |
| [Process Classification Framework (PCF)](https://www.apqc.org/resource-library/resource-listing/apqc-process-classification-framework-pcf-cross-industry-pdf-12), Cross Industry, version 7.4, APQC, 2024 | The official name of each step from forecast to payment. See [Delivery and payment](hardware/how-to/forecast-to-payment.md). The two quotation pages use version 8.0. The statement that APQC asks for is under this table |

APQC asks everyone who uses the PCF to include this statement:

> APQC's Process Classification Framework® (PCF) is an open standard developed by APQC, a nonprofit that promotes benchmarking and best practices worldwide. The PCF is intended to facilitate organizational improvement through process management and benchmarking, regardless of industry, size, or geography. To download the full PCF or industry-specific versions of the PCF, as well as associated measures and benchmarking, please visit [www.apqc.org/pcf](https://www.apqc.org/pcf).

## AI and documentation

| Source | What we learned, and where it is used |
|---|---|
| [The /llms.txt file](https://llmstxt.org/), Jeremy Howard, 2024 | Give AI a list of pages, and a Markdown copy of each page. See our list for AI agents |
| [AGENTS.md](https://agents.md/), Agentic AI Foundation | Keep the rules for AI agents in one fixed place in the repository. See [our AGENTS.md](https://github.com/coo1white/yokoten/blob/main/AGENTS.md) (in Chinese) |
| [Localizing Kubernetes documentation](https://kubernetes.io/docs/contribute/localization/), Kubernetes | Change the original first, then the translation. Our original is Chinese. See [Contributing](https://github.com/coo1white/yokoten/blob/main/CONTRIBUTING.en.md) |

### Same direction, read later { #same-direction }

We read these on 28 December 2026, after the website was built. They are not our sources, but they point the same way, and we plan to use some of them next.

| Source | What is the same, and what we plan |
|---|---|
| "Write Once, Run Anywhere", in [The Java Platform](https://sunsite.icm.edu.pl/pub/java/javasoft-docs/papers/JavaPlatform.pdf), Sun Microsystems, 1996; Java became public in 1995 | The maintainer describes the handbook with it: write the content once, for people and for AI. Planned: templates written once and made in several formats |
| [Docs as Code](https://www.writethedocs.org/guide/docs-as-code/), Write the Docs | Write documentation with the tools of code: version control, reviews and automatic checks. We have worked this way from the start |
| [Coding agent setup](https://aistudio.google.com/docs/coding-agents), Google | The same document as a web page for people and as Markdown for AI |
| [Agent Skills](https://agentskills.io/), an open standard started by Anthropic | Build a skill once, and any AI that supports the format can use it. Planned: turn the handbook's methods into a skill |
| [Harness design for long-running application development](https://anthropic.com/engineering/harness-design-long-running-apps), Prithvi Rajasekaran, Anthropic, 2026 | One AI makes, another one judges. Planned: first for web design |

## Open source projects

| Project | License | Where it is used |
|---|---|---|
| [Astro](https://astro.build/) | MIT | Turns the text into web pages |
| [Pagefind](https://github.com/Pagefind/pagefind) | [MIT](https://github.com/coo1white/yokoten/blob/main/web/static/pagefind.LICENSE.txt) | Search |
| [Mermaid](https://github.com/mermaid-js/mermaid) | [MIT](https://yokoten.app/assets/vendor/mermaid.LICENSE.txt), and [the packages inside it](https://yokoten.app/assets/vendor/mermaid-packages.LICENSE.txt) | Draws flowcharts |
| [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) | [MIT](https://yokoten.app/assets/vendor/ts-fsrs.LICENSE.txt) | Plans the reviews in the [quiz](quiz/index.md) |
| [IBM Plex](https://github.com/ibm/plex) | [SIL OFL 1.1](https://github.com/coo1white/yokoten/blob/main/web/static/fonts/LICENSE-IBM-Plex.txt) | The typeface for letters and numbers |
| [cheerio](https://cheerio.js.org/) | MIT | Reads and writes HTML when the site is built |
| [jsdom](https://github.com/jsdom/jsdom), [Playwright](https://playwright.dev/) | MIT, Apache-2.0 | Checks before a release |
| [MkDocs](https://www.mkdocs.org/), [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/) | BSD-2-Clause, MIT | The first website, now kept as a way back |
| [Whisper](https://github.com/openai/whisper), [Transformers.js](https://github.com/huggingface/transformers.js) | MIT, Apache-2.0 | Speech to text. Built in, but not switched on online yet |

A dead link, a mistake, or somebody missing? [Tell us](https://github.com/coo1white/yokoten/issues/new?template=content.md).
