# 术语中英对照

按字母排序。新术语请按同样格式补充。

| 英文缩写 | 英文全称 | 中文 | 一句话解释 |
|---|---|---|---|
| 8D | Eight Disciplines | 8D 问题解决法 | 八步结构化解决问题，FACA 常对标它 |
| Agent teams / Swarm | — | 蜂群 / 并行代理 | 一个人同时调度多个 AI 代理各沿一条线干活 |
| AGENTS.md | — | 代理规则文件 | 放在仓库根目录和各文件夹，写给 AI 代理的 SOP |
| AI coding agent | — | AI 编码代理 | 能读写代码、跑命令的 AI 程序；本手册不指定具体工具 |
| Alpha | — | 内部试用版 | 对应硬件 EVT：功能是否满足要求 |
| AOI | Automated Optical Inspection | 自动光学检测 | 用相机和算法自动检外观 |
| Auto-merge | — | 自动合并 | CI 全绿即合并；本身是人做一次并写下来的决定 |
| Beta | — | 外部试用版 | 对应硬件 DVT：全部规格、稳定性 |
| BOM | Bill of Materials | 物料清单 | |
| Buyoff | — | 验收 | 客户签字认可设备达标 |
| CA | Corrective Action | 纠正措施 | |
| Cache hit rate | — | 缓存命中率 | 代理调用模型时输入里直接取自缓存的比例，见[交付指标](../../software/reference/delivery-metrics.md) |
| Change failure rate | — | 变更失败率 | DORA 四项之一：发布后需要修复或回滚的比例 |
| CI | Continuous Integration | 持续集成 | 每次提交自动跑的检查，当作质量门 |
| Conditional exit | — | 有条件放行 | 带着遗留问题过阶段门，须有负责人、日期和书面风险接受 |
| Correlation | — | 比对 | 同一批样品在新旧设备或两地各测一次，看结果是否一致 |
| CPK | Process Capability Index | 过程能力指数 | 见[指标速查](../../hardware/reference/metrics.md) |
| Crash rate | — | 崩溃率 | 软件可靠性指标之一 |
| CT | Cycle Time | 节拍 / 周期时间 | |
| Definition of done / Completion criteria | — | 完成标准 | 任务卡里可回答是/否的结果条目 |
| Deployment frequency | — | 部署频率 | DORA 四项之一 |
| DFA | Design for Assembly | 可装配性设计 | |
| DFM | Design for Manufacturing | 可制造性设计 | |
| DFT | Design for Testability | 可测性设计 | 设计时就留好测试点、调试接口和测试模式 |
| DOE | Design of Experiments | 实验设计 | 系统地改变参数找最优组合 |
| DORA | DevOps Research and Assessment | DORA 四项指标 | 部署频率、变更前置时间、变更失败率、恢复时间 |
| DR | Design Review | 设计评审 | |
| DVT | Design Verification Test | 设计验证测试阶段 | |
| EAC | Estimate at Completion | 完工预估成本 | |
| ECN | Engineering Change Notice | 工程变更通知 | |
| Entry / Exit criteria | — | 进入标准 / 退出标准 | 阶段门前后必须满足的条件，阶段开始时写 |
| EOD | End of Day | 当天下班前 | 邮件常用 |
| ERS | Equipment Requirement Specification | 设备需求规格书 | 客户给设备商的需求文件 |
| Escalation | — | 升级 | 问题推不动时提交给更高层 |
| EVT | Engineering Verification Test | 工程验证测试阶段 | |
| FA | Failure Analysis | 失效分析 | |
| FACA | Failure Analysis & Corrective Action | 失效分析与纠正措施 | |
| FAI | First Article Inspection | 首件检验 | |
| FAT | Factory Acceptance Test | 厂内验收 | 在设备商工厂做 |
| Feature flag | — | 功能开关 | 不发新版本就能开关某个功能，对应 ECN 的生效点 |
| Fetch | — | 拉取 | 从远端取最新数据；汇报进度前先做 |
| Flaky test | — | 不稳定测试 | 时过时不过的测试，会让人学会无视红灯 |
| FMEA | Failure Mode and Effects Analysis | 失效模式与影响分析 | |
| FPY | First Pass Yield | 直通率 | |
| GA | General Availability | 正式发布 | 对应硬件 MP |
| Golden Sample | — | 金样 | 结果已知的标准样品，用来确认设备是否正常 |
| GR&R | Gauge Repeatability & Reproducibility | 量具重复性与再现性 | |
| Incident | — | 线上故障 | 影响用户的生产问题；先止血（常是回滚）再查因，对应硬件的现场异常 |
| Lead time for changes | — | 变更前置时间 | DORA 四项之一：从提交到上线的时间 |
| MIL | Master Issue List | 问题总清单 | 也叫 Open Issue List |
| Monorepo | — | 单仓库 | 多个项目放在一个仓库；一次改动只动一个文件夹 |
| MP | Mass Production | 量产 | |
| MTBF | Mean Time Between Failures | 平均故障间隔 | |
| MTTR | Mean Time To Repair | 平均修复时间 | |
| NG | No Good | 不良品 | |
| NPI | New Product Introduction | 新产品导入 | |
| NRE | Non-Recurring Engineering | 一次性工程费用 | 治具、程序开发、外部实验室等只花一次的费用 |
| OEE | Overall Equipment Effectiveness | 设备综合效率 | |
| On-call | — | 值班 | 对应硬件的驻场支持 |
| Postmortem | — | 事故复盘 | 不追责，对应 FACA/8D |
| PR | Pull Request | 合并请求 | 一条线的改动提交评审的单位 |
| PVT | Production Validation Test | 生产验证测试阶段 | |
| RACI | Responsible / Accountable / Consulted / Informed | 责任分配矩阵 | |
| RC | Release Candidate | 发布候选 | 对应硬件 PVT，连同发布流水线一起验证 |
| Rebase | — | 变基 | 把分支挪到最新主分支上重放；遇到冲突时代理应停下来报告 |
| Regression test | — | 回归测试 | 改动后重测，确认没有带出新问题 |
| Revert | — | 撤销（提交） | 用一个新提交抵消某次改动，常用来退掉一次合并 |
| RFC | Request for Comments | 征求意见稿 | 较大改动先写方案征求意见，对应 ECR |
| RFQ | Request for Quotation | 询价 | |
| Rollback | — | 回滚 | 退回上一版本；软件放量与硬件最大的差别 |
| RPN | Risk Priority Number | 风险优先数 | FMEA 中 严重度 × 发生度 × 探测度 |
| Runbook | — | 运行手册 | 常见故障怎么判断、怎么处理、找谁 |
| SAT | Site Acceptance Test | 现场验收 | 在客户工厂做 |
| Secret scan | — | 密钥扫描 | 首次公开前扫完整历史，找泄露的密钥 |
| SOP | Standard Operating Procedure | 标准作业程序 | |
| Spike | — | 技术验证 | 短期试做以验证技术路线，对应 Proto |
| Stage gate | — | 阶段门 | 进下一阶段前的正式判断：证据够不够 |
| Staged rollout | — | 灰度发布 / 灰度放量 | 先放一部分用户，观察后再放大 |
| Staging | — | 预发布环境 | 对应 FAT/SAT 的验收环境 |
| Task card | — | 任务卡 | 交给 AI 代理的一页说明：目标、完成标准、不能碰什么 |
| Time to restore | — | 恢复时间 | DORA 四项之一：出故障到恢复的时间 |
| UAT | User Acceptance Testing | 用户验收测试 | 对应 SAT |
| UPH | Units Per Hour | 每小时产出 | |
| Waiver | — | 豁免 | 客户书面同意某项不测或带偏差放行 |
| WBS | Work Breakdown Structure | 工作分解结构 | |
| WI | Work Instruction | 作业指导书 | |
| WIP | Work In Progress | 在制品 | 已开始未完成的工作，如打开的 PR |
