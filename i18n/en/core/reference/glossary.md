---
source: core/reference/glossary.md
source_sha: d0224531f369
description: "Chinese–English glossary of project-management, NPI, quality and software-delivery terms, with abbreviations spelled out and short definitions."
---

# Chinese–English glossary

This page is the reference for every term in the handbook, in alphabetical order. To find a term by its Chinese name, use your browser's search (Ctrl+F or ⌘F). The Chinese column helps you match terms when you work with Chinese factories.

- **Category**: Project (projects and meetings), Quality, Line (production lines and equipment), Software.
- **Chinese column**: other names are in parentheses. A slash separates two different meanings or two words.
- **Full name** "—": the term is already the full name, or people do not usually spell it out.
- Add new terms in alphabetical order, with all five columns. The meaning must be clear to someone who has never done the work.

| Term | Full name | Chinese | Meaning | Category |
|---|---|---|---|---|
| 5 Why | — | 五个为什么 | Keep asking why until you reach a level that an action on the system can control; it does not have to be exactly five times | Quality |
| 5W2H | What / When / Where / Who / Why / How / How many | 5W2H 描述法 | Seven questions that describe a problem clearly: what, when, where, who, why it counts as a problem, how it was found, how many | Quality |
| 8D | Eight Disciplines | 8D 问题解决法 | Solving a problem in eight steps, D1–D8: team, description, containment, root cause, choosing the action, putting it in place, prevention, closing; the FACA a customer asks for often follows it | Quality |
| Acceptance criteria | — | 验收标准 | The metrics, test method, sample size and pass limits, confirmed by both sides before the test; changing them is a change | Project |
| Action item | — | 行动项 | Something the meeting decided to do; without an owner and a date it does not count | Project |
| Agent teams / Swarm | — | 蜂群（并行代理） | One person directs several AI agents at the same time, each working along its own line of work | Software |
| AGENTS.md | — | 代理规则文件 | A rules file in the repository root and in each folder: an SOP written for AI agents | Software |
| AI coding agent | — | AI 编码代理 | An AI program that can read and write code and run commands; this handbook does not name a specific tool | Software |
| AIAG | Automotive Industry Action Group | 汽车工业行动集团 | The industry group that publishes quality manuals such as FMEA, PPAP, SPC and MSA; consumer-electronics customers often refer to them too | Quality |
| Alpha | — | 内部试用版 | The version your own people use first, to see whether the functions are right; it matches EVT in hardware | Software |
| AOI | Automated Optical Inspection | 自动光学检测 | Cameras and algorithms inspect the appearance automatically; it cannot see solder joints hidden underneath, such as those of a BGA; see [SMT and test stations quick reference](../../hardware/reference/smt-inspection.md) | Quality |
| AP | Action Priority | 措施优先级 | Replaces RPN in the AIAG-VDA FMEA (2019): look at S (severity) first, then O (occurrence) and D (detection), and sort into high, medium or low | Quality |
| APQP | Advanced Product Quality Planning | 先期产品质量策划 | A complete framework for the order in which quality work is done, from project start to mass production; see [Quality tools quick reference](../../hardware/reference/quality-tools.md) | Quality |
| AQL | Acceptance Quality Limit | 接收质量限 | The quality level used to look up a sampling plan; a lot that passes does not have to have a defect rate below it | Quality |
| Auto-merge | — | 自动合并 | A PR merges into the main branch as soon as all CI checks are green, without anyone clicking; a person decides first whether to turn it on, and writes it down | Software |
| Availability | — | 可用率（稼动率） | The share of planned production time in which the equipment is really running; one of the three factors of OEE | Line |
| AVL | Approved Vendor List | 合格供应商清单 | You may buy only from suppliers on this list; a new supplier has to be approved first | Line |
| Baseline | — | 基线 | The version of a specification, concept, plan or standard that both sides have confirmed and frozen; changing the baseline is a change | Project |
| Beta | — | 外部试用版 | A version for a group of external users, to see whether it stays stable on other machines and with other ways of working; it matches DVT in hardware | Software |
| BGA | Ball Grid Array | 球栅阵列封装 | A package whose solder joints are hidden under the chip; you cannot see them from outside, so they are checked with X-ray | Line |
| BOM | Bill of Materials | 物料清单 | All the parts, quantities and versions needed to build one product or one machine | Line |
| Bottleneck | — | 瓶颈 | The slowest station, which sets the capacity of the whole line; improving any other station does not help | Line |
| Buffer | — | 缓冲 | Spare days in the schedule, kept visible, with the days left reported every week; see [Build a project schedule](../how-to/build-schedule.md) | Project |
| Build | — | build（试产批次） | The days in EVT, DVT or PVT when the customer makes a batch of products all at once; the date usually does not wait for anyone | Project |
| Buyoff | — | 验收 | The customer tests item by item against criteria set in advance, and signs when they pass; at the equipment maker's factory it is called FAT, at the customer's factory SAT | Project |
| CA | Corrective Action | 纠正措施 | An action on the root cause of a problem that has happened, so that it does not happen again; preventing a problem that has not happened yet is a preventive action (PA) | Quality |
| Cache hit rate | — | 缓存命中率 | When an agent calls a model, the share of the input that comes straight from the cache; see [Delivery metrics](../../software/reference/delivery-metrics.md) | Software |
| CCB | Change Control Board | 变更控制委员会 | The fixed group of people who meet regularly to approve changes; a small project needs only one decision maker | Project |
| Change control | — | 变更控制 | Before something already confirmed is changed: assess the impact, get written approval from someone with the authority, and only then do the work; see [Manage a change](../how-to/change-control.md) | Project |
| Change failure rate | — | 变更失败率 | One of the five DORA metrics (instability): the share of releases that need an immediate rollback or an urgent fix; dora.dev now writes "change fail rate" | Software |
| Change log | — | 变更日志 | The one table of all changes on the project; rejected and postponed changes are recorded too | Project |
| Change request (CR) | — | 变更申请 | One page that states what changes, why, and how big the impact is; for engineering changes in hardware it is called an ECR | Project |
| Changeover time | — | 换型时间（换线时间） | From the last good part of one model to the first good part of the next; agree on the start and end points with the customer first | Line |
| CI | Continuous Integration | 持续集成 | Checks that run automatically on every commit; used as a quality gate | Software |
| Clean point | — | 干净点 | The batch, serial number or date from which every unit shipped is guaranteed good; see [Write a FACA report](../how-to/write-faca.md) | Quality |
| Conditional exit | — | 有条件放行 | Passing a stage gate with open issues; each one needs a temporary action, an owner, a date and a written risk acceptance | Project |
| Containment | — | 围堵 | First quarantine and check everything, so that no more defects get out; it only stops the damage and does not solve the problem | Quality |
| Control Plan | — | 控制计划 | For each key characteristic: how it is controlled, how it is measured, how often, and what to do when it goes out of control | Quality |
| Cpk | Process Capability Index | 过程能力指数 | How much room there is inside the specification when the process is stable; higher is better, and ≥ 1.33 is a common requirement (a rule of thumb). Write Cpk and Ppk, not all capitals; see [Metrics quick reference](../../hardware/reference/metrics.md) | Quality |
| CPM | Critical Path Method | 关键路径法 | Plan forward and backward to work out the float; the chain with the least float (usually 0) is the critical path; see [Build a project schedule](../how-to/build-schedule.md) | Project |
| Crash rate | — | 崩溃率 | How many crashes there are per 100 uses (or sessions); state what you divide by first | Software |
| CT | Cycle Time | 节拍（周期时间） | How many seconds pass between one finished unit and the next; for a whole line, look at the slowest station. The pace worked out backward from customer demand is called takt time, which is a different number | Line |
| Definition of done / Completion criteria | — | 完成标准 | What must be true before the work counts as finished, written as items that can be answered "yes" or "no"; a task card must have them | Project |
| Deployment frequency | — | 部署频率 | One of the five DORA metrics (throughput): how often a new version reaches users | Software |
| Deployment rework rate | — | 部署返工率 | One of the five DORA metrics (instability), added in 2024: the share of all releases that were unplanned and made only to handle a production problem | Software |
| Deviation | — | 偏差许可 | The customer agrees in writing to accept material or a method that is outside the specification, for a limited quantity or time | Quality |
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
| ECR | Engineering Change Request | 工程变更申请 | A request to change a design or a process, with the reason and the impact; the ECN is issued only after it is approved | Line |
| Effectivity | — | 生效点 | The day, batch or serial number from which the new version is used; write it down when the change is approved | Project |
| Emergency change | — | 紧急变更 | Approved verbally and done first, with the paperwork completed afterwards; only the paperwork comes later, not the approval | Project |
| Entry / Exit criteria | — | 进入标准 / 退出标准 | The conditions that must be met before a phase starts and before it ends; both are written when the phase starts | Project |
| EOD | End of Day | 当天下班前 | It does not say whose day it is; when you write to a customer, state the day, the time and whose time | Project |
| EOL | End of Life | 停产 | The supplier no longer makes this part, so find a substitute or buy a last batch; on a production line it can also mean "end of line" | Line |
| ERS | Equipment Requirement Specification | 设备需求规格书 | What the customer requires of the equipment maker: capacity, yield, dimensions, safety; the quote and the acceptance are both based on it. Many other industries say URS (user requirement specification) | Project |
| Escalation | — | 升级 | When an issue is still stuck at the time limit, you go one level up, with what you have tried and the decision you need | Project |
| Escape | — | 流出 / 漏杀 | A defect was not stopped and reached the next station or the customer; a FACA has a separate escape cause. In inspection it also means a missed defect | Quality |
| EVT | Engineering Verification Test | 工程验证测试阶段 | Proves that the design can do what it should; appearance and yield are not the focus yet. It matches alpha in software | Project |
| FA | Failure Analysis | 失效分析 | Taking a defective unit apart and looking for evidence of why it failed | Quality |
| FACA | Failure Analysis & Corrective Action | 失效分析与纠正措施 | The problem report for the customer: symptom, containment, root cause, actions, verification; see [Write a FACA report](../how-to/write-faca.md) | Quality |
| FAI | First Article Inspection | 首件检验 | The first unit of a new product, a new version or a changeover, measured item by item against the drawing; batch production starts only when it passes | Quality |
| Failed deployment recovery time | — | 失败部署恢复时间 | One of the five DORA metrics (throughput): when a release causes a failure, the time from finding it until service is restored; the old name is "time to restore" | Software |
| False reject / Overkill | — | 过杀（误判） | A good part is judged NG, which wastes capacity and money; look at it together with escapes | Quality |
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
| FPY | First Pass Yield | 直通率 | The share that passes the first time, without rework. For one station it is FPY; strictly speaking, all stations multiplied together are RTY. When you report it, say whether it is one station or the whole line | Quality |
| GA | General Availability | 正式发布 | The official version, open to all users; it matches MP in hardware | Software |
| Golden sample | — | 金样（标准样） | A sample with a known result that both sides have confirmed, used to calibrate equipment and to compare the new line with the original; it is usually a good part, and for a line transfer typical defective parts are sealed with it. A sample right at the limit is called a limit sample | Quality |
| GR&R | Gauge Repeatability & Reproducibility | 量具重复性与再现性 | Different people measure the same parts several times, to see how much error comes from the gauge and from the people; if the gauge cannot be trusted, no number after it can be used. Also written GRR | Quality |
| Handover | — | 移交 | Giving the line, the documents, the spare parts and the training to the customer, who signs for each item and runs it from then on | Project |
| Handover sheet | — | 交接单 | The table both sides sign when a project changes its PM: each line has the content and whether it has been verified; see [Take over a project midway](../how-to/take-over-project.md) | Project |
| Horizontal deployment | — | 横向展开 | Take an action from one line, check the other lines and projects of the same kind, and apply it there; also called read-across, or in speech "roll out" | Quality |
| ICT | In-Circuit Test | 在线测试 | Probes check the board for opens, shorts and component values; in an email, ICT after a time means Indochina Time (UTC+7) | Line |
| Incident | — | 线上故障 | A production problem that affects users; stop the damage first (often with a rollback), then find the cause; it matches a line abnormality in hardware | Software |
| IPC | — | 电子组装标准（IPC 协会） | Standards that decide whether solder joints and boards are acceptable; the best known is IPC-A-610. The association was renamed Global Electronics Association in 2025 | Quality |
| IQC | Incoming Quality Control | 来料检验 | Material is checked when it arrives, before it goes onto the line; the check before shipping is called OQC | Quality |
| Is / Is not | — | 对比分析 | Where the problem appears and where it does not; the difference is often the clue | Quality |
| Kickoff | — | 项目启动会 | The first formal meeting with the customer, to agree on scope, acceptance, dates, contacts and rules | Project |
| Lead time for changes | — | 变更前置时间 | One of the five DORA metrics (throughput): the time from commit until users can use the change; dora.dev now writes "change lead time" | Software |
| Least privilege | — | 最小权限 | Give only the permissions this task needs, and take them back afterwards | Software |
| Lessons learned | — | 经验教训 | What went right and what went wrong, written down at close-out to improve the process or the standards, not only to write a document | Project |
| Line balance | — | 平衡率（线平衡） | The sum of all station CTs ÷ (bottleneck CT × number of stations); the higher it is, the less waiting there is | Line |
| Line stop | — | 停线 | The line stops when it reaches the agreed defect limit. This handbook uses "3 defects in a row, or 5 defects within 1 hour"; in practice, follow what you agreed with the customer. Starting again is called a restart | Line |
| Line transfer | — | 转产 | Moving a line to another factory; record the baseline of the original line first, then compare in the new factory; see [Move a production line to an overseas factory](../../hardware/how-to/line-transfer.md) | Project |
| Long lead time item | — | 长交期料 | Material whose lead time is longer than the slack in the plan; order it, or lock in capacity, before the design is frozen | Line |
| Meeting minutes | — | 会议纪要 | Sent within 2 hours after the meeting: decisions, action items, owners, dates; no reply from the other side does not mean agreement | Project |
| MES | Manufacturing Execution System | 制造执行系统 | The system in which a factory records which stations each product passed and with what result; equipment has to connect to it, so talk about the interface early | Line |
| MIL | Master Issue List | 问题总清单 | The one table of all open issues on the project, with one owner and one date each. Also called an Open Issue List; it has nothing to do with the US military standards (MIL-STD) | Project |
| Milestone | — | 里程碑 | A key date promised to the customer, such as DR, FAT or SAT | Project |
| Monorepo | — | 单仓库 | One repository that holds several projects; each change touches only one folder | Software |
| MP | Mass Production | 量产 | Full-scale production; before you announce it, pass the mass-production readiness check | Project |
| MRB | Material Review Board | 物料评审 | What to do with material that fails: return, sort, rework, or accept by concession; people with the authority decide in writing; see [Materials and change management quick reference](../../hardware/reference/materials-and-changes.md) | Quality |
| MSA | Measurement System Analysis | 测量系统分析 | First confirm that the numbers from the gauge can be trusted; the most common method is GR&R | Quality |
| MTBF | Mean Time Between Failures | 平均故障间隔 | How long equipment runs on average between failures; longer is better. Used for equipment that can be repaired | Line |
| MTTR | Mean Time To Repair | 平均修复时间 | How long a repair takes on average; shorter is better | Line |
| NG | No Good | 不良品 | A unit judged as failing; a passing unit is called OK. This is factory language in Asia. To customers who are native English speakers, say "reject" or "bad part" | Quality |
| NPI | New Product Introduction | 新产品导入 | The whole path of a new product from design to stable mass production, in the phases EVT, DVT, PVT and MP | Project |
| Occurrence | — | 发生原因 / 发生度 | In a FACA: why the defect was made. In an FMEA: a score from 1 to 10 for how often it happens | Quality |
| OEE | Overall Equipment Effectiveness | 设备综合效率 | Availability × performance × quality: how much of the equipment's time really makes good parts | Line |
| On-call | — | 值班 | Deciding in advance who is ready at any time to handle a production incident right away; it matches on-site support in hardware | Software |
| On-site support | — | 驻场 | People stay at the customer's factory after the equipment arrives; before they leave, confirm that the customer can handle it alone | Project |
| Owner | — | 负责人 | The one person who answers for the result; write a name, not a department | Project |
| Pareto | — | 柏拉图 | Defects sorted from most to least; work first on the few that make up most of the total | Quality |
| PCB / PCBA | Printed Circuit Board (Assembly) | 印制电路板 / 贴好件的电路板 | A PCB is the bare board; a PCBA is the board with the components soldered on | Line |
| Percentage point | — | 百分点 | The difference between two percentages, by simple subtraction; from 95% to 98% is up 3 percentage points, not up 3% | Quality |
| PLC | Programmable Logic Controller | 可编程逻辑控制器 | The industrial computer that controls the machine's motions; back up its program before a line transfer or a modification | Line |
| PM | Project Manager | 项目经理 | Responsible for scope, dates, cost and closing issues; when an equipment department says PM, it may mean preventive maintenance | Project |
| Poka-yoke | — | 防呆（防错） | A design that makes it impossible to assemble wrongly, or stops a mistake at once, without relying on reminders. In English also called mistake-proofing | Quality |
| Postmortem | — | 事故复盘 | Written after an incident is over: what happened, the root cause, and how to stop it from coming back. It changes the process and blames nobody; it matches FACA / 8D | Software |
| PPAP | Production Part Approval Process | 生产件批准程序 | A set of evidence for the customer that the production process is ready. Level 1: only the warrant (PSW). Level 2: plus samples and some of the documents. Level 3: plus samples and all the documents, the most common. Level 4: whatever the customer asks for. Level 5: samples and all the documents stay at the factory, and the customer reviews them there | Quality |
| Ppk | Process Performance Index | 过程性能指数 | Calculated like Cpk, but with the total variation of all the data (long term); if it is much lower than Cpk, the process drifts between batches or shifts | Quality |
| ppm / DPPM | (Defective) Parts Per Million | 百万分之几 / 每百万件不良数 | A unit for very low defect rates; 1% = 10,000 ppm | Quality |
| PR | Pull Request | 合并请求 | Changes on a branch, submitted for review and merged into the main branch when they pass; one line of work submits one at a time | Software |
| Prompt injection | — | 提示注入 | Web pages, emails or files from outside contain instructions, and an AI agent follows them as if they were orders | Software |
| Proto | Prototype | 原型 | Before EVT: make a few to see whether the idea works; it matches a spike in software | Project |
| Punch list | — | 遗留项清单 | The issues still open after acceptance; each one needs an owner, a close date and closure criteria | Project |
| PVT | Production Validation Test | 生产验证测试阶段 | A small batch made with the equipment, people and process of mass production, to prove that production is stable; it matches the release candidate in software | Project |
| Quality gate | — | 质量门 | A checkpoint that lets nothing through unless it passes; on a production line it is an inspection station, in software it is CI | Quality |
| RACI | Responsible / Accountable / Consulted / Informed | 责任分配矩阵 | For each task: who does it (R), who makes the call and answers for it (A, only one), who is asked first (C), who is told afterwards (I) | Project |
| Ramp-up | — | 爬坡 | The time from the start of mass production until the planned capacity is reached; watch UPH, yield and OEE every week | Project |
| RC | Release Candidate | 发布候选 | The version that is ready to become the official release; if there is no major problem, it ships. It matches PVT in hardware, and the release pipeline is validated with it | Software |
| Rebase | — | 变基 | Moving a branch onto the latest main branch and replaying its commits there; if there is a conflict, an agent should stop and report | Software |
| Residual risk | — | 剩余风险 | The risk that is left after the actions are in place; to move on with it, the decision maker must accept it in writing | Project |
| Rev. | Revision | 版本 | The version of a drawing, specification or report, such as Rev.B; before you discuss acceptance or a change, check that you both have the same version | Project |
| Revert | — | 撤销（提交） | A new commit that cancels an earlier change; often used to undo a merge | Software |
| RFC | Request for Comments | 征求意见稿 | A written proposal for a larger change, shared for comments first; it matches an ECR | Software |
| RFQ | Request for Quotation | 询价 | The customer sends the requirements and asks several companies to quote; clear up what is not clear before you quote | Project |
| Risk acceptance | — | 风险接受 | Someone with the authority writes that they know the risk and agree to move on with it; a verbal yes does not count | Project |
| Rollback | — | 回滚 | Going back to the previous version when the new one has a problem; software can go back, hardware that has shipped cannot, and this is the biggest difference between the two | Software |
| Root cause | — | 根因 | The cause that, once removed, keeps the problem from happening again; it needs evidence: you can reproduce the problem and make it go away | Quality |
| RPN | Risk Priority Number | 风险优先数 | The old way to rank items in an FMEA: severity × occurrence × detection; the new edition uses AP instead | Quality |
| RTY | Rolled Throughput Yield | 滚动直通率 | The FPY of all stations multiplied together: the share of units that go from start to end with no rework at all; 98% × 97% × 99% ≈ 94.1% | Quality |
| Rule of three | — | 三倍法则 | If N units in a row have 0 defects, the defect rate is no higher than about 3 ÷ N, at 95% confidence | Quality |
| Runbook | — | 运行手册 | How to judge common failures, how to handle them and who to contact | Software |
| SAT | Site Acceptance Test | 现场验收 | After the equipment is installed at the customer's factory, it is tested again with the local people, material and environment | Project |
| Scope creep | — | 范围蔓延 | The work grows little by little, while the dates and the cost stay the same and nothing is recorded | Project |
| Screw fastening | — | 锁付（锁螺丝） | Driving screws automatically while watching the torque and its curve; common defects are raised screws, stripped threads and missing screws | Line |
| Secret scan | — | 密钥扫描 | A search of the files and the full commit history for passwords and keys committed by mistake; a must before a repository goes public for the first time | Software |
| Sign-off | — | 签字认可 | Written approval by someone with the authority; without it, FAT and SAT have not passed | Project |
| Skill Matrix | — | 技能矩阵 | A table of people × skills with levels 0–4 that shows who can work alone and which shift is short of people; see the [template](templates/skill-matrix.md) | Project |
| SMED | Single-Minute Exchange of Die | 快速换型 | A method for getting changeover under 10 minutes: separate the work that needs the machine stopped (internal) from the work that does not (external), move everything you can to external, then shorten what is left | Line |
| SMT | Surface Mount Technology | 表面贴装技术 | Placing components on a board and soldering them in an oven | Line |
| SOP | Standard Operating Procedure | 标准作业程序 | The standard way to do a job. Strictly speaking, an SOP covers the process (who, when, in what order) and a WI covers each motion at one station; on the line the two names are often mixed | Line |
| Spare part / Wear part | — | 备件 / 易损件 | A spare part is kept on site for replacement. A wear part wears out, so write down its life and change it when the count is reached | Line |
| SPC | Statistical Process Control | 统计过程控制 | Control charts show whether a process is stable; make it stable first, then talk about Cpk | Quality |
| Spike | — | 技术验证 | A short trial to check whether a technical approach works; it matches Proto in hardware | Software |
| SQE | Supplier Quality Engineer | 供应商质量工程师 | The person who manages the quality of material from suppliers; go to them first when material has a problem | Quality |
| Stage gate | — | 阶段门 | The formal decision before the next phase starts: is there enough evidence? | Project |
| Staged rollout | — | 灰度发布（灰度放量） | Releasing to some of the users first, watching, then releasing to more | Software |
| Staging | — | 预发布环境 | A test environment as close as possible to the real one, where a version is checked before release; it matches FAT / SAT in hardware | Software |
| Task card | — | 任务卡 | A one-page brief for an AI agent: the goal, the completion criteria and what it must not touch | Software |
| Time to restore | — | 恢复时间 | The old name of "failed deployment recovery time"; one of the four DORA metrics in older material | Software |
| Tolerance | — | 公差 | How far a dimension may be off in each direction, such as ±0.1 mm; the tighter it is, the more expensive and the harder to make | Quality |
| Traceability | — | 追溯 | From one product you can find its batch, materials, parameters and time; it decides how many units you have to contain | Quality |
| Trial run | — | 试产 | A small batch with real material, people and cycle time, to find problems; mostly in PVT | Project |
| TWI JI | Training Within Industry, Job Instruction | TWI 工作指导 | Four steps for teaching someone: prepare, demonstrate, try out, follow up; see [Line training and running a small team](../how-to/team-and-training.md) | Project |
| UAT | User Acceptance Testing | 用户验收测试 | Real users try it the way they will use it, and accept it only when it works for them; it matches SAT in hardware | Software |
| UPH | Units Per Hour | 每小时产出 | How many units come out in one hour; the theoretical value = 3600 ÷ CT, and the measured value also loses the stops | Line |
| WBS | Work Breakdown Structure | 工作分解结构 | The project broken down level by level into small tasks that one person can take and whose time you can estimate | Project |
| WI | Work Instruction | 作业指导书 | Posted at the station, one picture per step; it teaches how to work at that station. On the line it is often simply called an SOP | Line |
| WIP | Work In Progress | 在制品 | Started but not finished: half-built units on the line, or open PRs | Line |
| Won't Fix | — | 不修 | The issue is real, but the decision is not to fix it; the decision maker must accept the risk in writing. It does not count as closed | Project |
| Yield | — | 良率 | Good units ÷ units started; say first whether rework and incoming-material defects are counted | Quality |
