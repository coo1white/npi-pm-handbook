# 还没有订单，料先备到哪

**结果**：每一种要提前买的料，你都知道它落在哪一段，需求降了谁出钱，这句话写在哪里。

<div class="figure" data-figure="material-zones" markdown="1">

蓝线是一种料的交期。伸到第 3 段，就先去要书面授权。每一段多长，看你们的合同。

</div>

| 哪一段 | 你手里有什么 | 你做什么 |
|---|---|---|
| 1 正式订单 | 客户的采购订单（Purchase order，PO） | 按订单买。需求降了，客户按取消条款出钱 |
| 2 书面授权 | 合同里写的可买范围，或客户签过字、写明料号的授权书 | 按写明的买，一样都不多买 |
| 3 只有预测 | 一份[预测](../../core/reference/glossary.md#forecast)（Forecast），没有任何文件说你可以买 | 去要第 2 段的授权，或者请领导定 |

图里写的「通常谁出钱」是常见的分法：客户授权过、后来又取消的，客户出；工厂没拿到授权就买的，工厂出[^ncnr]。**先看你们自己的合同。**

## 1 从合同里找出那两条线

向商务或采购要那一条的原文，把真实日期标到时间线上。各家合同的线画在不同的地方：

- 一份公开的合同允许工厂按订单买、按未来 90 天的预测买，长交期料也可以买，买下来的都由客户承担。交期超过 120 天的，工厂要先另外拿到授权[^bench]。
- 另一份合同里，预测本身就是授权，按交期来买[^flex]。
- 有一家客户的手册写明，物料一般只释放 8 周的量。超出这 8 周的数量没有约束力[^keen]。

所以「预测里有」可能是第 2 段，也可能是第 3 段，要看合同才知道。

## 2 看预测，先看哪里变了

新预测来了，和上一份并排放，问三件事：

1. 哪几周变了，变了多少？
2. 那几周在哪一段？
3. 为那几周已经买了什么？

第 2 段的数量降了，就牵涉到钱，当天告诉采购和商务。往上涨，先查交期，再看[产线做不做得完](plan-production.md)，然后才答应客户。

## 3 找出越线的料

**最晚下单日 = 产线要用料的那天 − 交期 − 来料检验的时间。** 这一天比正式订单来得早，就需要第 2 段的授权。先查三种：

- **[长交期料](../../core/reference/glossary.md#long_lead_time_item)（Long lead time item）**：下单日来得早。
- **[NCNR](../../core/reference/glossary.md#non_cancelable_non_returnable) 料（Non-cancellable, non-returnable，不可取消、不可退货）**：订单一被接受，取消的风险就从供应商转到了买方[^ncnr]。
- **有最小起订量（Minimum order quantity，MOQ）的料**：你要 2,000 个，一盘是 2,500 个，多出来的 500 个总要有人出钱。

## 4 先拿到书面的，再让人去买

PM 核对有没有，客户签字。电话里一句「先买吧」不够。授权书上要写明：

- 料号、数量（连 MOQ 多出来的一起）、单价
- 是不是 NCNR，交期多长
- 有效到哪天
- 剩下的谁出钱，什么时候付
- 客户那边谁签的，这个人有没有权签

**客户不签怎么办？** 领导仍然可以决定由公司自己担风险去买。把金额、最坏的情况、等下去的损失拿给领导看，领导同意了也要留书面。

## 5 每个月看一次剩下什么

**多余料（Excess）**：还能用，但超过了目前授权的需求。**呆滞料（Obsolete）**：现在和计划中的生产都用不上[^ncnr]。合起来叫 [E&O](../../core/reference/glossary.md#excess_and_obsolete)。两种都列出来，写上数量、金额、落在哪一段。先取消、退货，或者调给别的项目用，再按合同向客户要。注意期限：有一家客户只给停产后的 30 天[^astemo]。

## 供应商是客户指定的

这叫[客户指定来源](../../core/reference/glossary.md#customer_directed_source)（Customer-directed source），也叫 Directed buy（IATF 16949 的 8.4.1.3）。选谁由客户定。工厂仍要盯这家供应商的表现，做得不好要采取措施[^dqs]。第一次下单之前，书面说定三件事：价格谁去谈，多余的料谁出钱，来晚了或来料不良谁出面。

## 谁能定什么

| 你自己定 | 你提建议 | 别人定 |
|---|---|---|
| 哪天比对预测，标出哪些料，什么时候去要签字 | 哪些料提前买，买多少 | 客户：签授权，指定供应商 |
| 没有书面依据的采购先拦下，等有权的人来定 | 公司自己担风险买，还是等 | 领导：公司担风险买。商务或领导：和客户谈 E&O 怎么结 |

权限各家不同，见[PM 能定什么](../../core/reference/decision-rights.md)。

??? note "例子"
    数字都是虚构的。现在是第 1 周。

    第 1 到 4 周有正式订单。合同授权可以为第 5 到 12 周备料。再往后只有预测：每周 500 台。芯片 A 每台用一颗，单价 4 美元，NCNR，一盘 2,500 颗，交期连检验 18 周。库存加上已经下单还没到的，用到第 18 周末。第 13 到 18 周的芯片，是凭之前客户签过的授权书买的。

    | 步 | 发生了什么 |
    |---|---|
    | 找出来 | 第 19 周要用的芯片，现在就得下单。第 19 周在第 3 段 |
    | 算清楚 | 第 19 到 22 周要 4 × 500 = 2,000 颗。一盘 2,500 颗，合 10,000 美元 |
    | 拿到书面的 | 客户签字：2,500 颗，NCNR，用不掉的由客户出钱 |
    | 预测降了 | 第 6 周来的新预测：第 19 到 22 周每周 300 台，之后停产。要用 1,200 颗，剩 1,300 颗，合 5,200 美元 |
    | 谁出钱 | 有授权书，客户出。没有，多半是你们公司出 |

??? note "容易出什么错"
    | 你看到的 | 怎么做 |
    |---|---|
    | 「客户说可以买了」 | 要书面的。没拿到之前，算第 3 段 |
    | 授权书写了料号，没写 MOQ 多出来的 | 下单之前补上 |
    | 缺料了，有人想换一家买 | 见[物料与变更管理速查](../reference/materials-and-changes.md)。授权你买料，不等于批准了新来源 |

## 自测

1. 客户的预测写着 8 月 5,000 台。采购可以买料了吗？
2. 客户不肯签，再等就赶不上生产。谁来定？
3. 供应商是客户指定的，来料不良。这只是客户的事吗？

??? note "答案"
    1. 只凭这个不行。先看合同准不准按预测买，准买到多远。8 月在线外，就先拿到签字的授权。
    2. 你的领导。你带上金额、最坏的情况，还有等下去的损失。
    3. 不是。工厂仍要盯这家供应商，也要采取措施。早点告诉客户，一起处理。

??? note "哪些有出处，哪些是本手册的建议"
    - 有出处的：通常谁出钱；NCNR、多余料、呆滞料的意思；合同和手册里的范围和期限；客户指定料时工厂要做什么。每份合同或手册只代表一家公司的条款，不是通用规则。
    - 本手册的建议：把三段画成一张图、看预测的三个问题、最晚下单日的算法、授权书写哪几项、每月列一次清单、客户指定料要先说定的三件事。
    - 这不是法律意见。AI 核对过，还没有在职 PM 看过。

## 下一步

挑出你手上交期最长的一种料，算出最晚下单日，看它落在哪一段。

- 看全程：[从客户预测到钱到账](forecast-to-payment.md)
- 下一步，料价变了：[谈价，两头的价格怎么接上](price-review.md)
- 下一个环节：[排产：做得完吗](plan-production.md)
- 供应商要加钱：[供应商要涨价，不签就停发](../../core/how-to/supplier-price-hike.md)

[^ncnr]: CalcuQuote（Elisa Industriq），[What is NCNR in electronics?](https://www.elisaindustriq.com/resources/blog/ncnr-electronic-components-material-liability)，2026-11。
[^bench]: Benchmark Electronics，[Manufacturing Services Agreement](https://contracts.justia.com/companies/sandbridge-acquisition-corp-11071/contract/170443/)，7.1 节，2017-10。
[^flex]: Flex，[Manufacturing Services Agreement 范本](https://flex.com/downloads/corporate-manufacturing-services-agreement-msa)，2022 年，第 4.1 节。
[^keen]: Keenfinity，[Supplier Logistics Manual](https://www.keenfinity-group.com/media/pb/media/support_1/information_for_business_partners/keenfinity-logistics-supplier-manual.pdf)，2.2.1 节，2025-10。
[^astemo]: Astemo Americas，[Production Control, Issue 10](https://www.am.astemo.com/sites/default/files/2025-09/Section%2003%20-%20Production%20Control%20-%20Issue%2010.pdf)，2026-12 查看。
[^dqs]: DQS，[Expectations for IATF supply chain management, section 8.4](https://www.dqsglobal.com/en-us/blog/expectations-for-iatf-supply-chain-management-section-8.4)，2019-12。
