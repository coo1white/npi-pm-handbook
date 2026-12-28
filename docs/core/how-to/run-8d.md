# 做一次 8D：从客诉到结案

**结果**：客户书面同意关闭；同样的不良，在你这里做不出来，做出来也出不去。

<div class="figure" data-figure="8d-path"></div>

8D（Eight Disciplines，八步问题解决法）是一套带团队解决问题的顺序：**先把不良挡住，再查原因，再改到不会再发生，最后和客户一起关掉。** 客户投诉以后要的「8D 报告」，就是把这几步做了什么、有什么证据，按编号写下来。

下面每一步都用同一个虚构的例子：盒盖装到盒身上，盖子会弹开。

??? note "例子：盒盖装上去会弹开"
    下面用一个虚构的例子从头走到尾，数字都是编的，「我方」也是虚构的供应商。

    我方给 A 客户做耳机仓的**盒盖组件**，每件里有 1 颗磁铁。A 客户把盒盖装到盒身上，靠两边磁铁相吸合住。磁铁装反，盖子就会弹开。这件事在我方看不出来，因为我方只做盒盖，不装盒身。批号是生产日期，L0903 就是 9 月 3 日做的；这条线每天一个班。

    **2026-09-07（周一）09:05**，A 客户发来邮件：批次 L0903 装了 300 件，8 件盖子合不住，请给 8D。这位客户的要求是 24 小时内交 D0–D3，10 个工作日内交 D4、D5。这个时限也是编的，真实的各家不同，见[什么时候开，多久交](#when)。

    每一步最后的英文，是交给客户的那一段，可以照着改。报告里常用短句、不写客套话，事实、数量、日期放前面。

??? note "先认得四个词：ERA、ICA、流出点、PCA"
    - **ERA**（Emergency Response Action，应急措施）：D0，马上保护客户，不让不良继续到客户手里。[^q1]
    - **ICA**（Interim Containment Action，临时围堵措施）：D3，永久对策落地并证实之前的临时措施。[^as]
    - **Escape point**（流出点）：D4，流程里最早一个本来该发现问题的地方。[^as]
    - **PCA**（Permanent Corrective Action，永久纠正措施，下面简称永久对策）：针对根因、把问题永久改掉的措施。[^as]

## D0：准备和应急

**接自客户**：一封投诉，8 件盖子合不住 → **交给 D1**：开 8D 的决定，一个负责人，已经停下的货

**手册建议**：

1. **先回客户**，一小时内。只说三件事：收到了，正在做什么，下次几点更新。不解释原因，也不说「应该是个别现象」。
2. **先挡住，不等开会**（ERA）：停止出货，请客户把手上那批放一边，通知在路上的那批到了先别用。
3. **定一个负责人**，对外只有这一个口。
4. **决定开不开 8D**，写一句理由。

??? note "公开资料怎么说"
    先看要不要应急措施，保护客户[^q1]；数清楚影响多少，停发可疑的货，在自己的系统里开一份 8D[^as]。不是每家都有 D0，VDA 和 BSH 从 D1 开始[^vda][^bsh]。

??? example "写进报告，D0: Preparation and emergency response actions"
    *Complaint received Sept 7, 09:05. Emergency response action (ERA): by 09:40, shipments were stopped, and the customer was asked to hold lot L0903 and to quarantine lot L0904 on arrival. An 8D was opened because the root cause was unknown and nonconforming parts had reached the customer.*

## D1：组队

**接自 D0**：开 8D 的决定，一个负责人 → **交给 D2**：一份名单，每人管一件具体的事

**手册建议**：

- Champion 找一个**能批停线、能批钱**的人。这个人不用每次开会。
- PM 适合当组长：管时间、管证据、对客户说话。**技术结论由懂的人下，不由 PM 猜。**
- 每人写一件具体的事。「配合」不算。
- 报告里除了角色，还要写名字，客户才知道该找谁。下面的名字都是编的。

| 角色 | 这次管什么 |
|---|---|
| PM（组长） | 时间表、和客户说话、报告 |
| 品质工程师 | D3 全检的方法和数字 |
| 工艺工程师 | D4 复现，更新 PFMEA（过程 FMEA） |
| 设备工程师 | D5、D6 改设备 |
| 当班线长 | 当天的记录：谁换的管、几点换的 |
| 工厂经理（Champion） | 批停线、批费用 |

??? note "公开资料怎么说"
    跨部门，有懂产品和工艺的人；定一个组长，再定一个 Champion，负责让事情做成、把路上的障碍清掉；至少一人受过 8D 训练[^as]。Vestas 要求 3 到 10 人[^vestas]。Champion 在 BSH 叫 Sponsor，是能保证资源的部门负责人[^bsh]。

??? example "写进报告，D1: Team"
    *Champion: Robin (plant manager). Team leader: Sam (project manager). Team members: Kim (quality engineer), Jo (process engineer), Max (equipment engineer), Ash (shift leader).*

## D2：描述问题

**接自 D1**：懂产品和工艺的人 → **交给 D3**：哪一批、什么不良、先有的数（8 / 300 件）

**手册建议**：写成谁看了都不会争的话。5W2H 里的「为什么」，问的是为什么算问题，不是问原因。

| 问 | 是 | 不是 |
|---|---|---|
| 什么 | 盖子弹开，拆开看磁铁方向反了 | 不是磁铁漏装，也不是磁力弱 |
| 哪一批 | L0903 | 之前的批次在客户那里逐件合盖，都合得住 |
| 哪几件 | 查完整批共 40 件，序列号 0293–0332，**连着的** | 前后的都正常 |
| 多少 | 装上后弹开：8 / 300 件。磁铁反了：40 / 2,000 件（2.0%） | 不是零零散散 |

「连着 40 件」是最有用的一条线索。磁铁一管正好 40 颗。把这 40 件分开看，用的是层别法。

<div class="figure" data-figure="8d-layer" markdown="1">

数据来自 D3 的全检，查完回来补进 D2。同样 40 件，分两次：先按批次，只有 L0903；再按序列号，全在连着的 40 件里，正好是一管的数量

</div>

所以 D4 先查：这 40 件是不是同一管磁铁，这一管在哪一步反的。

写的时候注意：

- **不要写原因**。「因为作业员装反，盖子弹开」把还没证明的事写成了事实。
- 第一版写手上有的数（8 / 300 件），全检完再更新，写明更新日期。

??? note "公开资料怎么说"
    用 5W2H 把问题写成能数的事实：谁、什么、哪里、何时、为什么、怎么、多少[^asq]。再做「是 / 不是」对比（IS / IS NOT）：只写事实，不找答案、不下结论[^vestas]。SAE 要求和客户一起核对这段描述[^as]。

??? note "层别法：通用的画法和用法"
    <div class="figure" data-figure="layer-plain" markdown="1">

    层别法，也叫分层（Stratification），通用的样子[^layer]

    - **什么时候用**：数据来自几台机、几个班、几家供应商
    - **收什么数据**：每个数据连同来源：哪台机、哪个班、哪一批
    - **怎么看**：分开以后，各组是不是明显不一样
    - **下一步**：去查不对的那一组有什么不同

    </div>

??? example "写进报告，D2: Problem description"
    *On Sept 7, the customer reported that the lid did not stay closed on 8 of the first 300 units assembled from lot L0903. After a 100% sort of the lot, 40 of 2,000 lids were nonconforming (2.0%). In all 40, the magnet polarity was reversed. The serial numbers are consecutive, from 0293 to 0332. Lots before L0903 are not affected.*

## D3：临时围堵

**接自 D2**：坏的是什么，在哪一批 → **交给 D2、D4**：四个地方的数量，40 件不良品和它们的序列号

**手册建议**：先定可疑范围，再证明查得出来，再写四个地方的数量。

**从哪里开始算可疑**：从上一次能证明是好的开始。我方从来没查过磁铁方向，自己的记录证明不了。能证明的是客户：L0902 和更早的批次，在客户那里每件都合过盖。所以 L0903 起全部可疑。

**全检之前，先证明这个检法查得出来**：用标准磁铁逐件试方向，先拿 8 件故意装反的试，8 件都查得出；再拿 8 件好的试，都没有误判。

| 地方 | 动作 | 数量 | 查出 | 完成 |
|---|---|---|---|---|
| 客户处，L0903 | 派 2 人去客户那里查 | 2,000 | 40（含客户先发现的 8 件） | 09-08 08:00 |
| 在途，L0904 | 到了先查，查完再用 | 2,000 | 0 | 09-08 08:00 |
| 我方仓库，L0905 | 隔离，全查 | 2,000 | 0 | 09-07 |
| 在制，L0907 | 停线，全查 | 300 | 0 | 09-07 |
| **合计** | — | **6,300** | **40** | — |

9 月 6 日是周日，没有生产，所以没有 L0906。

再写三件事：

- **不良品现在在哪**：多少件，锁在哪里，最后怎么处理。不写，客户就会来问。
- **干净点**（clean point）：从 L0908 起，出去的货每件都查过方向，外箱贴绿标。这是客户手册里会用到的词[^adient]。
- **什么时候撤**：写清楚，别自己定。各家不一样，见 D6。

**恢复之前**：全检证明查得出来，质量和生产都同意，才能开线。先把干净点告诉客户，再由有权放行的人同意，才能发货。谁能同意，见[谁说了算](../../hardware/reference/quality-decisions.md)。

??? note "公开资料怎么说"
    马上不让不良影响客户；要查围堵本身有没有效，恢复发货前按约定通知客户[^as]；所有可能受影响的产品都要算进去，措施要留记录[^bsh]。

??? example "写进报告，D3: Interim containment action (ICA)"
    *Interim containment action (ICA): 100% magnet polarity check of all suspect lids. The check was verified on 8 known bad and 8 known good lids.*

    *Quantity checked: 6,300 (2,000 at the customer's site, 2,000 in transit and checked on arrival, 2,000 in our warehouse, 300 in process). Nonconforming: 40, all in lot L0903.*

    *Nonconforming parts: all 40 lids are marked, counted and locked in a red bin at the customer's site. They will be returned to us for analysis and then scrapped. None will be reworked or used.*

    *Clean point: lot L0908. From this lot on, 100% of lids are checked before shipment and each carton has a green label. The ICA stays in place until the customer approves its removal in writing.*

## D4：找根因

**接自 D2、D3**：「连着 40 件」这条线索，40 件不良品 → **交给 D5**：发生、流出各一条有证据的原因，加一个还没完全排除的可能

**手册建议**：先用鱼骨图把可能的原因列全，再对有证据的往下问。两条都用 5 Whys 往下问，每一层都要有证据；ASQ 的 8D 也要求原因经过核实或证明[^asq]。

怎么看这张图：鱼头是问题，六根大骨是六类原因，小骨是具体原因。每条原因有一个号，对应下面的表；号下面那个词，是查到现在的结论。

<div class="figure" data-figure="8d-fishbone" markdown="1">

例子：磁铁方向为什么会反。「为什么没拦住」另外问，见图 3

</div>

「环」没有记录，空着不等于没问题：正式报告里要写查过的结论，没查就写谁、哪天查。

| 号 | 可能的原因 | 怎么查的 | 结论 |
|---|---|---|---|
| <b class="no">1</b> | 换料时整管插反了 | 设备记录：0293 和 0333 前各换过一次管。复现：反插一管，40 件全反 | 最可能 |
| <b class="no">2</b> | 料管正反都插得进 | 现场实物：两头一样，只靠一张贴纸分 | 已确认 |
| <b class="no">3</b> | 供应商灌管时装反 | 灌管记录是 OK；同批剩下的料管逐管测，都和贴纸一致 | 可能性很小，不能完全排除 |
| <b class="no">4</b> | 做 PFMEA 时没想到会插反 | 这一站的 PFMEA 里没有这条 | 已确认。管理原因，不直接造成不良 |
| <b class="no">5</b> | 检查方法误判 | 客户那 8 件真的弹开，拆开看磁铁都是反的；这个检法试 8 件坏的、8 件好的，也都没判错 | 已排除 |

<b class="no">1</b> 不能停在这里，「作业员插反了」不算根因。为什么插得反？因为 <b class="no">2</b>。为什么没有事先防住？因为 <b class="no">4</b>。有证据的用 5 Whys 接着往下问：

<div class="figure" data-figure="8d-five-whys" markdown="1">

两条链，号和图 2 一样。每个框先写原因，再写证据；紧挨着的是管这一层的对策。图 2 的 3 没有完全排除，由 D5 对策 2 拦住

</div>

- **流出点**在这个例子里，是那个只看「有没有」的传感器。D5 要补的就是它。
- **停在「作业员插反了」不算根因**。继续问：为什么插得反？方法见[根因思维](../explanation/root-cause-thinking.md)。
- 例子里两条链的最后一层，就是 BSH 说的管理原因、Vestas 说的质量体系原因。

**根因一查明，马上问：别处有没有同样的原因？** 别的工站、别的产品、别的批次都查。有，就当天把 D3 的围堵扩大过去，不等 D7。

例子：另外 2 个工站用同样的料管，做的是 A 客户的别的零件，不在 D3 的 6,300 件里。根因查明当天，这两站的货也按 D3 的四个地方扣住，逐件试磁铁方向，查出 0 件。之后两站另开一道全检，每件查过才出货。两站都换好料管（D7，9 月 22 日），客户也书面同意了，才撤。

??? note "公开资料怎么说"
    原因要查两条，为什么会发生，为什么当时没发现[^asq][^bsh]；SAE 把它们叫 generation point 和 escape point[^as]。原因要证实，不能靠猜[^asq]：让问题能出现、又能消失，才算根因[^vestas]。

    还有的客户再往下分：BSH 要求每一条都写技术原因和管理原因[^bsh]；Vestas 要求第三条，质量体系为什么没管住[^vestas]。

??? note "鱼骨图和 5 Whys：通用的画法和用法"
    <div class="figure" data-figure="fishbone-plain" markdown="1">

    [鱼骨图](../reference/glossary.md#fishbone_diagram)（Cause-and-effect diagram，也叫 Fishbone、Ishikawa diagram），通用的样子[^fish]

    - **什么时候用**：要把可能的原因列全
    - **收什么数据**：现场的人说出的可能原因，写到对应的骨头上
    - **怎么看**：哪些有证据，哪些只是猜
    - **下一步**：逐条用数据查，再问 5 Whys

    </div>

    <div class="figure" data-figure="five-whys-plain" markdown="1">

    [5 Whys](../reference/glossary.md#five_whys)（Five whys），通用的样子[^five]

    - **什么时候用**：一条原因已经有证据，要往深处问
    - **收什么数据**：每一层的证据：记录、实物、复现
    - **怎么看**：从上往下，每一层都答得出「你怎么知道」；从下往上用「所以」读，也要读得通
    - **下一步**：在能用制度管住的那一层定对策，不必凑满五层

    </div>

??? note "用表格看这两条链"
    | 层 | 为什么会发生（发生原因） | 证据 |
    |---|---|---|
    | 1 | 磁铁方向反了 | 40 件逐件测过 |
    | 2 | 换料时，整管磁铁插反了 | 设备记录：0293 和 0333 前各换过一次管。正好一管 |
    | 3 | 料管两头一样，正反都插得进，只靠一张贴纸分 | 现场实物 |
    | 4 | 做 PFMEA 时，没想到「整管插反」 | 这一站的 PFMEA 里没有这条 |

    | 层 | 为什么没拦住（流出原因） | 证据 |
    |---|---|---|
    | 1 | 两道检查都不查磁铁方向：这一站的传感器只看磁铁**有没有**、高度对不对；终检靠眼睛，磁铁方向看不出来 | 40 件的记录都是 OK；终检标准 |
    | 2 | 控制计划（写明每一站查什么、怎么查）里没有「磁铁方向」，虽然图纸上写了 | 图纸和控制计划对照 |
    | 3 | 定控制计划时，没有拿图纸要求逐条对一遍 | 评审记录里没有这一步 |

??? note "复现，查别的可能"
    **复现**：正插一管，40 件全好；反插一管，40 件全反；再正插，40 件全好。能让它出现、又能让它消失，说明这个原因**会**造成这种不良。

    **查别的可能**：料管来的时候就装反了，也会连着错 40 件。所以找了两样证据：供应商灌这一管时测过方向，记录是 OK；同一批剩下的料管逐管测了，方向都和贴纸一致。供应商装反的可能很小，但不能完全排除，因为那一管磁铁已经用掉了。所以 D5 还要有一个不管什么原因、反了都拦得住的对策。

??? example "写进报告，D4: Root cause analysis and escape point"
    *Root cause of occurrence: the magnet tube fits in both directions, and only a sticker shows the right one. This failure mode was not in the PFMEA. Most probable direct cause: a full tube of 40 magnets was loaded backwards at a tube change. It was reproduced by making the problem come and go: tube reversed, 40 of 40 lids nonconforming; tube correct, 0 of 40. A filling error at the supplier is unlikely: the supplier's polarity test record for this tube is OK, and all remaining tubes from the same magnet batch are correct. PCA 2 also detects this case.*

    *Root cause of non-detection (escape): the sensor at the magnet station checks presence and height, but not polarity. Polarity is specified on the drawing but was missing from the control plan, because the plan was never compared with the drawing line by line. Escape point: the presence sensor at the magnet station.*

    *Containment extended after the root cause was found: two other stations use the same type of tube for other parts supplied to you. The same day, their parts in all four places were held and checked 100% for magnet polarity: 0 nonconforming. These parts are not included in the 6,300 in D3. At both stations, a separate 100% check before shipment stays in place until the notched tubes are in use there (D7) and the customer approves its removal in writing.*

## D5：选对策，先试

**接自 D4**：发生、流出各一条有证据的原因 → **交给 D6**：两个试过有效的对策

**手册建议**：先列几个，再选。能防错的优先，靠人记的最后。

| 对策 | 管哪条 | 选不选 | 负责人 | 完成日期 |
|---|---|---|---|---|
| 料管和插座加缺口，反了插不进 | 发生 | 选。不靠人记 | 设备工程师 | 09-11 |
| 同一站加磁极传感器，反了就停机 | 流出 | 选。料管来的时候就装反了，也拦得住 | 设备工程师 | 09-11 |
| 贴纸加大，重新培训 | 发生 | 不选。还是靠人看 | — | — |

**改工艺之前先问客户**：有的客户要先批准，各家不同。例子里，客户 9 月 10 日书面同意，11 日才装。Adient 的每一次工艺变更都要提前通知，拿到书面批准[^adient]；3M 改工装、改设备，也要先拿到书面批准[^m3]。

**上线前先试**：

- 缺口：3 个人各反着插 10 次，30 次都插不进；正着插 30 次都顺。
- 传感器：299 件故意装反的，299 件都判不合格；500 件好的，误判 1 件（0.2%）。
- 299 件漏 0 件，能说的是 95% 置信度下漏掉的不超过 1%，不是「不会漏」，见[零失效表](../../hardware/reference/metrics.md#escape-zero)。所以两个对策都要，不能只靠传感器。

??? note "公开资料怎么说"
    发生和流出两边的根因都要有永久对策；上线前要证实它有效，而且不会带来新问题[^as][^bsh]。

??? example "写进报告，D5: Permanent corrective action (PCA)"
    *PCA 1 (occurrence): error-proof the magnet tube and holder with a notch, so that the tube fits in one direction only.*

    *PCA 2 (non-detection): add a polarity sensor at the magnet station. It checks 100% of lids and stops the machine if the polarity is wrong.*

    *Verification before implementation: 30 of 30 attempts to load a reversed tube failed. The sensor rejected 299 of 299 lids with reversed magnets, so with 95% confidence its miss rate is no more than 1%. False rejects: 1 of 500 good lids. The customer approved the process change in writing on Sept 10.*

## D6：落地，再证明

**接自 D5**：两个试过有效的对策 → **交给 D7**：达到约定证据的对策

**围堵什么时候撤，各家规定不一样，有一家的文件里前后还对不上**，一定要问客户。

**手册建议**：围堵开着时，要能分清不良是被谁拦下的。例子里的客户要求书面同意才撤，所以全检和新对策同时开着，两边查出的数分开记。

**例子**：9 月 11 日两个对策装好。先在量产的机台上重做一遍插管试验：反着插 30 次，都插不进。再放一件装反的样件，机器停。9 月 14–18 日连续跑 5 天：10,000 件，换了 250 次管。传感器停机 19 次，停下的 19 件用标准磁铁复查，方向都对，是误判，和 D5 试出的 0.2% 差不多。后面的临时全检，磁铁方向 0 件不良。

**先别急着写「已解决」。** 问一句：什么都不改，会不会也是 0？这个例子里有约 20% 的可能。所以**在开始跑之前**和客户书面谈定用什么证据关。这个例子谈定的是三样：

1. 量产机台上反着插 30 次，都插不进。
2. 299 件装反的，传感器一件不漏。
3. 连续 5 天量产（跑多久由客户定），临时全检 0 件不良。前两样说明料管反着插不进，装反的磁铁传感器漏掉的不超过 1%（95% 置信度）；这一样只说明改完没有带来新问题。

一般的不良要跑多少片，见[写一份 FACA 报告](write-faca.md)的「验证要跑多少片」。

??? note "公开资料怎么说"
    对策落地以后，要在正常生产里证明有效，Vestas 写的是要看很长一段时间[^vestas]，并更新 PFMEA、控制计划这类文件[^as]。

    围堵什么时候撤，各家的规定：

    | 谁 | 规定 |
    |---|---|
    | BSH[^bsh] | 证明有效，并且和客户谈好以后才撤 |
    | 3M[^m3] | 一直开着，直到 3M 看过并批准纠正措施 |
    | SAE AS13000A[^as] | 再也查不出不合格品时撤 |
    | Vestas[^vestas] | 自己的写法前后不一样：D3 写验证有效后撤，D6 讲验证的那一节写验证**之前**先撤 |

??? note "算一算：这 20% 怎么来的"
    这种错本来就少：可疑的 6,300 件约换了 158 次管，只错了 1 次。照这个机会，不改也有约 20% 的可能，250 次一次都不错。把 L0903 之前的好批次也算进去，可能性还要大。

    错是按「换一次管」发生的，所以样本要数换管次数，不数件数。照 [MIL 的 A 类要求](run-mil.md)，要证明降到十分之一，得换约 4,740 次管，短期跑不到。

??? example "写进报告，D6: Implement and validate the permanent corrective action"
    *PCA 1 and PCA 2 were implemented on Sept 11. On the production machine, 30 of 30 attempts to load a reversed tube failed, and the machine stopped when a lid with a reversed magnet was run.*

    *Validation: 10,000 lids and 250 tube changes from Sept 14 to 18, 0 nonconforming. False rejects: 19 (0.2%), all rechecked and conforming. Because this failure is rare, this run alone does not prove effectiveness. The evidence needed to close was agreed with the customer in writing before the run: 30 of 30 reversed loads blocked, 299 of 299 reversed lids rejected, and 5 production days with 0 nonconforming.*

## D7：防再发

**接自 D6**：达到约定证据的对策 → **交给 D8**：改好的文件，另外 2 个工站也换好了

**手册建议**：问三个「还有哪里」。

| 还有哪里 | 这次做了什么 | 负责人 | 完成日期 |
|---|---|---|---|
| 别的工站、别的线 | 另外 2 个用同样料管的工站，料管和插座也换成带缺口的 | 设备工程师 | 09-22 |
| 文件 | PFMEA 加「整管插反」；控制计划加「磁铁方向，逐件」；作业指导书（SOP）和点检表加一条：每班开线先放一件装反的样件，传感器必须停机 | 工艺工程师 | 09-18 |
| 下一个产品 | 新产品检查表加三问：**图纸上有没有哪个要求，要装到客户那里才看得出来？** 有，就要在我方找到查它的办法。控制计划有没有和图纸逐条对过？每种料、每根料管能不能装反？ | 品质工程师 | 09-22 |

每份文件都写旧版本号、新版本号和日期。第三行最值钱。只改这一站，下次换个零件还会再来一遍。

??? note "公开资料怎么说"
    改管理系统、流程和作业方法，防止这个问题和**同类问题**再发生[^asq]；把经验用到相近的产品、流程和工厂[^bsh]。文件更新放在 D6 还是 D7，各家不同：SAE 写在 D6[^as]，BSH 写在 D7[^bsh]。

??? example "写进报告，D7: Prevent recurrence"
    *Read-across: the notched tube and holder were also introduced at the two other stations that use the same type of tube (Sept 22).*

    *Documents updated, effective Sept 18: PFMEA (rev. C to D), control plan (rev. B to C), work instruction (rev. E to F), daily check sheet (rev. A to B).*

    *Systemic action: the new-product checklist (rev. B to C) now asks three questions: which drawing requirements can only be seen after assembly at the customer, and how they will be checked before shipment; whether the control plan has been compared with the drawing line by line; and whether any part or tube can be loaded the wrong way round (Sept 22).*

## D8：结案，感谢团队

**接自 D0 到 D7**：每一步的动作和证据 → **交给客户**：请客户书面确认关闭

**手册建议**：

1. 从 D0 到 D7 对一遍：每个动作做完没有，证据在不在附件里。
2. 请客户**书面**确认两件事：可以撤临时全检，可以关闭。没回复不等于同意。
3. 内部开 30 分钟：哪一步慢了，下次怎么快。写进[复盘](../reference/templates/retrospective.md)。
4. 点名说谁做了什么。感谢在内部说，不写进给客户的报告。

??? note "公开资料怎么说"
    正式关闭，留下记录和经验[^as]，并由组织正式感谢团队[^asq]。BSH 要客户和 Sponsor 都签字[^bsh]。

??? example "写进报告，D8: Closure and team celebration"
    *All corrective and preventive actions are complete. The 40 nonconforming lids were scrapped on Sept 18, and the scrap record is attached. The customer approved removal of the ICA in writing on Sept 21. On Sept 24, the customer approved in writing the removal of the separate check at the two other stations and the closure of this 8D.*

## 什么时候开，多久交 { #when }

**公开资料**：适合根因一时看不出来、或牵涉几个部门的问题，常用在客户投诉、召回、严重偏离质量标准[^asq]；安全或法规问题也用[^q1]。

**手册建议**：客户要求就开；同样的问题又回来了，也开。原因已经清楚、改一处就好的，记进问题清单（[MIL](run-mil.md)）跟到关闭就够。

编号和时限都看客户，公开文件里就差很多：

| 谁的要求 | 从哪一步编号 | 时限 |
|---|---|---|
| 汽车座椅厂 Adient[^adient] | — | 收到投诉单后 24 小时交 D1–D3，5 天交到 D5，24 天交完 |
| 汽车零件厂 Motherson 一个事业部[^motherson] | — | 24 小时内围堵，10 个工作日内交根因和对策 |
| 家电厂 BSH[^bsh] | D1 | D1–D3 2 天，D4 14 天，D5 60 天，D8 90 天（D8 可以商定） |
| 航空标准 SAE AS13000A[^as] | D0 | D0 2 天内，D5 不超过 30 天（另有约定的除外） |
| 德国汽车工业协会 VDA[^vda] | D1 | 公开的那份指南没有写天数 |

**手册建议**：收到投诉，当天就问三件事：用谁的模板，哪一步哪天交，谁有权关。到期没查清，照样按时交已知的部分，根因写「还在验证」和给结论的日期。

这一页给第一次做 8D 的人。报告里围堵、样本量、数据怎么写才站得住，见[写一份 FACA 报告](write-faca.md)；交上去被退回，见案例[8D 被退了两次](../../hardware/cases/8d-rejected-twice.md)。

## 怎么记顺序，哪些容易混

记顺序可以这样分（手册自己的说法）：**D0–D3 止血，D4–D6 治病，D7–D8 不再犯。**

最容易混的两对：

- **D3 和 D5**：D3 是临时的，例如加人全检，根因没找到也能做；D5 是永久的，针对根因。
- **D5 和 D6**：D5 是上线**前**试（verification），D6 是上线**后**在正常生产里证明（validation）。[^vestas]

??? note "每个 D 问一句话，和它的英文名"
    | 步骤 | 英文名 | 要回答的一句话 | 做完手里有什么 |
    |---|---|---|---|
    | D0：准备和应急 | Preparation and emergency response actions | 要不要开 8D？现在先挡住什么？ | 应急动作、一个负责人 |
    | D1：组队 | Team | 谁来解决，谁拍板？ | 名单，每人管什么 |
    | D2：描述问题 | Problem description | 到底什么坏了，坏了多少，在哪、不在哪？ | 一段没有猜测的事实 |
    | D3：临时围堵 | Interim containment action (ICA) | 客户怎么保证不再收到坏的？ | 四个地方的数量；从哪一批起保证是好的（干净点） |
    | D4：找根因 | Root cause analysis and escape point | 为什么会发生？为什么没拦住？ | 两条原因链，每一层有证据 |
    | D5：选对策，先试 | Permanent corrective action (PCA) | 改哪里？上线前怎么知道有用？ | 选定的对策、试过的数据 |
    | D6：落地，再证明 | Implement and validate the permanent corrective action | 真的改了吗？量产里有用吗？ | 上线日期、量产数据 |
    | D7：防再发 | Prevent recurrence | 别的线、下一个产品会不会一样？ | 改好的文件、别处的检查结果 |
    | D8：结案 | Closure and team celebration | 客户同意关了吗？学到什么？ | 客户的书面确认 |

    这九个英文名都有公开出处，各家写法不完全一样，见[几份公开文件怎么写](#names)。8D 没有各行业通用的唯一版本。**客户有自己的模板，就照客户模板上的名称写。**

??? note "流程图：在哪里判断，没过退回哪里"
    <div class="figure" data-figure="8d-flow" markdown="1">

    8D 流程图。菱形是要停下来判断的地方。浅蓝底的框和蓝线是临时围堵，和找根因同时走；两条路都走完，才能结案。退回的线是手册建议；什么时候能撤，各家规定不同，见 D6。MIL 是问题清单

    </div>

## 和客户说的话

这些是电话和邮件里说的，比报告口语。报告里的写法看上面每一步。

| 什么时候 | 英文 |
|---|---|
| 刚收到投诉 | *Thanks for letting us know. We've stopped shipments and we're checking our stock now. I'll update you by 11:00 today, your time.* |
| 问清要求 | *Which 8D form should we use, and when do you need each step?* |
| 根因还没找到 | *We don't have the root cause yet. We're testing two possible causes. You'll have the result by noon on Thursday, your time.* |
| 讲根因 | *There are two root causes: one for occurrence, why it happened, and one for the escape, why we didn't catch it.* |
| 先谈定怎么算有效 | *Before we run the test, can we agree on what result you need to close this?* |
| 请客户同意撤全检 | *The permanent corrective action is in place, and here's the validation data. Can we remove the containment? Please confirm in writing.* |
| 请客户关闭 | *All the actions are done. Is there anything else you need before we close this 8D?* |

读法：8D 读 *eight D*，D3 读 *D three*。

## 交之前自己查一遍

这张表是手册建议。

- [ ] D1 有名字，不只是角色。
- [ ] D2 里没有「因为」。
- [ ] D3 四个地方都有数字，没有的写 0；也写了不良品现在在哪。
- [ ] D4 有两条链：发生、流出，每一层都有证据；别处有没有同样的原因也查了，有就扩大了围堵。
- [ ] D5 的对策把「培训」「提醒」去掉，还剩东西。
- [ ] D6 答得出：什么都不改，这个结果有多大机会出现？
- [ ] D7 写了别的线、文件（带版本号）、下一个产品。
- [ ] 每个动作都有负责人和完成日期，临时全检写了什么时候撤。

## 自测

1. 客户刚投诉，原因还不知道。D3 能不能先做？为什么？
2. D5 和 D6 都要拿数据，差在哪里？
3. 「作业员把料管插反了」为什么不能当根因？往下再问哪一句？
4. 对策上线后跑了 5 天，0 不良。什么情况下这个结果证明不了什么？
5. 客户没回邮件，过了一周。能不能把 8D 写成 Closed？

??? note "答案"
    1. 能。D3 是临时的，根因没找到也能做；先保证客户不再收到坏的。
    2. D5 是上线前试，看对策能不能起作用；D6 是上线后在正常生产里证明真的有用。
    3. 换个人还会再插反，说明根因不在这个人。往下问：为什么插得反？因为料管两头一样，正反都插得进。
    4. 这种不良本来就少见的时候。先算：什么都不改，跑这么多，一次都不出现的机会有多大。机会不小，就要换一种证据：让它故意出错，看拦不拦得住。
    5. 不能。没回复不等于同意，要等客户书面确认。

## 每一步的英文名，各家怎么写 { #names }

??? note "四份公开文件的写法"
    | 步骤 | ASQ[^asq] | SAE AS13000A[^as] | VDA[^vda] | Quality-One[^q1] |
    |---|---|---|---|---|
    | D0 | Plan | Implement Immediate Containment and Prepare for 8D | — | Prepare and Plan for the 8D |
    | D1 | Establish a team | Form the Team | Team | Form a Team |
    | D2 | Define and describe the problem | Define the Problem | Problem description | Describe the Problem |
    | D3 | Develop and execute an interim containment plan | Develop Containment Actions | Immediate measure(s) | Interim Containment Action |
    | D4 | Determine, identify, and verify root causes | Identify and Verify Root Causes | Failure cause(s) | Root Cause Analysis (RCA) and Escape Point |
    | D5 | Choose and verify permanent corrections | Identify Corrective Action | Planned corrective measure(s) | Permanent Corrective Action (PCA) |
    | D6 | Implement and validate corrective actions | Implement Corrective Action | Implemented corrective measure(s) | Implement and Validate the Permanent Corrective Action |
    | D7 | Take preventive measures | Define and Plan Preventive Action | Prevent a repeat of the failure | Prevent Recurrence |
    | D8 | Congratulate your team | Recognize the Team | Acknowledge the team's success | Closure and Team Celebration |

    本页 D0 用的 *Preparation and emergency response actions*，来自[维基百科](https://en.wikipedia.org/wiki/Eight_disciplines_problem_solving)的 8D 词条；D1、D2 和 VDA 一致，D3 到 D8 和 Quality-One 一致。

**核对情况**：AI 对照公开资料核对过，8D 从业者还没审过。

??? note "这一页哪些有出处"
    - **「公开资料怎么说」**：每个 D 都有，折着，说法来自公开的标准、行业协会或客户的供应商手册，脚注写了是哪一份。写了公司名的，只是那一家的规定。
    - **「手册建议」下面的**：这本手册自己的做法，不是标准。
    - **例子、数字、英文段落**：都是编的，用来示范怎么写。

## 下一步

投诉刚到，先做 D0：回客户，停止出货。做完了，今天就写 D2：把能数的事实写下来，不写原因，发给客户核对。表格用 [FACA 报告模板](../reference/templates/faca.md)。

[^asq]: [ASQ：Eight Disciplines (8D)](https://asq.org/quality-resources/eight-disciplines-8d)，美国质量协会的公开说明。它说有的组织另加 D0。
[^as]: [SAE AS13000A，Problem Solving Requirements for Suppliers](https://webstore.ansi.org/preview-pages/sae/preview_as13000a.pdf)，航空标准，2014 年发布，2024-09 转为稳定状态。第 3 节是定义，第 8 节是 D0 到 D8 的要求。时限在 8.1 和 8.6 节，从发现问题那天算起；撤围堵的规定在 8.7 节。看的是公开预览页，不是买来的全文。
[^bsh]: [BSH：Overview 8D Problem Solving for Suppliers](https://media3.bsh-group.com/Documents/25319795_Overview_ProblemSolving_with_8D_EN-v1.pdf)，家电厂给供应商的说明。「2–14–60–90 天」写在供应商合同里，只管供应商造成的不良。
[^vda]: [VDA：Definition of Failure Cause Categories for 8D Reporting，V1.0](https://vda-qmc.de/wp-content/uploads/2023/01/VDA_Volume_8D__V1.0__EN__English.pdf)，2017 年 6 月第 1 版，免费公开。它讲的是 8D 报告里失效原因怎么分类，不是完整的 8D 方法。第 7 页列出 D1–D8。
[^vestas]: [Vestas：8D Problem Solving Instruction](https://vestas.com/content/dam/vestas-com/global/en/about/partnering/documents/8D%20supplier%20guideline.pdf.coredownload.inline.pdf)，风机厂给供应商的说明，文件编号里写的是 2024-12。
[^adient]: [Adient：Global Supplier Standards Manual, Quality](https://www.adient.com/wp-content/uploads/2022/06/Global-Supplier-Standards-Manual-Quality.pdf)（2022-06），时限在 4.11.3 节，clean point 在 4.10.1 节，变更要先批准在 4.2 节。原文写 3D、5D、8D，指交到第几步。
[^motherson]: [Motherson：Supplier Quality Manual (SMS-SQM-01)](https://suppliers.motherson.com/storage/supplier-expectations/metal-lighting-and-electronics/Supplier_Quality_Manual_(SMS-SQM-01).pdf)。
[^m3]: [3M：Automotive Supplier Quality Manual](https://multimedia.3m.com/mws/media/2544781O/3m-automotive-supplier-quality-manual.pdf)，链接打开是法文版，这份手册没有用 8D 这个词，管的是纠正措施。变更要先批准在 7.3.6 节。
[^q1]: [Quality-One：8D](https://quality-one.com/8d/)，咨询公司的说明，不是标准。
[^layer]: [ASQ：Stratification](https://asq.org/quality-resources/stratification)。画法和用法照它写。
[^fish]: [ASQ：Fishbone Diagram](https://asq.org/quality-resources/fishbone)。六类是 Manpower、Machinery、Materials、Methods、Measurement、Mother Nature（环境）。
[^five]: [ASQ：Five Whys](https://asq.org/quality-resources/five-whys)。它写明可以多于或少于五层。
