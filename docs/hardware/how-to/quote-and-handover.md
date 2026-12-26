# 算出报价，交接给项目

**结果**：价格的每一块都有负责人，领导书面拍过一次板，项目团队清楚当初答应了什么。

**报价是一块一块叠起来的。** 每一块有一个负责人，给出数字，也对数字负责。领导看整摞，然后拍板：报不报，报的话赚多少。

<div class="figure" data-figure="quote-stack" markdown="1">

每一块旁边是负责人，蓝色是利润。方块的高低不表示钱多钱少。最上面的管理储备不在单价里，除非领导决定加进去。

</div>

| 哪一块 | 里面有什么 | 负责人（出自哪个部门） |
|---|---|---|
| 材料 | BOM 的每一行、来料运费、最小起订量 | 采购 |
| 人工 | 每个工站的人数 × 时间，良率按做得到的算 | 制造工程 |
| [制造费用](../../core/reference/glossary.md#manufacturing_overhead)（Overhead） | 设备、场地、能源、支援人员 | 财务 |
| 报废 | 预计会损失的零件和成品 | 质量，和工程一起 |
| 一次性费用：NRE（Non-recurring engineering，一次性开发费）和模具 | 治具、钢网、测试程序、模具、试产 | 工程 |
| [应急储备](../../core/reference/glossary.md#contingency_reserve) | 留给已经看得到的风险的钱 | PM 提出 |
| [利润](../../core/reference/glossary.md#margin) | 公司赚多少 | 领导 |

有一篇行业文章列的几部分差不多：材料、人工、制造费用、风险和利润[^blocks]。谁负责哪一块是我们的建议。更细的：[NRE 和报废谁出](../explanation/cost-structure.md#nre-scrap)、[单台人工怎么拆](cost-down.md#labor-per-unit)。

## 1 把每一块填上

[读 RFQ](read-rfq.md) 得到的文件清单、工艺流程和假设，每个负责人拿同一份。向每人要三样：数字是多少，根据什么算的，什么会让它变。

## 2 守住利润

NPI 做着做着，可能会多出工序。每多一道，都要人、要时间或者要设备，吃掉的是利润。能护住你的有两样：**储备**和**写下来的假设**。

| 储备 | 留给什么 | 谁管 |
|---|---|---|
| 应急储备（Contingency reserve） | 已经列在清单上的风险 | 一般由 PM 动用和负责[^reserve]，在书面给你的额度内 |
| [管理储备](../../core/reference/glossary.md#management_reserve)（Management reserve） | 谁都没想到的事 | 一般由高层来设[^reserve] |

各家做法不同，先问清自己能动多少。管理储备算不算进价格，也由领导定。

应急储备付的是已经列出来的风险。假设让你有理由重新谈价。怎么谈，看合同。举两个例子：一份写明价格每季度审一次，成本真的涨了多少，才能涨多少[^faro]；另一份写明，规格、数量或报价里的假设变了，费用跟着调[^flex]。

**和别家比价，只用公平、合法的办法。** 可以用公开资料和自己以前的报价。别家的保密报价，不要去要，不要收，也不要用。靠违反保密约定，或者引别人违反保密约定，拿到商业秘密，算不正当行为[^wipo]。真有人发到你邮箱里，不要转发，告诉经理或法务。

## 3 请领导拍一次板

先做盈利分析、内部批准，报价才发出去[^apqc]。带一页纸：整摞报价、最大的三个风险、假设，还有你的建议。

| 决定 | 要写下来的 |
|---|---|
| 按正常利润报 | 价格、假设、[不含项](../../core/reference/glossary.md#exclusion)、报价有效到哪天 |
| 为了战略客户，少赚或者亏着报 | 谁批的，为什么，**上限**（最多亏多少，做多少台或几个月），哪天再看一次 |
| 不报 | 理由，由谁告诉客户 |

PM 要做的是早点看到风险，写下来，说出去。亏不亏，由领导定。

## 4 定点以后：交接

拿[定点](../../core/reference/glossary.md#award)（Award）的条件和最后一版报价，一行一行对：价格、数量、日期、条款都可能变过。然后在启动会之前，商务和 PM 一起过这张表。

| 报价交出来什么 | 放到哪里 |
|---|---|
| 每一块的成本 | 项目预算 |
| 假设，每条写上哪天证实、谁负责 | [风险登记册](../../core/how-to/risk-register.md) |
| 不含项 | [范围说明](../../core/how-to/scope-statement.md) |
| 还没答复的问题 | [立项 Q&A 清单](../reference/templates/qa-list.md)，再进[问题清单（MIL）](../../core/how-to/run-mil.md) |
| 储备：多少钱、留给哪些风险、谁能动用 | 预算和风险登记册 |
| 答应过的日期，谁答应的 | [进度计划](../../core/how-to/build-schedule.md) |
| 文件清单和版本 | [变更控制](../../core/how-to/change-control.md)的基线 |

答应过的事做不到，现在就说。

## 谁能定什么

| 你自己定 | 你提建议 | 别人定 |
|---|---|---|
| 那一页纸上列哪些风险和假设 | 应急储备留多少 | 领导：价格、利润、亏不亏、报不报 |
| 交接时你必须收到什么，才接 | 假设不成立时，要不要重新谈价 | 商务或领导：和客户谈成什么 |

??? note "例子"
    还是[读 RFQ](read-rfq.md) 里那款虚构的传感器。数字都是编的，按每台算。

    | 哪一块 | 金额 |
    |---|---|
    | 材料 | 12.00 |
    | 人工 | 2.10 |
    | 制造费用 | 1.90 |
    | 报废 | 0.40 |
    | 应急储备 | 0.30 |
    | 利润 | 1.30 |
    | **单价** | **18.00** |

    一次性费用单独一行：60,000。

    这是还没写假设的算法。应急储备对应一个看得到的风险。团队估计有 30% 的可能要加胶，加了每台多 1.00：30% × 1.00 = 0.30。

    NPI 做到一半，客户决定加胶，成本每台多 1.00。

    - **没有写假设**：储备付 0.30，剩下 0.70 从利润里出，利润从 1.30 降到 0.60。每一台都少赚一半以上。
    - **写了假设**：报价单上写着「只用密封圈，加胶每台加 1.00」。加胶的钱已经写明由客户付，这 0.30 就要从储备里拿掉，单价报 17.70。商务拿着你给的事实去谈价。客户不一定全认，但你有依据。

    储备是按平均算的，风险真的发生时，不够付全部的钱。两样都要有，但是同一条风险不要收两次钱：假设里写明由客户付的，就从储备里拿掉。

??? note "容易出什么错"
    | 你看到的 | 怎么做 |
    |---|---|
    | 「全部砍 5%」 | 问砍的是哪一块，靠什么便宜下来 |
    | 每个负责人都偷偷加一点余量 | 请对方报实数。风险放进储备，大家都看得到 |
    | 开会时有人说「这是战略客户」 | 要书面的：谁批的、上限多少、哪天再看 |

## 来自经验，不是规则

- **价格要让两边都做得下去。** 每个月都亏，做到后面就没有人做了，客户也拿不到货。
- **第一个项目可以少赚一点，换来信任。** 这由领导来选，而且要有上限。

这是经验，我们没有找到量过它的研究。

## 自测

1. NPI 时多出一个工站，之前谁都没想到。用应急储备还是管理储备？
2. 商务说：「这单会亏，但对方是战略客户。」你要什么？
3. 有人要把竞争对手的报价单给你。怎么办？

??? note "答案"
    1. 管理储备，去找领导。先查一下：有没有哪条写下来的假设，能让商务去和客户谈。
    2. 领导的书面批准，写明理由，金额和时间的上限，还有哪天再看一次。
    3. 不收，也不用。告诉经理或法务。

??? note "哪些有出处，哪些是本手册的建议"
    - 有出处的：价格由哪几部分组成；两种储备，一般由谁管；两份合同怎么写调价；报价发出去之前先做盈利分析和批准；什么算不正当行为。
    - 本手册的建议：每一块谁负责、一页纸拍一次板、打算亏就要有上限、交接清单。这种交接，我们没有查到统一的名称或清单。
    - 这一页只是参考，帮你自己判断，不是法律意见，各国法律也不同。AI 核对过，还没有在职 PM 看过。

## 下一步

拿出手上项目的报价，在每一块旁边写一个人名。

- 先把缺口找出来：[读懂 RFQ](read-rfq.md)
- 做了一阵，客户要降价：[讲清现状，请领导拍板](price-down-brief.md)
- 弄清自己能定什么：[PM 能定什么](../../core/reference/decision-rights.md)

[^blocks]: Chintan Sutaria，[Taking the process approach to RFQs in electronics contract manufacturing](https://iconnect007.com/article/102596/taking-the-process-approach-to-rfqs-in-electronics-contract-manufacturing/102599/smt)，I-Connect007，2017-02。
[^reserve]: N. K. Shrivastava，[A model to develop and use risk contingency reserve](https://www.pmi.org/learning/library/model-risk-contingency-reserve-9310)，PMI Global Congress，2014-10。
[^faro]: [FARO Technologies 和 Sanmina 的代工合同](https://contracts.justia.com/companies/faro-technologies-inc-507/contract/205185/)，2021-07，第 2.1 节。这是一份合同，不是通用规则。
[^flex]: Flex，[Manufacturing Services Agreement 范本](https://flex.com/downloads/corporate-manufacturing-services-agreement-msa)，2022 年，第 3.4 节。这是一份范本，不是通用规则。
[^wipo]: 世界知识产权组织，[商业秘密常见问题](https://www.wipo.int/en/web/trade-secrets/tradesecrets_faqs)，2026-12 查看。
[^apqc]: APQC 流程分类框架，跨行业 8.0 版，3.5.3.10 到 3.5.3.13，见 [APQC 的这一页](https://www.apqc.org/resources/benchmarking/open-standards-benchmarking/measures/business-entity-revenue-generated-b2b)。
