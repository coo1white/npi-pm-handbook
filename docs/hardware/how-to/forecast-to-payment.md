# 交付与回款：从客户预测到钱到账

**结果**：每一张没做完的订单，你都说得出它到了哪个环节、在谁手上、接下来可能被什么卡住。

**钱到账，这一单才算交完。** 从预测到收款，一共七个环节。

<div class="figure" data-figure="payment-loop" markdown="1">

走完七个环节才算交完。蓝线：这笔钱拿去买下一批料，所以一个环节停了，别的也受影响。

</div>

## 七个环节一张表

| 环节 | 收到什么 | 交出什么 | 通常谁做 | 最早的苗头 | 打开哪一页 |
|---|---|---|---|---|---|
| 1 [预测](../../core/reference/glossary.md#forecast)（Forecast） | 客户预计要的数量 | 按周或按月的需求计划 | 客户的计划或采购给，你们的计划接 | 你已经开始买料，数量又变了 | [提前备料](plan-materials.md) |
| 2 备料（Materials） | 需求计划、物料清单（BOM）、库存 | 这次生产要的料全部到齐 | 采购和物控 | 有一种料比开工日晚到 | [提前备料](plan-materials.md) |
| 3 生产（Build） | 料、产线、人 | 质量放行的[成品](../../core/reference/glossary.md#finished_goods) | 计划、生产、质量 | 产量落后计划，或者有货被扣住 | [排产：做得完吗](plan-production.md)、[处理现场异常](handle-line-abnormality.md) |
| 4 送货（Ship） | 成品、答应客户的日期 | 装上车的货，单据齐全 | 仓库和物流 | 车没订，或者卸货时间没约 | [交付计划](delivery-plan.md) |
| 5 收货（Receipt） | 到了客户收货码头的货 | [签收单](../../core/reference/glossary.md#proof_of_delivery)，和客户系统里的[收货记录](../../core/reference/glossary.md#goods_receipt) | 客户的仓库。你们这边由客服、商务或 PM 核对 | 签收了，系统里却查不到 | [从签收到回款](receipt-to-payment.md) |
| 6 开票（Invoice） | 订单。哪天能开，看合同：出货时、收货后，还是验收后 | 和订单、收货记录都对得上的[发票](../../core/reference/glossary.md#invoice) | 你们的财务 | 客户系统显示对不上 | [从签收到回款](receipt-to-payment.md) |
| 7 收款（Payment） | 对得上的发票和到期日 | 到账的钱 | 客户的财务付，你们的财务和商务跟 | 快到期了，没人说得出哪天付 | [从签收到回款](receipt-to-payment.md) |

**每一步归谁，各家公司不同。** 给每个环节写上一个人名。哪个环节写不出名字，就先从哪个环节查起。

同一步，两个部门的叫法可能不一样。非营利机构 APQC 公布了一套正式名称，例如「制定物料计划」（Create materials plan）、「出货运输」（Operate outbound transportation）、「给客户开票」（Invoice customer）、「处理[应收账款](../../core/reference/glossary.md#accounts_receivable)」（Process accounts receivable）[^apqc]。中文是本手册译的。

## 怎么用：每周过一次

1. **列出所有没做完的订单**，写上在第几个环节、一个人名、下一个日期。
2. **从第 7 个环节往回看到第 1 个。** 货一走，这一单就容易被忘掉。
3. **每个环节只问一句**：「下一个日期之前，有什么会让它停下来？」
4. **打开那个环节的页。** 负责人不归你管，事情又推不动，见[让不归你管的人按时做完](../../core/how-to/get-others-to-deliver.md)。

## 谁能定什么

| 你自己定 | 你提建议 | 别人定 |
|---|---|---|
| 先看哪一单、问谁、什么时候升级 | 提前买料、加急运输、先送一部分 | 要花钱的、要改承诺的，由领导定，或者由商务和客户谈定 |

权限各家不同，见[PM 能定什么](../../core/reference/decision-rights.md)。

??? note "例子"
    人名、订单和日期都是虚构的。今天是周一早上。

    | 订单 | 在哪个环节 | 在谁手上，下一个日期 | 什么会让它停下来 | PM 做什么 |
    |---|---|---|---|---|
    | A，500 件 | 7 收款 | 财务 Lin，周五 | 客户还没说哪天付 | 请 Lin 今天给客户打电话 |
    | B，800 件 | 5 收货 | 客服 Omar，今天 | 上周四就签收了，客户系统里还没有 | 把签收单发给 Omar，请 Omar 转给客户的仓库 |
    | C，800 件 | 2 备料 | 采购 Mei，周三 | 有一种连接器比开工晚到两天 | 问计划能不能先做别的订单 |

    订单 B 看上去做完了，因为货已经到了。可是系统里没有收货记录，发票就对不上。

??? note "容易出什么错"
    | 你看到的 | 怎么做 |
    |---|---|
    | 车一开走，就没人再看这一单 | 财务说钱到账了，才从清单上划掉 |
    | 某个环节的负责人写的是部门 | 要一个人名 |
    | 每个月都停在同一个环节 | 去解决那个环节的原因，记进[问题清单（MIL）](../../core/how-to/run-mil.md) |

## 自测

1. 客户昨天签收了货。这一单做完了吗？
2. 为什么有一条箭头从收款回到备料？
3. 生产跟得上计划，可是客户那边的卸货时间没约。哪个环节有麻烦，打开哪一页？

??? note "答案"
    1. 没有，它在第 5 个环节。客户系统里有了收货记录，发票才对得上，才会付款。发票哪天开，看合同。
    2. 这笔钱要拿去买下一批料。款收晚了，下一次交货也可能跟着晚。
    3. 第 4 个环节，送货。打开交付计划那一页。

??? note "哪些有出处，哪些是本手册的建议"
    - 有出处的：步骤的正式名称。
    - 本手册的建议：把七个环节画成一圈、最早的苗头、通常谁做、每周从第 7 个环节往回看。
    - 这一页只是参考，帮你自己判断。AI 核对过，还没有在职 PM 看过。

## 下一步

挑出拖得最久的一张订单，写下它在第几个环节、一个人名、一个日期。

- 因为我们的产品，客户停线了：[我们多快回应](line-down-response.md)
- 觉得这单生意哪里不对：[认出灰色地带，保护好自己](grey-areas.md)

[^apqc]: APQC，Process Classification Framework，跨行业版 7.4，2024-08，第 4.1.3、4.4.4、9.2.2、9.2.3 项。这是 APQC 制定的开放标准。我们读的是[红十字会与红新月会国际联合会网站上的 PDF 全文副本](https://solutions.ifrc.org/sites/default/files/2024-10/K014750_APQC%20Process%20Classification%20Framework%20(PCF)%20-%20Cross%20Industry%20-%20PDF%20Version%207.4.pdf)。APQC 自己的这一版页面在[这里](https://www.apqc.org/resource-library/resource-listing/apqc-process-classification-framework-pcf-cross-industry-pdf-12)。
