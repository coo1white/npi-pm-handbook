# 排交付计划

**结果**：每一次交货有一页纸，每一步写着最晚哪天做完、谁负责。答应的那一天还赶不赶得上，今天就知道。

**从客户的收货码头开始，一步一步往回数到今天。** 每退一步，减去这一步要花的工作日。

<div class="figure" data-figure="delivery-count-back" markdown="1">

按号从 1 数到 6，灰字是每次要减去的时间。哪一步还没做完，最晚日期却已经过了，这个日期就做不到。

</div>

| 往回数 | 通常谁来做 |
|---|---|
| 1 到客户码头 | PM 或商务谈定日期和地点，物流约卸货时间 |
| 2 发车 | 物流 |
| 3 包装好，[成品](../../core/reference/glossary.md#finished_goods)（Finished goods）入库 | 仓库 |
| 4 做完、已放行 | 生产做完（[做得完吗](plan-production.md)），再由[质量放行](../reference/quality-decisions.md) |
| 5 [物料齐套](../../core/reference/glossary.md#clear_to_build)（Clear to build，CTB） | 物控 |
| 6 收到采购订单（Purchase order，PO），或者书面的样品要求 | 商务或 PM |

**哪一步还没做完，最晚日期却已经过了，这个日期就做不到。** 现在就说，带上几个办法。浮动时间和缓冲怎么算，见[排项目进度计划](../../core/how-to/build-schedule.md)。

## 1 和客户说定日期，还有收货的规矩

「18 号交货」可能有两种意思。有一家客户的手册写明：贸易术语是 FCA，看发货日；是 DAP 或 DDP，看到货日[^keen]。另一家要日期和数量都对上才算准时，晚一天不行，早一天也不行[^astemo]。[准时足量](../../core/reference/glossary.md#on_time_in_full)（On time in full，OTIF）没有统一的定义[^otif]，所以要问客户怎么算。

第一次出货之前，这几样要拿到书面的：

- 按哪个日期算，送到哪个地址
- 卸货时间怎么约，要提前多久
- 标签、包装和单据的要求
- 一批货能不能分开送

## 2 约卸货时间

客户的码头有自己的日历：哪天上班，哪天放假，哪几个班收货[^ibm]。有一处收货点每 30 分钟放一个时段，最晚要在前一个工作日 13:00 前约好，没约的车可能被拒收[^magna]。

## 3 看齐不齐套

齐套检查，就是拿这批要用的料，和手上已有的料、供应商答应的到货日期对一遍。能做多少，通常由最缺的那种料决定[^ctb]。被质量扣住的料不要算进去。

收到订单时查一次，趁还来得及补救再查一次。有料要晚到，见[供应商说零件要晚到](../../english/supplier-delay.md)。

## 4 让每一处的数量都一样

点数可能分两次。有一处收货点，码头先确认件数（几托、几箱），型号和数量后来再按送货单核对[^magna]。所以[发货通知](../../core/reference/glossary.md#advance_ship_notice)（Advance ship notice，ASN）、装箱单、箱上的标签和实物，数量要一致。对不上，有一家客户会开差异报告，还要扣一笔钱[^adient]。

签收和后面的事在下一页：[从签收到回款](receipt-to-payment.md)。

## 先从样品开始，以后每次出货都一样

第一批样品就用这个办法往回数。有几处不同：

| 哪里不同 | NPI 阶段的样品 | 量产出货 |
|---|---|---|
| 从什么开始 | 书面要求：几件，哪一版，做什么用 | PO，或客户的交货计划 |
| 送给谁 | 常常是一位工程师。问清谁签收 | 收货码头，按约好的时间 |
| 离厂之前 | 标明是样品，附上版本和测试数据 | 合同要求的，先拿到[客户批准](compile-ppap.md)；还要质量放行 |

## 那天可能赶不上，怎么办

先问客户：那天最少要多少件？然后带着办法去谈：

- **[分批交货](../../core/reference/glossary.md#partial_shipment)（Partial shipment）**：放行了的先送，剩下的写明哪天到。要客户同意分开送。
- **加急运输**：换更快、更贵的运法，多付的钱叫加急运费（Premium freight）。有一份手册写明谁造成的谁付，要客户付，必须先有客户的书面同意[^keen]。**先批准，再订车。**
- **改日期**：见[我们这边要晚了，主动告诉客户](../../english/report-a-delay.md)。

## 谁能定什么

| 你自己定 | 你提建议 | 别人定 |
|---|---|---|
| 怎么往回数，先催谁，哪天查 | 分批交货，用加急运输，改日期 | 领导或商务和客户谈定：加急运费谁出，答应过的事要不要改。质量：放行。客户：同不同意分开送 |

??? note "例子"
    日期和数字都是虚构的。1,000 台，2027 年 3 月 18 日周四要到客户码头。产线每天做 250 台，周一到周五上班。

    | 往回数 | 要多久 | 最晚 |
    |---|---|---|
    | 到客户码头 | | 3 月 18 日周四 10:00 |
    | 发车 | 路上 2 天 | 3 月 15 日周一晚上 |
    | 包装好、已入库 | 1 天 | 3 月 15 日周一 |
    | 做完、已放行 | 做 4 天，检验 1 天 | 3 月 12 日周五 |
    | 物料齐套 | | 3 月 5 日周五下班前 |

    3 月 3 日，供应商说有 200 个外壳要到 3 月 11 日才来。12 日检验，15 日做，16 日放行，17 日包装，这 200 台要到 22 日周一才到码头。

    | 办法 | 3 月 18 日到多少 | 多花 |
    |---|---|---|
    | A 分两批：先送 800 台，22 日再送 200 台 | 800 台 | 多一趟车，300 美元 |
    | B 分两批，后 200 台用连夜的车 | 1,000 台，一点余量都没有 | 900 美元 |

    客户 18 日要用 600 台。PM 推荐 A。商务拿到客户的书面同意，物流约两个时段。

??? note "容易出什么错"
    | 你看到的 | 怎么做 |
    |---|---|
    | 「做完了」，但质量还没放行 | 当作没做完。问还缺什么 |
    | 车到了，客户那边没有约时段 | 订车的时候就把时段约好 |
    | 有人为了赶日期先订了空运 | 先停下，等有权批这笔钱的人同意 |

## 自测

1. 货要在周五 10:00 到码头。车晚上出发，路上走两个工作日，包装要一天。质量最晚哪天放行？
2. 缺 200 个零件，先问客户什么？
3. 是供应商晚了。你今天能直接订加急运输吗？

??? note "答案"
    1. 周一下班前。周二包装，当晚发车，周三、周四在路上。
    2. 那天最少要多少件。然后再谈分批、加急，还是改日期。
    3. 你有权批这笔钱才可以。没有，就写清多少钱、应该谁出，提建议，等批准了再订。

??? note "哪些有出处，哪些是本手册的建议"
    - 有出处的：按哪个日期算、约卸货时段的规矩、齐套的意思、数量怎么核对、加急运输谁付钱。每份手册只是一家公司的规矩，要去问你的客户。
    - 本手册的建议：六步、什么时候查、样品那张表、赶不上时的几个办法。
    - AI 核对过，还没有在职 PM 看过。

## 下一步

拿你的下一次交货，把到码头的日期写在最上面，往回数到今天。

- 前一个环节：[排产：做得完吗](plan-production.md)
- 看全程：[从客户预测到钱到账](forecast-to-payment.md)

[^keen]: Keenfinity，[Supplier Logistics Manual](https://www.keenfinity-group.com/media/pb/media/support_1/information_for_business_partners/keenfinity-logistics-supplier-manual.pdf)，2.1、5.1 和 6.3 节，2025-10。
[^astemo]: Astemo Americas，[Production Control, Issue 10](https://www.am.astemo.com/sites/default/files/2025-09/Section%2003%20-%20Production%20Control%20-%20Issue%2010.pdf)，2026-12 查看。
[^otif]: 麦肯锡，[Defining on-time, in-full in the consumer sector](https://www.mckinsey.com/capabilities/operations/our-insights/defining-on-time-in-full-in-the-consumer-sector)，2019-06。讲的是消费品行业。
[^ibm]: IBM，[Scheduling dock appointments](https://www.ibm.com/docs/en/SS73R8_9.4.0/com.ibm.help.wms.user.doc/c_SchedulingDockAppointments.html)，2026-12 查看。
[^magna]: Magna，[Supply Chain Guideline, ACTS](https://www.magna.com/docs/default-source/magna-steyr/telemotive/supply-chain-guideline-acts.pdf)，2021-08。
[^ctb]: SourceDay，[Clear to build](https://sourceday.com/blog/clear-to-build-and-your-supply-chain-what-you-need-to-know/)，2026-11 更新。这是软件商的文章。
[^adient]: Adient，[Global Supplier Standards Manual, Supply Chain Management](https://www.adient.com/wp-content/uploads/2023/04/Adient-Global-Supplier-Standards-Manual-Supply-Chain-Management.pdf)，附录和 4.8 节，2026-12 查看。
