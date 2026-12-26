# 从签收到回款：三张单子要对得上

**结果**：订单、收货记录、发票说的是同一件事，客户到期就能付款。

**三张单子对得上，客户才付款**：采购订单（Purchase order，PO）、[收货记录](../../core/reference/glossary.md#goods_receipt)（Goods receipt）、[发票](../../core/reference/glossary.md#invoice)（Invoice）。这叫[三单匹配](../../core/reference/glossary.md#three_way_match)（Three-way match）：发票上的价格和采购订单对，发票上的数量和收货记录对[^match]。

<div class="figure" data-figure="three-papers" markdown="1">

蓝线连着的要一样：发票上的价格和采购订单对，数量和收货记录对。

</div>

图里没写全的，看这张表：

| 看什么 | 采购订单 | 收货记录 | 发票 |
|---|---|---|---|
| 谁开的 | 客户的采购 | 客户的仓库 | 你们的财务 |
| 编号 | 客户的订单号，还有行号 | 同一个编号 | 同一个编号 |
| 价格 | 说好的价格 | 通常不写 | 和订单一样 |

## 从卸车到收钱

| 到哪了 | 发生什么 | 你核对什么 |
|---|---|---|
| 1 [签收单](../../core/reference/glossary.md#proof_of_delivery)（Proof of delivery，POD） | 收货的人签字。完整的签收单上有签名、日期和时间、货物内容、看得见的损坏[^pod] | 数量、姓名，有没有写破损或少货。当天要一份副本 |
| 2 收货记录 | 客户的仓库照着采购订单，把这批货录进自己的系统[^gr] | 订单行和数量，和签收单一样 |
| 3 发票 | 你们的财务开出。什么时候能开，看合同：出货时、收货后，还是验收后 | 订单号、料号、数量、价格，还有客户那边经手付款的人[^invoice] |
| 4 付款 | 客户的财务对三张单子，按说好的账期付 | 到期之前，财务手上已经有付款日期 |

**签了字，不等于系统里收了货。** 签收单是你手上的证据。收货记录是客户自己记的，拿去和发票对的是这一份。

**国内先对账，再开票。** 通常每月先和客户对账，数量和金额双方都确认了，再开增值税发票，客户按说好的月结天数付款。这是经验，没有公开出处。

发票开出以后又要冲减，比如开票有误、退货，或者销售折让（事后给客户减钱），要开红字发票[^red]，由财务办。

第一次出货之前，先问清客户怎么做。有的客户对批准过的供应商直接按发货通知付款，不用另开发票[^asn]。设备项目的付款可能要看验收，见[验收报告](../reference/templates/buyoff-report.md)。

## 对不上怎么办

哪张错了改哪张。收货记录错了，不要去改本来没错的发票。

| 什么对不上 | 先问 | 谁来改，怎么改 |
|---|---|---|
| 数量 | 签收单上写多少？ | 真的少了：物流补送，或者财务开[贷项通知单](../../core/reference/glossary.md#credit_note)（Credit note）冲减[^release]。点错了：你给出签收单，客户的仓库改收货记录 |
| 货有破损 | 哪几件？有没有照片？ | 当天告诉质量和物流，请客户先把这几件扣下，不要用。质量和客户一起判能不能用。不能用的，和客户说定是物流补送，还是财务开贷项通知单冲减。运输中坏的算谁的，看合同 |
| 价格 | 新价格有没有书面说定？ | 商务请客户更新订单，或者财务冲减差额[^release] |
| 订单号或行号 | 客户收货时挂在哪张订单上？ | 财务改发票，或者客户改收货记录 |
| 都对，还是被冻结 | 检验是不是还没有结论？有的系统要等结论出来才放行发票[^quality] | 质量去拿结论，你在[问题清单（MIL）](../../core/how-to/run-mil.md)上盯着 |

## 到期了还没收到

**通常由财务和商务去催，有的公司 PM 也要管一部分。**

1. **先查自己这边。** 发票对不对，有没有送到该收的人手上？有问题，客户不一定会告诉你[^icaew]。
2. **只问一句**：「哪张单子对不上，谁能改，哪天改好？」
3. **带上只有项目才有的东西**：签收单、最新的订单，还有卡住付款的那个质量问题到哪一步了。

没人回？发一封[催办邮件](../../english/follow-up-email.md)。

## 为什么日期要紧：现金流

[现金流](../../core/reference/glossary.md#cash_flow)（Cash flow）说的是公司进来多少钱、出去多少钱，还有哪天进、哪天出。钱往往先出去、后进来，所以客户还没付款，公司手上就要有钱发工资、付给供应商[^cash]。账面上赚钱的公司，也可能因为到期的账付不出来而关门[^acca]。

## 谁能定什么

| 你自己定 | 你提建议 | 别人定 |
|---|---|---|
| 先跟哪一处对不上的、问谁、什么时候升级 | 补送、冲减 | 财务：发票和贷项通知单。**停止出货、改付款条件由领导定，PM 不能定** |

合同里可能写了：客户逾期不付，供应商书面通知后可以停工或推迟出货[^contract]。领导没有定之前，照说好的交付计划走。

## 来自经验，不是规则

**钱和订单都要一直转得动，对两边都是这样。** 发票一直没人付，供应商的现金流就断了，买不了下一批料，客户的下一次交货也会停。这是经验，没有数据量过它。

??? note "例子"
    人名和数字都是虚构的。

    订单是 500 个支架，每个 48.00 美元，20 个一箱，一共 25 箱，24,000 美元。客户的仓库签收了 24 箱，写着「少 1 箱」。财务已经按 500 个开了发票。

    | 单子 | 数量 | 金额 |
    |---|---|---|
    | 采购订单 | 500 | 24,000 美元 |
    | 收货记录 | 480 | 23,040 美元（480 × 48.00） |
    | 发票 | 500 | 24,000 美元 |

    发票多了 20 个，也就是 960 美元。PM 当天就在签收单上看到了这句话。那一箱还在自家的出货码头上。

    客户要这些货，物流就补送过去。客户再录一次收货：480 + 20 = 500，发票对上了。客户要是不要了，财务就开一张 960 美元的贷项通知单。

??? note "容易出什么错"
    | 你看到的 | 怎么做 |
    |---|---|
    | 「签收单在司机那里」 | 当天要一张照片或扫描件 |
    | 签收了，系统里没有收货记录 | 把签收单发给客户的仓库，问哪天录进去 |
    | 项目里有人说「那就不发货了」 | 先停在这里，把事实交给领导 |

## 自测

1. 发票写 500，收货记录写 480，签收单写的是 500。该请谁改哪一张？
2. 三张单子都对得上，发票还是被冻结。查什么？
3. 有一张发票逾期了，下一车货明天走。你能扣住不发吗？

??? note "答案"
    1. 多半是收货记录。把签收单发给客户的仓库，请对方核对。弄清楚之前，先不动发票。
    2. 查是不是还有检验没出结论，或者还有质量问题没关。问清谁来定、哪天定。
    3. 不能，这由领导定。把发票、没付的原因、扣住这一车对两边各有什么影响，一起交给领导。

??? note "哪些有出处，哪些是本手册的建议"
    - 有出处的：带脚注的句子。软件说明写的都是某一家的系统，你客户的系统可能不一样。
    - 本手册的建议：每一步核对什么、谁来改、那一句问话、带什么去。
    - 经验：国内先对账再开票的做法，还有「来自经验」那一段。
    - 这一页只是参考，帮你自己判断，不是法律或会计意见。AI 核对过，还没有在职 PM 看过。

## 下一步

拿最近送的一批货，把三张单子上的订单号、料号、价格、数量对一遍。整条路怎么走，见[从客户预测到钱到账](forecast-to-payment.md)。

[^match]: 微软，[Accounts payable invoice matching overview](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching)，Dynamics 365 Finance。它把收货记录叫 product receipt。
[^pod]: DP World，[Proof of delivery (POD)](https://www.dpworld.com/en/glossary/proof-of-delivery-pod)。
[^gr]: SAP Learning，[Processing a goods receipt for a purchase order](https://learning.sap.com/courses/executing-basic-erp-processes-with-sap-s-4hana/processing-a-goods-receipt-for-a-purchase-order)。
[^invoice]: 英国 Small Business Commissioner，[Getting invoices right](https://www.smallbusinesscommissioner.gov.uk/help-and-guidance/all-advice/getting-invoices-right/)：写上订单号，弄清谁经手付款。核对料号和数量是本手册加的。
[^red]: 国家税务总局江苏省税务局，[关于《国家税务总局关于推广应用全面数字化电子发票的公告》的解读](https://jiangsu.chinatax.gov.cn/art/2024/11/12/art_23638_1438.html)，2024-11-12。写到的情形是开票有误、销货退回、服务中止、销售折让。
[^asn]: 一个例子：Adient，[Global Supplier Standards Manual, Supply Chain Management](https://www.adient.com/wp-content/uploads/2023/04/Adient-Global-Supplier-Standards-Manual-Supply-Chain-Management.pdf)，2023。批准过的供应商，发货通知（Advance ship notice，ASN）就当发票用。
[^release]: SAP Learning，[Releasing blocked invoices](https://learning.sap.com/courses/invoice-verification-in-sap-s-4hana/releasing-blocked-invoices-1)：数量或价格对不上被冻结，怎样才放行。
[^quality]: SAP Learning，[Exploring additional reasons for blocking](https://learning.sap.com/courses/exploring-foundations-of-logistics-invoice-verification-in-sap-s-4hana-cloud-private-edition/exploring-additional-reasons-for-blocking)。
[^icaew]: ICAEW（英格兰及威尔士特许会计师协会），[Chasing debtors](https://icaew.com/technical/corporate-finance/business-finance-guide/More-information/Managing-your-cashflow/Chasing-debtors)，Business Finance Guide。
[^cash]: nibusinessinfo.co.uk，[Importance of cashflow management](https://www.nibusinessinfo.co.uk/content/importance-cashflow-management)。
[^acca]: ACCA（特许公认会计师公会），[Working capital management](https://www.accaglobal.com/uk/en/student/exam-support-resources/fundamentals-exams-study-resources/f9/technical-articles/wcm.html)，技术文章。
[^contract]: 一个例子：Flex，[Manufacturing Services Agreement 空白范本](https://flex.com/downloads/corporate-manufacturing-services-agreement-msa)，第 3.6(b) 条。你们的合同可能写得不一样。
