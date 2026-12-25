# 行业标准速查

题库和手册里常提到的标准。只列「是什么、现行哪一版、什么时候用」，具体条款请看官方版本。

**先看合同写哪一版，再看现行哪一版。** 新版发布后，客户的图纸和质量协议常常还写着旧版，验收就按写明的那版。合同只写「按 IPC-A-610」、没写版本和等级的，开工前书面问清，例如「IPC-A-610J，Class 2」。

「现行版」列的查看日期：**2026-12-22**。过了半年，先到发布方网站再查一遍（见[怎么维护这一页](#maintain)）。

!!! note
    标准原文多数是付费文件。这里只做索引，不摘录原文。

## 电子组装（IPC / JEDEC）

IPC 这个协会 2025 年 6 月更名为 Global Electronics Association（全球电子协会），标准仍然叫 IPC-xxx，引用时不用改。[^ipcname] 版本用末尾的字母表示：IPC-A-610**J** 就是 J 版。

| 标准 | 是什么 | 现行版[^ipc] | 什么时候会碰到 |
|---|---|---|---|
| IPC-A-610 | 电子组件可接受性：焊点、元件安装能不能接受，分 Class 1/2/3 | J 版（2024） | 判定 SMT/插件不良，和客户对齐判定标准 |
| J-STD-001 | 焊接电气与电子组件的要求（材料、工艺、验收标准） | J 版（2024） | 焊接工艺规范、焊接相关客诉 |
| IPC-7711/7721 | 电子组件返工、改装和维修的操作方法 | D 版（2024） | 返修流程怎么写 |
| IPC-7095 | BGA 设计与组装工艺指南 | E 版（2024） | BGA 空洞、枕头效应（HoP, Head-on-Pillow，也叫 HiP）等问题 |
| IPC-7525 | 钢网设计指南 | C 版（2021） | 少锡、桥连，钢网开孔设计 |
| IPC-6012 | 刚性 PCB 的鉴定与性能规范 | F 版（2023）[^6012] | PCB 来料、高速板质量 |
| IPC/WHMA-A-620 | 线缆与线束组件的要求与验收 | F 版（2025） | 线缆、线束、整机布线 |
| IPC/JEDEC J-STD-020 | 给表面贴装器件定湿敏等级（MSL, Moisture Sensitivity Level） | F 版（2022） | 看料盘标签上的 MSL，核对器件能耐的最高回流温度 |
| IPC/JEDEC J-STD-033 | 湿敏器件的包装、储存、使用和烘烤 | D 版（2018） | 拆封后能放多久、超时怎么烘烤；回流后器件分层、开裂 |
| JEDEC JESD22 | 半导体器件可靠性测试方法系列 | 没有统一版本，每个方法单独编号和改版 | 可靠性测试（温循、湿热、跌落等）的方法引用 |

J-STD-001 主要管「怎么焊」，也写了焊点的验收要求；IPC-A-610 只管「焊完能不能收」，不规定工艺。两份互相引用，常常一起用。[^jstd] 返修几次封顶，看客户和厂内规定。

### Class 1/2/3 怎么分 { #ipc-class }

| 等级 | 用在什么产品上[^class] |
|---|---|
| Class 1 通用类 | 主要看装好后功能正常，但一样有验收标准 |
| Class 2 专用服务类 | 要长期稳定工作，最好不中断，但中断了不算致命 |
| Class 3 高性能类 | 必须一直能用，或者一叫就得能用，停机不能接受，例如生命维持设备 |

- 等级越高，要求越严。Class 1 都算不良的，Class 2、3 一定也是不良；Class 1 能收的，Class 3 不一定能收。
- **等级由客户定**，写进合同或图纸。客户没定、双方也没写明的，标准允许制造方自己定，所以开工前要问清。

## 静电防护（ESD） { #esd }

SOP 里写的防静电手环、工站接地，这类要求常见的依据是下面两份。客户或厂规另有写法的，按客户和厂规。

| 标准 | 是什么 | 现行版[^esd] | 什么时候会碰到 |
|---|---|---|---|
| ANSI/ESD S20.20 | 静电防护体系怎么建、怎么查，美国标准 | 2021 版 | 客户审厂、看工厂有没有静电防护认证 |
| IEC 61340-5-1 | 同类内容的国际标准。ESD 协会说两份技术上等同；审厂认哪一份，看合同 | 第 3 版（2024-05） | 合同或客户厂规写 IEC 时 |

两份都适用于耐压不低于 100 V（HBM, Human Body Model，人体放电）和 200 V（CDM, Charged Device Model，器件带电放电）的器件；更怕静电的，要另外加措施。国标 GB/T 37977.51-2023 比 IEC 第 3 版早，据经销商摘录的前言，对应 IEC 的 2016 年版，用前核对。

## 质量体系（AIAG / ASQ / 8D）

| 标准 | 是什么 | 现行版[^aiag] | 什么时候会碰到 |
|---|---|---|---|
| AIAG APQP | 先期产品质量策划 | 第 3 版（2024-03） | NPI 质量活动的整体框架 |
| AIAG Control Plan | 控制计划，2024 年起从 APQP 手册里分出来 | 第 1 版（2024-03） | 写控制计划，安全投产（Safe Launch，量产初期加严控制） |
| AIAG PPAP | 生产件批准程序 | 第 4 版（2009 年第 2 次印刷） | 向客户提交量产准备证据 |
| AIAG-VDA FMEA | 失效模式与影响分析（2019 版用 AP 替代 RPN 排序） | 第 1 版（2019），2022 年第 2 次印刷 | DFMEA / PFMEA |
| AIAG SPC | 统计过程控制 | AIAG 与 VDA 合编第 1 版（2026-07） | 控制图、Cpk |
| AIAG MSA | 测量系统分析 | 第 4 版（2010） | GR&R、量具能力 |
| ANSI/ASQ Z1.4 | 计数抽样检验程序（AQL 抽样表），美国标准 | 2003 版，2018 年确认继续有效[^z14] | 来料检验（IQC）、出货检验（OQC）抽样 |
| ISO 2859-1 | 计数抽样检验程序（AQL 抽样表），国际标准 | 第 3 版（2026-01） | 客户图纸或检验协议写 ISO 抽样时 |
| 8D | 八步问题解决法（起源于汽车行业，没有单一官方标准号） | 无 | 客诉、重大质量问题 |

**抽样标准要写全名和年份。** Z1.4 和 ISO 2859-1 的基本抽样表同出一源，都来自已作废的美军标 MIL-STD-105。但两份各自改版：ISO 2859-1 在 2026 年出了第 3 版，Z1.4 还没有跟着改。国内常用的 GB/T 2828.1-2012 等同采用的是 ISO 2859-1 的 **1999 年版**，不是 2026 年版。[^z14]
{ #sampling }

**SPC 刚换版。** 2026 年的合编版之前，用的是 AIAG 第 2 版（2005）。**同一个 Cpk，两版的算法可能不一样**：旧版用组内变差；新版的公开征求意见稿改用总变差，只算组内的那个改叫 Cwk。[^spc26] 什么时候切换由客户决定，报 Cpk 之前先问清按哪一版算。本手册没写明的都按旧版，对照表和算例见[质量工具速查](quality-tools.md#cpk-example)。

## 项目管理

| 标准 | 是什么 | 现行版[^pmi] | 什么时候会碰到 |
|---|---|---|---|
| PMBOK | PMI 发布的项目管理知识体系指南 | 第 8 版（2025-11） | 关键路径、挣值（EV）、完工估算（EAC）、风险登记等术语 |

## 设备安全（ISO / IEC） { #machine-safety }

自动化线的 FAT/SAT 要查急停、光栅、门锁和接地，这些要求的出处就是下面几份。它们用来**和设备商对话、要证据**，不能拿这张表自己设计安全回路。当地法规和客户厂规排在前面。

| 标准 | 是什么 | 现行版[^safety] | 什么时候会碰到 |
|---|---|---|---|
| ISO 12100 | 机械安全的总纲：风险评估和风险减小 | 2010 版，正在修订 | 方案检讨时，向设备商要风险评估报告 |
| ISO 13849-1 | 控制系统的安全部分怎么设计，用性能等级（PL, Performance Level）a–e 分级 | 第 4 版（2023） | 问急停、光栅、门锁回路要求 PL 几、实际做到几 |
| IEC 60204-1 | 机器的电气设备通用要求 | 6.1 版（2021） | 电柜、接地、绝缘检查，电气图审查 |
| ISO 13850 | 急停功能的设计原则 | 第 3 版（2015），正在修订 | 急停按钮的位置和功能 |
| ISO 13855 | 防护装置离危险点要多远 | 第 3 版（2024） | 光栅、双手按钮的安装距离 |
| ISO 14119 | 防护门联锁装置的设计和选用 | 第 3 版（2024） | 门锁选型，防止门锁被短接 |
| ISO 13851 | 双手操作装置的设计和选用 | 第 2 版（2019） | 双手启动工位 |
| ISO 10218-2 | 工业机器人应用和机器人单元的安全要求 | 第 2 版（2025） | 线上有机械手的工站 |

报价或图纸写的是国标号时，这样对应：

- GB/T 15706-2012 等同采用 ISO 12100:2010
- GB/T 16855.1-2025 等同采用 ISO 13849-1:2023
- GB/T 5226.1-2019 等同采用 IEC 60204-1:2016，不含 2021 年的修改单

例：光栅装上了、一挡就停，不等于合格。机器停稳要时间，手可能先伸到危险点。所以还要设备商给出按 ISO 13855 算的安全距离，以及实测的停机时间。向谁要、怎么看，见[设备安全验收速查](machine-safety.md)。

## 数据中心与 AI 服务器（扩展）

| 标准 | 是什么 | 现行版[^dc] | 什么时候会碰到 |
|---|---|---|---|
| OCP | Open Compute Project 开放计算项目的系列规范 | 没有统一版本，每份规范单独编 | 机柜、电源、服务器结构的开放规范 |
| ASHRAE TC 9.9 | 数据中心技术委员会，发布环境与散热指南 | 散热指南第 5 版（2021） | 机房温湿度、液冷的推荐范围 |

- **引用 OCP 要写到具体哪一份**。例如 Open Rack V3 机柜基础规范 1.0（2022）、加宽机柜 Open Rack Wide 基础规范 1.0.1（2026-05，比 1.0.0 只更新了尺寸图）。
- **ASHRAE TC 9.9 是委员会的名字，不是文件号**。引用时写文件名：《Thermal Guidelines for Data Processing Environments》第 5 版。后续更新转到在线版 Datacom Encyclopedia。它是指南，不是强制要求。

## 不是标准的「规则」 { #house-rules }

现场有很多厂内规则，比如停线规则「连 3 不连 5」：**连续 3 件不良，或 1 小时内累计 5 件不良（不必连续），就停线；只算同一道工序、同一种不良。** 这是现场经验规则，没有公开出处。

这类规则是工厂或客户自己定的，**不是公开标准**。被问出处时要分清：不良怎么判看 IPC-A-610 和客户规格；什么时候停线是厂内规则，阈值可以按站别和客户要求调，和客户另有约定的按约定。不要编出处。

**怎么数也要事先写明**：本手册只把同一道工序、同一种不良加在一起数；客户想按整线数，或要算上 AOI 误判的，另外约定。不写明，同一小时的数据，有人说该停，有人说不用停。怎么试算，见[处理现场异常](../how-to/handle-line-abnormality.md)第 1 步。

**怎么数也要事先写明**：累计 5 件是按站还是按整线，不同的不良加不加在一起。产量大的线怎么试算，见[处理现场异常](../how-to/handle-line-abnormality.md)第 1 步。

## 怎么维护这一页 { #maintain }

- **每半年整页查一遍**，全部查完再改页首的查看日期。平时只更新一行的，在那一格里写上当天日期，不动页首。
- 只认发布方的网站或官方商店。论坛、培训机构和转售网站的说法只当线索。
- 换版时除了改版本号，还要看「是什么」那一格还对不对。例如控制计划从 APQP 里分出去，就要多一行。
- 第一列的名字是题库的引用名，**不要改写法**。新登记的标准要用在题目里，还得把同样的名字加进 `scripts/qb/build.py` 的 `STANDARDS`。

[^ipcname]: [ANSI：IPC Becomes the Global Electronics Association](https://www.ansi.org/standards-news/member-updates/6-26-25-ipc-becomes-the-global-electronics-association)
[^ipc]: 发布方页面：[近期发布清单](https://www.electronics.org/recently-released-ipc-standards-and-documents)、[版本总表](https://www.electronics.org/ipc-document-revision-table)（含 J-STD-001、J-STD-020、J-STD-033；J-STD-033 标着 No Longer Maintained，表里的解释是目前不打算改版；作废的另标 Obsolete）、[IPC-7095E 目录页](https://www.electronics.org/TOC/IPC-7095E_toc.pdf)、[IPC-7525C 目录页](https://www.electronics.org/TOC/IPC-7525C_TOC.pdf)、[IPC-6012 商店页](https://shop.electronics.org/taxonomy/term/760)、[A-620 商店页](https://shop.electronics.org/taxonomy/term/605)。年份以英文版为准，中文版通常晚几个月到近两年。
[^jstd]: 发布方的[标准介绍页](https://www.electronics.org/meetyourstandards)：J-STD-001 含材料、工艺和验收；IPC-A-610 写明不规定组装工艺，应和 J-STD-001 一起用。
[^class]: 照 [J-STD-001J 公开目录页](https://www.electronics.org/TOC/IPC-J-STD-001J_TOC.pdf)里的分级一节转述，IPC-A-610 用同样三级。Class 1 的不良在 Class 2、3 也算不良，见 [ANSI 对 IPC-A-610J 的介绍](https://blog.ansi.org/ansi/acceptability-electronic-assemblies-ipc-a-610j-2024/)。
[^esd]: [ESD 协会商店页](https://www.esda.org/store/standards/product/314/ansiesd-s20-20-2021)、[ANSI 对 S20.20-2021 的介绍](https://blog.ansi.org/ansi/ansi-esd-s20-20-2021-protection-electronic-parts/)、[IEC 商店页](https://webstore.iec.ch/en/publication/74748)、[GB/T 37977.51-2023](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=33808F2781FA3E06AA1D5A81105B14C0)。国标官网没写对应 IEC 哪一年版；2016 年版是[经销商页面](https://www.chinesestandard.net/PDF/English.aspx/GBT37977.51-2023)摘录的国标前言写的；100 V、200 V 见其中的 ANSI 和 IEC 两页，「技术上等同」见 ESD 协会那页。
[^6012]: 德国标准发行商 DIN Media 在卖 [IPC-6012F 修改单 1（2026-09）](https://www.dinmedia.de/en/standard/ipc-6012f-amd-1/408523526)，但 IPC 自己的发布清单和商店页都没列。合同要不要带这份修改单，先问客户。
[^aiag]: [AIAG 质量手册商店页](https://aiag.org/store/quality/publications)、[AIAG 核心工具页](https://www.aiag.org/expertise-areas/quality/quality-core-tools)；SPC 合编版见 [VDA 新闻稿](https://www.vda.de/en/press/press-releases/2026/230701_PM_International_cooperation_for_enhanced_quality_VDA_and_AIAG_publish_joint_standard)；ISO 2859-1 见 [ISO 官网](https://www.iso.org/standard/85464.html)。
[^z14]: 美国标准见 [ASQ 商店的 Z1.4 页](https://asq.org/quality-press/display-item?item=T1164)；和 MIL-STD-105 的关系见 [ASTM 文章](https://www.astm.org/news/preservation-of-the-military-standards-for-acceptance-sampling)；ISO 第 3 版的改动和 Z1.4 的修订打算见 [Quality Magazine](https://www.qualitymag.com/articles/99511-third-revision-of-iso-2859-1)；国标见 [GB/T 2828.1-2012](https://std.samr.gov.cn/gb/search/gbDetailed?id=71F772D7E146D3A7E05397BE0A0AB82A)。
[^spc26]: [AIAG-VDA SPC 征求意见稿](https://vda-qmc.de/wp-content/uploads/2026/01/AIAG-VDA-SPC-Yellow-Volume.pdf)第 7.2 节和 7.8.2.5 节。正式版是付费文件，没有核对原文；只看到 [DIN Media 公开的德文目录](https://www.dinmedia.de/en/key-industry-sectors/quality-services-management/fachdaten-einzelsicht-pub/wdc-beuth:din21:404565847/toc-3717866/download)里也有这两节。
[^pmi]: [PMI：PMBOK Guide](https://www.pmi.org/standards/pmbok)；第 8 版已发布，另见 PMI 旗下 [ProjectManagement.com 的公告](https://www.projectmanagement.com/articles/1134510/pmi-launches-the-pmbok--guide---eighth-edition)
[^safety]: ISO 官网：[12100](https://www.iso.org/standard/51528.html)（第 2 版还是[草案](https://www.iso.org/standard/88578.html)，第三轮投票 2026-09 结束）、[13849-1](https://www.iso.org/standard/73481.html)、[13850](https://www.iso.org/standard/59970.html)、[13855](https://www.iso.org/standard/80590.html)、[14119](https://www.iso.org/standard/75942.html)、[13851](https://www.iso.org/standard/70295.html)、[10218-2](https://www.iso.org/standard/73934.html)；IEC 商店：[60204-1](https://webstore.iec.ch/en/publication/71256)；国标：[GB/T 15706-2012](https://std.samr.gov.cn/gb/search/gbDetailed?id=71F772D7E121D3A7E05397BE0A0AB82A)、[GB/T 16855.1-2025](https://std.samr.gov.cn/gb/search/gbDetailed?id=3DBA213286C30D16E06397BE0A0A8119)、[GB/T 5226.1-2019](https://std.samr.gov.cn/gb/search/gbDetailed?id=NWLP8eGE058%3D&mode=p)。
[^dc]: OCP：[Open Rack V3](https://www.opencompute.org/documents/open-rack-base-specification-version-3-pdf/)、[Open Rack Wide](https://www.opencompute.org/documents/open-rack-wide-orw-base-specification-v1-0-1-final-pdf/)；ASHRAE：[第 5 版参考卡](https://www.ashrae.org/file%20library/technical%20resources/bookstore/supplemental%20files/therm-gdlns-5th-r-e-refcard.pdf)、[在线版说明](https://www.ashrae.org/technical-resources/topics-and-initiatives/ai-data-center/tools-standards-and-resources)。
