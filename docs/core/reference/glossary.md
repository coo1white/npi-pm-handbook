# 术语中英对照

全书术语以这一页为准，按字母排序。只记得中文时，用浏览器的页内搜索（Ctrl+F 或 ⌘F）找。

- **分类**：项目（项目与会议）、质量、产线（产线与设备）、软件。
- **中文一栏**：括号里是别的叫法，正文统一用括号外的；用斜杠隔开的是两个不同的意思或两个词。
- **英文全称**写「—」：这个词本身就是全称，或者通常不展开。
- 新术语按字母序加一行，五列都填；一句话解释要让没做过的人看懂。

| 英文缩写 | 英文全称 | 中文 | 一句话解释 | 分类 |
|---|---|---|---|---|
| 5 Why | — | 五个为什么 | 连续问为什么，直到能用系统对策管住的那一层；不一定正好五次 | 质量 |
| 5W2H | What / When / Where / Who / Why / How / How many | 5W2H 描述法 | 把问题说清楚的七问：什么、何时、哪里、谁、为什么算问题、怎么发现、多少 | 质量 |
| 8D | Eight Disciplines | 8D 问题解决法 | 按 D1–D8 八步解决问题：组队、描述、围堵、根因、选对策、落地、防再发、收尾；客户要的 FACA 常按它写 | 质量 |
| AC / EV | Actual Cost / Earned Value | 已发生成本 / 挣值 | AC 是到今天真花了多少；EV 是做完的活在预算里值多少，见[降本](../../hardware/how-to/cost-down.md) | 项目 |
| Acceptance criteria | — | 验收标准 | 指标、测法、样本量、判定线，测试前双方确认；改它就是变更 | 项目 |
| Action item | — | 行动项 | 会上定下来要做的事；没有负责人和日期就不算 | 项目 |
| Agent teams / Swarm | — | 蜂群（并行代理） | 一个人同时调度多个 AI 代理各沿一条线干活 | 软件 |
| AGENTS.md | — | 代理规则文件 | 放在仓库根目录和各文件夹，写给 AI 代理的 SOP | 软件 |
| AI coding agent | — | AI 编码代理 | 能读写代码、跑命令的 AI 程序；本手册不指定具体工具 | 软件 |
| AIAG | Automotive Industry Action Group | 汽车工业行动集团 | 出 FMEA、PPAP、SPC、MSA 等质量手册的行业组织，3C 客户也常引用 | 质量 |
| Alpha | — | 内部试用版 | 先给自己人用，看功能做对没有；对应硬件 EVT | 软件 |
| AML | Approved Manufacturer List | 合格制造商清单 | 管用**谁造的**、哪个料号；不少工厂和 AVL 混着叫，先问清是哪张 | 产线 |
| AOI | Automated Optical Inspection | 自动光学检测 | 相机加算法自动查外观；看不到 BGA 这类藏在底下的焊点，见[SMT 与测试站速查](../../hardware/reference/smt-inspection.md) | 质量 |
| AP | Action Priority | 措施优先级 | AIAG-VDA FMEA（2019）用它代替 RPN：先看严重度 S，再看发生度 O 和探测度 D，分高、中、低 | 质量 |
| APQP | Advanced Product Quality Planning | 先期产品质量策划 | 从立项到量产，质量工作按什么顺序做的整套框架，见[质量工具速查](../../hardware/reference/quality-tools.md) | 质量 |
| AQL | Acceptance Quality Limit | 接收质量限 | 抽样检验查表用的质量水平；抽检合格不等于整批不良率低于它 | 质量 |
| Attribute agreement analysis | — | 属性一致性分析 | 检测只给 OK / NG、没有读数时，拿一组已知好坏的样件给它判，看判对多少；这种检测做不了 GR&R，见[算例](../../hardware/reference/worked-examples.md#aoi-agreement) | 质量 |
| Auto-merge | — | 自动合并 | PR 的 CI 全绿就自动合进主分支，不用每次等人点；开不开由人先定好并写下来 | 软件 |
| Availability | — | 可用率（稼动率） | 实际运行时间 ÷ 计划生产时间，OEE 三个因子之一；午休、计划保养要不要从分母里扣，合同要写清 | 产线 |
| AVL | Approved Vendor List | 合格供应商清单 | 管**向谁买**：只能从清单里的供应商买；换供应商要先走认可 | 产线 |
| AXI | Automated X-ray Inspection | 自动 X 光检测 | 看藏在芯片底下的焊点；抽检、只从正上方看都容易漏，见[SMT 与测试站速查](../../hardware/reference/smt-inspection.md) | 质量 |
| BAC | Budget at Completion | 完工预算 | 原来打算总共花多少；和 EAC 比，就知道会不会超 | 项目 |
| Baseline | — | 基线 | 双方确认并冻结的那一版规格、方案、计划或标准；改基线就是变更 | 项目 |
| Beta | — | 外部试用版 | 给一批外部用户试用，看换了机器和用法还稳不稳；对应硬件 DVT | 软件 |
| BGA | Ball Grid Array | 球栅阵列封装 | 焊点藏在芯片底下的封装，外观看不到，要靠 X 光查 | 产线 |
| Bias | — | 偏倚 | 量很多次的平均值离真值差多少，用已知真值的标准件查；GR&R 查不出它，见[质量工具速查](../../hardware/reference/quality-tools.md#bias) | 质量 |
| BOM | Bill of Materials | 物料清单 | 做一件产品或一台设备要用的全部零件、数量和版本 | 产线 |
| Bottleneck | — | 瓶颈 | 最慢的那个工站，决定整线产能；改别的站没用 | 产线 |
| Branch | — | 分支 | 从主分支拉出来单独改的一份，不影响主分支 | 软件 |
| Buffer | — | 缓冲 | 计划里留的余量天数，放在明处并每周报还剩几天，见[排项目进度计划](../how-to/build-schedule.md) | 项目 |
| Build | — | build（试产批次） | 客户在 EVT、DVT、PVT 各阶段集中做一批产品的那几天；日期通常不等人 | 项目 |
| Burn-in | — | 老化 | 出货前通电、加温跑一段时间，让用不久就会坏的件先坏；应力在规格以内，见[SMT 与测试站速查](../../hardware/reference/smt-inspection.md) | 质量 |
| Buyoff | — | 验收 | 客户按事先定好的标准逐项测，通过后签字；在设备商工厂做叫 FAT，在客户工厂做叫 SAT | 项目 |
| CA | Corrective Action | 纠正措施 | 针对已发生问题的根因，让它不再发生；防止还没发生的问题，叫预防措施（PA, Preventive Action） | 质量 |
| Cache hit rate | — | 缓存命中率 | 代理调用模型时输入里直接取自缓存的比例，见[交付指标](../../software/reference/delivery-metrics.md) | 软件 |
| CAPA | Corrective and Preventive Action | 纠正与预防措施 | CA 和 PA 合起来的叫法，常指公司里管这两件事的整套流程；写给客户的单份报告，本手册叫 FACA | 质量 |
| Cavity | — | 模穴（穴） | 一套模具里做出一件零件的空腔；1 套 2 穴就是一次出两件。每个穴的尺寸可能不一样，要分开量 | 产线 |
| CCB | Change Control Board | 变更控制委员会 | 定期一起审批变更的固定几个人；小项目一个决策人就够 | 项目 |
| Change control | — | 变更控制 | 已确认的东西要改：先评估影响，由有权的人书面同意，再动手，见[管好一次变更](../how-to/change-control.md) | 项目 |
| Change failure rate | — | 变更失败率 | DORA 五项之一（不稳定）：发布后要马上回滚或紧急修复的比例；dora.dev 现在写 change fail rate | 软件 |
| Change log | — | 变更日志 | 全项目的变更总表，不同意和暂缓的也记 | 项目 |
| Change request (CR) | — | 变更申请 | 写清改什么、为什么、影响多大的一张纸；硬件的工程变更里叫 ECR | 项目 |
| Changeover time | — | 换型时间（换线时间） | 从上一型号最后一个良品到下一型号第一个良品；起止点要先和客户约好 | 产线 |
| CI | Continuous Integration | 持续集成 | 每次提交自动跑的检查，当作质量门 | 软件 |
| Clean point | — | 干净点 | 从哪个批次、序列号或日期开始，出去的货保证是好的，见[写 FACA](../how-to/write-faca.md) | 质量 |
| CMM | Coordinate Measuring Machine | 三坐标测量机 | 用探头逐点量零件尺寸的精密设备，常用来核对别的量具 | 质量 |
| CODEOWNERS | — | 代码负责人清单 | 写着哪个文件归谁管；仓库规则打开后，改到这些文件要负责人批准才能合 | 软件 |
| Commit | — | 提交 | 存一次改动，写明改了什么 | 软件 |
| Compression ratio (seal) | — | 压缩率（密封圈） | 密封圈被压掉的厚度 ÷ 原来的线径。压少了会漏，压多了难装、容易坏 | 质量 |
| Conditional exit | — | 有条件放行 | 带着遗留问题过阶段门；每项要有临时措施、负责人、关闭日期、关闭标准和书面风险接受 | 项目 |
| Containment | — | 围堵 | 先隔离、全检，不让不良继续流出；只是止血，不算解决 | 质量 |
| Contingency reserve | — | 预备金 | 预算里专门留给意外的钱，动用要批准，每次记明原因 | 项目 |
| Control limits | — | 控制限 | 用过程自己的数据算出来的上下界，出界说明过程变了；和图纸给的规格限是两回事 | 质量 |
| Control Plan | — | 控制计划 | 每个关键特性怎么控、怎么测、多久测一次、失控怎么办 | 质量 |
| Correlation | — | 比对 | 同一批样品在新旧设备或两地各测一次，看结果是否一致 | 质量 |
| CPI | Cost Performance Index | 成本绩效指数 | EV ÷ AC，小于 1 就是花得比预算多 | 项目 |
| Cpk | Process Capability Index | 过程能力指数 | 过程稳定时，尺寸落在规格内的余量有多大，越大越好；常见要求 ≥ 1.33（经验值）。σ 怎么算，按客户用的那版 SPC 手册。全书只写 Cpk、Ppk，不写全大写，见[指标速查](../../hardware/reference/metrics.md) | 质量 |
| CPM | Critical Path Method | 关键路径法 | 正推、倒推算浮动时间，浮动最小（通常为 0）的那条链就是关键路径，见[排项目进度计划](../how-to/build-schedule.md) | 项目 |
| Crash rate | — | 崩溃率 | 先说清分母：beta 常用崩溃次数 ÷ 启动次数，灰度常用崩过的机器 ÷ 这一批的机器，两个数不能直接比 | 软件 |
| Crashing | — | 赶工 | 给关键路径上的任务加人、加班、加急来缩短工期，主要代价是钱，见[排项目进度计划](../how-to/build-schedule.md) | 项目 |
| CT | Cycle Time | 节拍（周期时间） | 每隔多少秒出一件；整线看最慢的那个工站。按客户需求倒算出来的节拍叫 takt time，是另一个数 | 产线 |
| Decision log | — | 决策记录 | 一行一条：日期、定了什么、为什么；被推翻的划掉并指向新的一条 | 项目 |
| Definition of done / Completion criteria | — | 完成标准 | 做到什么才算完，写成能回答「是 / 否」的条目；任务卡里要写 | 项目 |
| Deployment frequency | — | 部署频率 | DORA 五项之一（吞吐）：多久把一个新版本交到用户手里一次 | 软件 |
| Deployment rework rate | — | 部署返工率 | DORA 五项之一（不稳定），2024 年新加：为处理线上问题临时加的发布占总发布的比例 | 软件 |
| Deviation | — | 偏差许可 | **做之前**申请：客户书面同意，在限定数量或期限内不按规格做；做完或到货后才发现的，走 waiver | 质量 |
| DFA | Design for Assembly | 可装配性设计 | 产品设计好不好装：零件少、不会装反、夹得住 | 产线 |
| DFM | Design for Manufacturing | 可制造性设计 | 产品设计好不好做、好不好量产；做不好的地方要在开模或做设备前提给客户 | 产线 |
| DFT | Design for Testability | 可测性设计 | 设计时就留好测试点、调试接口和测试模式，后面才测得到、查得出 | 质量 |
| Dispensing | — | 点胶 | 把胶按路径涂到产品上；常见不良是断胶、溢胶、胶宽超差 | 产线 |
| DOE | Design of Experiments | 实验设计 | 有计划地同时改几个参数，用较少的实验找出哪个影响大、怎么配最好 | 质量 |
| DORA | DevOps Research and Assessment | DORA 五项指标 | 研究软件交付表现的长期项目。五项：变更前置时间、部署频率、失败部署恢复时间、变更失败率、部署返工率，见[交付指标](../../software/reference/delivery-metrics.md)；旧资料讲的是四项 | 软件 |
| DR | Design Review | 设计评审 | 开工做设备前，内部和客户一起审方案；客户签字后冻结，再改就是变更 | 项目 |
| DRI | Directly Responsible Individual | 唯一负责人（直接负责人） | 一件事只有一个；部分客户的叫法，本书多写 Owner | 项目 |
| DVT | Design Verification Test | 设计验证测试阶段 | 证明设计满足全部规格和可靠性；对应软件 beta | 项目 |
| EAC | Estimate at Completion | 完工预估成本（预计总成本） | 已经花的 + 预计还要花的，拿来和预算比 | 项目 |
| ECD | Estimated Completion Date | 预计完成日期 | 对应 MIL 的「当前计划日」 | 项目 |
| ECN | Engineering Change Notice | 工程变更通知 | 通知所有人：改什么、从哪一件开始用新版、旧料怎么办；ECR 批准后才发 | 产线 |
| ECO | Engineering Change Order | 工程变更指令 | ECR 批准后写明改什么、谁来改；和 ECN 谁先谁后各公司不同，也有合成一张的，本手册统称 ECN，见[物料与变更](../../hardware/reference/materials-and-changes.md) | 产线 |
| ECR | Engineering Change Request | 工程变更申请 | 申请改设计或工艺，写明理由和影响；批准后才发 ECN | 产线 |
| Effectivity | — | 生效点 | 新版从哪一天、哪个批次或序列号开始用；变更批准时就要写明 | 项目 |
| EHS | Environment, Health and Safety | 环境、健康与安全 | 客户工厂里管安全、职业健康和环保的部门；设备要满足哪些当地要求，立项时就书面问他们 | 项目 |
| Emergency change | — | 紧急变更 | 先口头批准、先做，再补书面手续；补的是手续，不是批准 | 项目 |
| Entry / Exit criteria | — | 进入标准 / 退出标准 | 阶段门前后必须满足的条件，阶段开始时写 | 项目 |
| EOD | End of Day | 当天下班前 | 说不清是谁的下班；写给客户时改成哪天、几点、谁的时间 | 项目 |
| EOL | End of Life | 停产 | 供应商不再生产这颗料，要找替代或最后囤一次；产线上也可能指 End of Line（线尾） | 产线 |
| ERS | Equipment Requirement Specification | 设备需求规格书 | 客户写给设备商的要求：产能、良率、尺寸、安全；报价以它为准，验收以它加双方确认的逐条回复为准。也常叫 URS（用户需求规格） | 项目 |
| Escalation | — | 升级 | 到了时限还推不动，带着试过的办法和要的决定，找更高一层 | 项目 |
| Escape | — | 流出 / 漏杀 | 不良没被拦住、流到下一站或客户；FACA 里要单写流出原因，检测上叫漏杀（漏判） | 质量 |
| ETA | Estimated Time of Arrival | 预计到达时间 | 货什么时候到；口头也用来问一件事什么时候能好 | 项目 |
| ETC | Estimate to Complete | 完工尚需估算 | 从今天到做完还要花多少；AC + ETC = EAC | 项目 |
| EVT | Engineering Verification Test | 工程验证测试阶段 | 证明设计能实现功能，外观和良率还不是重点；对应软件 alpha | 项目 |
| FA | Failure Analysis | 失效分析 | 拆开不良品查证据，弄清为什么坏 | 质量 |
| FACA | Failure Analysis & Corrective Action | 失效分析与纠正措施 | 给客户的问题报告：现象、围堵、根因、对策、验证、预防，见[写 FACA](../how-to/write-faca.md) | 质量 |
| FAI | First Article Inspection | 首件检验 | 新产品、新版本的第一件按图纸逐项量；换线、换料后的首件多半只查关键项，合格才批量做。航空客户说的 FAI 要求不同，见[首件和样品](../../hardware/reference/quality-tools.md#first-article-samples) | 质量 |
| Failed deployment recovery time | — | 失败部署恢复时间 | DORA 五项之一（吞吐）：发布引起的故障，从发现到恢复要多久；旧名「恢复时间」（time to restore） | 软件 |
| False reject / Overkill | — | 过杀（误判） | 好品被判 NG，浪费产能和成本；和漏杀要一起看 | 质量 |
| Fast tracking | — | 快速跟进 | 把本来先后做的任务交叠起来做，主要代价是返工和质量风险，见[排项目进度计划](../how-to/build-schedule.md) | 项目 |
| FAT | Factory Acceptance Test | 厂内验收 | 出货前在设备商工厂做；没过的项先整改，或谈有条件放行 | 项目 |
| FCT | Functional Test | 功能测试 | 整板或整机通电跑功能；能知道坏了，不一定知道坏在哪 | 产线 |
| Feature flag | — | 功能开关 | 不发新版本就能开关某个功能，对应 ECN 的生效点 | 软件 |
| Feeding buffer | — | 接驳缓冲 | 放在支线汇入关键路径处的余量 | 项目 |
| Fetch | — | 拉取 | 从远端仓库取最新提交；代理汇报进度前先做，不然数的是旧数据 | 软件 |
| Fishbone / Ishikawa | — | 鱼骨图（石川图） | 按人、机、料、法、测、环（5M1E）列出可能原因，再逐个排除 | 质量 |
| Fixture | — | 治具（夹具） | 按产品形状做的定位、夹紧工装；产品改了尺寸它多半要跟着改 | 产线 |
| Flaky test | — | 不稳定测试 | 时过时不过的测试，会让人学会无视红灯 | 软件 |
| Float / Slack | — | 浮动时间 | 一个任务最多能晚几天而不影响完工日 | 项目 |
| FMEA | Failure Mode and Effects Analysis | 失效模式与影响分析 | 事先列出哪里可能出错、多严重、怎么防；看设计叫 DFMEA，看制程叫 PFMEA | 质量 |
| FPY | First Pass Yield | 直通率 | 一次就合格、没返工过的件数 ÷ 投入数。单站叫 FPY，各站相乘严格说叫 RTY；报数时说清是单站还是整线 | 质量 |
| GA | General Availability | 正式发布 | 对全部用户开放的正式版本；对应硬件 MP | 软件 |
| Golden sample | — | 金样（标准样） | 双方确认过、结果已知的样品，用来确认检测设备判得对、比新旧线，不能代替标准件校准；一般指好品，转产时连典型不良品一起封存。边界上的叫限度样本 | 质量 |
| GR&R | Gauge Repeatability & Reproducibility | 量具重复性与再现性 | 同一批件，不同的人反复量，看量具和人带来多少误差；量具不可信，后面的数都不能用。也写 GRR | 质量 |
| HALT | Highly Accelerated Limit Test | 高加速极限试验 | 设计阶段把样机加应力加到坏，找最弱的地方；不判通过不通过，也证明不了寿命 | 质量 |
| Handoff note | — | 交接说明 | 一条线没做完，换代理或换人时留下的说明：还剩什么、代码在哪、试过不行的路、下一步，见[模板](../../software/reference/handoff-template.md) | 软件 |
| Handover | — | 移交 | 把线、文件、备件、培训交给客户并逐项签收，之后由客户自己管，见[移交清单模板](templates/handover-list.md) | 项目 |
| Handover sheet | — | 交接单 | 换项目经理时双方签认的一张表：每条写内容，也写核实了没有，见[中途接手一个项目](../how-to/take-over-project.md) | 项目 |
| HASS | Highly Accelerated Stress Screening | 高加速应力筛选 | 量产时用快速温变加振动筛出制造缺陷，应力常超过规格；上限要先靠 HALT 找出来 | 质量 |
| HiP | Head-in-Pillow | 枕头效应 | BGA 焊球和锡膏碰上了，但没融在一起；有时还能导通，用一段时间才断 | 质量 |
| Horizontal deployment | — | 横向展开 | 一条线的对策，检查并用到其他相同的线和项目上；也叫 read-across，口语说 roll out | 质量 |
| ICT | In-Circuit Test | 在线测试 | 用探针查电路板的开路、短路、元件值；邮件里时间后面的 ICT 是印度支那时间（UTC+7） | 产线 |
| Incident | — | 线上故障 | 影响用户的生产问题；先止血（常是回滚）再查因，对应硬件的现场异常 | 软件 |
| IPC | — | 电子组装标准（IPC 协会） | 看焊点、电路板合不合格的标准，最常见的是 IPC-A-610；协会 2025 年改名 Global Electronics Association | 质量 |
| IPPC | International Plant Protection Convention | 国际植物保护公约 | 实木箱、实木托盘上的 IPPC 标识，说明木材按国际标准 ISPM 15 做过除害处理；没有它，设备跨国运输可能被海关扣下 | 项目 |
| IQC | Incoming Quality Control | 来料检验 | 物料进厂先检再上线；生产过程中的检验叫 IPQC（制程检验），出货前的叫 OQC | 质量 |
| Is / Is not | — | 对比分析 | 问题出现在哪、不出现在哪，差别往往就是线索 | 质量 |
| Kappa | — | Kappa 系数 | 检测和标准判定有多一致，已扣掉碰巧一致的部分，1 是完全一致；它把过杀和漏杀看成一样重，所以先看漏杀率，见[算例](../../hardware/reference/worked-examples.md#aoi-agreement) | 质量 |
| Kickoff | — | 项目启动会 | 和客户第一次正式开会，说定范围、验收、日期、联系人和规则 | 项目 |
| Lead agent | — | 主代理 | 对照任务卡逐条核对、写摘要的那个代理；不改代码，不合并，不是放行的人 | 软件 |
| Lead time for changes | — | 变更前置时间 | DORA 五项之一（吞吐）：一个改动从提交到用户能用上要多久；dora.dev 现在写 change lead time | 软件 |
| Leak test | — | 气密测试 | 往产品里充气，看规定时间内压力掉多少，判断漏不漏 | 质量 |
| Least privilege | — | 最小权限 | 只给完成这件事用得上的权限，用完收回；对 AI 代理，落到纸上就是权限单 | 软件 |
| Lessons learned | — | 经验教训 | 结案时记下哪里做对、哪里做错，改进流程或标准，不只是写文档，见[项目复盘报告模板](templates/retrospective.md) | 项目 |
| Lethal trifecta | — | 致命三件套 | 一个 AI 代理同时读得到私密数据、读外人写的内容、能往外发；凑齐了，一句藏着的话就能泄密，见[给 AI 代理划权限](../../software/how-to/agent-permissions.md) | 软件 |
| Limit sample | — | 限度样本（极限样品） | 标着合格边界的样品。常见是刚好还能接受的那一件；有的厂另封一件刚好不能接受的，标签上写明是哪一种，见[几种样品](../../hardware/reference/quality-tools.md#first-article-samples) | 质量 |
| Line balance | — | 平衡率（线平衡） | 各工站 CT 之和 ÷（瓶颈 CT × 工站数），越高说明等待越少 | 产线 |
| Line stop | — | 停线 | 到了约定的不良标准就停。本手册用「连续 3 件不良，或 1 小时内累计 5 件不良，只算同一道工序、同一种不良」，实际按和客户的约定；恢复生产叫复线 | 产线 |
| Line transfer | — | 转产 | 把产线搬到另一个工厂；要先记下原线基线，到新厂再比，见[把产线转移到海外工厂](../../hardware/how-to/line-transfer.md) | 项目 |
| Long lead time item | — | 长交期料 | 交期比计划余量还长的料，设计一冻结就下单；这样还来不及的，先拿到书面同意，冻结前预下单或锁产能 | 产线 |
| LTB | Last Time Buy | 最后一次购买 | 收到停产（EOL）通知后，在最后下单日之前把以后要用的量一次买够；同时要启动替代料验证，不然存货用完还是断料 | 产线 |
| Main branch | — | 主分支（`main`） | 大家公认的那一份代码，相当于当前受控版 | 软件 |
| Meeting minutes | — | 会议纪要 | 会后 2 小时内发：决定、行动项、负责人、日期；对方没回复不等于同意 | 项目 |
| Merge | — | 合并 | 把一个分支的改动正式并进主分支 | 软件 |
| Merge queue | — | 合并队列 | 过了关的 PR 排成一队，每个都和最新主分支、排在它前面的 PR 拼在一起重跑检查，绿了自动合；加进队列就等于说「合」，见[合并顺序](../../software/how-to/run-a-swarm.md#merge-order) | 软件 |
| MES | Manufacturing Execution System | 制造执行系统 | 工厂记录每件产品过了哪站、结果如何的系统；设备要和它对接，接口要早谈 | 产线 |
| MIL | Master Issue List | 问题清单（问题总清单） | 项目里所有问题的一张总表，一条一个负责人、一个日期，跟到关闭。也叫 Open Issue List；和美军标 MIL-STD 无关 | 项目 |
| Milestone | — | 里程碑 | 对客户承诺的关键日期，如 DR、FAT、SAT | 项目 |
| Mold insert | — | 镶件 | 模具里可以单独拆换的一块；尺寸错了可以只换它，不用重开整套模 | 产线 |
| Monorepo | — | 单仓库 | 多个项目放在一个仓库；一次改动只动一个文件夹 | 软件 |
| MP | Mass Production | 量产 | 正式大批量生产；宣布前先过量产准备度检查 | 项目 |
| MRB | Material Review Board | 物料评审 | 不合格的料怎么办：退货、挑选、返工，还是让步接收；有权的人书面决定，见[物料与变更](../../hardware/reference/materials-and-changes.md) | 质量 |
| MSA | Measurement System Analysis | 测量系统分析 | 先确认量具测的数能不能信；最常用的方法是 GR&R | 质量 |
| MSL | Moisture Sensitivity Level | 湿敏等级 | 元件拆封后多久内要焊完；MSL 1 不限时，MSL 3 是 168 小时 | 产线 |
| MTBF | Mean Time Between Failures | 平均故障间隔 | 平均跑多久坏一次，越长越好；用于能修的设备 | 产线 |
| MTTR | Mean Time To Repair | 平均修复时间 | 坏一次平均多久修好，越短越好；旧的软件资料用它指「恢复时间」 | 产线 |
| ndc | Number of Distinct Categories | 可区分类别数 | 量具能把产品分成几档；≥ 5 才算可接受（经验值），见[质量工具速查](../../hardware/reference/quality-tools.md#msa) | 质量 |
| NG | No Good | 不良品 | 判定不合格的件；合格的叫 OK。亚洲工厂的说法，对英语母语的客户说 reject 或 bad part | 质量 |
| NPI | New Product Introduction | 新产品导入 | 把新产品从设计带到能稳定量产的全过程，按 EVT、DVT、PVT、MP 分阶段 | 项目 |
| NRE | Non-Recurring Engineering | 一次性开发费 | 开发、治具、测试程序这类只花一次的费用，通常和单价分开报；试产报废算不算在里面，报价时写清 | 项目 |
| Occurrence | — | 发生原因 / 发生度 | FACA 里指不良为什么产生；FMEA 里是「多常发生」的 1–10 分 | 质量 |
| OEE | Overall Equipment Effectiveness | 设备综合效率 | 可用率 × 性能率 × 良品率，看计划生产时间里有多少真正做出了好品；返工后才合格的不算好品 | 产线 |
| On-call | — | 值班 | 排好谁随时待命，线上出故障马上处理；对应硬件的驻场 | 软件 |
| On-site support | — | 驻场 | 设备到客户工厂后派人留在现场支持；撤场前要确认客户自己能处理 | 项目 |
| OQC | Outgoing Quality Control | 出货检验 | 成品出货前再检一次，常按 AQL 抽样；抽检合格不等于这批没有不良 | 质量 |
| ORT | Ongoing Reliability Test | 持续可靠性测试 | 量产期间定期从产线抽几件做可靠性测试，看现在做的有没有变差 | 质量 |
| Outlier | — | 离群值（异常值） | 和其他数差很远的读数；有证据是量错、记错才能剔除，剔前剔后都要报；零件真不良不能剔，见[写 FACA](../how-to/write-faca.md#honest-data) | 质量 |
| Owner | — | 负责人 | 对结果负责的那一个人，写名字，不写部门 | 项目 |
| Pareto | — | 柏拉图 | 按数量从多到少排不良，先打占大头的前几项 | 质量 |
| PCB / PCBA | Printed Circuit Board (Assembly) | 印制电路板 / 贴好件的电路板 | PCB 是空板，PCBA 是焊好元件的板 | 产线 |
| PCN | Product Change Notification | 产品变更通知 | 原厂通知：料还在卖，但工艺、产地、材料或标识变了；停产通知另有名字，常见 PDN | 产线 |
| Percentage point | — | 百分点 | 两个百分数直接相减的差；95% 到 98% 是升 3 个百分点，不是升 3% | 质量 |
| Permission sheet | — | 权限单 | 本手册的叫法：同一类线共用一张，写明能读、能写、能连什么，花费上限，谁批、哪天到期、出事谁吊销；权限改了要重填、重测，见[给 AI 代理划权限](../../software/how-to/agent-permissions.md#5) | 软件 |
| PL | Performance Level | 性能等级 | 一个安全功能（如光栅一挡就停）有多可靠，从 a 到 e，e 最高；要求的等级叫 PLr，算出来的不能低于它，见[设备安全验收速查](../../hardware/reference/machine-safety.md) | 产线 |
| PLC | Programmable Logic Controller | 可编程逻辑控制器 | 控制设备动作的工业电脑；转产、改机前要备份程序 | 产线 |
| PM | Project Manager | 项目经理 | 对范围、日期、成本和问题关闭负责；设备部门说的 PM 可能是预防性保养（Preventive Maintenance） | 项目 |
| PO | Purchase Order | 采购订单 | 买方发给供应商的正式订单，写明买什么、多少、什么价、哪天交；英文里 *release the PO* 就是下单 | 项目 |
| Poka-yoke | — | 防呆（防错） | 从设计上让人装不错、错了立刻被拦，不靠提醒。英文也说 mistake-proofing | 质量 |
| Postmortem | — | 事故复盘 | 故障恢复后写清经过、为什么出错、为什么没拦住、怎么防再发，只改流程、不追责；一般写 5 行，见[复盘](../../software/tutorial/07-retro.md#five-lines)；对应 FACA / 8D | 软件 |
| PPAP | Production Part Approval Process | 生产件批准程序 | 向客户交一套证据，证明量产过程准备好了。Level 1 只交保证书（PSW）；2 加样品和部分资料；3 加样品和全套资料，最常用；4 交什么由客户定；5 样品和全套资料留在工厂，客户到现场审 | 质量 |
| Ppk | Process Performance Index | 过程性能指数 | 公式像 Cpk，但 σ 用全部数据的总变差（长期），Cpk 常用组内变差（短期）；比 Cpk 低很多，说明批次、班次之间在漂 | 质量 |
| ppm / DPPM | (Defective) Parts Per Million | 百万分之几 / 每百万件不良数 | 不良率很低时用的单位；1% = 10,000 ppm | 质量 |
| PR | Pull Request | 合并请求 | 把一个分支的改动交上去评审，通过后合进主分支；一条线一次交一个 | 软件 |
| Project charter | — | 立项书 | 写明为什么做、做到什么算成、多少钱、什么时候交、谁负责；批准后项目才算开始 | 项目 |
| Prompt injection | — | 提示注入 | 外来的网页、邮件、文件里夹着指令，AI 代理可能当成命令照做；没有办法完全防住，要靠权限兜底，见[给 AI 代理划权限](../../software/how-to/agent-permissions.md) | 软件 |
| Proto | Prototype | 原型 | EVT 之前，先做几件看想法行不行；对应软件 spike | 项目 |
| PSW | Part Submission Warrant | 零件提交保证书 | 供应商签字声明零件符合客户要求的那一页；各级别还要交什么，见 PPAP | 质量 |
| Punch list | — | 遗留项清单 | 验收后还没关的问题；每项要有负责人、关闭日期、关闭标准 | 项目 |
| PVT | Production Validation Test | 生产验证测试阶段 | 用量产的设备、人和工艺小批做，证明能稳定生产；对应软件的发布候选 | 项目 |
| QFN | Quad Flat No-lead | 方形扁平无引脚封装 | 主要焊点在芯片底下的封装，外观看不到，要靠 X 光查；侧面没爬锡不等于焊接不良 | 产线 |
| Quality gate | — | 质量门 | 不合格就不让往下走的检查点；产线是检测站，软件是 CI | 质量 |
| RACI | Responsible / Accountable / Consulted / Informed | 责任分配矩阵 | 每件事写清谁做（R）、谁拍板担责（A，只能一个）、先问谁（C）、事后告诉谁（I） | 项目 |
| Ramp-up | — | 爬坡 | 从开始量产到达到计划产能的那段时间，每周盯 UPH、良率、OEE | 项目 |
| RC | Release Candidate | 发布候选 | 准备正式发布的那一版，没有大问题就发它；对应硬件 PVT，连发布流水线一起验证 | 软件 |
| Rebase | — | 变基 | 把分支挪到最新主分支上重放；遇到冲突时代理应停下来报告 | 软件 |
| Regression test | — | 回归测试 | 改动后重测，确认没有带出新问题 | 质量 |
| Repository | — | 仓库 | 放全部代码和改动历史的地方 | 软件 |
| Residual risk | — | 剩余风险 | 措施落地后还剩的风险；带着走要由决策人书面接受 | 项目 |
| Rev. | Revision | 版本 | 图纸、规格、报告的版次，如 Rev.B；谈验收和变更前先对版本 | 项目 |
| Revert | — | 撤销（提交） | 用一个新提交抵消某次改动，常用来退掉一次合并 | 软件 |
| Review agent | — | 审查代理 | 开工前只读地看现状、交回带证据建议的代理；交回以后看 PR 叫评审，是另一件事 | 软件 |
| RFC | Request for Comments | 征求意见稿 | 较大改动先写方案征求意见，对应 ECR | 软件 |
| RFQ | Request for Quotation | 询价 | 客户发需求请几家报价；报价前先把不清楚的地方问完 | 项目 |
| Risk acceptance | — | 风险接受 | 有权的人书面写明知道这个风险、同意带着走；口头不算 | 项目 |
| Rollback | — | 回滚 | 新版本出问题，退回上一版；软件能退，硬件出了货收不回，这是软硬件最大的差别 | 软件 |
| Root cause | — | 根因 | 去掉它，问题就不再发生的那个原因；要有证据，能复现、能消除 | 质量 |
| RPN | Risk Priority Number | 风险优先数 | FMEA 的旧排序法：严重度 × 发生度 × 探测度；新版改用 AP | 质量 |
| RSS | Root Sum Square | 平方和开根号 | 公差叠加的一种算法，假设误差会互相抵消，前提要成立才能用，见[做 DFM/DFA 检讨](../../hardware/how-to/dfm-dfa-review.md#tolerance-stack) | 质量 |
| RTY | Rolled Throughput Yield | 滚动直通率 | 各工站 FPY 相乘，即一件从头到尾每站都一次通过的比例；98% × 97% × 99% ≈ 94.1%。有的六西格玛资料按缺陷数算每站良率，不按件数，比数之前先问口径 | 质量 |
| Rule of three | — | 三倍法则 | N 片 0 不良时，95% 置信度下不良率不高于约 3 ÷ N | 质量 |
| Runbook | — | 运行手册 | 常见故障怎么判断、怎么处理、找谁 | 软件 |
| Safe Launch | — | 量产初期加严控制 | 量产头一段时间多测、多检；开始前就写明看什么数据、达到什么条件可以退出 | 质量 |
| Safety distance | — | 安全距离 | 安全光栅到危险点的最短距离：手走到危险点的时间，要比设备停下来的时间长。验收时用实测停机时间重算；ISO 13855 叫 separation distance，见[怎么算](../../hardware/reference/machine-safety.md#distance) | 产线 |
| SAT | Site Acceptance Test | 现场验收 | 设备装到客户工厂后，用当地的人、料、环境再验一遍 | 项目 |
| SC | Special Characteristic | 关键特性 | 做偏了会影响安全、功能或客户要求的尺寸或性能，要单独标出来、单独控制 | 质量 |
| SCAR | Supplier Corrective Action Request | 供应商纠正措施要求 | 发给供应商的正式要求：说明根因、怎么改、怎么防再发，常要求按 8D 回复 | 质量 |
| Scope creep | — | 范围蔓延 | 活一点点变多，日期和费用没跟着改，也没有记录 | 项目 |
| Screw fastening | — | 锁付（锁螺丝） | 自动打螺丝，看扭力和曲线；常见不良是浮高、滑牙、漏锁 | 产线 |
| Secret scan | — | 密钥扫描 | 扫文件和全部提交历史，找误提交的密码、密钥；仓库首次公开前必做 | 软件 |
| Self-discharge | — | 自放电 | 电池放着不用，电也会慢慢减少；算几年寿命时要扣掉 | 产线 |
| Separation distance | — | 安全距离（也叫 safety distance） | 光栅或双手启动按钮到危险点的最短距离，要保证设备停稳之前手到不了；用实测停机时间算，见[设备安全验收速查](../../hardware/reference/machine-safety.md#distance) | 产线 |
| Sign-off | — | 签字认可 | 有权的人书面同意；FAT、SAT 没签字就不算过 | 项目 |
| Sink mark | — | 缩水 | 注塑件厚的地方冷得慢，表面往里凹一块 | 质量 |
| Skill Matrix | — | 技能矩阵 | 人 × 技能的表，标 0–4 级，看谁能独立、哪个班缺人，见[模板](templates/skill-matrix.md) | 项目 |
| Slopsquatting | — | 抢注假包名 | AI 代理会编出不存在的软件包名，有人抢先注册同名的恶意包等你装；装新包前先查它是不是真的 | 软件 |
| SMED | Single-Minute Exchange of Die | 快速换型 | 把换型压到 10 分钟以内的方法：先分清停机才能做的（内部作业）和不停机就能做的（外部作业），能挪到停机外的都挪出去，再缩短剩下的 | 产线 |
| SMT | Surface Mount Technology | 表面贴装技术 | 把元件贴到电路板上再过炉焊接的工艺 | 产线 |
| Soft tooling / Hard tooling | — | 软模 / 硬模 | 软模便宜、寿命短，试制用；硬模是量产用的模具。看 EVT、DVT 的数据前，先问零件是哪种模做的 | 产线 |
| SOP | Standard Operating Procedure | 标准作业程序 | 一件事的标准做法。严格说 SOP 管流程（谁、何时、按什么顺序），WI 管一个工位的每个动作；产线上常混着叫 | 产线 |
| Spare part / Wear part | — | 备件 / 易损件 | 备件是现场存着换的；易损件会磨损，要写寿命、到数就换 | 产线 |
| SPC | Statistical Process Control | 统计过程控制 | 用控制图看过程稳不稳；先稳，再谈 Cpk | 质量 |
| SPI | Solder Paste Inspection | 锡膏检测 | 锡膏印完、贴件之前，量每个焊盘上锡膏的体积、面积、高度和偏移，见[SMT 与测试站速查](../../hardware/reference/smt-inspection.md) | 质量 |
| Spike | — | 技术验证 | 短期试做以验证技术路线，对应 Proto | 软件 |
| Sponsor | Project Sponsor | 项目发起人 | 批项目、批钱的管理者；项目经理定不了的事找这个人 | 项目 |
| SQE | Supplier Quality Engineer | 供应商质量工程师 | 管供应商来料质量的人；料有问题先找他们 | 质量 |
| Stage gate | — | 阶段门 | 进下一阶段前的正式判断：证据够不够 | 项目 |
| Staged rollout | — | 灰度发布（灰度放量） | 新版本先放给一部分用户，观察后再放大；开发者也说金丝雀发布（canary）。对应硬件的爬坡，不是试产 | 软件 |
| Staging | — | 预发布环境 | 尽量和正式环境一样的测试环境，上线前先在这里验；对应硬件的 FAT / SAT | 软件 |
| Stripped thread | — | 滑牙 | 螺纹被拧坏，螺丝锁不紧，一直空转 | 质量 |
| T1 | — | 模具首样 | 新模具第一次试模打出来的零件；每个穴都要量 | 产线 |
| Task card | — | 任务卡 | 交给 AI 代理的一页说明：目标、完成标准、不能碰什么 | 软件 |
| Time to restore | — | 恢复时间 | 「失败部署恢复时间」的旧名，旧资料的 DORA 四项之一，也写成 MTTR | 软件 |
| Token | — | 令牌 / 词元 | 两个意思：程序登录用的凭证（令牌），或模型计量文字的单位（词元，算花费用） | 软件 |
| Tolerance | — | 公差 | 尺寸允许的上下偏差，如 ±0.1 mm；越严越贵、越难做 | 质量 |
| Traceability | — | 追溯 | 能从一件产品查到它的批次、物料、参数和时间；围堵多少件全靠它 | 质量 |
| Trial run | — | 试产 | 用真实物料、人和节拍小批跑，找问题；多在 PVT 阶段 | 项目 |
| TWI JI | Training Within Industry, Job Instruction | TWI 工作指导 | 带人的四步：准备、示范、试做、跟进，见[产线培训](../how-to/team-and-training.md) | 项目 |
| UAT | User Acceptance Testing | 用户验收测试 | 让真正的用户按实际用法试，确认能用才接收；对应硬件 SAT | 软件 |
| UPH | Units Per Hour | 每小时产出 | 一小时出几件；理论值 = 3600 ÷ CT；实测值 = 实际产出 ÷ 实际时长，停机已经算在里面，不用再扣。只数良品还是全数，合同写清 | 产线 |
| Waiver | — | 让步接收 | **做完或到货后**才发现不合格，客户书面同意照收这一批；有的公司和 Deviation 合成一种单子 | 质量 |
| WBS | Work Breakdown Structure | 工作分解结构 | 把项目一层层拆成能派给一个人、能估时间的小任务 | 项目 |
| WI | Work Instruction | 作业指导书 | 贴在工位上，一步一图，教一个工位怎么操作。产线上也常直接叫 SOP | 产线 |
| WIP | Work In Progress | 在制品 | 已经开始、还没做完的：线上的半成品，或打开着的 PR | 产线 |
| Won't Fix | — | 不修 | 问题属实但决定不修，须决策人书面接受风险；不算关闭 | 项目 |
| Working copy | git clone / git worktree | 工作副本 | 代码在硬盘上单独的一份，只给一条线用。两种做法：各自克隆（clone），完全分开；工作树（worktree），几份共用一个 git 库。都只隔开代码，隔不开电脑上别的文件和网络，见[隔离](../../software/how-to/run-a-swarm.md#isolation) | 软件 |
| Yield | — | 良率 | 良品数 ÷ 投入数；先说清算不算返工和来料不良 | 质量 |
