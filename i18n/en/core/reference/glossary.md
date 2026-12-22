---
source: core/reference/glossary.md
source_sha: 21f1e71e4170
description: "Chinese–English glossary of project-management, NPI, quality and software-delivery terms, with abbreviations spelled out and short definitions."
---

# Chinese–English glossary

This page is the reference for every term in the handbook, in alphabetical order. To find a term by its Chinese name, use your browser's search (Ctrl+F or ⌘F). The Chinese column helps you match terms when you work with Chinese factories.

- **Category**: Project (projects and meetings), Quality, Line (production lines and equipment), Software.
- **Chinese column**: other names are in parentheses; the Chinese edition uses the name outside them. A slash separates two different meanings or two words.
- **Full name** "—": the term is already the full name, or people do not usually spell it out.
- Add new terms in alphabetical order, with all five columns. The meaning must be clear to someone who has never done the work.

| Term | Full name | Chinese | Meaning | Category |
|---|---|---|---|---|
| 5 Why | — | 五个为什么 | Keep asking why until you reach a level that an action on the system can control; it does not have to be exactly five times | Quality |
| 5W2H | What / When / Where / Who / Why / How / How many | 5W2H 描述法 | Seven questions that describe a problem clearly: what, when, where, who, why it counts as a problem, how it was found, how many | Quality |
| 8D | Eight Disciplines | 8D 问题解决法 | Solving a problem in eight steps, D1–D8: team, description, containment, root cause, choosing the action, putting it in place, prevention, closing; the FACA a customer asks for often follows it | Quality |
| AC / EV | Actual Cost / Earned Value | 已发生成本 / 挣值 | AC is what you have really spent up to today; EV is what the finished work is worth in the budget; see [Cost-down](../../hardware/how-to/cost-down.md) | Project |
| Acceptance criteria | — | 验收标准 | The metrics, test method, sample size and pass limits, confirmed by both sides before the test; changing them is a change | Project |
| Action item | — | 行动项 | Something the meeting decided to do; without an owner and a date it does not count | Project |
| Agent teams / Swarm | — | 蜂群（并行代理） | One person directs several AI agents at the same time, each working along its own line of work | Software |
| AGENTS.md | — | 代理规则文件 | A rules file in the repository root and in each folder: an SOP written for AI agents | Software |
| AI coding agent | — | AI 编码代理 | An AI program that can read and write code and run commands; this handbook does not name a specific tool | Software |
| AIAG | Automotive Industry Action Group | 汽车工业行动集团 | The industry group that publishes quality manuals such as FMEA, PPAP, SPC and MSA; consumer-electronics customers often refer to them too | Quality |
| Alpha | — | 内部试用版 | The version your own people use first, to see whether the functions are right; it matches EVT in hardware | Software |
| AML | Approved Manufacturer List | 合格制造商清单 | About **who makes the part**, and which part number; many factories mix it up with the AVL, so ask which list they mean | Line |
| AOI | Automated Optical Inspection | 自动光学检测 | Cameras and algorithms inspect the appearance automatically; it cannot see solder joints hidden underneath, such as those of a BGA; see [SMT and test stations quick reference](../../hardware/reference/smt-inspection.md) | Quality |
| AP | Action Priority | 措施优先级 | Replaces RPN in the AIAG-VDA FMEA (2019): look at S (severity) first, then O (occurrence) and D (detection), and sort into high, medium or low | Quality |
| APQP | Advanced Product Quality Planning | 先期产品质量策划 | A complete framework for the order in which quality work is done, from project start to mass production; see [Quality tools quick reference](../../hardware/reference/quality-tools.md) | Quality |
| AQL | Acceptance Quality Limit | 接收质量限 | The quality level used to look up a sampling plan; a lot that passes can still have a defect rate above it | Quality |
| Attribute agreement analysis | — | 属性一致性分析 | For an inspection that gives only OK / NG and no reading: have it judge a set of parts whose true condition is known, and count how many it gets right. GR&R does not work for this kind of inspection; see the [worked example](../../hardware/reference/worked-examples.md#aoi-agreement) | Quality |
| Auto-merge | — | 自动合并 | A PR merges into the main branch as soon as all CI checks are green, without anyone clicking; a person decides first whether to turn it on, and writes it down | Software |
| Availability | — | 可用率（稼动率） | Actual running time ÷ planned production time; one of the three factors of OEE. The contract must say whether breaks and planned maintenance are taken out of the planned time | Line |
| AVL | Approved Vendor List | 合格供应商清单 | About **whom you buy from**: only from suppliers on this list; a new supplier has to be approved first | Line |
| AXI | Automated X-ray Inspection | 自动 X 光检测 | Checks solder joints hidden under the chip; checking only samples, or only from straight above, misses defects easily; see [SMT and test stations quick reference](../../hardware/reference/smt-inspection.md) | Quality |
| BAC | Budget at Completion | 完工预算 | What you first planned to spend in total; compare it with the EAC to see whether you will go over | Project |
| Baseline | — | 基线 | The version of a specification, concept, plan or standard that both sides have confirmed and frozen; changing the baseline is a change | Project |
| Beta | — | 外部试用版 | A version for a group of external users, to see whether it stays stable on other machines and with other ways of working; it matches DVT in hardware | Software |
| BGA | Ball Grid Array | 球栅阵列封装 | A package whose solder joints are hidden under the chip; you cannot see them from outside, so they are checked with X-ray | Line |
| Bias | — | 偏倚 | How far the average of many readings is from the true value, checked with a reference part of known value; a GR&R study cannot find it, see [Quality tools quick reference](../../hardware/reference/quality-tools.md#bias) | Quality |
| BOM | Bill of Materials | 物料清单 | All the parts, quantities and versions needed to build one product or one machine | Line |
| Bottleneck | — | 瓶颈 | The slowest station, which sets the capacity of the whole line; improving any other station does not help | Line |
| Branch | — | 分支 | A separate copy taken from the main branch to make changes on; it does not affect the main branch | Software |
| Buffer | — | 缓冲 | Spare days in the schedule, kept visible, with the days left reported every week; see [Build a project schedule](../how-to/build-schedule.md) | Project |
| Build | — | build（试产批次） | The days in EVT, DVT or PVT when the customer makes a batch of products all at once; the date usually does not wait for anyone | Project |
| Burn-in | — | 老化 | Running units with power and heat before shipping, so that those that would soon fail do so first; the stress stays within the specification; see [SMT and test stations quick reference](../../hardware/reference/smt-inspection.md) | Quality |
| Buyoff | — | 验收 | The customer tests item by item against criteria set in advance, and signs when they pass; at the equipment maker's factory it is called FAT, at the customer's factory SAT | Project |
| CA | Corrective Action | 纠正措施 | An action on the root cause of a problem that has happened, so that it does not happen again; preventing a problem that has not happened yet is a preventive action (PA) | Quality |
| Cache hit rate | — | 缓存命中率 | When an agent calls a model, the share of the input that comes straight from the cache; see [Delivery metrics](../../software/reference/delivery-metrics.md) | Software |
| CAPA | Corrective and Preventive Action | 纠正与预防措施 | CA and PA together; it often means the whole company process that manages both. The single report you write for a customer is called a FACA in this handbook | Quality |
| Cavity | — | 模穴（穴） | The hollow in a mold that forms one part; a mold with 2 cavities makes two parts at a time. Dimensions can differ from cavity to cavity, so measure each one separately | Line |
| CCB | Change Control Board | 变更控制委员会 | The fixed group of people who meet regularly to approve changes; a small project needs only one decision maker | Project |
| Change control | — | 变更控制 | Before something already confirmed is changed: assess the impact, get written approval from someone with the authority, and only then do the work; see [Manage a change](../how-to/change-control.md) | Project |
| Change failure rate | — | 变更失败率 | One of the five DORA metrics (instability): the share of releases that need an immediate rollback or an urgent fix; dora.dev now writes "change fail rate" | Software |
| Change log | — | 变更日志 | The one table of all changes on the project; rejected and postponed changes are recorded too | Project |
| Change request (CR) | — | 变更申请 | One page that states what changes, why, and how big the impact is; for engineering changes in hardware it is called an ECR | Project |
| Changeover time | — | 换型时间（换线时间） | From the last good part of one model to the first good part of the next; agree on the start and end points with the customer first | Line |
| CI | Continuous Integration | 持续集成 | Checks that run automatically on every commit; used as a quality gate | Software |
| Clean point | — | 干净点 | The batch, serial number or date from which every unit shipped is guaranteed good; see [Write a FACA report](../how-to/write-faca.md) | Quality |
| CMM | Coordinate Measuring Machine | 三坐标测量机 | A precision machine that measures a part point by point with a probe; often used to check other gauges | Quality |
| CODEOWNERS | — | 代码负责人清单 | A list of who owns which file; when the repository rule is on, a change to these files merges only after the owner approves it | Software |
| Commit | — | 提交 | One saved set of changes, with a note that says what changed | Software |
| Compression ratio (seal) | — | 压缩率（密封圈） | How much of the sealing ring's thickness is pressed away ÷ its original cord diameter. Too little and it leaks; too much and it is hard to assemble and easy to damage | Quality |
| Conditional exit | — | 有条件放行 | Passing a stage gate with open issues; each one needs a temporary action, an owner, a close date, closure criteria and a written risk acceptance | Project |
| Containment | — | 围堵 | First quarantine and check everything, so that no more defects get out; it only stops the damage and does not solve the problem | Quality |
| Contingency reserve | — | 预备金 | Money in the budget kept only for surprises; using it needs approval, and the reason is written down each time | Project |
| Control limits | — | 控制限 | Upper and lower limits calculated from the process's own data; a point outside them means that the process has changed. They are not the specification limits on the drawing | Quality |
| Control Plan | — | 控制计划 | For each key characteristic: how it is controlled, how it is measured, how often, and what to do when it goes out of control | Quality |
| CPI | Cost Performance Index | 成本绩效指数 | EV ÷ AC; below 1 means that you spend more than the budget for the work you have done | Project |
| Cpk | Process Capability Index | 过程能力指数 | How much room there is inside the specification when the process is stable; higher is better, and ≥ 1.33 is a common requirement (a rule of thumb). For how to calculate σ, follow the SPC manual edition your customer uses. This handbook always writes Cpk and Ppk, never all capitals; see [Metrics quick reference](../../hardware/reference/metrics.md) | Quality |
| CPM | Critical Path Method | 关键路径法 | Plan forward and backward to work out the float; the chain with the least float (usually 0) is the critical path; see [Build a project schedule](../how-to/build-schedule.md) | Project |
| Crash rate | — | 崩溃率 | Say first what you divide by: a beta often uses crashes ÷ launches, a staged rollout often uses machines that crashed ÷ machines in the batch; you cannot compare the two directly | Software |
| Crashing | — | 赶工 | Adding people, overtime or expediting to tasks on the critical path to make them shorter; the main cost is money; see [Build a project schedule](../how-to/build-schedule.md) | Project |
| CT | Cycle Time | 节拍（周期时间） | How many seconds pass between one finished unit and the next; for a whole line, look at the slowest station. The pace worked out backward from customer demand is called takt time, which is a different number | Line |
| Decision log | — | 决策记录 | One line per decision: date, what was decided, and why; a decision that is overturned is crossed out and points to the new one | Project |
| Definition of done / Completion criteria | — | 完成标准 | What must be true before the work counts as finished, written as items that can be answered "yes" or "no"; a task card must have them | Project |
| Deployment frequency | — | 部署频率 | One of the five DORA metrics (throughput): how often a new version reaches users | Software |
| Deployment rework rate | — | 部署返工率 | One of the five DORA metrics (instability), added in 2024: the share of all releases that were unplanned and made only to handle a production problem | Software |
| Deviation | — | 偏差许可 | You ask **before** you do it: the customer agrees in writing that you may depart from the specification, for a limited quantity or time. If you find it only after the parts are made or delivered, it is a waiver | Quality |
| DFA | Design for Assembly | 可装配性设计 | How easy the product design is to assemble: few parts, no way to put them in wrong, easy to hold | Line |
| DFM | Design for Manufacturing | 可制造性设计 | How easy the product design is to make, and to make in volume; tell the customer about the weak points before the mold or the equipment is built | Line |
| Dispensing | — | 点胶 | Putting glue on the product along a path; common defects are broken glue beads, glue overflow and a bead width out of tolerance | Line |
| DOE | Design of Experiments | 实验设计 | Changing several parameters together in a planned way, to find with few tests which one matters most and which combination is best | Quality |
| DORA | DevOps Research and Assessment | DORA 五项指标 | A long-running research program on software delivery. Its five metrics: lead time for changes, deployment frequency, failed deployment recovery time, change failure rate, deployment rework rate; see [Delivery metrics](../../software/reference/delivery-metrics.md). Older material lists four | Software |
| DR | Design Review | 设计评审 | Before the equipment is built, your team and the customer review the concept together; it is frozen when the customer signs, and any later edit is a change | Project |
| DRI | Directly Responsible Individual | 唯一负责人（直接负责人） | Only one per task; the name some customers use. This handbook mostly writes "owner" | Project |
| DVT | Design Verification Test | 设计验证测试阶段 | Proves that the design meets the full specification, including reliability; it matches beta in software | Project |
| EAC | Estimate at Completion | 完工预估成本（预计总成本） | What you have already spent + what you still expect to spend; compare it with the budget | Project |
| ECD | Estimated Completion Date | 预计完成日期 | The same as "current due date" in the MIL | Project |
| ECN | Engineering Change Notice | 工程变更通知 | Tells everyone what changes, from which unit the new version is used, and what happens to old stock; issued only after the ECR is approved | Line |
| ECO | Engineering Change Order | 工程变更指令 | After the ECR is approved, it says what to change and who does it. Companies differ on whether it comes before or after the ECN, and some use one form for both; this handbook calls both ECN; see [Materials and change management quick reference](../../hardware/reference/materials-and-changes.md) | Production line |
| ECR | Engineering Change Request | 工程变更申请 | A request to change a design or a process, with the reason and the impact; the ECN is issued only after it is approved | Line |
| Effectivity | — | 生效点 | The day, batch or serial number from which the new version is used; write it down when the change is approved | Project |
| EHS | Environment, Health and Safety | 环境、健康与安全 | The department in charge of safety, health and the environment at the customer's factory; ask them in writing at kickoff which local requirements the equipment must meet | Project |
| Emergency change | — | 紧急变更 | Approved verbally and done first, with the paperwork completed afterward; only the paperwork comes later, not the approval | Project |
| Entry / Exit criteria | — | 进入标准 / 退出标准 | The conditions that must be met before a phase starts and before it ends; both are written when the phase starts | Project |
| EOD | End of Day | 当天下班前 | It does not say whose day it is; when you write to a customer, state the day, the time and whose time | Project |
| EOL | End of Life | 停产 | The supplier no longer makes this part, so find a substitute or buy a last batch; on a production line it can also mean "end of line" | Line |
| ERS | Equipment Requirement Specification | 设备需求规格书 | What the customer requires of the equipment maker: capacity, yield, dimensions, safety; the quote is based on it, and the acceptance is based on it plus the item-by-item reply that both sides confirmed. Also often called URS (user requirement specification) | Project |
| Escalation | — | 升级 | When an issue is still stuck at the time limit, you go one level up, with what you have tried and the decision you need | Project |
| Escape | — | 流出 / 漏杀 | A defect was not stopped and reached the next station or the customer; a FACA has a separate escape cause. In inspection it also means a missed defect | Quality |
| ETA | Estimated Time of Arrival | 预计到达时间 | When the goods will arrive; in conversation, also used to ask when something will be ready | Project |
| ETC | Estimate to Complete | 完工尚需估算 | What you still have to spend from today until the work is done; AC + ETC = EAC | Project |
| EVT | Engineering Verification Test | 工程验证测试阶段 | Proves that the design can do what it should; appearance and yield are not the focus yet. It matches alpha in software | Project |
| FA | Failure Analysis | 失效分析 | Taking a defective unit apart and looking for evidence of why it failed | Quality |
| FACA | Failure Analysis & Corrective Action | 失效分析与纠正措施 | The problem report for the customer: symptom, containment, root cause, actions, verification, prevention; see [Write a FACA report](../how-to/write-faca.md) | Quality |
| FAI | First Article Inspection | 首件检验 | The first unit of a new product or a new version, measured item by item against the drawing; after a changeover or a material change, usually only the key items are checked. Batch production starts only when it passes. Aerospace customers mean something different by FAI; see [first articles and samples](../../hardware/reference/quality-tools.md#first-article-samples) | Quality |
| Failed deployment recovery time | — | 失败部署恢复时间 | One of the five DORA metrics (throughput): when a release causes a failure, the time from finding it until service is restored; the old name is "time to restore" | Software |
| False reject / Overkill | — | 过杀（误判） | A good part is judged NG, which wastes capacity and money; look at it together with escapes | Quality |
| Fast tracking | — | 快速跟进 | Overlapping tasks that normally come one after the other; the main cost is rework and quality risk; see [Build a project schedule](../how-to/build-schedule.md) | Project |
| FAT | Factory Acceptance Test | 厂内验收 | Done at the equipment maker's factory before shipping; items that fail are fixed first, or a conditional exit is agreed | Project |
| FCT | Functional Test | 功能测试 | Power up the whole board or product and run its functions; it tells you that something is broken, but not always where | Line |
| Feature flag | — | 功能开关 | Turns a feature on or off without releasing a new version; it matches the effective point of an ECN | Software |
| Feeding buffer | — | 接驳缓冲 | Spare time placed where a side chain joins the critical path | Project |
| Fetch | — | 拉取 | Getting the latest commits from the remote repository; an agent does this before it reports progress, or the numbers are old | Software |
| Fishbone / Ishikawa | — | 鱼骨图（石川图） | List possible causes under people, machine, material, method, measurement and environment (5M1E), then rule them out one by one | Quality |
| Fixture | — | 治具（夹具） | A tool shaped to the product that locates and holds it; when a product dimension changes, the fixture most likely has to change too | Line |
| Flaky test | — | 不稳定测试 | A test that sometimes passes and sometimes fails; it teaches people to ignore red (failed) checks | Software |
| Float / Slack | — | 浮动时间 | How many days a task can be late without moving the project's finish date | Project |
| FMEA | Failure Mode and Effects Analysis | 失效模式与影响分析 | List in advance what could go wrong, how serious it would be and how to prevent it; for a design it is called DFMEA, for a process PFMEA | Quality |
| FPY | First Pass Yield | 直通率 | Units that pass the first time, without rework ÷ units started. For one station it is FPY; strictly speaking, all stations multiplied together are RTY. When you report it, say whether it is one station or the whole line | Quality |
| GA | General Availability | 正式发布 | The official version, open to all users; it matches MP in hardware | Software |
| Golden sample | — | 金样（标准样） | A sample with a known result that both sides have confirmed, used to confirm that inspection equipment judges correctly and to compare the new line with the original, but not in place of a calibration standard; it is usually a good part, and for a line transfer typical defective parts are sealed with it. A sample right at the limit is called a limit sample | Quality |
| GR&R | Gauge Repeatability & Reproducibility | 量具重复性与再现性 | Different people measure the same parts several times, to see how much error comes from the gauge and from the people; if the gauge cannot be trusted, no number after it can be used. Also written GRR | Quality |
| HALT | Highly Accelerated Limit Test | 高加速极限试验 | In the design phase, stressing prototypes until they fail, to find the weakest points; it has no pass or fail and does not prove lifetime | Quality |
| Handoff note | — | 交接说明 | What you leave when a line of work is not finished and another agent or person takes over: what is left, where the code is, what was tried and did not work, the next step; see the [template](../../software/reference/handoff-template.md) | Software |
| Handover | — | 移交 | Giving the line, the documents, the spare parts and the training to the customer, who signs for each item and runs it from then on; see the [handover list template](templates/handover-list.md) | Project |
| Handover sheet | — | 交接单 | The table both sides sign when a project changes its PM: each line has the content and whether it has been verified; see [Take over a project midway](../how-to/take-over-project.md) | Project |
| HASS | Highly Accelerated Stress Screening | 高加速应力筛选 | In mass production, screening out manufacturing defects with fast temperature changes and vibration, often beyond the specification; the limits must first be found with HALT | Quality |
| HiP | Head-in-Pillow | 枕头效应 | The BGA ball and the solder paste touched but did not melt together; sometimes the joint still conducts, and breaks after some time in use | Quality |
| Horizontal deployment | — | 横向展开 | Take an action from one line, check the other lines and projects of the same kind, and apply it there; also called read-across, or in speech "roll out" | Quality |
| ICT | In-Circuit Test | 在线测试 | Probes check the board for opens, shorts and component values; in an email, ICT after a time means Indochina Time (UTC+7) | Line |
| Incident | — | 线上故障 | A production problem that affects users; stop the damage first (often with a rollback), then find the cause; it matches a line abnormality in hardware | Software |
| IPC | — | 电子组装标准（IPC 协会） | Standards that decide whether solder joints and boards are acceptable; the best known is IPC-A-610. The association was renamed Global Electronics Association in 2025 | Quality |
| IPPC | International Plant Protection Convention | 国际植物保护公约 | The IPPC mark on solid wood crates and pallets shows that the wood was treated against pests under the international standard ISPM 15; without it, customs may hold equipment shipped to another country | Project |
| IQC | Incoming Quality Control | 来料检验 | Material is checked when it arrives, before it goes onto the line; the check during production is called IPQC (in-process quality control), and the check before shipping OQC | Quality |
| Is / Is not | — | 对比分析 | Where the problem appears and where it does not; the difference is often the clue | Quality |
| Kappa | — | Kappa 系数 | How well an inspection agrees with the reference judgment, after you take out what happens by chance; 1 means full agreement. It gives overkill and escapes the same weight, so look at the escape rate first; see the [worked example](../../hardware/reference/worked-examples.md#aoi-agreement) | Quality |
| Kickoff | — | 项目启动会 | The first formal meeting with the customer, to agree on scope, acceptance, dates, contacts and rules | Project |
| Lead agent | — | 主代理 | The agent that checks the work against the task card item by item and writes the summary; it does not change code, does not merge, and is not the one who gives the go-ahead | Software |
| Lead time for changes | — | 变更前置时间 | One of the five DORA metrics (throughput): the time from commit until users can use the change; dora.dev now writes "change lead time" | Software |
| Leak test | — | 气密测试 | Fill the product with air and see how much the pressure drops in a set time, to judge whether it leaks | Quality |
| Least privilege | — | 最小权限 | Give only the permissions this task needs, and take them back afterward; for an AI agent, the written form is the permission sheet | Software |
| Lessons learned | — | 经验教训 | What went right and what went wrong, written down at close-out to improve the process or the standards, not only to write a document; see the [project review report template](templates/retrospective.md) | Project |
| Lethal trifecta | — | 致命三件套 | One AI agent can read private data, reads content written by outsiders, and can send things out, all at the same time; then one hidden sentence is enough to leak data; see [Set permissions for AI agents](../../software/how-to/agent-permissions.md) | Software |
| Limit sample | — | 限度样本（极限样品） | A sample marked as the boundary of what is acceptable. Usually it is the part that is only just acceptable; some factories also seal one that is only just not acceptable. The label says which one it is; see [kinds of samples](../../hardware/reference/quality-tools.md#first-article-samples) | Quality |
| Line balance | — | 平衡率（线平衡） | The sum of all station CTs ÷ (bottleneck CT × number of stations); the higher it is, the less waiting there is | Line |
| Line stop | — | 停线 | The line stops when it reaches the agreed defect limit. This handbook uses "3 defective parts in a row, or 5 defective parts in total within 1 hour, counting only the same defect at the same process step (station)"; in practice, follow what you agreed with the customer. Starting production again is called restarting the line | Line |
| Line transfer | — | 转产 | Moving a line to another factory; record the baseline of the original line first, then compare in the new factory; see [Move a production line to an overseas factory](../../hardware/how-to/line-transfer.md) | Project |
| Long lead time item | — | 长交期料 | Material whose lead time is longer than the slack in the plan; order it as soon as the design is frozen; if that is too late, get written agreement to pre-order it or lock in capacity before the freeze | Line |
| LTB | Last Time Buy | 最后一次购买 | After a supplier announces EOL, buy everything you will still need in one order, before the last order date; start validating a substitute part at the same time, or you run out when the stock is used up | Line |
| Main branch (`main`) | — | 主分支 | The one version of the code that everybody goes by; it matches the current controlled version of a document | Software |
| Meeting minutes | — | 会议纪要 | Sent within 2 hours after the meeting: decisions, action items, owners, dates; no reply from the other side does not mean agreement | Project |
| Merge | — | 合并 | Putting the changes of a branch into the main branch | Software |
| Merge queue | — | 合并队列 | PRs that have passed the gates wait in a line. Each one is combined with the latest main branch and the PRs ahead of it, the checks run again, and it merges by itself when they are green. Adding a PR to the queue counts as saying "merge"; see [Merge order](../../software/how-to/run-a-swarm.md#merge-order) | Software |
| MES | Manufacturing Execution System | 制造执行系统 | The system in which a factory records which stations each product passed and with what result; equipment has to connect to it, so talk about the interface early | Line |
| MIL | Master Issue List | 问题清单（问题总清单） | The one table of all issues on the project, with one owner and one date each, tracked until they close. Also called an Open Issue List; it has nothing to do with the US military standards (MIL-STD) | Project |
| Milestone | — | 里程碑 | A key date promised to the customer, such as DR, FAT or SAT | Project |
| Mold insert | — | 镶件 | A piece of a mold that can be taken out and replaced on its own; if a dimension is wrong, you replace only this piece and not the whole mold | Line |
| Monorepo | — | 单仓库 | One repository that holds several projects; each change touches only one folder | Software |
| MP | Mass Production | 量产 | Full-scale production; before you announce it, pass the mass-production readiness check | Project |
| MRB | Material Review Board | 物料评审 | What to do with material that fails: return, sort, rework, or accept by concession; people with the authority decide in writing; see [Materials and change management quick reference](../../hardware/reference/materials-and-changes.md) | Quality |
| MSA | Measurement System Analysis | 测量系统分析 | First confirm that the numbers from the gauge can be trusted; the most common method is GR&R | Quality |
| MSL | Moisture Sensitivity Level | 湿敏等级 | How soon a component must be soldered after its bag is opened; MSL 1 has no limit, MSL 3 is 168 hours | Line |
| MTBF | Mean Time Between Failures | 平均故障间隔 | How long equipment runs on average between failures; longer is better. Used for equipment that can be repaired | Line |
| MTTR | Mean Time To Repair | 平均修复时间 | How long a repair takes on average; shorter is better. Older software material uses it for "time to restore" | Line |
| ndc | Number of Distinct Categories | 可区分类别数 | How many groups the gauge can sort the product into; 5 or more is acceptable (rule of thumb); see the [quality tools quick reference](../../hardware/reference/quality-tools.md#msa) | Quality |
| NG | No Good | 不良品 | A unit judged as failing; a passing unit is called OK. This is factory language in Asia. To customers who are native English speakers, say "reject" or "bad part" | Quality |
| NPI | New Product Introduction | 新产品导入 | The whole path of a new product from design to stable mass production, in the phases EVT, DVT, PVT and MP | Project |
| NRE | Non-Recurring Engineering | 一次性开发费 | Costs you pay only once, such as development, fixtures and test programs; usually quoted apart from the unit price; the quote must say whether scrap from trial builds is included | Project |
| Occurrence | — | 发生原因 / 发生度 | In a FACA: why the defect was made. In an FMEA: a score from 1 to 10 for how often it happens | Quality |
| OEE | Overall Equipment Effectiveness | 设备综合效率 | Availability × performance × quality: how much of the planned production time really makes good parts; a part that is good only after rework does not count | Line |
| On-call | — | 值班 | Deciding in advance who is ready at any time to handle a production incident right away; it matches on-site support in hardware | Software |
| On-site support | — | 驻场 | People stay at the customer's factory after the equipment arrives; before they leave, confirm that the customer can handle it alone | Project |
| OQC | Outgoing Quality Control | 出货检验 | Finished products are checked once more before shipping, often by AQL sampling; a lot that passes can still contain defects | Quality |
| ORT | Ongoing Reliability Test | 持续可靠性测试 | During mass production, taking a few units from the line at regular times for reliability tests, to see whether what you make now has become worse | Quality |
| Outlier | — | 离群值（异常值） | A reading far away from the others; remove it only with evidence that it was measured or recorded wrongly, and report the result before and after; never remove the reading of a part that is really bad; see [Write a FACA report](../how-to/write-faca.md#honest-data) | Quality |
| Owner | — | 负责人 | The one person who answers for the result; write a name, not a department | Project |
| Pareto | — | 柏拉图 | Defects sorted from most to least; work first on the few that make up most of the total | Quality |
| PCB / PCBA | Printed Circuit Board (Assembly) | 印制电路板 / 贴好件的电路板 | A PCB is the bare board; a PCBA is the board with the components soldered on | Line |
| PCN | Product Change Notification | 产品变更通知 | A notice from the original manufacturer: the part is still sold, but its process, factory, material or marking has changed; the notice for a stop of production has another name, often PDN | Line |
| Percentage point | — | 百分点 | The difference between two percentages, by simple subtraction; from 95% to 98% is up 3 percentage points, not up 3% | Quality |
| Permission sheet | — | 权限单 | This handbook's own name: one sheet shared by all lines of the same type. It says what they may read, write and connect to, the spending cap, who approved it, until when, and who revokes access if something goes wrong. If the permissions change, fill it in and test it again; see [Set permissions for AI agents](../../software/how-to/agent-permissions.md#5) | Software |
| PL | Performance Level | 性能等级 | How reliable one safety function is (such as stopping when a light curtain is blocked), from a to e, with e the highest; the required level is called PLr, and the achieved PL must not be lower; see [Machine safety acceptance quick reference](../../hardware/reference/machine-safety.md) | Line |
| PLC | Programmable Logic Controller | 可编程逻辑控制器 | The industrial computer that controls the machine's motions; back up its program before a line transfer or a modification | Line |
| PM | Project Manager | 项目经理 | Responsible for scope, dates, cost and closing issues; when an equipment department says PM, it may mean preventive maintenance | Project |
| PO | Purchase Order | 采购订单 | The formal order a buyer sends to a supplier: what, how many, at what price, by which day. *Release the PO* means place the order | Project |
| Poka-yoke | — | 防呆（防错） | A design that makes it impossible to assemble wrongly, or stops a mistake at once, without relying on reminders. In English also called mistake-proofing | Quality |
| Postmortem | — | 事故复盘 | Written after an incident is over: what happened, why it went wrong, why no check stopped it, and how to stop it from coming back. It changes the process and blames nobody; 5 lines are usually enough, see [Review](../../software/tutorial/07-retro.md#five-lines); it matches FACA / 8D | Software |
| PPAP | Production Part Approval Process | 生产件批准程序 | A set of evidence for the customer that the production process is ready. Level 1: only the warrant (PSW). Level 2: plus samples and some of the documents. Level 3: plus samples and all the documents, the most common. Level 4: whatever the customer asks for. Level 5: samples and all the documents stay at the factory, and the customer reviews them there | Quality |
| Ppk | Process Performance Index | 过程性能指数 | The formula is like Cpk, but σ is the total variation of all the data (long term), while Cpk usually takes the variation within subgroups (short term); if it is much lower than Cpk, the process drifts between batches or shifts | Quality |
| ppm / DPPM | (Defective) Parts Per Million | 百万分之几 / 每百万件不良数 | A unit for very low defect rates; 1% = 10,000 ppm | Quality |
| PR | Pull Request | 合并请求 | Changes on a branch, submitted for review and merged into the main branch when they pass; one line of work submits one at a time | Software |
| Project charter | — | 立项书 | States why we do the project, what counts as success, how much it costs, when it is due and who is responsible; the project starts only after it is approved | Project |
| Prompt injection | — | 提示注入 | Web pages, emails or files from outside contain instructions, and an AI agent may follow them as if they were orders. Nothing stops it completely, so permissions are the safety net; see [Set permissions for AI agents](../../software/how-to/agent-permissions.md) | Software |
| Proto | Prototype | 原型 | Before EVT: make a few to see whether the idea works; it matches a spike in software | Project |
| PSW | Part Submission Warrant | 零件提交保证书 | The page on which the supplier signs that the parts meet the customer's requirements; for what else each level needs, see PPAP | Quality |
| Punch list | — | 遗留项清单 | The issues still open after acceptance; each one needs an owner, a close date and closure criteria | Project |
| PVT | Production Validation Test | 生产验证测试阶段 | A small batch made with the equipment, people and process of mass production, to prove that production is stable; it matches the release candidate in software | Project |
| QFN | Quad Flat No-lead | 方形扁平无引脚封装 | A package whose main solder joints are underneath, so you cannot see them from outside and check them with X-ray; no solder up the side does not mean a bad joint | Line |
| Quality gate | — | 质量门 | A checkpoint that lets nothing through unless it passes; on a production line it is an inspection station, in software it is CI | Quality |
| RACI | Responsible / Accountable / Consulted / Informed | 责任分配矩阵 | For each task: who does it (R), who makes the call and answers for it (A, only one), who is asked first (C), who is told afterward (I) | Project |
| Ramp-up | — | 爬坡 | The time from the start of mass production until the planned capacity is reached; watch UPH, yield and OEE every week | Project |
| RC | Release Candidate | 发布候选 | The version that is ready to become the official release; if there is no major problem, it ships. It matches PVT in hardware, and the release pipeline is validated with it | Software |
| Rebase | — | 变基 | Moving a branch onto the latest main branch and replaying its commits there; if there is a conflict, an agent should stop and report | Software |
| Repository | — | 仓库 | The place that holds all the code and the history of its changes | Software |
| Residual risk | — | 剩余风险 | The risk that is left after the actions are in place; to move on with it, the decision maker must accept it in writing | Project |
| Rev. | Revision | 版本 | The version of a drawing, specification or report, such as Rev.B; before you discuss acceptance or a change, check that you both have the same version | Project |
| Revert | — | 撤销（提交） | A new commit that cancels an earlier change; often used to undo a merge | Software |
| Review agent | — | 审查代理 | An agent that looks at the current state before work starts, with read-only access, and hands back suggestions with evidence; checking a PR after the work is handed in is a different job, the PR review | Software |
| RFC | Request for Comments | 征求意见稿 | A written proposal for a larger change, shared for comments first; it matches an ECR | Software |
| RFQ | Request for Quotation | 询价 | The customer sends the requirements and asks several companies to quote; clear up what is not clear before you quote | Project |
| Risk acceptance | — | 风险接受 | Someone with the authority writes that they know the risk and agree to move on with it; a verbal yes does not count | Project |
| Rollback | — | 回滚 | Going back to the previous version when the new one has a problem; software can go back, hardware that has shipped cannot, and this is the biggest difference between the two | Software |
| Root cause | — | 根因 | The cause that, once removed, keeps the problem from happening again; it needs evidence: you can reproduce the problem and make it go away | Quality |
| RPN | Risk Priority Number | 风险优先数 | The old way to rank items in an FMEA: severity × occurrence × detection; the new edition uses AP instead | Quality |
| RSS | Root Sum Square | 平方和开根号 | A way to calculate a tolerance stack that assumes the errors partly cancel out; use it only when its conditions are met; see [DFM/DFA review](../../hardware/how-to/dfm-dfa-review.md#tolerance-stack) | Quality |
| RTY | Rolled Throughput Yield | 滚动直通率 | The FPY of all stations multiplied together: the share of units that pass every station the first time; 98% × 97% × 99% ≈ 94.1%. Some Six Sigma material calculates each station from the number of defects, not the number of units, so ask which one before you compare | Quality |
| Rule of three | — | 三倍法则 | If N units in a row have 0 defects, the defect rate is no higher than about 3 ÷ N, at 95% confidence | Quality |
| Runbook | — | 运行手册 | For common failures: how to tell what is wrong, how to handle it and who to contact | Software |
| Safe Launch | — | 量产初期加严控制 | More measurements and more inspection for the first period of mass production; write down before it starts which data you will look at and when it can end | Quality |
| Safety distance | — | 安全距离 | The shortest allowed distance from a light curtain to the danger point: the hand must take longer to get there than the machine takes to stop. Recalculate it at acceptance with the measured stopping time; ISO 13855 calls it separation distance; see [how to calculate it](../../hardware/reference/machine-safety.md#distance) | Line |
| SAT | Site Acceptance Test | 现场验收 | After the equipment is installed at the customer's factory, it is tested again with the local people, material and environment | Project |
| SC | Special Characteristic | 关键特性 | A dimension or property that affects safety, function or a customer requirement when it is off; it is marked and controlled separately | Quality |
| SCAR | Supplier Corrective Action Request | 供应商纠正措施要求 | A formal request to a supplier: explain the root cause, the fix, and how you will stop it from happening again; often answered in 8D form | Quality |
| Scope creep | — | 范围蔓延 | The work grows little by little, while the dates and the cost stay the same and nothing is recorded | Project |
| Screw fastening | — | 锁付（锁螺丝） | Driving screws automatically while watching the torque and its curve; common defects are raised screws, stripped threads and missing screws | Line |
| Secret scan | — | 密钥扫描 | A search of the files and the full commit history for passwords and keys committed by mistake; a must before a repository goes public for the first time | Software |
| Self-discharge | — | 自放电 | A battery slowly loses charge even when nobody uses it; subtract this when you calculate a battery life of several years | Line |
| Separation distance | — | 安全距离 | Also called the safety distance: the shortest distance from a light curtain or a two-hand control to the hazard, long enough that a hand cannot get there before the machine stops; calculated from the measured stopping time, see [Machine safety acceptance quick reference](../../hardware/reference/machine-safety.md#distance) | Line |
| Sign-off | — | 签字认可 | Written approval by someone with the authority; without it, FAT and SAT have not passed | Project |
| Sink mark | — | 缩水 | A thick area of a molded part cools slowly, and the surface there sinks in | Quality |
| Skill Matrix | — | 技能矩阵 | A table of people × skills with levels 0–4 that shows who can work alone and which shift is short of people; see the [template](templates/skill-matrix.md) | Project |
| Slopsquatting | — | 抢注假包名 | AI agents make up names of software packages that do not exist; someone registers such a name with a harmful package and waits for you to install it; check that a new package is real before you install it | Software |
| SMED | Single-Minute Exchange of Die | 快速换型 | A method for getting changeover under 10 minutes: separate the work that needs the machine stopped (internal) from the work that does not (external), move everything you can to external, then shorten what is left | Line |
| SMT | Surface Mount Technology | 表面贴装技术 | Placing components on a board and soldering them in an oven | Line |
| Soft tooling / Hard tooling | — | 软模 / 硬模 | Soft tooling is cheap, has a short life and is used for trial parts; hard tooling is the mold for mass production. Before you read EVT or DVT data, ask which one made the parts | Line |
| SOP | Standard Operating Procedure | 标准作业程序 | The standard way to do a job. Strictly speaking, an SOP covers the process (who, when, in what order) and a WI covers each motion at one station; on the line the two names are often mixed | Line |
| Spare part / Wear part | — | 备件 / 易损件 | A spare part is kept on site for replacement. A wear part wears out, so write down its life and change it when the count is reached | Line |
| SPC | Statistical Process Control | 统计过程控制 | Control charts show whether a process is stable; make it stable first, then talk about Cpk | Quality |
| SPI | Solder Paste Inspection | 锡膏检测 | After the solder paste is printed and before parts are placed, measures the volume, area, height and offset of the paste on each pad; see [SMT and test stations quick reference](../../hardware/reference/smt-inspection.md) | Quality |
| Spike | — | 技术验证 | A short trial to check whether a technical approach works; it matches Proto in hardware | Software |
| Sponsor | Project Sponsor | 项目发起人 | The manager who approves the project and the money; decisions that the project manager cannot make go to this person | Project |
| SQE | Supplier Quality Engineer | 供应商质量工程师 | The person who manages the quality of material from suppliers; go to them first when material has a problem | Quality |
| Stage gate | — | 阶段门 | The formal decision before the next phase starts: is there enough evidence? | Project |
| Staged rollout | — | 灰度发布（灰度放量） | Releasing to some of the users first, watching, then releasing to more; developers also call it a canary release. It matches ramp-up in hardware, not the trial run | Software |
| Staging | — | 预发布环境 | A test environment as close as possible to the real one, where a version is checked before release; it matches FAT / SAT in hardware | Software |
| Stripped thread | — | 滑牙 | The thread is damaged by the screw, so the screw keeps turning and never gets tight | Quality |
| T1 | — | 模具首样 | The parts from the first trial of a new mold; measure every cavity | Line |
| Task card | — | 任务卡 | A one-page brief for an AI agent: the goal, the completion criteria and what it must not touch | Software |
| Time to restore | — | 恢复时间 | The old name of "failed deployment recovery time"; one of the four DORA metrics in older material, also written as MTTR | Software |
| Token | — | 令牌 / 词元 | Two meanings: a credential that a program uses to sign in, or the unit in which a model counts text (used to work out the cost) | Software |
| Tolerance | — | 公差 | How far a dimension may be off in each direction, such as ±0.1 mm; the tighter it is, the more expensive and the harder to make | Quality |
| Traceability | — | 追溯 | From one product you can find its batch, materials, parameters and time; it decides how many units you have to contain | Quality |
| Trial run | — | 试产 | A small batch with real material, people and cycle time, to find problems; mostly in PVT | Project |
| TWI JI | Training Within Industry, Job Instruction | TWI 工作指导 | Four steps for teaching someone: prepare, demonstrate, try out, follow up; see [Line training and running a small team](../how-to/team-and-training.md) | Project |
| UAT | User Acceptance Testing | 用户验收测试 | Real users try it the way they will use it, and accept it only when it works for them; it matches SAT in hardware | Software |
| UPH | Units Per Hour | 每小时产出 | How many units come out in one hour; the theoretical value = 3600 ÷ CT; the measured value = actual output ÷ actual time, so downtime is already included and must not be subtracted again. The contract must say whether only good parts count | Line |
| Waiver | — | 让步接收 | The parts are **already made or delivered** when you find that they do not meet the specification, and the customer agrees in writing to accept this batch; some companies use one form for this and for a deviation | Quality |
| WBS | Work Breakdown Structure | 工作分解结构 | The project broken down level by level into small tasks that one person can take and whose time you can estimate | Project |
| WI | Work Instruction | 作业指导书 | Posted at the station, one picture per step; it teaches how to work at that station. On the line it is often simply called an SOP | Line |
| WIP | Work In Progress | 在制品 | Started but not finished: half-built units on the line, or open PRs | Line |
| Won't Fix | — | 不修 | The issue is real, but the decision is not to fix it; the decision maker must accept the risk in writing. It does not count as closed | Project |
| Working copy | git clone / git worktree | 工作副本 | A separate copy of the code on disk, used by one line of work only. There are two ways: a clone for each line, fully separate; or worktrees, where several copies share one git database. Both separate only the code, not the other files on the computer or the network; see [Isolation](../../software/how-to/run-a-swarm.md#isolation) | Software |
| Yield | — | 良率 | Good units ÷ units started; say first whether rework and incoming-material defects are counted | Quality |
