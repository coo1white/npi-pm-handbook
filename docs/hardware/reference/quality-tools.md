# 质量工具速查

汽车行业常用的几样质量核心工具（3C 客户也常引用），和现场分析问题最常用的几个工具。一张表记住它们各自回答什么问题。只想查判定线，看各节的表就够；三个「算例」是给第一次用的人看的，可以跳过。

## 质量核心工具（常说的「五大工具」） { #core-tools }

「五大工具」指 APQP、FMEA、MSA、SPC、PPAP。控制计划原来写在 APQP 手册里，2024 年起单独成册，AIAG 现在按六份列[^core]，所以下表有六行。

| 工具 | 回答的问题 | 一句话 |
|---|---|---|
| APQP（先期产品质量策划） | 从立项到量产后的改进，质量工作按什么顺序做？ | 整套框架，把下面几样串起来 |
| FMEA（失效模式与影响分析） | 哪里可能出错？多严重？怎么预防和探测？ | DFMEA 看设计，PFMEA 看过程（制程） |
| Control Plan（[控制计划](../../core/reference/glossary.md#control_plan)） | 要控的产品特性和过程特性怎么控、怎么测、多久测一次、失控怎么办？ | PFMEA 的落地。[特殊特性](../../core/reference/glossary.md#special_characteristic)单独标出来，重点控 |
| MSA（测量系统分析） | 量具测出来的数能不能信？ | 常用 GR&R |
| SPC（统计过程控制） | 过程稳不稳、能力够不够？ | 控制图 + 过程能力指数（Cpk / Ppk） |
| PPAP（生产件批准程序） | 怎么向客户证明量产过程准备好了？ | 按客户要的等级（Level 1–5）提交证据，每级交什么见[下面的表](#ppap-levels) |

三者联动：**PFMEA 识别风险 → Control Plan 规定控制方法 → SOP 写给作业员执行**。改了一个，另外两个都要查一遍，该改的一起改。

控制计划不是写一次就完。常见做法是跟着阶段更新：**样件 → 试生产 → 量产**（prototype → pre-launch → production），每一版的检查项和频率不同。量产初期，客户常要求加一段加严控制，叫[安全投产](../../core/reference/glossary.md#safe_launch)（Safe Launch）：多测、多检。开始之前就写明看哪些数据、跑多少天或多少件没问题可以退出，不然容易一直加严下去。[^cp]

### PPAP 各等级交什么 {#ppap-levels}

默认是 Level 3，客户另有要求按客户的。[^ppap]

| 等级 | 交给客户什么 |
|---|---|
| Level 1 | 只交 PSW（Part Submission Warrant，零件提交保证书）；外观件常要另附外观批准报告 |
| Level 2 | PSW、样件、部分支持资料 |
| Level 3 | PSW、样件、完整的支持资料 |
| Level 4 | PSW 和客户指定的其他资料 |
| Level 5 | 和 Level 3 一样全（PSW、样件、完整的支持资料），但都备在供应商的制造现场，由客户来审 |

**等级决定交给客户看多少，不是决定做多少。** 选了 Level 1，FMEA、控制计划、量测数据一般也要做完、留好，客户可能随时来要。具体留哪些，看客户的 PPAP 要求。

### 提交前发现能力没达标怎么交

常见做法是如实报，不是凑数[^ppap-sup]：

1. **提交之前就告诉客户**，别让客户自己从报告里翻出来。
2. **报实际的数**，附原始数据。有更正过的数，写明谁复核过；一更正就从不达标变成达标的，请客户书面确认。
3. **先围堵**：这个尺寸 100% 全检，或用防呆挡住，并写进临时的控制计划。
4. **给改善计划**：原因、动作、负责人、哪天重新取样再算。
5. **让客户定**：正式批准、限时限量的临时批准（有的客户不给），还是退回重交。客户没批之前，不按量产出货。安全和法规相关的尺寸没达标，不能带着放行。

## FMEA 怎么排优先级

- 每条失效模式打三个分：**S** 严重度、**O** 发生度、**D** 探测度。都是 1–10 分，**越高越差**。D 最容易打反：10 分是基本查不出来，1 分是几乎一定查得出来。
- 老做法用 RPN = S × O × D 排序。问题是三个数同等相乘，看不出轻重：8×6×2 和 4×4×6 都是 96，按下面的 AP 查表，前一条是**高**，后一条是**低**。
- AIAG-VDA FMEA（2019）改用 **AP（Action Priority，措施优先级）**：先看 S，再看 O 和 D，拿三个分直接查表，不相乘，结果分高、中、低三档。三档要做到什么程度[^ap]：
    - **高**：必须定改善措施，或写清现有控制为什么够用。
    - **中**：应该定改善措施，或写清现有控制为什么够用。「中」不是可以不管。
    - **低**：可以定，不强制。
    - 客户有自己的规定，按客户的。
- AP 不是「S 高就一律优先」：S=9、O=2、D=2 在 AP 表里是**低**，S=4、O=6、D=6 是**中**。O、D 都低，表示团队判断现有控制管得住；这个判断要有证据，见下一条。
- 本手册按 AP 排优先级。S 为 9–10（安全或法规）的条目，就算 AP 是低，也要确认 O、D 的打分有证据（现有控制真的有效），不能凭感觉打低分。
- 「S 为 9–10 不管 RPN 多少都优先」是旧版做法，有的客户还在用，按客户要求来。

## SPC 与过程能力

- 控制图先看**稳不稳**（有没有失控点、趋势），稳了再算**能力**（Cpk）。不稳定的过程算 Cpk 没有意义：先找特殊原因；这时客户要看现状，报 Ppk，不报 Cpk。[^dqs]
- **控制限不是规格限**。控制限由过程数据算出来，看过程有没有变；规格限来自图纸，看单件合不合格。均值图上的点是一组的平均，不能拿规格限去比。[^limits]
- 控制限通常是中心线 ± 3σ。这里的 σ 是图上那个统计量的，不是单件的：每组 5 件时，均值的 σ 约等于单件 σ ÷ √5。[^limits] 不要为了早点报警手工收窄，只能按新的稳定数据重算。
- **判异规则先定好，再看图**。各家点数不同：连续在中心线同一侧，有的 7 点报警，有的 8 点、9 点。规则加得越多，误报越多。和客户选定用哪几条，写进控制计划。[^rules]
- **离群点不能因为难看就删**。先查原因：实物还在就重量，再查量测记录、机台和物料。查实是量错或记错，才能更正，并写明改了哪个数、依据是什么；查不出原因，就当它是过程真实的波动，留在数据里。补量几件换掉它、重测几遍挑最好看的一份，都等于删数据。完整条件见[数据怎么交才算如实](../../core/how-to/write-faca.md#honest-data)。
- 常见要求（经验值）：Cpk ≥ 1.33，特殊特性 ≥ 1.67。1.67 用在哪里各家不同[^cap]，以客户写明的为准。见[指标速查](metrics.md)。

**同样叫 Cpk，新旧手册算法不同。** 组内变差只看同一组里几件之间的差别；总变差把所有件放在一起算，换批、换班带来的差别也在里面。

| 指数 | 旧版：AIAG 第 2 版（2005） | 新版：AIAG-VDA（2026）[^spc] |
|---|---|---|
| Cpk | 用组内变差（短期） | 用总变差，过程稳定才能用 |
| Ppk | 用总变差（长期） | 用总变差，过程不稳定或没验证过时用 |
| Cwk | 没有这个名字 | 用组内变差，就是旧版的 Cpk。只做内部分析，不对外报 |

- **本手册和题库里没注明的 Cpk，都按旧版（组内变差）**。什么时候换新版由客户决定，客户写明新版的，按新版。
- 新版那一列来自公开的征求意见稿，正式版的公开评介说法一致[^spc-qd]；正式版是付费文件，以客户手里的版本为准。
- 报告里不要只写「Cpk 1.45」，要写清**按哪一版、用哪种变差、多少件**。
- 用组内变差算的明显高、用总变差算的低 → 组间有漂移，去查批次、班次、换线。

### 算例：同一批数据，两个结论 { #cpk-example }

锁螺丝工站，扭力规格 0.60 ± 0.06 N·m（0.54–0.66）。每换一盒螺丝，连续抽 5 件（示例数据，不是 Falcon 线的）：

| 螺丝 | 5 件的扭力（N·m） | 平均 | 极差 |
|---|---|---|---|
| 第 1 盒 | 0.584、0.612、0.608、0.605、0.609 | 0.6036 | 0.028 |
| 第 2 盒 | 0.600、0.612、0.643、0.615、0.600 | 0.6140 | 0.043 |
| 第 3 盒 | 0.602、0.575、0.590、0.606、0.597 | 0.5940 | 0.031 |
| 第 4 盒 | 0.587、0.588、0.581、0.592、0.578 | 0.5852 | 0.014 |
| 第 5 盒 | 0.589、0.621、0.628、0.616、0.612 | 0.6132 | 0.039 |

1. 总平均 0.602，离上限更近：0.66 − 0.602 = 0.058。
2. 组内 σ = 平均极差 ÷ d₂ = 0.031 ÷ 2.326 = 0.0133（每组 5 件时 d₂ = 2.326）。指数 = 0.058 ÷ (3 × 0.0133) = **1.45**。
3. 总 σ = 25 件一起算标准差 = 0.0164。指数 = 0.058 ÷ (3 × 0.0164) = **1.18**。

要求 1.33 时，按旧版报 Cpk 1.45，过；按新版的算法是 1.18，不过。差距来自盒与盒之间：第 4 盒平均 0.585，第 2 盒 0.614。下一步先查螺丝批次，先不动电批。

注意，光看控制图不会报警：平均值的控制限是 0.602 ± 0.577 × 0.031，即 0.584–0.620，五组都在里面。

25 件只够演示算法。新版对初始过程研究的要求是至少 25 组、共 125 件。[^spc-qd]

## MSA

量具测出来的数能不能信，先看 GR&R：测量误差占多大。**报数时写明占的是谁**，同一把量具，算法不同，结果也不同。判定线是经验值，以客户要求为准[^grr]：

| 看什么 | 什么时候看 | 算法 | 可接受 | 不可接受 |
|---|---|---|---|---|
| 占公差（%Tolerance） | 判零件合不合格 | 6 × σ测量 ÷ 公差带宽 | < 10% | > 30% |
| 占总变差（%Study Variation） | 看过程波动：做 SPC、算 Cpk | σ测量 ÷ σ总 | < 10% | > 30% |
| 占方差（%Contribution） | 有的软件报这个 | 占总变差的平方 | < 1% | > 9% |
| 可区分类别数（ndc, Number of Distinct Categories） | 看量具能把产品分成几档 | 1.41 × σ零件 ÷ σ测量，去掉小数 | ≥ 5 | < 5 |

σ测量是量具和人带来的标准差，σ总还包括零件本身的差异。落在两条线中间的，看用途和成本。

- **占方差别当成占公差读**：占方差 9% 就是占总变差 30%，不是「小于 10%，合格」。
- **零件要覆盖量产的实际波动**：只挑好品、只拿一个班的，零件彼此太像，占总变差会偏大，ndc 会偏小，不一定是量具的错。测的顺序打乱，不让人看到上一次的结果。
- **自动设备没有「人」**：把「人」换成治具、穴位或机台，反复取放着测。只有一台、一个穴位的，只报重复性，并写明。
- 只给 OK / NG、没有读数的判定（如 AOI 的最终判定）做不了 GR&R，改做属性一致性分析，见[算例](worked-examples.md#aoi-agreement)。
- 量具不合格时，后面的 SPC 和 Cpk 都不能拿来下结论。先修量具，再谈过程。读数的随机误差会混进波动里，Cpk 通常算得**偏低**：过程居中、真实 Cpk 1.33，量具占公差 35%，测出来约 1.21。
- **GR&R 过了不等于量得准。** 它只看读数散不散，整体偏高或偏低查不出来，要靠校准。整体读偏时，Cpk 可能算低，也可能虚高。虚高最危险，不良会放出去。见[下面](#bias)。

### 算例：能判合格，不能做 SPC { #grr-example }

AOI 量胶线宽度，规格 0.30 ± 0.05 mm，公差带宽 0.10 mm（数字为虚构，和[指标速查](metrics.md)是同一把量具）：

| 项 | 怎么算 | 结果 |
|---|---|---|
| 重复性 | 同一台、同一个人反复测的 σ | 0.00125 mm |
| 再现性 | 换人或换机台带来的 σ | 0.00100 mm |
| σ测量 | √(0.00125² + 0.00100²) | 0.0016 mm |
| σ总 | 测到的全部波动 | 0.0050 mm |
| 占公差 | 6 × 0.0016 ÷ 0.10 | 9.6% |
| 占总变差 | 0.0016 ÷ 0.0050 | 32% |
| 占方差 | 0.32² | 10.2% |
| ndc | σ零件 = √(0.0050² − 0.0016²) ≈ 0.0047；1.41 × 0.0047 ÷ 0.0016 ≈ 4.1 | 4 |

结论：占公差 9.6%，可以用来判合格。占总变差 32%、ndc 只有 4，不能直接用来做 SPC 或算 Cpk。重复性比再现性大，先改善单台设备（打光、对焦、夹持），再管换人换机台。

### GR&R 过了，还有三件事没查 { #bias }

GR&R 只看**重复测、换人测时数字散不散**。整体偏了一截，它看不出来。测量系统要查五样[^five]：

| 查什么 | 回答的问题 | 怎么查 |
|---|---|---|
| 重复性（Repeatability） | 同一个人反复测，散不散？ | GR&R |
| 再现性（Reproducibility） | 换人、换机台，差多少？ | GR&R |
| 偏倚（Bias） | 平均值离真值差多少？ | 量一个已知真值的标准件，重复约 10 次（经验值）取平均。校准查的主要就是它 |
| 线性（Linearity） | 小尺寸和大尺寸，偏得一样多吗？ | 从小到大选 5 个以上标准件，盖住要量的范围，每个都测不止一次，比较偏倚 |
| 稳定性（Stability） | 过几周再测，会不会漂？ | 每天测同一组标准件（两个以上），连测约一个月，按时间画图 |

例：AOI 量胶线宽度，规格 0.30 ± 0.05 mm，GR&R 占公差 9.6%，过了。拿真值 0.300 mm 的标准件测 10 次，平均 0.312 mm，偏倚 +0.012 mm。真值 0.345 mm 的好品会读成 0.357，**过杀**；真值 0.242 mm 的不良会读成 0.254，**漏杀**。（数字为虚构）

- 每个尺寸都偏 +0.012，做一次校准补偿就行。小的偏得少、大的偏得多，只加减一个固定数修不好，要重新标定。
- 搬过机、换过镜头或光源、改过算法之后，先查偏倚，再做 GR&R。

### 量具校准不合格，已经放行的货怎么办 {#out-of-calibration}

换一把好量具只管住以后的货，之前用它判过的货也要追。常见做法：

1. **停用**：量具贴标隔离，先别调整，记下现在偏多少、往哪边偏。一调整，证据就没了。
2. **定范围**：不知道从哪天开始偏，就从**上次证明它合格的那天**算起。中间如果有点检记录能证明某天还是准的，可以从那天算。
3. **看影响**：拿偏差去比规格。例：扭力下限 1.00 N·m，量具读数偏高 8%，读 1.00 的实际只有 1.00 ÷ 1.08 ≈ 0.93 N·m，所以当时判合格、读数在 1.00 到 1.08 之间的都可疑。如果偏差只会把好的判成坏的，就不涉及流出，但误判的要捞回来。规格有上下限的，两头都要看。
4. **分地方处理**：厂内和在途的先扣住，用合格量具复测；已经到客户手里的，按[处理现场异常](../how-to/handle-line-abnormality.md)的规矩 **30 分钟内通知**，说清数量、批号、现象和下次更新时间，不等复测结果。
5. **留记录、防再发**：写明追溯范围和判定依据；查为什么会偏，再决定要不要缩短校准周期、加每班点检。

所以点检越勤，出事时要追的货越少：每班点检最多追一班，只靠一年一次校准，可能要追一年。

## 首件和样品：几个容易混的词 { #first-article-samples }

**「首件」有两种用法。** 客户要 FAI（First Article Inspection，首件检验）报告时，先问清是哪一种、什么格式、做几件：

- **航空的 FAI（按 AS9102）**：首次量产时，把图纸和规格的要求逐项核对，填规定的表格。以后设计、工艺、货源、工装或产地变了，或停产满两年，受影响的部分要重做[^fai]。
- **电子组装线上的首件**：新产品、改版、换工艺时逐项量，很多厂每次换线也做，查错料、漏料、极性和几个关键尺寸[^first-board]。合格只说明这一次的设定是对的，后面会不会跑掉，要靠巡检和 SPC。

**样品有四种**，用途不能互换：

| 样品 | 是什么 | 用来做什么 | 常见的错 |
|---|---|---|---|
| 金样（golden sample） | 双方签过、确认合格的实物 | 确认检测程序和治具能放行好品；比新线和旧线 | 拿它校准量具 |
| 限度样本（limit sample，也叫极限样品） | 标着合格边界的实物，多用在外观上[^limit]。常见是刚好还能接受的一件（OK 限）；有的厂再封一件刚好不能接受的（NG 限） | 判边界：比 OK 限差就不收 | 标签没写是哪一种，判反了；或当成标准好品，照着它做 |
| 已知不良件 | 每种缺陷的实物 | 确认检测抓得到，算漏杀率 | 只挑很明显的不良，边缘的漏了也不知道 |
| 校准用的标准件（量块、环规等） | 有标定值和不确定度，能追溯到上级标准[^trace] | 校准量具，查读数偏了多少 | 拿没有标定值的产品实物（比如金样）代替 |

金样和限度样本会褪色、磨损。标签上写批准人、日期、有效期和图纸版本，到期复核，图纸改版就重签。

## 抽样检验

- ANSI/ASQ Z1.4 按批量、检验水平和 AQL（接收质量限，Acceptance Quality Limit）查样本量和接收数。基本抽样表沿用自美军标 MIL-STD-105E（1995 年作废），但转移规则等有改动，**不能当成同一份标准**引用。[^z14]
- 它是给**连续来料的一批批货**用的，要配合转移规则：来料变差就转加严检验。只查一张表、从不转加严，等于只用了一半。
- **AQL 不是对批质量的保证**：它控制的是接收概率。不良率高于 AQL 的批仍可能被判合格。关键料要配合供应商的过程控制和上线追溯。

### 算例：不良率约是 AQL 的 3 倍，还有一半多会放行 { #aql-example }

一批 2,000 件，一般检验水平 II，AQL 0.65%，正常检验。查表：抽 125 件，不良 ≤ 2 件接收，≥ 3 件拒收。[^z14]

| 批里实际不良率 | 批里不良件数 | 被判合格的概率 |
|---|---|---|
| 0.65%（等于 AQL） | 13 | 96% |
| 1% | 20 | 87% |
| 2% | 40 | **54%** |
| 3% | 60 | 26% |
| 5% | 100 | 4% |

- 算法：从 2,000 件里不放回抽 125 件，抽到 0、1、2 件不良的概率相加（超几何分布）。
- 不良率 2% 的批，一半多会放行。抽样最多挑出 2 件，剩下至少 38 件不良会上线。
- 所以「抽检合格」只能说明没有充分理由拒收，不能写成「这批不良率 ≤ 0.65%」。

## 分析问题的常用工具

| 工具 | 什么时候用 |
|---|---|
| 帕累托图（Pareto，也叫柏拉图） | 不良类型很多，先找占大头的前几项 |
| 鱼骨图（石川图） | 按 5M1E（人、机、料、法、测、环）列可能原因；不单列测量时叫 4M1E |
| 5 Whys | 从现象一层层追到系统原因 |
| 对比分析（is / is not） | 好的和坏的有什么不同：班次、批次、机台、时间 |
| DOE（实验设计） | 多个因素可能有交互，用较少的实验找出关键因素，见 [2×2 算例](worked-examples.md#doe-2x2) |
| 8D | 客诉或重大问题的完整处理流程，见 [写一份 FACA 报告](../../core/how-to/write-faca.md) |

帕累托图和鱼骨图也在[质量七大工具](../../core/reference/glossary.md#seven_basic_quality_tools)里：经典的清单有分层（层别法），较新的清单多半换成流程图。[^seven]

### 什么时候不该用 { #when-not }

- **5 Whys：几个原因同时起作用时，别只用它。** 它一次只追一条线，换一组人问，答案可能就不同。[^why] 先用鱼骨图把可能原因列全，再对每条有证据的线各问一遍。每个「为什么」都要有数据或实物，追到「员工粗心」就停，等于没追完。
- **is / is not：找不到「好的」来比时，别用。** 新线从第一天起每台、每班都是 92%，就没有差别可比，改用帕累托图分类。「不是」那一栏没去现场查、只凭印象填，得出的差别也不可信。
- **DOE：三种情况先别做。** 量具没过 GR&R；过程还在漂；原因已经清楚，改一处就能验证。前两种会把噪声当成因素的效果[^doe]，第三种是浪费料和机时。上面扭力的例子，先换一盒螺丝对比就够了。

## 自测

1. PFMEA 里 S=9、O=2、D=2 的一条，按 AP 排在哪一档？你还要确认什么？
2. SPC 图上没有失控点但 Cpk = 0.9，说明什么？
3. GR&R 占总变差 35% 的量具测出来的 Cpk 能信吗？GR&R 只有 8%，就一定测得准吗？
4. 扭力下限 2.00 N·m，量具校准发现读数偏高 5%。已经判合格的货里，哪些可疑？从哪天追起？
5. 32 件 Cpk 数据里有一个离群点，什么情况下才能更正？

[^core]: [AIAG：Quality Core Tools](https://www.aiag.org/expertise-areas/quality/quality-core-tools)，列的是 APQP、CP、PPAP、FMEA、MSA、SPC。
[^ppap]: 各等级内容见 [Plex：PPAP 指南](https://plex.rockwellautomation.com/en-us/knowledge-articles/mes/guide-production-part-approval-process-ppap.html)。这是软件商的说明；AIAG PPAP 手册收费，没有核对原文。外观件另附外观批准报告，没交的资料也要留存，见 [Prestolite 供应商 PPAP 手册](https://www.prestolite.com/wp-content/uploads/2024/01/Prestolite-Supplier-PPAP-Handbook-Rev-D.pdf)，这是一家客户自己的规定。
[^ppap-sup]: 例如 [Littelfuse 供应商 PPAP 手册](https://www.littelfuse.com/~/media/15259A6205AC414A9C1EDBC0A72624E4.pdf)（2021）：能力没达标，要交纠正计划和改过的控制计划，通常全检到达标为止；临时批准限时间或数量。上面的 Prestolite 手册写明不给临时批准。别的客户以它自己的手册为准。
[^cp]: 样件、试生产、量产三份，和 Safe Launch 放在试生产、量产计划里，见 [Quality Magazine：AIAG 控制计划手册](https://qualitymag.com/articles/98156-the-aiag-control-plan-manual)；要先写好退出条件，常见是 90 天客户端没出问题，见 [AIAG 宣讲稿](https://www.aiag.org/docs/default-source/quality-/new-aiag-apqp-cp-what-you-need-to-know-to-be-ready.pdf)。都不是手册原文。
[^ap]: 三档的要求，和文中几组分数各查到哪一档，见 [Relyence：FMEA 措施优先级](https://relyence.com/help/user-guide/fmea-ap.html)。这是软件商的说明；AIAG-VDA 手册收费，没有核对原文。文中用到四格：S 9–10、O 2–3、D 2–4 是低；S 7–8、O 6–7、D 2–4 是高；S 4–6、O 6–7、D 5–6 是中；S 4–6、O 4–5、D 5–6 是低。
[^dqs]: 见 [DQS：AIAG-VDA SPC 手册第 1 版发布](https://www.dqsglobal.com/en/explore/blog/release-of-aiag-vda-spc-manual-1st-edition)：Cp、Cpk 只用于统计上稳定的过程，图上有特殊原因时用 Pp、Ppk。这是认证机构的文章，不是手册原文。
[^limits]: 两种限不要混淆，见下面征求意见稿第 7.5 节；σ 指图上那个统计量的标准差，见 [NIST 手册 6.3.2](https://itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm)；均值要除以 √n，见 [6.3.2.1](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc321.htm)。
[^rules]: 8 点见 [NIST 手册 6.3.2](https://itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm)：过程没变时，只看 3σ 平均约 371 点误报一次，再加另外三条规则就变成约 92 点一次；9 点见 [Minitab 帮助页](https://support.minitab.com/minitab/help-and-how-to/quality-and-process-improvement/control-charts/supporting-topics/basics/using-tests-for-special-causes/)；7 点见下面征求意见稿第 7.5 节。2026-12-22 查看。
[^cap]: 两份公开的供应商手册就不同。[一份](https://vault.enerpac.com/m/1292da057532182f/original/Enerpac_Supplier_PPAP_Manual.pdf)：安全特性 1.67，其余 1.33，Cpk、Ppk 都行。[另一份](https://www.prestolite.com/wp-content/uploads/2024/01/Prestolite-Supplier-PPAP-Handbook-Rev-D.pdf)：量产前的首次研究 1.67，量产后看 Ppk ≥ 1.33。
[^spc]: [AIAG-VDA SPC 征求意见稿](https://vda-qmc.de/wp-content/uploads/2026/01/AIAG-VDA-SPC-Yellow-Volume.pdf)：7.2 节（Cpk 和 Ppk 用同一公式，区别是过程稳不稳）、7.8.2.5 节（Cwk，以及 AIAG 第 2 版把它叫 Cpk）。手册 2026 年 7 月发布，见 [VDA 新闻稿](https://www.vda.de/en/press/press-releases/2026/230701_PM_International_cooperation_for_enhanced_quality_VDA_and_AIAG_publish_joint_standard)。
[^spc-qd]: [Quality Digest：A Capability Index Has to Be Earned](https://www.qualitydigest.com/inside/improvement-tools-article/capability-index-has-be-earned-121026.html)，评介已发布的 AIAG-VDA 手册：现在的 Cpk 相当于第 2 版的 Ppk 再加上「过程稳定」；第 2 版的 Cpk 现在叫 Cwk，只做诊断；初始过程研究（Pp / Ppk）至少 25 组、125 件。
[^five]: NIST/SEMATECH 手册列的是重复性、再现性、稳定性、偏倚四样，见 [2.4.1](https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc41.htm)；线性算偏倚的一种来源，见 [2.4.5](https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc45.htm)，这里单列一行。标准件的个数和测法见 [2.4.5.2 线性](https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc452.htm)、[2.4.5.3 漂移](https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc453.htm)。
[^grr]: 10% / 30%、方差贡献的 1% / 9% 和 ndc ≥ 5 见 [Minitab：Is my measurement system acceptable?](https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/measurement-system-analysis/supporting-topics/gage-r-r-and-wheeler-s-emp-studies/is-my-measurement-system-acceptable/)；判定线不能单独用，见 [SPC for Excel 引用的 AIAG 说明](https://www.spcforexcel.com/knowledge/measurement-systems-analysis/acceptance-criteria-for-MSA)。
[^fai]: 没读到 AS9102 原文（付费），按[洛克希德·马丁给供应商的 FAI 说明（2022-07）](https://www.lockheedmartin.com/content/dam/lockheed-martin/eo/documents/suppliers/rms/rms-quality-fai-July-2022.pdf)转述，它引的是 AS9102 第 4.6 节。
[^first-board]: 新产品和各种变更后要做，见 [Venture](https://www.venture-mfg.com/first-article-inspection-in-electronics-manufacturing/)；换线后查第一块板，见 [I-Connect007](https://iconnect007.com/article/43481/spend-less-time-at-first-board-inspection/43484/smt)。
[^limit]: 两种样品的区别、有效期和复核，见 [PCBSync: Golden Sample](https://pcbsync.com/golden-sample-electronics/)；双方签认、至少每年更新，见 [IPQC 的说明](https://www.ipqcco.com/blog/what-is-limit-sample-thorough-explanation-of-necessity-creation-method-and-operation-points)。
[^trace]: 校准和计量溯源的定义，见 [NIST 的说明](https://www.nist.gov/metrology/metrological-traceability-frequently-asked-questions-and-nist-policy)。
[^seven]: [ASQ：Seven Basic Quality Tools](https://asq.org/quality-resources/seven-basic-quality-tools)。
[^why]: [The problem with '5 whys'（Card，BMJ Quality & Safety，2017）](https://qualitysafety.bmj.com/content/early/2016/09/02/bmjqs-2016-005849.full)
[^doe]: NIST 手册的提醒是先检查量具、留意实验中的过程漂移，见 [What are the steps of DOE?](https://itl.nist.gov/div898/handbook/pri/section1/pri13.htm)
[^z14]: 和美军标的关系见 [ASTM 文章](https://www.astm.org/news/preservation-of-the-military-standards-for-acceptance-sampling)；连续批和转移规则见 [ASQ 商店的 Z1.4 页](https://asq.org/quality-press/display-item?item=T1164)；算例的查表结果（字码 K、125 件、收 2 退 3）见 [AQL Chart](https://aqlchart.com/)，正式检验以合同写明的标准原表为准。
