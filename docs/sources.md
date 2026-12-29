# 每页的出处

每一页参考了什么，写在哪一句旁边，都可以点开查。一共 64 页有公开来源，63 页没有。

用到 273 个不同的链接。AI 在 2026-12-28 到 2026-12-29 打开核对，其中 9 条不让程序读（dictionary.cambridge.org 8 条，pmi.org 1 条），没看到正文，已经标出来；有的读的是存档，不是当天的网页。

- **引号里的话**是手册自己的句子，来源写在它旁边。长句截短了，全文看那一页。一句话旁边有几个来源的，有的只支持其中一部分，各管哪一点，多数写在那一页的脚注里。
- **没有公开来源的页**如实写：是编的教学例子，还是手册自己的归纳。
- **术语**的出处写在[术语表](core/reference/glossary.md)每个词的下面，这里不重复。
- 「修订中」的页还没列，写好了会自动进来。这一页由程序从正文生成。

发现链接失效或对不上，[告诉我们](https://github.com/coo1white/yokoten/issues/new?template=content.md)。思想、标准和开源项目，见[参考与致谢](references.md)。

| 章 | 有公开来源的页 | 没有的页 |
|---|---|---|
| [第 1 章 拿下项目](#s-1-rfq) | 3 | 2 |
| [第 2 章 做出来](#s-2-npi) | 10 | 5 |
| [第 3 章 拿到批准](#s-3-approval) | 4 | 4 |
| [第 4 章 持续交付](#s-4-delivery) | 11 | 2 |
| [第 5 章 持续优化](#s-5-improvement) | 2 | 0 |
| [第 6 章 干系人与沟通](#s-6-people) | 7 | 12 |
| [第 7 章 范围、进度与成本](#s-7-scope-schedule-cost) | 3 | 3 |
| [第 8 章 质量与问题](#s-8-quality-issues) | 11 | 8 |
| [第 9 章 风险、变更与拍板](#s-9-risk-change) | 4 | 4 |
| [项目 Falcon（虚构）](#s-falcon) | 7 | 1 |
| [项目 Heron（虚构）](#s-heron) | 0 | 19 |
| [案例目录、练习和模板](#s-rest) | 2 | 3 |

## 第 1 章 拿下项目 { #s-1-rfq }

??? note "读懂 RFQ，一处都不漏：5 个来源"
    [打开这一页](hardware/how-to/read-rfq.md)

    - [RFQ checklist](https://info.ewmfg.com/hubfs/East_West_Manufacturing_RFQ_Checklist.pdf)，info.ewmfg.com：「有一家代工厂的检查清单要这些：BOM、图纸、数量、测试要求、包装，还有客户供不供料」
    - [Using assumptions effectively](https://www.pmi.org/learning/library/assumptions-based-planning-analyze-techniques-6582)，pmi.org：「有一种写法是『如果这一条不成立，那么影响是___』」
    - [FARO Technologies 和 Sanmina 的代工合同](https://contracts.justia.com/companies/faro-technologies-inc-507/contract/205185/)，contracts.justia.com：「有两份公开的代工合同写明：规格、预计数量或写下来的假设变了，价格或费用可以调整」
    - [Manufacturing Services Agreement 范本](https://flex.com/downloads/corporate-manufacturing-services-agreement-msa)，flex.com：「有两份公开的代工合同写明：规格、预计数量或写下来的假设变了，价格或费用可以调整」；「其中一份还写明：客户负责的零件来晚了、来少了或者质量不好，费用也要调」
    - [APQC：PCF 8.0 版，第 3.5.3 步](https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/business-entity-revenue-generated-b2b)，apqc.org：「有出处的：评审 RFQ、把客户要求弄清楚，是一份通用流程清单里列出的步骤；一家代工厂的清单要什么；『如果不成立，那么』的写法…」

??? note "算出报价，交接给项目：6 个来源"
    [打开这一页](hardware/how-to/quote-and-handover.md)；有一部分来自维护者的工作经验，已脱敏

    - [Taking the process approach to RFQs in electronics contract manufacturing](https://iconnect007.com/article/102596/taking-the-process-approach-to-rfqs-in-electronics-contract-manufacturing/102599/smt)，iconnect007.com：「有一篇行业文章列的几部分差不多：材料、人工、制造费用、风险和利润」
    - [A model to develop and use risk contingency reserve](https://www.pmi.org/learning/library/model-risk-contingency-reserve-9310)，pmi.org：「应急储备（Contingency reserve）：一般由 PM 动用和负责，在书面给你的额度内」；「管理储备（Management reserve）：一般由高层来设」
    - [FARO Technologies 和 Sanmina 的代工合同](https://contracts.justia.com/companies/faro-technologies-inc-507/contract/205185/)，contracts.justia.com：「举两个例子：一份写明价格每季度审一次，成本真的涨了多少，才能涨多少；另一份写明，规格、数量或报价里的假设变了，费用跟着调」
    - [Manufacturing Services Agreement 范本](https://flex.com/downloads/corporate-manufacturing-services-agreement-msa)，flex.com：「举两个例子：一份写明价格每季度审一次，成本真的涨了多少，才能涨多少；另一份写明，规格、数量或报价里的假设变了，费用跟着调」
    - [商业秘密常见问题](https://www.wipo.int/en/web/trade-secrets/tradesecrets_faqs)，wipo.int：「靠违反保密约定，或者引别人违反保密约定，拿到商业秘密，算不正当行为」
    - [APQC：PCF 8.0 版，第 3.5.3 步](https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/business-entity-revenue-generated-b2b)，apqc.org：「先做盈利分析、内部批准，报价才发出去」；「通用的流程清单里就有『改报价』这一步」

??? note "设备项目的成本结构：6 个来源"
    [打开这一页](hardware/explanation/cost-structure.md)

    - [设备商 Unique Electric](https://yqunique.com/how-evaluate-custom-development-costs-time-automatic-assembly-machines/)，yqunique.com：「我们没有找到按项目统计的公开数据，能找到的公开说法彼此也对不上：一家设备商写外购件占项目预算的 25–35%、设计加电控软件占…」
    - [集成商 Relling Systems](https://rellingsystems.com/resources/robot-cost/robot-integration-cost)，rellingsystems.com：「我们没有找到按项目统计的公开数据，能找到的公开说法彼此也对不上：一家设备商写外购件占项目预算的 25–35%、设计加电控软件占…」
    - [Error Cost Escalation Through the Project Life Cycle](https://ntrs.nasa.gov/citations/20100036670)，ntrs.nasa.gov：「问题发现得越晚，改起来越贵，这一点有公开研究」；「错误改得越早越便宜，降本也可以照这个思路」
    - [PM Network: Scope Patrol](https://www.pmi.org/learning/library/scope-creep-rising-11308)，pmi.org：「范围没管住很普遍：PMI 2018 年的调查里，52% 的项目遇到过」
    - [ACDI：Why do contract electronics manufacturers charge NRE](https://www.acdi.com/contract-electronics-manufacturers-charge-non-recurring-engineering-nre/)，acdi.com：「可以单独列一行，也可以摊进单价；本手册建议单独列，数量变了不用重新拆」
    - [Design determines 70% of cost? A review of implications for design evaluation](https://research.aston.ac.uk/en/publications/design-determines-70-of-cost-a-review-of-implications-for-design-/)，research.aston.ac.uk：「常听到的『七成成本由设计决定』有争议，有论文专门反驳，不要拿这个数去说服人」

| 没有公开来源的页 | 是哪一类 |
|---|---|
| [立项 Q&A 清单模板](hardware/reference/templates/qa-list.md) | 模板，里面的例子是编的 |
| [ERS 逐条回复表模板](hardware/reference/templates/compliance-matrix.md) | 模板，里面的例子是编的 |

## 第 2 章 做出来 { #s-2-npi }

??? note "阶段门怎么设：1 个来源"
    [打开这一页](core/explanation/stage-gates.md)

    - [The Stage-Gate Model: An Overview](https://www.stage-gate.com/blog/the-stage-gate-model-an-overview/)，stage-gate.com：「过、退回、暂停、终止这四种，对应 Robert Cooper 的 Stage-Gate 模型里门的典型结论（概览）」

??? note "NPI 阶段怎么对上设备交付：5 个来源"
    [打开这一页](hardware/explanation/npi-phases.md)

    - [Instrumental 在线手册](https://instrumental.com/build-better-handbook/evt-dvt-pvt)，instrumental.com：「各家略有差异：有的分 P1/P2，有的加 EVT2；V 有人写 Verification（验证），有人三个都写…」
    - [Autodesk](https://www.autodesk.com/products/fusion-360/blog/learn-what-to-test-during-evt-dvt-and-pvt-which-results-to-document-and-how-connected-design-workflows-support-the-move-into-production/)，autodesk.com：「各家略有差异：有的分 P1/P2，有的加 EVT2；V 有人写 Verification（验证），有人三个都写…」
    - [Formlabs: From POC to EVT, DVT, PVT, and Mass Production](https://formlabs.com/blog/validation-testing-product-development-poc-evt-dvt-pvt-mp/)，formlabs.com：表里「一般规模」这一列
    - [Instrumental: EVT DVT PVT Whitepaper（PDF）](https://instrumental.com/wp-content/uploads/2020/10/EVT-DVT-PVT-Whitepaper.pdf)，instrumental.com：表里「走量大的消费电子」这一列
    - [Assembly Magazine（2020-09）](https://www.assemblymag.com/articles/95848-automated-assembly-systems-trimming-the-timeline)，assemblymag.com：「设计在变，设备要先做：3C 组装线从方案冻结（DR）到 FAT 往往要 8–12 周（经验值；别的行业更长：有设备商说医疗…」

??? note "做 DFM/DFA 检讨：2 个来源"
    [打开这一页](hardware/how-to/dfm-dfa-review.md)

    - [Scholz, Tolerance Stack Analysis Methods](https://faculty.washington.edu/fscholz/DATAFILES498B2008/TOLSTACK.pdf)，faculty.washington.edu：用平方和开根号（RSS）算公差要满足哪几条前提
    - [PTC Creo 帮助：Types of Tolerance Stackup](https://support.ptc.com/help/creo/creo_pma/usascii/model_analysis/eztol/types_of_tol_stackup.html)，support.ptc.com：极值法和 RSS 的定义

??? note "技术方案检讨检查表：1 个来源"
    [打开这一页](hardware/reference/checklists/tech-review.md)

    - [OEE.com：World-Class OEE](https://oee.com/world-class-oee)，oee.com：「85% 常被叫作『世界级』，多数工厂更接近 60%，不要当默认值填」

??? note "写 SOP 作业指导书：6 个来源"
    [打开这一页](hardware/how-to/write-sop.md)

    - [2006 年版工作指导卡](https://www.lean.org/wp-content/uploads/2021/01/TWI-Job-Instruction-Card.pdf)，lean.org：「标关键点：每一步标出（『步骤 + 关键点 + 理由』来自 TWI 工作指导法，它要求安全永远是关键点）」
    - [Bulletin No. 2-C](https://www.govinfo.gov/content/pkg/GOVPUB-PR32_4000-82bd222304cdb7d39d9b4ff67645adbe/html/GOVPUB-PR32_4000-82bd222304cdb7d39d9b4ff67645adbe.htm)，govinfo.gov：「标关键点：每一步标出（『步骤 + 关键点 + 理由』来自 TWI 工作指导法，它要求安全永远是关键点）」
    - [Effects of Information Content in Work Instructions for Operator Performance](https://research.chalmers.se/publication/510359/file/510359_Fulltext.pdf)，research.chalmers.se：「一项小实验里，图加文字的脑力负担评分比只有文字低，但没看出装配质量有差别」
    - [附件一 1.7.4.2 节](https://www.legislation.gov.uk/eudr/2006/42/annex/I)，legislation.gov.uk：「内容不能少：卖到欧盟的机器，说明书按法规就要写（适用时）怎么投入使用、出故障或卡住怎么处理、怎么调整和保养」
    - [欧盟职业安全健康局的摘要](https://osha.europa.eu/en/legislation/directive/regulation-20231230eu-machinery)，osha.europa.eu：只管一点：新法规从哪天起适用
    - [CEN 的新旧对照](https://boss.cen.eu/media/BOSS%20CEN/ref/machinery_main-changes_annex1_md_annex3_mr.pdf)，boss.cen.eu：只管一点：说明书那一节在新法规里移到了哪里

??? note "SOP 作业指导书模板：1 个来源"
    [打开这一页](hardware/reference/templates/sop.md)

    - [OSHA Machine Guarding eTool: Devices](https://www.osha.gov/etools/machine-guarding/introduction/devices)，osha.gov：「按设备实际装的安全装置写，不要混在一句里」

??? note "转产检查表：4 个来源"
    [打开这一页](hardware/reference/checklists/line-transfer.md)

    - [L3Harris 供应商质量手册 QA-01.1](https://www.l3harris.com/sites/default/files/2023-04/Supplier%20Quality%20Manual%20QA-01.1.pdf)，l3harris.com：「有出处的：换生产地点要先书面告诉客户，例如 L3Harris 要求提前至少 60 天提交书面计划；有的客户还要先批准，例如…」
    - [Littelfuse 供应商 PPAP 手册](https://www.littelfuse.com/~/media/15259A6205AC414A9C1EDBC0A72624E4.pdf)，littelfuse.com：「有出处的：换生产地点要先书面告诉客户，例如 L3Harris 要求提前至少 60 天提交书面计划；有的客户还要先批准，例如…」
    - [Plante Moran：成功转产的 12 个因素](https://www.plantemoran.com/explore-our-thinking/insight/2021/06/12-key-factors-for-successful-production-transfer)，plantemoran.com：「原料库存和安全库存、良品和不良样品，各有一篇转产文章提到；提前做成品备货的公式是本手册的」
    - [Renaud Anjoran：转移生产的 45 条检查表](https://www.globalsources.com/knowledge/how-to-plan-for-transferring-production-to-a-new-factory-45-point-checklist)，globalsources.com：「原料库存和安全库存、良品和不良样品，各有一篇转产文章提到；提前做成品备货的公式是本手册的」

??? note "两台旧炉子，差点把整条线卡在港口：2 个来源"
    [打开这一页](hardware/cases/used-machine-import.md)

    - [越南第 56/2026/TT-BKHCN 号通知，英译本](https://english.luatvietnam.vn/circular-no-56-2026-tt-bkhcn-dated-september-5-2026-of-the-ministry-of-science-and-technology-providing-for-the-import-of-used-machinery-equipment-446926-doc1.html)，english.luatvietnam.vn：「要不要检验？：10 台都是国内造的，每台都要检验证书。证书要写明检验时能不能运转，所以最好通电验。现在预约，11 月 23…」；「规定确实留了一条路：先登记检验，货放进保管仓库，30 天内补交证书」
    - [越南第 56/2026/TT-BKHCN 号通知，越文全文](https://thutucxuatnhapkhau.vn/thong-tu-56-2026-tt-bkhcn/)，thutucxuatnhapkhau.vn：「要不要检验？：10 台都是国内造的，每台都要检验证书。证书要写明检验时能不能运转，所以最好通电验。现在预约，11 月 23…」；「规定确实留了一条路：先登记检验，货放进保管仓库，30 天内补交证书」

??? note "海外现场交付与驻场：5 个来源"
    [打开这一页](hardware/how-to/overseas-site-delivery.md)

    - [Baker McKenzie 的说明](https://www.bakermckenzie.com/en/insight/publications/2026/11/vietnam-new-decree-on-foreign-employees)，bakermckenzie.com：「证：签证和工作许可。短期出差和长期驻场要求不同，各国政策也常调整，提前和 HR 或当地代理确认…」
    - [越南第 393/2026/ND-CP 号法令，英译本](https://english.luatvietnam.vn/decree-no-393-2026-nd-cp-dated-october-20-2026-of-the-government-providing-for-foreign-workers-working-in-vietnam-452099-doc1.html)，english.luatvietnam.vn：「证：签证和工作许可。短期出差和长期驻场要求不同，各国政策也常调整，提前和 HR 或当地代理确认…」
    - [《劳动法》第 107 条](https://congbaocdn.chinhphu.vn/180507251028987904/2026/3/5/468971-1772684381_v1_1772690833_signed.pdf)，congbaocdn.chinhphu.vn：加班上限：要本人同意，每天、每月、每年各多少小时
    - [越南政府网 2026 年 9 月的答疑](https://baochinhphu.vn/xac-dinh-so-gio-lam-them-vuot-quy-dinh-102260828111110724.htm)，baochinhphu.vn：加班上限：每天、每月、每年
    - [第 80/2023/QH15 号决议](https://thuvienphapluat.vn/van-ban/The-thao-Y-te/Resolution-80-2023-QH15-continuation-implementation-certain-covid-19-management-policies-561318.aspx)，thuvienphapluat.vn：每月 60 小时的临时放宽，从 2023-01-01 起失效

??? note "现场日报与条件差异确认单模板：1 个来源"
    [打开这一页](hardware/reference/templates/site-daily-report.md)

    - [VBA 系列样本](https://ca01.smcworld.com/catalog/BEST-5-5-en/pdf/5-p0921-0943-vba_en.pdf)，ca01.smcworld.com：「增压阀靠压缩空气驱动，进气量比出气量大，会多占厂里的气」

| 没有公开来源的页 | 是哪一类 |
|---|---|
| [第一次项目启动会：把范围、验收、日期和规则当场说定](english/kickoff-meeting.md) | 编的教学例子 |
| [DFM 评审会：告诉客户的设计师「这样不好做」，拿到一个决定](english/dfm-review.md) | 编的教学例子 |
| [技能矩阵与考核表模板](core/reference/templates/skill-matrix.md) | 模板，里面的例子是编的 |
| [试产 NG 日报模板](hardware/reference/templates/build-daily-report.md) | 模板，里面的例子是编的 |
| [转产倒推排程模板](hardware/reference/templates/transfer-schedule.md) | 模板，里面的例子是编的 |

## 第 3 章 拿到批准 { #s-3-approval }

??? note "汇总 PPAP 资料：收齐、查对、不代做：3 个来源"
    [打开这一页](hardware/how-to/compile-ppap.md)

    - [Astemo 供应商开发手册（2026-01）](https://www.am.astemo.com/sites/default/files/2026-01/Section%2002%20-%20Supplier%20Development%20-%20Issue%2027%201-11-26.pdf)，am.astemo.com：「用哪批件证明：哪次试产、连续多少件、正式产线吗：各家要的件数不同，有的要 300 件，有的要连续 125 件；要用正式产线…」；「『上表有』的 7 项，这一页讲了谁做、收到以后查什么；其余 11 项只列名称，填好的样子见 Heron 的 18 项清单」
    - [Prestolite 手册](https://www.prestolite.com/wp-content/uploads/2024/01/Prestolite-Supplier-PPAP-Handbook-Rev-D.pdf)，prestolite.com：「用哪批件证明：哪次试产、连续多少件、正式产线吗：各家要的件数不同，有的要 300 件，有的要连续 125 件；要用正式产线…」；「『上表有』的 7 项，这一页讲了谁做、收到以后查什么；其余 11 项只列名称，填好的样子见 Heron 的 18 项清单」
    - [Enerpac 手册](https://vault.enerpac.com/m/1292da057532182f/original/Enerpac_Supplier_PPAP_Manual.pdf)，vault.enerpac.com：「用哪批件证明：哪次试产、连续多少件、正式产线吗：各家要的件数不同，有的要 300 件，有的要连续 125 件；要用正式产线…」；「『上表有』的 7 项，这一页讲了谁做、收到以后查什么；其余 11 项只列名称，填好的样子见 Heron 的 18 项清单」

??? note "跑 4 小时验收实测：3 个来源"
    [打开这一页](hardware/how-to/run-buyoff-test.md)

    - [Packaging World：成功的 FAT 路线图](https://www.packworld.com/home/article/13363910/roadmap-for-a-successful-factory-acceptance-test)，packworld.com：「例如一份包装设备的 FAT 指南建议不带料空跑至少 24 小时，带料跑多少件、多快另外写明」
    - [OEE.com：Six Big Losses](https://www.oee.com/oee-six-big-losses/)，oee.com：小停机怎么算：远短于 5 分钟，不用叫维修，界限自己定
    - [OEE.com：Calculating OEE](https://www.oee.com/calculating-oee/)，oee.com：「公式用通行的那一套」

??? note "FAT/SAT 验收检查表：5 个来源"
    [打开这一页](hardware/reference/checklists/buyoff.md)

    - [Control.com: How to Perform a Site Acceptance Test](https://control.com/technical-articles/how-to-perform-a-site-acceptance-test/)，control.com：「拆装和运输会让零件损坏、水平和对位跑掉；现场的电、气、温湿度、物料和网络也和厂内不一样，只有 SAT 测得到」
    - [欧盟委员会机械页面](https://single-market-economy.ec.europa.eu/sectors/mechanical-engineering/machinery_en)，single-market-economy.ec.europa.eu：「适用哪部法规已书面确认：2027-01-20 起首次投放欧盟市场的，按机械法规 (EU) 2023/1230；之前投放的…」
    - [IBF 的修订汇总](https://www.ibf-solutions.com/en/seminars-and-news/news/amendments-for-the-machinery-regulation-eu-2023/1230)，ibf-solutions.com：「适用哪部法规已书面确认：2027-01-20 起首次投放欧盟市场的，按机械法规 (EU) 2023/1230；之前投放的…」
    - [(EU) 2023/1230](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R1230)，eur-lex.europa.eu：「几台设备连起来、作为一个整体控制的，整条线也算一台机械，不能只收各单机的文件」；「制造商已交齐：技术文件（含风险评估）、符合性声明（格式按适用的那部法规）、CE 标志、说明书（用所在成员国规定的语言）」
    - [欧盟职业安全健康局的法规摘要](https://osha.europa.eu/en/legislation/directive/regulation-20231230eu-machinery)，osha.europa.eu：「制造商已交齐：技术文件（含风险评估）、符合性声明（格式按适用的那部法规）、CE 标志、说明书（用所在成员国规定的语言）」

??? note "量产准备度检查表：4 个来源"
    [打开这一页](hardware/reference/checklists/mp-readiness.md)

    - [美国政府问责局 GAO-10-439](https://www.gao.gov/new.items/d10439.pdf)，gao.gov：「美国国防部的制造成熟度（MRL）也查过程能力、质量管理、制造人员、设施和物料，生产准备评审（PRR）还看工装和测试设备…」
    - [AcqNotes：Production Readiness Review](https://acqnotes.com/acqNote/production-readiness-review)，acqnotes.com：「美国国防部的制造成熟度（MRL）也查过程能力、质量管理、制造人员、设施和物料，生产准备评审（PRR）还看工装和测试设备…」
    - [Banner S4B 光栅每日检查单（Turck 网站）](https://www.turck.de/attachment/S4B_Daily_Checkout_230288_gb.pdf)，turck.de：「安全装置要重测：一家光栅厂的检查单要求每次开机、换班、换工装或改机器后都测，英国对机械冲床要求每个工作时段开始后 4 小时内测…」
    - [英国 HSE INDG316](https://www.hse.gov.uk/pubns/indg316.pdf)，hse.gov.uk：「安全装置要重测：一家光栅厂的检查单要求每次开机、换班、换工装或改机器后都测，英国对机械冲床要求每个工作时段开始后 4 小时内测…」

| 没有公开来源的页 | 是哪一类 |
|---|---|
| [FAT/SAT 验收报告模板](hardware/reference/templates/buyoff-report.md) | 模板，里面的例子是编的 |
| [FAT 当天：和客户逐项过验收结果，拿到签字](english/buyoff-meeting.md) | 编的教学例子 |
| [移交清单模板](core/reference/templates/handover-list.md) | 模板，里面的例子是编的 |
| [项目复盘报告模板](core/reference/templates/retrospective.md) | 模板，里面的例子是编的 |

## 第 4 章 持续交付 { #s-4-delivery }

??? note "交付与回款：从客户预测到钱到账：2 个来源"
    [打开这一页](hardware/how-to/forecast-to-payment.md)

    - [APQC PCF 跨行业 7.4 版，全文副本](https://solutions.ifrc.org/sites/default/files/2024-10/K014750_APQC%20Process%20Classification%20Framework%20(PCF)%20-%20Cross%20Industry%20-%20PDF%20Version%207.4.pdf)，solutions.ifrc.org：「非营利机构 APQC 公布了一套正式名称，例如『制定物料计划』（Create materials plan）…」
    - [APQC PCF 跨行业 7.4 版，APQC 的页面](https://www.apqc.org/resource-library/resource-listing/apqc-process-classification-framework-pcf-cross-industry-pdf-12)，apqc.org：「非营利机构 APQC 公布了一套正式名称，例如『制定物料计划』（Create materials plan）…」

??? note "还没有订单，料先备到哪：6 个来源"
    [打开这一页](hardware/how-to/plan-materials.md)

    - [What is NCNR in electronics?](https://www.elisaindustriq.com/resources/blog/ncnr-electronic-components-material-liability)，elisaindustriq.com：「图里写的『通常谁出钱』是常见的分法：客户授权过、后来又取消的，客户出；工厂没拿到授权就买的，工厂出」；「NCNR 料（Non-cancellable, non-returnable，不可取消、不可退货）：订单一被接受…」，另有 1 处
    - [Manufacturing Services Agreement](https://contracts.justia.com/companies/sandbridge-acquisition-corp-11071/contract/170443/)，contracts.justia.com：「交期超过 120 天的，工厂要先另外拿到授权」
    - [Manufacturing Services Agreement 范本](https://flex.com/downloads/corporate-manufacturing-services-agreement-msa)，flex.com：「另一份合同里，预测本身就是授权，按交期来买」
    - [Supplier Logistics Manual](https://www.keenfinity-group.com/media/pb/media/support_1/information_for_business_partners/keenfinity-logistics-supplier-manual.pdf)，keenfinity-group.com：「超出这 8 周的数量没有约束力」
    - [Production Control, Issue 10](https://www.am.astemo.com/sites/default/files/2025-09/Section%2003%20-%20Production%20Control%20-%20Issue%2010.pdf)，am.astemo.com：「注意期限：有一家客户只给停产后的 30 天」
    - [Expectations for IATF supply chain management, section 8.4](https://www.dqsglobal.com/en-us/blog/expectations-for-iatf-supply-chain-management-section-8.4)，dqsglobal.com：「工厂仍要盯这家供应商的表现，做得不好要采取措施」

??? note "谈价：两头的价格怎么接上：4 个来源"
    [打开这一页](hardware/how-to/price-review.md)

    - [Purchase price variance definition](https://www.accountingtools.com/articles/purchase-price-variance)，accountingtools.com：「实际买价减去标准价，再乘上买的数量，叫采购价差（Purchase price variance，PPV）」
    - [Isilon Systems 和 Sanmina-SCI 的代工合同](https://contracts.justia.com/companies/isilon-systems-inc-44850/contract/907757)，contracts.justia.com：「急着买料多付的钱也一样，先问再买：有一份合同写明，这种差价超过约定的数，要客户先书面批准」；「另一份合同是客户先为库存的差价开采购订单，工厂再改价」，另有 2 处
    - [FARO Technologies 和 Sanmina 的代工合同](https://contracts.justia.com/companies/faro-technologies-inc-507/contract/205185/)，contracts.justia.com：「有一份公开的合同写明：料价变了，要等手上的旧料用完，客户的价才跟着变」；「同一份合同给客户两条路：等旧料用完，或者开一张采购订单把差价补上」，另有 6 处
    - [Manufacturing Services Agreement 范本](https://flex.com/downloads/corporate-manufacturing-services-agreement-msa)，flex.com：「上面这份合同每季度审一次，还有一份范本写的是至少每季度一次」；「一份范本写明，一个季度里变了超过 2%，工厂可以改价」

??? note "排产：做得完吗：8 个来源"
    [打开这一页](hardware/how-to/plan-production.md)

    - [Chapter 12 Key Terms](https://csus.edu/indiv/f/freemand/class%20notes/ch%2012%20key%20terms.htm)，csus.edu：「正式的排产表叫主生产计划（Master production schedule，MPS），写明哪种成品、做多少、哪天做完」
    - [APQC PCF 跨行业 7.4 版，全文副本](https://solutions.ifrc.org/sites/default/files/2024-10/K014750_APQC%20Process%20Classification%20Framework%20(PCF)%20-%20Cross%20Industry%20-%20PDF%20Version%207.4.pdf)，solutions.ifrc.org：只管一点：排产这一步的正式名称
    - [Production Capacity Assessment Tool Guidelines, LG11](https://www.odette.org/uploads/resources/document/LG11_Production_Capacity_Assessment-Tool.pdf)，odette.org：「有一份产能指南提醒：一台设备上，所有产品、所有客户的负荷加起来，不能超过 100%」；「那份指南的标准产能按标准时间算，最大产能再加上额外的时间」
    - [Capacity Concept](https://www.brp.com/content/dam/corpo/Global/Images/Homepage/business_partners/Capacity%20Concept%20presentation.pdf)，brp.com：「有一家客户给供应商的例子：每周正常 3,060 件，临时最多 3,672 件」
    - [How to Understand and Manage Load and Capacity](https://www.rolls-royce.com/~/media/Files/R/Rolls-Royce/documents/sustainability/value-chain-competitiveness/6-vcc-how-to-understand-and-manage-load-and-capacity-v2.pdf)，rolls-royce.com：「人的小时也要扣掉放假、缺勤和培训」
    - [Operations Management, 5th Edition](https://www.oreilly.com/library/view/operations-management-an/9781118122679/supled-sec012.html)，oreilly.com：「计划里有一条界线，叫时间围栏（Time fence）：界线以内要改，得由更高一级批准」（只免费看到一部分）
    - [工作时间及加班工资](https://rlsbj.cq.gov.cn/ztzl/zjskzcfwb/gfygzcp/ygzc/202307/t20230728_12196239.html)，rlsbj.cq.gov.cn：「例如中国大陆，延长工作时间一般每天不超过 1 小时；有特殊原因，每天最多 3 小时，每月最多 36 小时，还要先和工会…」
    - [Capacity Management Quick Guide](https://partners.supplyon.com/schaeffler/resources/files/Schaeffler_Capacity_management_QG_EN.pdf)，partners.supplyon.com：「有一家客户的产能指南写明：连着 12 周累计的需求都超过产能，供应商和客户要一起分析、一起定办法」；「同一份指南建议：产能的数，每季度更新一次，出了特殊情况也要更新」

??? note "排交付计划：7 个来源"
    [打开这一页](hardware/how-to/delivery-plan.md)

    - [Supplier Logistics Manual](https://www.keenfinity-group.com/media/pb/media/support_1/information_for_business_partners/keenfinity-logistics-supplier-manual.pdf)，keenfinity-group.com：「有一家客户的手册写明：贸易术语是 FCA，看发货日；是 DAP 或 DDP，看到货日」；「有一份手册写明谁造成的谁付，要客户付，必须先有客户的书面同意」
    - [Production Control, Issue 10](https://www.am.astemo.com/sites/default/files/2025-09/Section%2003%20-%20Production%20Control%20-%20Issue%2010.pdf)，am.astemo.com：「另一家要日期和数量都对上才算准时，晚一天不行，早一天也不行」
    - [Defining on-time, in-full in the consumer sector](https://www.mckinsey.com/capabilities/operations/our-insights/defining-on-time-in-full-in-the-consumer-sector)，mckinsey.com：「准时足量（On time in full，OTIF）没有统一的定义，所以要问客户怎么算」
    - [Scheduling dock appointments](https://www.ibm.com/docs/en/SS73R8_9.4.0/com.ibm.help.wms.user.doc/c_SchedulingDockAppointments.html)，ibm.com：「客户的码头有自己的日历：哪天上班，哪天放假，哪几个班收货」
    - [Supply Chain Guideline, ACTS](https://www.magna.com/docs/default-source/magna-steyr/telemotive/supply-chain-guideline-acts.pdf)，magna.com：「有一处收货点每 30 分钟放一个时段，最晚要在前一个工作日 13:00 前约好，没约的车可能被拒收」；「有一处收货点，码头先确认件数（几托、几箱），型号和数量后来再按送货单核对」
    - [Clear to build](https://sourceday.com/blog/clear-to-build-and-your-supply-chain-what-you-need-to-know/)，sourceday.com：「能做多少，通常由最缺的那种料决定」
    - [Global Supplier Standards Manual, Supply Chain Management](https://www.adient.com/wp-content/uploads/2023/04/Adient-Global-Supplier-Standards-Manual-Supply-Chain-Management.pdf)，adient.com：「对不上，有一家客户会开差异报告，还要扣一笔钱」

??? note "从签收到回款：三张单子要对得上：12 个来源"
    [打开这一页](hardware/how-to/receipt-to-payment.md)

    - [Accounts payable invoice matching overview](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching)，learn.microsoft.com：「这叫三单匹配（Three-way match）：发票上的价格和采购订单对，发票上的数量和收货记录对」
    - [Proof of delivery (POD)](https://www.dpworld.com/en/glossary/proof-of-delivery-pod)，dpworld.com：「1 签收单（Proof of delivery，POD）：收货的人签字。完整的签收单上有签名、日期和时间、货物内容、看得见的损坏」
    - [Processing a goods receipt for a purchase order](https://learning.sap.com/courses/executing-basic-erp-processes-with-sap-s-4hana/processing-a-goods-receipt-for-a-purchase-order)，learning.sap.com：「2 收货记录：客户的仓库照着采购订单，把这批货录进自己的系统」
    - [Getting invoices right](https://www.smallbusinesscommissioner.gov.uk/help-and-guidance/all-advice/getting-invoices-right/)，smallbusinesscommissioner.gov.uk：「3 发票：订单号、料号、数量、价格，还有客户那边经手付款的人」
    - [关于《国家税务总局关于推广应用全面数字化电子发票的公告》的解读](https://jiangsu.chinatax.gov.cn/art/2024/11/12/art_23638_1438.html)，jiangsu.chinatax.gov.cn：「发票开出以后又要冲减，比如开票有误、退货，或者销售折让（事后给客户减钱），要开红字发票，由财务办」
    - [Global Supplier Standards Manual, Supply Chain Management](https://www.adient.com/wp-content/uploads/2023/04/Adient-Global-Supplier-Standards-Manual-Supply-Chain-Management.pdf)，adient.com：「有的客户对批准过的供应商直接按发货通知付款，不用另开发票」
    - [Releasing blocked invoices](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana/releasing-blocked-invoices-1)，learning.sap.com：「数量：真的少了：物流补送，或者财务开贷项通知单（Credit note）冲减。点错了：你给出签收单，客户的仓库改收货记录」；「价格：商务请客户更新订单，或者财务冲减差额」
    - [Exploring additional reasons for blocking](https://learning.sap.com/courses/exploring-foundations-of-logistics-invoice-verification-in-sap-s-4hana-cloud-private-edition/exploring-additional-reasons-for-blocking)，learning.sap.com：「都对，还是被冻结：检验是不是还没有结论？有的系统要等结论出来才放行发票」
    - [Chasing debtors](https://icaew.com/technical/corporate-finance/business-finance-guide/More-information/Managing-your-cashflow/Chasing-debtors)，icaew.com：「有问题，客户不一定会告诉你」
    - [Importance of cashflow management](https://www.nibusinessinfo.co.uk/content/importance-cashflow-management)，nibusinessinfo.co.uk：「钱往往先出去、后进来，所以客户还没付款，公司手上就要有钱发工资、付给供应商」
    - [Working capital management](https://www.accaglobal.com/uk/en/student/exam-support-resources/fundamentals-exams-study-resources/f9/technical-articles/wcm.html)，accaglobal.com：「账面上赚钱的公司，也可能因为到期的账付不出来而关门」
    - [Manufacturing Services Agreement 空白范本](https://flex.com/downloads/corporate-manufacturing-services-agreement-msa)，flex.com：「合同里可能写了：客户逾期不付，供应商书面通知后可以停工或推迟出货」

??? note "物料与变更管理速查：15 个来源"
    [打开这一页](hardware/reference/materials-and-changes.md)

    - [认可解释（SI）](https://www.iatfglobaloversight.org/wp/wp-content/uploads/2024/11/IATF-16949-SIs-Nov-2024.pdf)，iatfglobaloversight.org：「汽车行业的规定是，直接用和返修都要先有客户批准」
    - [不合格品控制程序 AP0413](https://www.sensata.com/sites/default/files/a/kavlico-control-non-conforming-product-manual-ap0413.pdf)，sensata.com：「别的行业也有这样写的：一家传感器厂规定，没有客户事先批准不准返修；NASA 的一个中心规定，返修和照用要 MRB 批准…」
    - [Material Review System](https://dml.msfc.nasa.gov/documents/20124/34213/MSFC+Material+Review+System-With+Change+1+%286-29-22%29_REV_I-1_20220629154912.pdf)，dml.msfc.nasa.gov：「别的行业也有这样写的：一家传感器厂规定，没有客户事先批准不准返修；NASA 的一个中心规定，返修和照用要 MRB 批准…」
    - [SQC Online: Switching Rules (ISO 2859-1)](https://www.sqconline.com/switching-rules-iso-2859-1)，sqconline.com：「常用规则是连续 5 批（或更少）里有 2 批不接收，就从正常转加严」
    - [ISO 2859-1 第 3 版](https://www.iso.org/standard/85464.html)，iso.org：只管一点：现行的是第 3 版；转换规则看旁边那条
    - [MIL-HDBK-61A 6.3 节](https://www.product-lifecycle-management.com/mil-hdbk-61a-6-3.htm)，product-lifecycle-management.com：「两个词常被混着叫，有的体系干脆合成一种单子」
    - [Littelfuse 供应商 PPAP 手册](https://www.littelfuse.com/~/media/15259A6205AC414A9C1EDBC0A72624E4.pdf)，littelfuse.com：「四问之外，切换前还要跟客户确认两件事（常见做法，以客户的合同和质量要求为准）」
    - [德州仪器应用手册 SPRABY1 表 2-1](https://ti.com/lit/spraby1)，ti.com：「焊接条件：湿敏等级（MSL, Moisture Sensitivity Level）、最高回流温度…」
    - [欧盟委员会 RoHS 页面](https://environment.ec.europa.eu/topics/waste-and-recycling/rohs-directive_en)，environment.ec.europa.eu：「环保合规：向原厂要这个料号的 RoHS（欧盟有害物质限制）、REACH（欧盟化学品法规）声明和材料成分表…」
    - [Linux 内核文档：SPI NOR framework](https://www.kernel.org/doc/html/v7.1/_sources/driver-api/mtd/spi-nor.rst.txt)，kernel.org：「固件：带 ID、寄存器或指令集的料（闪存、传感器、电源管理），引脚一样，固件也可能不认。例如闪存…」
    - [Altera PCN/PDN 说明](https://www.altera.com/quality/pcn-pdn-adv)，altera.com：「常见的窗口是通知后 6 个月内下单、12 个月内收完货，也有原厂给 12 + 6 个月，以通知原文为准」
    - [德州仪器产品变更通知](https://www.ti.com.cn/quality-reliability/quality/product-change-notification.html)，ti.com.cn：「常见的窗口是通知后 6 个月内下单、12 个月内收完货，也有原厂给 12 + 6 个月，以通知原文为准」
    - [PTC Windchill 帮助：AML 与 AVL](https://support.ptc.com/help/wnc/r12.0.2.0/en/Windchill_Help_Center/SUMA_AmlAvlAbout.html)，support.ptc.com：「AVL 和 AML：AVL（Approved Vendor List）管向谁买；AML（Approved…」
    - [Arena 术语表](https://www.arenasolutions.com/resources/glossary/engineering-change-order-form/)，arenasolutions.com：「ECR、ECO、ECN：ECR 是申请，还没批准；ECO 是指令，批准后写明改什么、谁来改；ECN 是通知，告诉相关方改了什么…」
    - [PTC 的说明](https://www.ptc.com/en/blogs/plm/what-is-an-engineering-change-notification)，ptc.com：「ECR、ECO、ECN：ECR 是申请，还没批准；ECO 是指令，批准后写明改什么、谁来改；ECN 是通知，告诉相关方改了什么…」

??? note "供应商要涨价，不签就停发：1 个来源"
    [打开这一页](core/how-to/supplier-price-hike.md)

    - [I Protest: Escaping the Offer You Can't Refuse](https://www.wnj.com/updates/i-protest-escaping-the-offer-you-cant-refuse/)，wnj.com：「美国有的州，写一句 under protest（有异议地履行）就行，不用对方同意；别的国家不一定」

??? note "定备件和易损件的数量：3 个来源"
    [打开这一页](hardware/how-to/plan-spare-parts.md)

    - [8.1.7.1 节](https://itl.nist.gov/div898/handbook/apr/section1/apr171.htm)，itl.nist.gov：「假设故障随机、故障率不变，交期内坏的件数就服从泊松分布（Poisson Distribution）」
    - [POISSON.DIST 函数说明](https://support.microsoft.com/en-US/excel/functions/poisson-dist-function)，support.microsoft.com：「Excel：=POISSON.DIST(S-1, m, TRUE)」
    - [Spare Parts Math](https://mathscinotes.com/2012/02/spare-parts-math)，mathscinotes.com：「和别人对数时先问口径：有的资料算的是『不超过 S 个』，没有把刚坏的那一个算进去，同样 95% 会少备 1 件」

??? note "客户停线了，我们多快回应？：6 个来源"
    [打开这一页](hardware/how-to/line-down-response.md)；有一部分来自维护者的工作经验，已脱敏

    - [HPE Tech Care Service](https://www.hpe.com/services/hpe/pdf/a00108652enw)，hpe.com：「有一家电脑硬件厂商的条款里，现场响应到他们的人到场为止；『报修到修好』（Call-to-repair）是另一项承诺…」
    - [192-07-06，time to restoration](https://electropedia.org/iev/iev.nsf/IEVref_xref/en:192-07-06)，electropedia.org：「恢复时间（Time to restoration）：从故障发生，到恢复正常为止」
    - [Service level agreement](https://www.engelglobal.com/en/gb/engel-service/service-level-agreement)，engelglobal.com：「一家注塑机厂商：热线响应时间 2 小时，三种服务里有两种包含」
    - [Service level agreements](https://www.andritz.com/resource/blob/488162/a785c19468f5d69537aef8a4989108d0/sb-service-level-agreements-en-web-data.pdf)，andritz.com：「一家分离设备厂商：电话或在线支持：周一到周五，24 小时内回应。有一种固定价格的服务是周一到周日，4 小时内回应」
    - [Supplier containment requirements](https://www.nexteer.com/wp-content/uploads/Supplier_Containment-1.pdf)，nexteer.com：「有一家汽车行业的客户要求：发出问题通知后 24 小时内，第一次回复就要写明围堵措施」
    - [Automotive supplier requirements](https://www.agc-glass.eu/sites/default/files/2026-04/AGC-Automotive-Supplier-Requirements-R04.pdf)，agc-glass.eu：「有的客户会收：一家玻璃厂商把供应商造成的停线列进收费表，按实际成本算」

??? note "认出灰色地带，保护好自己：5 个来源"
    [打开这一页](hardware/how-to/grey-areas.md)

    - [Code of Conduct 8.0](https://supermicro.com/about/policies/RBACodeofConduct8.0_English.pdf)，supermicro.com：「责任商业联盟（Responsible Business Alliance，RBA）规定，不得为了得到不正当的好处…」
    - [Code of Conduct](https://www.cips.org/about-us/cips-code-of-conduct)，cips.org：「英国皇家采购与供应学会（CIPS）要求会员：个人利益可能影响判断，或者看上去会影响，都要向直属领导申报」
    - [Invoice fraud](https://www.europol.europa.eu/sites/default/files/documents/6_invoice_fraud.pdf)，europol.europa.eu：只管一点：不要用消息里给的联系方式
    - [Business E-mail Compromise](https://www.ic3.gov/PSA/2017/PSA170504)，ic3.gov：「不要回复那条消息，也不要打消息里给的电话」
    - [Guidelines on Whistleblowing](https://iccwbo.org/wp-content/uploads/sites/3/2022/02/icc-guidelines-on-whistleblowing-2022.pdf)，iccwbo.org：「如果领导也牵涉在里面，就找合规、法务、人事，或者公司的举报渠道。不用先找到证据」

| 没有公开来源的页 | 是哪一类 |
|---|---|
| [供应商说零件要晚一周到](english/supplier-delay.md) | 编的教学例子 |
| [供应商要涨价，不同意就不发货](english/supplier-price-increase.md) | 编的教学例子 |

## 第 5 章 持续优化 { #s-5-improvement }

??? note "做成本分析与降本：2 个来源"
    [打开这一页](hardware/how-to/cost-down.md)

    - [PMI 论文：挣值分析法的应用与扩展](https://www.pmi.org/learning/library/earned-value-analysis-forecast-outcomes-7898)，pmi.org：BAC ÷ CPI 这种算法的假设，和 VAC = BAC − EAC
    - [4PMTI：Forecasting Projects in Progress With EAC](https://www.4pmti.com/learn/forecasting-projects-in-progress-with-eac-2/)，4pmti.com：三种估完工成本（EAC）的算法，各在什么时候用

??? note "客户要降价：讲清现状，请领导拍板：5 个来源"
    [打开这一页](hardware/how-to/price-down-brief.md)

    - [Value Methodology Standard](https://homepages.uc.edu/~suchargg/cm3/livetext/doc/3154790/pZ9fCC9K_VE_Methodology.pdf)，homepages.uc.edu：「价值工程（Value engineering，VE）是同一个方法，用在设计阶段」
    - [Price erosion](https://dealhub.io/glossary/price-erosion/)，dealhub.io：「这叫价格侵蚀（Price erosion）」
    - [The two percent ritual](https://gaslamp.lightsource.ai/blog/automotive-cost-downs-vs-true-cost-pricing)，gaslamp.lightsource.ai：「在汽车行业，有的长期合同把每年降多少直接写进去」
    - [Dynamic cost reduction through process improvement in assembly networks](https://mysite.ku.edu.tr/gkok/wp-content/uploads/sites/31/2023/07/DyCostRed.pdf)，mysite.ku.edu.tr：只用来说明汽车行业会按年定降价目标；它没有说写进合同
    - [Principles of Managerial Accounting，10.2](https://openstax.org/books/principles-managerial-accounting/pages/10-2-evaluate-and-determine-whether-to-accept-or-reject-a-special-order)，openstax.org：「盖不住的话，做得越多，亏得越多」

## 第 6 章 干系人与沟通 { #s-6-people }

??? note "项目台账：一处改了，查另外四处：1 个来源"
    [打开这一页](hardware/how-to/project-book.md)

    - [Import data into Notion](https://www.notion.com/help/import-data-into-notion)，notion.com：「CSV、Notion：公式不会再算；下拉要在 Notion 里把那一列设成『选择』。再导入一次，是加新的行，不是更新旧的」

??? note "客户要降价 10%：英文怎么谈：1 个来源"
    [打开这一页](english/business-price-down.md)

    - [Four Strategies for Making Concessions in Negotiation](https://www.pon.harvard.edu/daily/negotiation-skills-daily/four-strategies-for-making-concessions)，pon.harvard.edu：「有一篇谈判文章把这叫有条件的让步：我们让这一步，前提是对方也做一件事」

??? note "客户说来料不良，还问谁赔：英文怎么谈：2 个来源"
    [打开这一页](english/business-complaint.md)

    - [FARO Technologies 和 Sanmina 的代工合同](https://contracts.justia.com/companies/faro-technologies-inc-507/contract/205185/)，contracts.justia.com：「有一份公开的代工合同，保修是出货起 13 个月，不良的修、换，或者开贷项通知单冲账；另一份保修一年，工厂一共最多赔客户过去…」
    - [Isilon Systems 和 Sanmina-SCI 的代工合同](https://contracts.justia.com/companies/isilon-systems-inc-44850/contract/907757)，contracts.justia.com：「有一份公开的代工合同，保修是出货起 13 个月，不良的修、换，或者开贷项通知单冲账；另一份保修一年，工厂一共最多赔客户过去…」

??? note "让不归你管的人按时做完：5 个来源"
    [打开这一页](core/how-to/get-others-to-deliver.md)；有一部分来自维护者的工作经验，已脱敏

    - [Principled negotiation: focus on interests to create value](https://www.pon.harvard.edu/daily/negotiation-skills-daily/principled-negotiation-focus-interests-create-value/)，pon.harvard.edu：「谈判里正式的叫法是基于利益的谈判（Interest-based bargaining）：谈各自需要什么，不争谁对谁错」；「谈判里叫谈判协议最佳替代方案（BATNA，Best alternative to a negotiated…」
    - [PMI：RACI](https://www.pmi.org/blog/stakeholder-management-raci)，pmi.org：「一件事可以几个人做（Responsible），但只有一个人对结果负责（Accountable）」
    - [The Influence Model](https://depts.washington.edu/edgh/namibia-lio/files/influence_article_j_org_excellence.pdf)，depts.washington.edu：「影响别人常常是一种交换，换的是各自看重的」
    - [Escalate is not a dirty word](https://www.pmi.org/learning/library/escalate-not-dirty-word-3637)，pmi.org：「升级（Escalation）的是问题，不是人」；「各家做法不同，先问清你们公司怎么走」
    - [Stay in your lane](https://www.pmi.org/learning/library/boundaries-project-managers-never-cross-11821)，pmi.org：「要什么、哪天看、哪天升级：负责人的经理：派谁来做、换不换人。手下人的先后，多半也是经理定」

??? note "主持英文客户会议：2 个来源"
    [打开这一页](core/how-to/english-customer-meeting.md)

    - [明尼苏达大学推广部：怎么排会议议程](https://extension.umn.edu/leadership-development/planning-effective-meeting-agenda)，extension.umn.edu：「发议程（Agenda）：提前一天，写清时间（带时区）、参会人、每个议题和时长、需要客户决定的事」
    - [肯特州立大学：Wait Time](https://www.kent.edu/ctl/wait-time-making-space-authentic-learning)，kent.edu：「客户不出声：先等 5 秒左右（课堂研究发现，等 3 秒以上，学生的回答明显变好；对方说外语，再多留一点）…」

??? note "用英文讲自己的工作：不在脑子里逐字翻译：1 个来源"
    [打开这一页](english/tell-your-work.md)

    - [de Jong、Perfetti，2011，论文预印本](https://research.vu.nl/ws/files/18460570/DeJong_Perfetti_LL_2011_preprint.pdf)，research.vu.nl：「练的时候两组都变流利了，但只有重复讲的那组，几周后换了新题目仍然更流利（论文预印本）」

??? note "数字和术语怎么读：开会前扫一眼：16 个来源"
    [打开这一页](english/say-numbers-and-terms.md)

    - [剑桥词典：schedule](https://dictionary.cambridge.org/pronunciation/english/schedule)，dictionary.cambridge.org：用来听发音；页里的音标抄自牛津，不是它（网站不让程序读，AI 没看到正文，请自己点开看）
    - [剑桥词典：yield](https://dictionary.cambridge.org/pronunciation/english/yield)，dictionary.cambridge.org：用来听发音；页里的音标抄自牛津，不是它（网站不让程序读，AI 没看到正文，请自己点开看）
    - [剑桥词典：gauge](https://dictionary.cambridge.org/pronunciation/english/gauge)，dictionary.cambridge.org：用来听发音；页里的音标抄自牛津，不是它（网站不让程序读，AI 没看到正文，请自己点开看）
    - [剑桥词典：torque](https://dictionary.cambridge.org/pronunciation/english/torque)，dictionary.cambridge.org：用来听发音；页里的音标抄自牛津，不是它（网站不让程序读，AI 没看到正文，请自己点开看）
    - [剑桥词典：fixture](https://dictionary.cambridge.org/pronunciation/english/fixture)，dictionary.cambridge.org：用来听发音；页里的音标抄自牛津，不是它（网站不让程序读，AI 没看到正文，请自己点开看）
    - [剑桥词典：adhesive](https://dictionary.cambridge.org/pronunciation/english/adhesive)，dictionary.cambridge.org：用来听发音；页里的音标抄自牛津，不是它（网站不让程序读，AI 没看到正文，请自己点开看）
    - [剑桥词典：solder](https://dictionary.cambridge.org/us/pronunciation/english/solder)，dictionary.cambridge.org：用来听发音；页里的音标抄自牛津，不是它（网站不让程序读，AI 没看到正文，请自己点开看）
    - [剑桥词典：quarantine](https://dictionary.cambridge.org/pronunciation/english/quarantine)，dictionary.cambridge.org：用来听发音；页里的音标抄自牛津，不是它（网站不让程序读，AI 没看到正文，请自己点开看）
    - [牛津学习词典：schedule](https://www.oxfordlearnersdictionaries.com/us/definition/english/schedule_1)，oxfordlearnersdictionaries.com：「音标抄自牛津学习词典（schedule、yield、gauge、torque、fixture、adhesive、solder…」
    - [牛津学习词典：yield](https://www.oxfordlearnersdictionaries.com/definition/english/yield_1)，oxfordlearnersdictionaries.com：「音标抄自牛津学习词典（schedule、yield、gauge、torque、fixture、adhesive、solder…」
    - [牛津学习词典：gauge](https://www.oxfordlearnersdictionaries.com/definition/english/gauge_1)，oxfordlearnersdictionaries.com：「音标抄自牛津学习词典（schedule、yield、gauge、torque、fixture、adhesive、solder…」
    - [牛津学习词典：torque](https://www.oxfordlearnersdictionaries.com/definition/english/torque)，oxfordlearnersdictionaries.com：「音标抄自牛津学习词典（schedule、yield、gauge、torque、fixture、adhesive、solder…」
    - [牛津学习词典：fixture](https://www.oxfordlearnersdictionaries.com/definition/english/fixture)，oxfordlearnersdictionaries.com：「音标抄自牛津学习词典（schedule、yield、gauge、torque、fixture、adhesive、solder…」
    - [牛津学习词典：adhesive](https://www.oxfordlearnersdictionaries.com/us/definition/english/adhesive_1)，oxfordlearnersdictionaries.com：「音标抄自牛津学习词典（schedule、yield、gauge、torque、fixture、adhesive、solder…」
    - [牛津学习词典：solder](https://www.oxfordlearnersdictionaries.com/us/definition/english/solder_2)，oxfordlearnersdictionaries.com：「音标抄自牛津学习词典（schedule、yield、gauge、torque、fixture、adhesive、solder…」
    - [牛津学习词典：quarantine](https://www.oxfordlearnersdictionaries.com/definition/english/quarantine_1)，oxfordlearnersdictionaries.com：「音标抄自牛津学习词典（schedule、yield、gauge、torque、fixture、adhesive、solder…」

| 没有公开来源的页 | 是哪一类 |
|---|---|
| [商务 PM：客户提一件事，三步接住](hardware/how-to/business-pm.md) | 手册归纳，没有公开来源 |
| [客户要报价，周五就要：英文怎么谈](english/business-quote.md) | 编的教学例子 |
| [客户要提前两周交货：英文怎么谈](english/business-pull-in.md) | 编的教学例子 |
| [问题推不动了：用英文升级，要到一个决定](english/escalate-an-issue.md) | 编的教学例子 |
| [客户一直不回：写英文邮件催，要到一个明确答复](english/follow-up-email.md) | 编的教学例子 |
| [会议纪要模板](core/reference/templates/meeting-minutes.md) | 模板，里面的例子是编的 |
| [项目周报模板](core/reference/templates/weekly-report.md) | 模板，里面的例子是编的 |
| [客户的上级打来：「这已经是第三次了」](english/customer-escalates-to-you.md) | 编的教学例子 |
| [职场英语](english/index.md) | 目录 |
| [英文客户沟通句式](core/reference/english-phrases.md) | 手册归纳，没有公开来源 |
| [和客户说话的纠错词表：中文想得到，英文别直译](english/customer-word-table.md) | 手册归纳，没有公开来源 |
| [常见错误](english/common-mistakes.md) | 手册归纳，没有公开来源 |

## 第 7 章 范围、进度与成本 { #s-7-scope-schedule-cost }

??? note "写一份范围说明：4 个来源"
    [打开这一页](core/how-to/scope-statement.md)

    - [Project Management Skills for Life](https://www.pmi.org/-/media/pmi/documents/public/pdf/pmief/skills-for-life-english.pdf)，pmi.org：「范围说明写包含什么、不包含什么，还要定验收标准（Acceptance criteria）」；「做完由谁签字认可（Sign-off），要早点定下来」
    - [Scoping out a scope statement](https://www.pmi.org/learning/library/scope-statements-3399)，pmi.org：「每一项可交付成果都要有清楚的完成标准」
    - [Equipment Purchase Standard Terms and Conditions](https://roechling.com/fileadmin/downloads/Roechling_Automotive/Purchasing/RA_US_Terms_and_Conditions_Equipment_EN.pdf)，roechling.com：「有一份公开的设备采购条款，把包装、运输和培训都交给供应商，但不含进口税」
    - [Top five causes of scope creep](https://www.pmi.org/learning/library/top-five-causes-scope-creep-6675)，pmi.org：「没批准就多做的活，叫范围蔓延（Scope creep）」

??? note "排项目进度计划：7 个来源"
    [打开这一页](core/how-to/build-schedule.md)

    - [On the merits and pitfalls of critical chain scheduling](https://www.pmi.org/learning/library/merits-pitfalls-critical-chain-scheduling-1102)，pmi.org：「大小先取链长的一半，研究者认为可能严重偏大；硬节点压着放不下，就有多少放多少，把『缓冲偏薄』写进风险登记册」
    - [《全国年节及纪念日放假办法》2024 年修订](https://www.news.cn/politics/20241112/53da215f46c546a480f0a01d339dafa2/c.html)，news.cn：「法定天数：中国春节 4 天，调休后通常连休 8 天以上；越南 Tết 5 天，企业可以自己选怎么排」
    - [中国政府网：放假办法修订的政策问答](https://www.gov.cn/zhengce/202411/content_6986415.htm)，gov.cn：中国春节调休后连休几天
    - [内务部通知的报道](https://cafef.vn/bo-noi-vu-thong-bao-lich-nghi-tet-nguyen-dan-dinh-mui-2027-188261010092338947.chn)，cafef.vn：「法定天数：中国春节 4 天，调休后通常连休 8 天以上；越南 Tết 5 天，企业可以自己选怎么排」
    - [国务院办公厅 2027 年节假日安排](https://www.gov.cn/zhengce/zhengceku/202611/content_7085102.htm)，gov.cn：「2027 年中国放 2 月 5–13 日，越南公务员放 2 月 4–10 日」
    - [How Lunar New Year Disrupts Electronics Manufacturing](https://resources.altium.com/p/how-lunar-new-year-disrupts-electronics-manufacturing-and-pcb-supply-chains)，resources.altium.com：「实际影响比法定长：不少工厂节前一到两周就开始收尾，有的供应商停接新单」
    - [Schedule compression](https://uwaterloo.ca/ist-project-management-office/methodology/project-management/planning/project-schedule/schedule-compression)，uwaterloo.ca：「并行，术语叫快速跟进（Fast Tracking）：返工，质量风险通常最大。例：DVT 可靠性测试没出结果就开始 PVT…」

??? note "中途接手一个项目：1 个来源"
    [打开这一页](core/how-to/take-over-project.md)

    - [PMI：接手别人的项目（Midstream Maneuver）](https://www.pmi.org/learning/library/inheriting-project-careful-research-smooth-transition-11824)，pmi.org：「接手的头两周，先弄清真实状态，再动计划」

| 没有公开来源的页 | 是哪一类 |
|---|---|
| [项目计划表模板](core/reference/templates/schedule.md) | 模板，里面的例子是编的 |
| [我们这边要晚了，主动告诉客户](english/report-a-delay.md) | 编的教学例子 |
| [中途接手一个项目：第一次和客户通话](english/take-over-a-project.md) | 编的教学例子 |

## 第 8 章 质量与问题 { #s-8-quality-issues }

??? note "开 MIL 会并推动闭环：1 个来源"
    [打开这一页](core/how-to/run-mil.md)

    - [PMI 博客：RACI（2026-07）](https://www.pmi.org/blog/stakeholder-management-raci)，pmi.org：「负责人不清、跨部门扯皮：只写一个人名，不写部门：每件事只能有一个担责的人」

??? note "为什么问题总关不掉：3 个来源"
    [打开这一页](core/explanation/closed-loop.md)

    - [ASQ：8D](https://asq.org/quality-resources/eight-disciplines-8d)，asq.org：「一个问题完整走完这五步才算闭环（本手册的简化，大致对应 8D 的 D2 和 D4–D7；D3 围堵另算）」
    - [PMI 博客：RACI（2026-07）](https://www.pmi.org/blog/stakeholder-management-raci)，pmi.org：「没负责人：共同负责 = 没人负责；担责的人每件事只能有一个」
    - [Error Cost Escalation Through the Project Life Cycle](https://ntrs.nasa.gov/citations/20100036670)，ntrs.nasa.gov：「问题越晚关越贵：没关的问题到了下一个阶段，改起来更贵（厂内 → 现场 → 客户投诉）」

??? note "处理现场异常：停线、良率掉了、客户投诉：3 个来源"
    [打开这一页](hardware/how-to/handle-line-abnormality.md)；有一部分来自维护者的工作经验，已脱敏

    - [L3Harris QA-01.1](https://www.l3harris.com/sites/default/files/2023-04/Supplier%20Quality%20Manual%20QA-01.1.pdf)，l3harris.com：发现不合格要「及时」通知，没有写小时数
    - [Nexteer 供应商围堵要求](https://www.nexteer.com/wp-content/uploads/Supplier_Containment-1.pdf)，nexteer.com：收到问题报告后 24 小时内初步回复；围堵要找出不良的起点和终点
    - [ASQ：鱼骨图](https://asq.org/quality-resources/fishbone)，asq.org：「找变化点（5M1E，不单列『测』时叫 4M1E；和鱼骨图常用的六类是同一套）：异常前后什么变了？」

??? note "做一次 8D：从客诉到结案：13 个来源"
    [打开这一页](core/how-to/run-8d.md)

    - [Quality-One：8D](https://quality-one.com/8d/)，quality-one.com：「ERA（Emergency Response Action，应急措施）：D0，马上保护客户，不让不良继续到客户手里」；「先看要不要应急措施，保护客户；数清楚影响多少，停发可疑的货，在自己的系统里开一份 8D」，另有 2 处
    - [SAE AS13000A，Problem Solving Requirements for Suppliers](https://webstore.ansi.org/preview-pages/sae/preview_as13000a.pdf)，webstore.ansi.org：「ICA（Interim Containment Action，临时围堵措施）：D3，永久对策落地并证实之前的临时措施」；「Escape point（流出点）：D4，流程里最早一个本来该发现问题的地方」，另有 13 处
    - [VDA：Definition of Failure Cause Categories for 8D Reporting，V1.0](https://vda-qmc.de/wp-content/uploads/2023/01/VDA_Volume_8D__V1.0__EN__English.pdf)，vda-qmc.de：「不是每家都有 D0，VDA 和 BSH 从 D1 开始」；「德国汽车工业协会 VDA：D1」，另有 1 处
    - [BSH：Overview 8D Problem Solving for Suppliers](https://media3.bsh-group.com/Documents/25319795_Overview_ProblemSolving_with_8D_EN-v1.pdf)，media3.bsh-group.com：「不是每家都有 D0，VDA 和 BSH 从 D1 开始」；「Champion 在 BSH 叫 Sponsor，是能保证资源的部门负责人」，另有 9 处
    - [Vestas：8D Problem Solving Instruction](https://vestas.com/content/dam/vestas-com/global/en/about/partnering/documents/8D%20supplier%20guideline.pdf.coredownload.inline.pdf)，vestas.com：「Vestas 要求 3 到 10 人」；「再做『是 / 不是』对比（IS / IS NOT）：只写事实，不找答案、不下结论」，另有 5 处
    - [ASQ：Eight Disciplines (8D)](https://asq.org/quality-resources/eight-disciplines-8d)，asq.org：「用 5W2H 把问题写成能数的事实：谁、什么、哪里、何时、为什么、怎么、多少」；「两条都用 5 Whys 往下问，每一层都要有证据；ASQ 的 8D 也要求原因经过核实或证明」，另有 6 处
    - [ASQ：Stratification](https://asq.org/quality-resources/stratification)，asq.org：「层别法，也叫分层（Stratification），通用的样子」
    - [Adient：Global Supplier Standards Manual, Quality](https://www.adient.com/wp-content/uploads/2022/06/Global-Supplier-Standards-Manual-Quality.pdf)，adient.com：「这是客户手册里会用到的词」；「Adient 的每一次工艺变更都要提前通知，拿到书面批准；3M 改工装、改设备，也要先拿到书面批准」，另有 1 处
    - [ASQ：Fishbone Diagram](https://asq.org/quality-resources/fishbone)，asq.org：「鱼骨图（Cause-and-effect diagram，也叫 Fishbone、Ishikawa diagram），通用的样子」
    - [ASQ：Five Whys](https://asq.org/quality-resources/five-whys)，asq.org：「5 Whys（Five whys），通用的样子」
    - [3M：Automotive Supplier Quality Manual（打开是法文版）](https://multimedia.3m.com/mws/media/2544781O/3m-automotive-supplier-quality-manual.pdf)，multimedia.3m.com：「Adient 的每一次工艺变更都要提前通知，拿到书面批准；3M 改工装、改设备，也要先拿到书面批准」；「3M：一直开着，直到 3M 看过并批准纠正措施」
    - [Motherson：Supplier Quality Manual (SMS-SQM-01)](https://suppliers.motherson.com/storage/supplier-expectations/metal-lighting-and-electronics/Supplier_Quality_Manual_(SMS-SQM-01).pdf)，suppliers.motherson.com：「汽车零件厂 Motherson 一个事业部」
    - [维基百科](https://en.wikipedia.org/wiki/Eight_disciplines_problem_solving)，en.wikipedia.org：「本页 D0 用的 Preparation and emergency response actions，来自维基百科的 8D…」

??? note "写一份 FACA 报告：2 个来源"
    [打开这一页](core/how-to/write-faca.md)

    - [Rule of three (statistics)](https://en.wikipedia.org/wiki/Rule_of_three_(statistics))，en.wikipedia.org：「三倍法则」：0 不良时，95% 置信度下不良率的上限约是 3 ÷ N
    - [Quality Digest](https://www.qualitydigest.com/inside/statistics-column/rules-three-and-five-082317.html)，qualitydigest.com：同一条「三倍法则」

??? note "根因思维：2 个来源"
    [打开这一页](core/explanation/root-cause-thinking.md)

    - [Wikipedia: Five whys](https://en.wikipedia.org/wiki/Five_whys)，en.wikipedia.org：5 Whys 的四条局限；补法是手册自己的建议
    - [Card 2017, BMJ Quality & Safety](https://qualitysafety.bmj.com/content/early/2016/09/02/bmjqs-2016-005849.full)，qualitysafety.bmj.com：四条局限里的第一条和第四条

??? note "谁说了算：停、放行、特采：11 个来源"
    [打开这一页](hardware/reference/quality-decisions.md)

    - [IATF：ISO/TS 16949:2009 和 IATF 16949:2016 对照表，放在 DNV 网站上](https://www.dnv.com/siteassets/images/pdf-documents/iatf-2009-to-2016-comparison-matrix.pdf)，dnv.com：「IATF 16949 要求：负责产品符合要求的人，必须有权停止发货、停止生产；每个班次都要有人负责」；「返工到完全合格的，客户有要求时才要批准」
    - [TÜV SÜD 的说明](https://www.tuvsud.com/en-id/-/media/regions/id/pdf-files/whitepaper-report-e-books/iso-9001-quality-management-system-guidance-tuv-sud-indonesia.pdf)，tuvsud.com：2015 版第 8.6、8.7 条的内容
    - [ISO 9001:2026](https://www.iso.org/standard/88464.html)，iso.org：2026 版的发布日期
    - [ISO 9001:2026 的目录页](https://cdn.standards.iteh.ai/sist-preview/iso/iso-9001-2026/f019c820593640a0a84140a0acb8be6d/iso-9001-2026.pdf)，cdn.standards.iteh.ai：第 8.6、8.7 条在 2026 版里还在，编号和标题没变
    - [SGS：ISO 9001:2026 改了什么](https://www.sgs.com/en-ch/showcases/iso-9001-2026-key-updates-and-transition-guidance)，sgs.com：2026 版第 8 章只有很小的改动
    - [认可解释（SI）](https://www.iatfglobaloversight.org/wp/wp-content/uploads/2024/11/IATF-16949-SIs-Nov-2024.pdf)，iatfglobaloversight.org：「返工到完全合格的，客户有要求时才要批准」
    - [Supplier Quality Manual](https://www.harman.com/documents/Supplier%20Quality%20Manual_0.pdf)，harman.com：「一家汽车电子厂规定，生产件批准（PPAP）只由他们的供应商质量工程师决定；不通过，量产件就不能发，除非他们书面同意偏离」
    - [Lean Blog：丰田 1992 年小册子里的停线绳](https://www.leanblog.org/2026/06/toyota-line-stop-cord-1992/)，leanblog.org：「到这一步作业做完时问题还没解决，线就停」
    - [丰田英国：Andon](https://mag.toyota.co.uk/andon-toyota-production-system/)，mag.toyota.co.uk：先留时间解决，解决不了才停线。这一点写在文章下面丰田的回复里，不在正文里
    - [挑战者号事故总统调查委员会报告，第一卷第七章](https://www.nasa.gov/history/rogersrep/v1ch7.htm)，nasa.gov：「发射前一晚的那通电话会，没有人想到要请一位质量工程师」
    - [谁可以停产的讨论帖](https://elsmar.com/elsmarqualityforum/threads/personnel-responsible-for-quality-stopping-production-and-ts-16949-clause-5-5-1-1.7287/)，elsmar.com：「照发帖人的看法，大家觉得停了会被开除」

??? note "质量这边都有谁：PQM、SQE、PQE、DQE、CQE：12 个来源"
    [打开这一页](hardware/reference/quality-roles.md)

    - [Project Quality Manager, PRS System (PQM)](https://www.careerbuilder.com/job-details/project-quality-manager-prs-system-pqm-auburn-hills-mi--5390ddd1-aaf4-4192-b272-8c498fbb6f5e)，careerbuilder.com：「整车厂：项目质量经理 Project quality manager」
    - [Project Quality Manager, Mechanical Engineering](https://jobs.siemens-energy.com/en_US/jobs/FolderDetail/Project-Quality-Manager-f-m-d-Mechanical-Engineering/278685)，jobs.siemens-energy.com：「发电设备厂：项目质量经理 Project quality manager」
    - [Senior Hardware Product Quality Manager, PQM](https://freehire.me/jobs/senior-hardware-product-quality-manager-pqm-nvidia-v5tl5d4y)，freehire.me：「芯片厂：产品质量经理 Product quality manager」
    - [Product Quality Manager，台北](https://www.monster.com.vn/job/product-quality-manager-amazon-alliance-taiwan-63505698)，monster.com.vn：「智能家居品牌：产品质量经理 Product quality manager」
    - [Product Quality Manager](https://jobs.gritventures.com/companies/apptronik/jobs/66718803-product-quality-manager)，jobs.gritventures.com：「机器人厂：产品质量经理 Product quality manager」
    - [Quality Manager in Project](https://jobs.siemens.com/en_US/externaljobs/JobDetail/488542)，jobs.siemens.com：「轨道交通公司：项目里的质量经理 Quality manager in project」
    - [项目质量工程师，深圳](https://m.zhaopin.com/jobs/CC840972090J40595955512)，m.zhaopin.com：「汽车行业的一个岗位：项目质量工程师 Project quality engineer」
    - [中国质量研究院的文章](https://www.cqi.org.cn/news/3446.html)，cqi.org.cn：「四种工程师的名称有公开资料」；「PQE：有的公司指产品质量工程师，有的指过程质量工程师」
    - [Supplier Quality Manual](https://www.harman.com/documents/Supplier%20Quality%20Manual_0.pdf)，harman.com：「四种工程师的名称有公开资料」
    - [这篇 2026 年的文章](https://www.163.com/dy/article/L3LBGFSK0553B85I.html)，163.com：「PQE：有的公司指产品质量工程师，有的指过程质量工程师」
    - [Quality Glossary](https://asq.org/quality-resources/quality-glossary)，asq.org：「CQE：名片上多半是客户质量工程师；简历上也可能是 ASQ 的注册质量工程师（Certified Quality…」
    - [Quality Assurance vs. Quality Control](https://asq.org/quality-resources/quality-assurance-vs-control)，asq.org：「质量保证（QA）是让人相信要求能达到，质量控制（QC）是动手去达到要求。平时说话常混着用」

??? note "质量敏感度：早点听出站不住脚的回答：1 个来源"
    [打开这一页](hardware/how-to/spot-weak-answers.md)

    - [Visual inspection reliability for precision manufactured parts](https://www.sandia.gov/research/publications/details/visual-inspection-reliability-for-precision-manufactured-parts-2015-12-01/)，sandia.gov：「『以后全检。』：人会看漏。有一项目视检验的研究，把行业平均写成大约能查出 80% 的坏件」

??? note "指标速查：8 个来源"
    [打开这一页](hardware/reference/metrics.md)

    - [OEE.com: Calculating OEE](https://www.oee.com/calculating-oee/)，oee.com：「良品率（Quality）：一次通过的良品数 ÷ 总产出，返工后才合格的不算良品」；「性能率超过 100%，多半是理论 CT 填大了」
    - [OEE.com：World-Class OEE](https://oee.com/world-class-oee)，oee.com：「85% 常被叫作『世界级』，多数工厂更接近 60%，不要当默认目标」
    - [Pocket Stats: Sample size for pass-fail tests](https://processexcellencenetwork.com/lean-six-sigma-business-performance/columns/pocket-stats-part-3-sample-size-for-pass-fail-test)，processexcellencenetwork.com：「n = ln(1 − 置信度) ÷ ln(1 − 漏杀率上限)，向上取整」
    - [NIST/SEMATECH e-Handbook 6.1.6](https://itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm)，itl.nist.gov：「Cpk 样本量：常见 ≥ 30 件，客户可能要求 50 或 125；NIST 手册建议能力研究一般 ≥ 100」
    - [IBM 的写法](https://www.ibm.com/think/topics/mttr-vs-mtbf)，ibm.com：「MTBF：平均故障间隔时间 = 运行总时间 ÷ 故障次数，用于修好能接着用的设备」
    - [ISO 22400-2:2014](https://cdn.standards.iteh.ai/samples/54497/10e33d2a34c144558b5e3024ee5e1cb0/ISO-22400-2-2014.pdf)，cdn.standards.iteh.ai：「MTBF：平均故障间隔时间 = 运行总时间 ÷ 故障次数，用于修好能接着用的设备」
    - [Minitab: Crossed Gage R&R 结果解读](https://support.minitab.com/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/how-to/gage-study/crossed-gage-r-r-study/interpret-the-results/all-statistics-and-graphs)，support.minitab.com：「GR&R 占哪个，看量具拿来做什么」
    - [Minitab Blog](https://blog.minitab.com/en/quality-data-analysis-and-statistics/how-to-interpret-gage-output-part-2)，blog.minitab.com：「GR&R 占哪个，看量具拿来做什么」

??? note "行业标准速查：44 个来源"
    [打开这一页](hardware/reference/standards.md)

    - [ANSI：IPC Becomes the Global Electronics Association](https://www.ansi.org/standards-news/member-updates/6-26-25-ipc-becomes-the-global-electronics-association)，ansi.org：「IPC 这个协会 2025 年 6 月更名为 Global Electronics Association（全球电子协会）…」
    - [IPC：近期发布清单](https://www.electronics.org/recently-released-ipc-standards-and-documents)，electronics.org：表里「现行版」这一列
    - [IPC：版本总表](https://www.electronics.org/ipc-document-revision-table)，electronics.org：表里「现行版」这一列
    - [IPC-7095E 目录页](https://www.electronics.org/TOC/IPC-7095E_toc.pdf)，electronics.org：表里「现行版」这一列
    - [IPC-7525C 目录页](https://www.electronics.org/TOC/IPC-7525C_TOC.pdf)，electronics.org：表里「现行版」这一列
    - [IPC-6012 商店页](https://shop.electronics.org/taxonomy/term/760)，shop.electronics.org：表里「现行版」这一列
    - [A-620 商店页](https://shop.electronics.org/taxonomy/term/605)，shop.electronics.org：表里「现行版」这一列
    - [IPC-6012F 修改单 1（2026-09）](https://www.dinmedia.de/en/standard/ipc-6012f-amd-1/408523526)，dinmedia.de：「IPC-6012：F 版（2023）」
    - [IPC：J-STD-001 和 IPC-A-610 的介绍页](https://www.electronics.org/meetyourstandards)，electronics.org：「两份互相引用，常常一起用」
    - [J-STD-001J 公开目录页](https://www.electronics.org/TOC/IPC-J-STD-001J_TOC.pdf)，electronics.org：表里「用在什么产品上」这一列
    - [ANSI 对 IPC-A-610J 的介绍](https://blog.ansi.org/ansi/acceptability-electronic-assemblies-ipc-a-610j-2024/)，blog.ansi.org：表里「用在什么产品上」这一列
    - [ESD 协会商店页](https://www.esda.org/store/standards/product/314/ansiesd-s20-20-2021)，esda.org：表里「现行版」这一列
    - [ANSI 对 S20.20-2021 的介绍](https://blog.ansi.org/ansi/ansi-esd-s20-20-2021-protection-electronic-parts/)，blog.ansi.org：表里「现行版」这一列
    - [IEC 61340-5-1，商店页](https://webstore.iec.ch/en/publication/74748)，webstore.iec.ch：表里「现行版」这一列
    - [GB/T 37977.51-2023](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=33808F2781FA3E06AA1D5A81105B14C0)，openstd.samr.gov.cn：表里「现行版」这一列
    - [GB/T 37977.51-2023，经销商页面](https://www.chinesestandard.net/PDF/English.aspx/GBT37977.51-2023)，chinesestandard.net：表里「现行版」这一列
    - [AIAG 质量手册商店页](https://aiag.org/store/quality/publications)，aiag.org：表里「现行版」这一列
    - [AIAG 核心工具页](https://www.aiag.org/expertise-areas/quality/quality-core-tools)，aiag.org：表里「现行版」这一列
    - [VDA 新闻稿](https://www.vda.de/en/press/press-releases/2026/230701_PM_International_cooperation_for_enhanced_quality_VDA_and_AIAG_publish_joint_standard)，vda.de：表里「现行版」这一列
    - [ISO 2859-1 第 3 版](https://www.iso.org/standard/85464.html)，iso.org：表里「现行版」这一列
    - [ASQ 商店的 Z1.4 页](https://asq.org/quality-press/display-item?item=T1164)，asq.org：美国标准 Z1.4 的版本
    - [ASTM 文章](https://www.astm.org/news/preservation-of-the-military-standards-for-acceptance-sampling)，astm.org：Z1.4 和 MIL-STD-105 的关系
    - [Quality Magazine](https://www.qualitymag.com/articles/99511-third-revision-of-iso-2859-1)，qualitymag.com：ISO 2859-1 第 3 版的改动，和 Z1.4 的修订打算
    - [GB/T 2828.1-2012](https://std.samr.gov.cn/gb/search/gbDetailed?id=71F772D7E146D3A7E05397BE0A0AB82A)，std.samr.gov.cn：国标等同采用哪一版 ISO
    - [AIAG-VDA SPC 征求意见稿](https://vda-qmc.de/wp-content/uploads/2026/01/AIAG-VDA-SPC-Yellow-Volume.pdf)，vda-qmc.de：「同一个 Cpk，两版的算法可能不一样：旧版用组内变差；新版的公开征求意见稿改用总变差，只算组内的那个改叫 Cwk」
    - [DIN Media 公开的德文目录](https://www.dinmedia.de/en/key-industry-sectors/quality-services-management/fachdaten-einzelsicht-pub/wdc-beuth:din21:404565847/toc-3717866/download)，dinmedia.de：「同一个 Cpk，两版的算法可能不一样：旧版用组内变差；新版的公开征求意见稿改用总变差，只算组内的那个改叫 Cwk」
    - [PMI：PMBOK Guide](https://www.pmi.org/standards/pmbok)，pmi.org：表里「现行版」这一列（网站不让程序读，AI 没看到正文，请自己点开看）
    - [ProjectManagement.com 的公告](https://www.projectmanagement.com/articles/1134510/pmi-launches-the-pmbok--guide---eighth-edition)，projectmanagement.com：表里「现行版」这一列
    - [ISO 12100:2010](https://www.iso.org/standard/51528.html)，iso.org：表里「现行版」这一列
    - [ISO 12100 第 2 版的草案](https://www.iso.org/standard/88578.html)，iso.org：表里「现行版」这一列
    - [ISO 13849-1](https://www.iso.org/standard/73481.html)，iso.org：表里「现行版」这一列
    - [ISO 13850](https://www.iso.org/standard/59970.html)，iso.org：表里「现行版」这一列
    - [ISO 13855](https://www.iso.org/standard/80590.html)，iso.org：表里「现行版」这一列
    - [ISO 14119](https://www.iso.org/standard/75942.html)，iso.org：表里「现行版」这一列
    - [ISO 13851](https://www.iso.org/standard/70295.html)，iso.org：表里「现行版」这一列
    - [ISO 10218-2](https://www.iso.org/standard/73934.html)，iso.org：表里「现行版」这一列
    - [IEC 60204-1](https://webstore.iec.ch/en/publication/71256)，webstore.iec.ch：表里「现行版」这一列
    - [GB/T 15706-2012](https://std.samr.gov.cn/gb/search/gbDetailed?id=71F772D7E121D3A7E05397BE0A0AB82A)，std.samr.gov.cn：表里「现行版」这一列
    - [GB/T 16855.1-2025](https://std.samr.gov.cn/gb/search/gbDetailed?id=3DBA213286C30D16E06397BE0A0A8119)，std.samr.gov.cn：表里「现行版」这一列
    - [GB/T 5226.1-2019](https://std.samr.gov.cn/gb/search/gbDetailed?id=NWLP8eGE058%3D&mode=p)，std.samr.gov.cn：表里「现行版」这一列
    - [Open Rack V3](https://www.opencompute.org/documents/open-rack-base-specification-version-3-pdf/)，opencompute.org：表里「现行版」这一列
    - [Open Rack Wide](https://www.opencompute.org/documents/open-rack-wide-orw-base-specification-v1-0-1-final-pdf/)，opencompute.org：表里「现行版」这一列
    - [ASHRAE：数据中心热指南，第 5 版参考卡](https://www.ashrae.org/file%20library/technical%20resources/bookstore/supplemental%20files/therm-gdlns-5th-r-e-refcard.pdf)，ashrae.org：表里「现行版」这一列
    - [ASHRAE：在线版说明](https://www.ashrae.org/technical-resources/topics-and-initiatives/ai-data-center/tools-standards-and-resources)，ashrae.org：表里「现行版」这一列

| 没有公开来源的页 | 是哪一类 |
|---|---|
| [MIL 问题清单模板](core/reference/templates/mil.md) | 模板，里面的例子是编的 |
| [和客户过问题清单：用英文主持 15 分钟的 MIL 会](english/mil-review-meeting.md) | 编的教学例子 |
| [产线刚停，30 分钟内用英文通知客户](english/line-stop-notice.md) | 编的教学例子 |
| [客户电话：良率突然掉了，要用英文讲 FACA](english/yield-drop-faca-call.md) | 编的教学例子 |
| [FACA 报告模板](core/reference/templates/faca.md) | 模板，里面的例子是编的 |
| [8D 被退了两次](hardware/cases/8d-rejected-twice.md) | 编的教学例子 |
| [客户提出疑虑：能解决就讲清楚，暂时解决不了就争取时间](english/customer-concern-response.md) | 编的教学例子 |
| [和质量团队配合：什么时候，带什么去](hardware/how-to/work-with-quality.md) | 手册归纳，没有公开来源 |

## 第 9 章 风险、变更与拍板 { #s-9-risk-change }

??? note "从第一天开始记风险：5 个来源"
    [打开这一页](core/how-to/risk-register.md)

    - [Don't leave home without it](https://www.pmi.org/learning/library/project-risk-registers-anticipate-opportunities-4273)，pmi.org：「风险在项目一开头最好管」；「有一篇 PMI 的文章说每周或每月看一次」
    - [Risk, Issue, and Opportunity Management Guide](https://www.cto.mil/wp-content/uploads/2023/11/RIO-2023-2-2.pdf)，cto.mil：「风险（Risk）是可能会发生的事，问题（Issue）是已经发生的事」
    - [Project risks: causes, risks, effects](https://www.pmi.org/learning/library/project-risks-causes-risks-effects-4663)，pmi.org：「后果是对日期、成本或质量的影响」
    - [5 strategies for dealing with threats](https://www.projectmanagement.com/blog-post/68098/5-strategies-for-dealing-with-threats)，projectmanagement.com：「风险应对（Risk response）：应对办法，下面五种选一种」；「有一个来源说，升级以后就不用你再跟了」
    - [ISO 31000：风险管理](https://www.iso.org/iso-31000-risk-management.html)，iso.org：「ISO 31000 也包括识别、应对、监控和沟通风险」

??? note "什么 PM 能定，什么只能建议，什么要等人批：3 个来源"
    [打开这一页](core/reference/decision-rights.md)；有一部分来自维护者的工作经验，已脱敏

    - [Delegation of authority](https://www.crowe.com/ae/news/delegation-of-authority)，crowe.com：「它写明谁能定、在多大范围内能定、什么时候要再往上批。管的不只是钱」
    - [Guide to Delegating and Applying Spending and Financial Authorities](https://www.tbs-sct.canada.ca/pol/doc-eng.aspx?id=32584)，tbs-sct.canada.ca：「比如加拿大政府在开支上用一张表，列出每个职位能批什么，并且书面告诉本人」
    - [Project charter](https://www.pmi.org/blog/project-charter)，pmi.org：「PMI 也是这样建议的，还说对方不回，就该停下来再问清楚」

??? note "管好一次变更：1 个来源"
    [打开这一页](core/how-to/change-control.md)

    - [《中华人民共和国民法典》全文](https://www.stats.gov.cn/gk/tjfg/xgfxfg/202503/t20250312_1958939.html)，stats.gov.cn：「法律上也要写清楚：中国《民法典》第 544 条规定，对合同变更的内容约定不明确的，推定为未变更（全文）」

??? note "写量产风险报告：1 个来源"
    [打开这一页](core/how-to/mass-production-risk-report.md)

    - [Risk, Issue, and Opportunity Management Guide（2023）](https://www.cto.mil/wp-content/uploads/2023/11/RIO-2023-2-2.pdf)，cto.mil：「和『如果……，那么……』的写法是一个意思」；「5 × 5 不是本手册发明的：美国国防部的风险指南也用 5 级可能性 × 5 级后果，分低、中、高，并说明标准可以按项目调」，另有 1 处

| 没有公开来源的页 | 是哪一类 |
|---|---|
| [变更请求模板](core/reference/templates/change-request.md) | 模板，里面的例子是编的 |
| [客户随口说「再加个小功能」：接住，但走变更](english/customer-change-request.md) | 编的教学例子 |
| [build 做到一半，客户改了图纸](hardware/cases/ecn-mid-build.md) | 编的教学例子 |
| [量产风险报告模板](core/reference/templates/risk-report.md) | 模板，里面的例子是编的 |

## 项目 Falcon（虚构） { #s-falcon }

??? note "立项与需求：3 个来源"
    [打开这一页](hardware/tutorial/01-kickoff.md)

    - [Control.com：怎么做 FAT](https://control.com/technical-articles/how-to-perform-a-factory-acceptance-test/)，control.com：「验收方案本来就是从需求规格来的，而且要在测试前先批准」
    - [PMI 博客：RACI（2026-07）](https://www.pmi.org/blog/stakeholder-management-raci)，pmi.org：「建项目基础文件：项目主计划（里程碑级）、MIL（问题总清单）、联系人清单、RACI（每件事谁做、谁拍板、先问谁、事后告诉谁…」
    - [附录 D 的需求验证矩阵](https://www.nasa.gov/reference/appendix-d-requirements-verification-matrix)，nasa.gov：「ERS 逐条回复（Compliance Matrix：每条写『满足 / 部分满足 / 不满足 + 说明 + 怎么验』…」

??? note "方案检讨与 DFM：1 个来源"
    [打开这一页](hardware/tutorial/02-design-review.md)

    - [NASA 系统工程手册 6.5 节：技术状态管理](https://www.nasa.gov/reference/6-5-configuration-management/)，nasa.gov：「NASA 的系统工程手册也是这么做：评审通过就定基线，再改要先批准」

??? note "制造与出厂验收（FAT）：3 个来源"
    [打开这一页](hardware/tutorial/03-build-fat.md)

    - [Control.com：怎么做 FAT](https://control.com/technical-articles/how-to-perform-a-factory-acceptance-test/)，control.com：「同一个问题，到了现场再改，要多付差旅、寄件和停线的钱，还伤客户信任，所以难得多、也贵得多」
    - [Error Cost Escalation Through the Project Life Cycle](https://ntrs.nasa.gov/citations/20100036670)，ntrs.nasa.gov：只取「越晚改越贵」这个方向；说的是大型航天和军用系统，倍数不能套到产线上
    - [Packaging World：成功的 FAT 路线图](https://www.packworld.com/home/article/13363910/roadmap-for-a-successful-factory-acceptance-test)，packworld.com：「良率和 Cpk 要用客户的真料，Falcon 是 500 件」

??? note "现场架线与验收（SAT）：1 个来源"
    [打开这一页](hardware/tutorial/04-install-sat.md)

    - [Control.com：怎么做 SAT](https://control.com/technical-articles/how-to-perform-a-site-acceptance-test/)，control.com：「SAT 可以重复 FAT 的部分项目，重点是真实的生产条件：有些条件（如现场的温湿度、蒸汽和气源）厂里往往做不出来」

??? note "试产验证：1 个来源"
    [打开这一页](hardware/tutorial/05-trial-run.md)

    - [Instrumental：EVT DVT PVT 白皮书](https://instrumental.com/wp-content/uploads/2020/10/EVT-DVT-PVT-Whitepaper.pdf)，instrumental.com：「消费电子品牌的 NPI 一般分几个阶段，大致是 Proto（原型）→ EVT（工程验证）→ DVT（设计验证）→…」

??? note "量产爬坡：1 个来源"
    [打开这一页](hardware/tutorial/06-ramp.md)

    - [Lean Production：SMED](https://leanproduction.com/smed)，leanproduction.com：「先到现场完整计时一次，再用 SMED（Single-Minute Exchange of Die…」；「光这一步就可能省下将近一半时间」

??? note "结案与复盘：1 个来源"
    [打开这一页](hardware/tutorial/07-closeout.md)

    - [沃顿商学院的 AAR 说明](https://executiveeducation.wharton.upenn.edu/wp-content/uploads/2021/06/NanoTool-2021-07.pdf)，executiveeducation.wharton.upenn.edu：「项目复盘：内部开一次复盘会，回答四个问题（照美国陆军的『行动后回顾』AAR 改写）」

| 没有公开来源的页 | 是哪一类 |
|---|---|
| [教程：跟着 Falcon 线走一遍 NPI](hardware/tutorial/index.md) | 编的教学例子 |

## 项目 Heron（虚构） { #s-heron }

| 没有公开来源的页 | 是哪一类 |
|---|---|
| [完整项目文件：Heron（虚构）](hardware/heron/index.md) | 编的教学例子 |
| [Heron 项目章程](hardware/heron/charter.md) | 编的教学例子 |
| [Heron 项目计划](hardware/heron/schedule.md) | 编的教学例子 |
| [Heron DFM 检讨报告](hardware/heron/dfm.md) | 编的教学例子 |
| [Heron 项目周报（选 5 期）](hardware/heron/weekly-reports.md) | 编的教学例子 |
| [Heron DFMEA](hardware/heron/dfmea.md) | 编的教学例子 |
| [Heron 设计验证报告（DVT）](hardware/heron/dvt-report.md) | 编的教学例子 |
| [Heron FACA 报告：PVT1 气密漏 27/500](hardware/heron/faca-leak.md) | 编的教学例子 |
| [Heron 槽深测量系统分析和过程能力报告](hardware/heron/msa-capability.md) | 编的教学例子 |
| [Heron 试产报告（PVT1 和 PVT2）](hardware/heron/trial-report.md) | 编的教学例子 |
| [Heron PPAP 提交包](hardware/heron/ppap.md) | 编的教学例子 |
| [Heron BOM 和成本表](hardware/heron/bom.md) | 编的教学例子 |
| [Heron 变更记录（ECN）](hardware/heron/ecn.md) | 编的教学例子 |
| [Heron 问题清单（MIL）](hardware/heron/mil.md) | 编的教学例子 |
| [Heron PFMEA](hardware/heron/pfmea.md) | 编的教学例子 |
| [Heron 控制计划（量产版）](hardware/heron/control-plan.md) | 编的教学例子 |
| [Heron 量产爬坡和交接报告](hardware/heron/ramp-handover.md) | 编的教学例子 |
| [Heron 项目复盘](hardware/heron/retro.md) | 编的教学例子 |
| [拿 Heron 练手](hardware/heron/exercises.md) | 编的教学例子 |

## 案例目录、练习和模板 { #s-rest }

??? note "练习：每天练什么：3 个来源"
    [打开这一页](practice/index.md)

    - [心理科学协会（APS）的介绍](https://www.psychologicalscience.org/publications/journals/pspi/learning-techniques.html)，psychologicalscience.org：「为什么复习靠刷卡，不靠重读：Dunlosky 等人 2013 年的论文比较了多种学习方法…」
    - [Anki](https://apps.ankiweb.net/)，apps.ankiweb.net：「在电脑上装 Anki，下载上面的 .tsv 文件」
    - [Anki 官方手册的文本导入页](https://docs.ankiweb.net/manual/importing/text-files)，docs.ankiweb.net：「导入窗口和这里写的对不上时，以 Anki 官方手册的文本导入页为准」

??? note "面试怎么答：7 个来源"
    [打开这一页](practice/interview.md)

    - [杜克大学就业中心：STAR](https://careerhub.students.duke.edu/resources/star-method-for-responding-to-interview-questions/)，careerhub.students.duke.edu：「一段 1–2 分钟，时间大半留给第 3 步」
    - [麻省理工学院就业中心：STAR](https://capd.mit.edu/resources/the-star-method-for-behavioral-interviews)，capd.mit.edu：「这四步就是常说的 STAR（情境、任务、行动、结果），麻省理工的就业中心建议行动占六成左右」
    - [CareerOneStop 求职网站](https://blog.careeronestop.org/?p=4718)，blog.careeronestop.org：「第 2、3、4 问（意见不合、失败、几件事同时急）在公开的面试题清单里能找到；第 1、5、6、7 问是本手册按 PM 岗位加的…」
    - [霍巴特和威廉史密斯学院的题单](https://www.hws.edu/images/academics/career/pdfs/behavioral_interview_questions.pdf)，hws.edu：「第 2、3、4 问（意见不合、失败、几件事同时急）在公开的面试题清单里能找到；第 1、5、6、7 问是本手册按 PM 岗位加的…」
    - [麻省大学阿默斯特分校人力资源部的题单](https://www.umass.edu/hr/book/behavioral-interview-questions/problem-solving)，umass.edu：「第 2、3、4 问（意见不合、失败、几件事同时急）在公开的面试题清单里能找到；第 1、5、6、7 问是本手册按 PM 岗位加的…」
    - [明尼苏达大学公开教材：Vocal Delivery](https://open.lib.umn.edu/commpractice/chapter/vocal-delivery/)，open.lib.umn.edu：「一般人说英语每分钟 125–150 词，用外语说，慢一点更清楚」
    - [德州理工大学就业中心，给国际学生的材料（2026）](https://www.depts.ttu.edu/careercenter/International_resources/30_Sec_ElevatorPitch_TellMeAboutYourselfInterview_Updated_2026.pdf)，depts.ttu.edu：「德州理工大学的就业中心建议 60–90 秒；本手册建议先练短的，对方想听会追问」

| 没有公开来源的页 | 是哪一类 |
|---|---|
| [模板](core/reference/templates/index.md) | 目录 |
| [检查表](hardware/reference/checklists/index.md) | 目录 |
| [案例](hardware/cases/index.md) | 目录 |
