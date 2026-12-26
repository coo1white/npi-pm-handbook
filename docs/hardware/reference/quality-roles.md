# 质量这边都有谁：PQM、SQE、PQE、DQE、CQE

**PQM 不是同一种岗位。** P 可能是项目，也可能是产品；多数招聘没写 PQM 能签什么。所以碰到一位 PQM，先问两件事：P 代表什么，你能签什么？

只想查 SQE、DQE、PQE、CQE 是谁，直接看下面「其他几个角色」那张表。

## 先做这个：第一次见面问五句

手册建议。十五分钟，赶在第一次试制之前：

1. 你是专门跟这个项目，还是同时管几个？
2. 哪些事你自己能定，哪些要你经理定，哪些要客户定？
3. 一次试制、一批货，要我给你什么你才能放行？
4. 夜班和周末，谁替你做决定？
5. 上次出了什么事，这次你最不想再看到？

第 2、4 句的答案，填进[谁说了算](quality-decisions.md)那张表。

## 招聘里的 PQM 是什么意思

公开资料：七条招聘，2026-12-25 读。样本很小，不是调查。前五条用了 PQM 这个缩写，后两条是很接近的岗位。

| 哪类公司 | 全称 | 做什么 | 招聘里写明的权力 |
|---|---|---|---|
| 整车厂[^car] | 项目质量经理 Project quality manager | 从早期阶段管质量计划，一直到量产后六个月 | 有些情况下，由这个岗位最终批准检查表是不是齐了 |
| 发电设备厂[^energy] | 项目质量经理 Project quality manager | 帮项目经理做质量计划、过门评审 | 没写 |
| 芯片厂[^chip] | 产品质量经理 Product quality manager | 答复客户投诉，写和审 8D 报告 | 没写 |
| 智能家居品牌[^home] | 产品质量经理 Product quality manager | 负责代工厂的认可流程，定关键特性，盯良率和退货 | 没写 |
| 机器人厂[^robot] | 产品质量经理 Product quality manager | 带检验员和质量工程师，查代工厂有没有照质量计划做 | 没写 |
| 轨道交通公司[^rail] | 项目里的质量经理 Quality manager in project | 管质量计划和质量门 | **在质量门上可以不放行** |
| 汽车行业的一个岗位[^parts] | 项目质量工程师 Project quality engineer | 量产前的质量都归这个岗位 | **严重不符合时，可以和质量经理一起停掉工序或停止交货** |

有的工厂把 PQM 用作「产品质量管理」（product quality management），指这项工作或这个部门，不是指一个人。我们没找到给它下定义的正式文件，所以要问。

## 其他几个角色

四种工程师的名称有公开资料。[^cqi][^harman] 什么时候找谁，是手册建议。

| 缩写 | 全称 | 管什么 | 什么时候找 |
|---|---|---|---|
| SQE | 供应商质量工程师 Supplier quality engineer | 供应商，以及他们送来的料 | 来料不合格，或者供应商想改东西 |
| DQE | 设计质量工程师 Design quality engineer | 设计风险，以及证明设计行不行的测试 | 图纸要改，或者要开设计评审 |
| PQE | 产品（或过程）质量工程师 Product / process quality engineer | 产线上的不良和良率 | 产线出问题，或者首件要确认 |
| CQE | 客户质量工程师 Customer quality engineer | 投诉、退货、客户审核 | 任何跟质量有关的话要发给客户之前 |
| IQC、IPQC、OQC | 来料、制程、出货检验 | 料到厂时、生产中、出货前的检查 | 要看记录：查了几件，坏了几件 |

小厂里，这些可能都是同一个人。上面那五句照样能问。

## 三个容易弄错的名字

- **PQE**：有的公司指产品质量工程师，有的指过程质量工程师。[^pqe]
- **CQE**：名片上多半是客户质量工程师；简历上也可能是 ASQ 的注册质量工程师（Certified Quality Engineer），那是一种资格认证。[^asqg]
- **QA 和 QC**：书面上不是一回事。质量保证（QA）是让人相信要求能达到，质量控制（QC）是动手去达到要求。平时说话常混着用。[^asq]

## 自测

1. 新来的客户联系人，落款写着「PQM」。你先问哪两件事？
2. 供应商想换一种塑料粒子。你先找谁？
3. 给客户的周报里提到一个不良率。发出去之前，谁该先看？

??? note "答案"
    1. P 代表什么；你能签什么。
    2. SQE。
    3. CQE。

## 下一步

约你的质量联系人 15 分钟，问上面那五句，把第 2、4 句的答案填进[谁说了算](quality-decisions.md)那张表。

[^car]: Stellantis，[Project Quality Manager, PRS System (PQM)](https://www.careerbuilder.com/job-details/project-quality-manager-prs-system-pqm-auburn-hills-mi--5390ddd1-aaf4-4192-b272-8c498fbb6f5e)，读的是存档副本。
[^energy]: Siemens Energy，[Project Quality Manager, Mechanical Engineering](https://jobs.siemens-energy.com/en_US/jobs/FolderDetail/Project-Quality-Manager-f-m-d-Mechanical-Engineering/278685)，读的是存档副本。
[^chip]: NVIDIA，[Senior Hardware Product Quality Manager, PQM](https://freehire.me/jobs/senior-hardware-product-quality-manager-pqm-nvidia-v5tl5d4y)，读的是转载站；2026 年 4 月发布，已关闭。
[^home]: Amazon（Ring），[Product Quality Manager，台北](https://www.monster.com.vn/job/product-quality-manager-amazon-alliance-taiwan-63505698)。
[^robot]: Apptronik，[Product Quality Manager](https://jobs.gritventures.com/companies/apptronik/jobs/66718803-product-quality-manager)。
[^rail]: Siemens Mobility，[Quality Manager in Project](https://jobs.siemens.com/en_US/externaljobs/JobDetail/488542)，2025-12-11 发布。
[^parts]: [项目质量工程师，深圳](https://m.zhaopin.com/jobs/CC840972090J40595955512)，中英文，读的是存档副本。
[^cqi]: SQE、DQE、PQE、CQE：[中国质量研究院的文章](https://www.cqi.org.cn/news/3446.html)。是文章，不是标准。
[^harman]: SQE：HARMAN，[Supplier Quality Manual](https://www.harman.com/documents/Supplier%20Quality%20Manual_0.pdf)，第 4 版，2016 年，1.2 节。
[^pqe]: 两种写法在[中国质量研究院的文章](https://www.cqi.org.cn/news/3446.html)和[这篇 2026 年的文章](https://www.163.com/dy/article/L3LBGFSK0553B85I.html)里都有。
[^asqg]: ASQ，[Quality Glossary](https://asq.org/quality-resources/quality-glossary)，「Certified quality engineer (CQE)」词条。
[^asq]: ASQ，[Quality Assurance vs. Quality Control](https://asq.org/quality-resources/quality-assurance-vs-control)，用我们自己的话写的。
