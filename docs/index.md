---
title: Loopbook 循环手册   # 搜索结果里用的名字；页面上的大标题在下面
hide:
  - navigation
  - toc
---

<div class="hb-hero" markdown>

<p class="hb-eyebrow">开源 · 免费 · 免注册</p>

<h1>从新项目导入到稳定量产，<br>NPI 项目经理要会的都在这里</h1>

<p class="hb-lead">给消费电子自动化设备商 / 集成商的项目经理：流程、模板、案例、职场英语和在线自测，一站学完。另有一条软件交付线，讲怎么用 AI 编码代理做软件。</p>

[开始教程 :material-arrow-right:](hardware/tutorial/index.md){ .md-button .md-button--primary }
[在线做题](quiz/index.md){ .md-button }
[English](en.md){ .md-button lang=en }

<div class="hb-stats">
  <div><b>{{ count.hardware_steps }}</b><span>步教程，跟一条线走到量产</span></div>
  <div><b>{{ count.how_to }}</b><span>篇操作指南，照步骤做</span></div>
  <div><b>{{ count.questions }}</b><span>道情境题，含面试官追问</span></div>
  <div><b>{{ count.cards }}</b><span>张自测卡，间隔复习</span></div>
</div>

</div>

<h2 class="hb-section-title">按你现在要做的事进入</h2>
<p class="hb-section-sub">不用从头读，挑一张卡片开始。硬件和软件各一条线，通用的方法放在共享内核。</p>

<div class="grid cards" markdown>

-   :material-factory:{ .lg } **硬件 NPI 线**

    3C 自动化产线：跟虚构项目「Falcon 线」七步走到量产，加 DFM、降本、现场异常、测试项目、SOP 和检查表。

    [:octicons-arrow-right-24: 硬件 NPI 线](hardware/index.md) · [测试项目](hardware/how-to/manage-test-project.md)

-   :material-source-branch:{ .lg } **软件交付线**

    用 AI 编码代理做软件产品：任务卡、多代理并行、CI 当质量门、发布就绪。虚构项目「Kestrel」走七步，从定义到复盘。

    [:octicons-arrow-right-24: 软件交付线](software/index.md)

-   :material-hub-outline:{ .lg } **共享内核**

    两条线都要的：阶段门、变更、风险、问题清单与闭环、汇报、团队（含人和 AI 代理分工），附软硬件对照表。

    [:octicons-arrow-right-24: 共享内核](core/index.md)

-   :material-alert-decagram-outline:{ .lg } **看别人怎么踩坑**

    脱敏或虚构的情境：情境 → 判断 → 做法 → 结果 → 复盘。

    [:octicons-arrow-right-24: 硬件案例](hardware/cases/index.md) · [软件案例](software/cases/index.md)

-   :material-translate:{ .lg } **练职场英语**

    按情境收录的句型：项目会议、汇报延误、催邮件、产线停了、良率掉了讲 FACA……附常见错误和练习。

    [:octicons-arrow-right-24: 职场英语](english/index.md)

-   :material-checkbox-marked-circle-outline:{ .lg } **做题和复习**

    情境题带面试官追问，自测卡间隔复习，记录只存在你的浏览器里。另有每日练习计划和面试怎么答。

    [:octicons-arrow-right-24: 在线做题](quiz/index.md) · [练习](practice/index.md)

</div>

<h2 class="hb-section-title">硬件线：PM 在 NPI 里干什么</h2>
<p class="hb-section-sub">一条设备线从立项到移交的七步，点任意一步看 Falcon 线在这一步发生了什么。</p>

<ol class="hb-stages" role="list">
  <li><a class="hb-stage" style="--i:0" href="hardware/tutorial/01-kickoff/"><em>STEP 1</em><b>立项与需求</b><span>RFQ、可行性、报价</span></a></li>
  <li><a class="hb-stage" style="--i:1" href="hardware/tutorial/02-design-review/"><em>STEP 2</em><b>方案与 DFM</b><span>设计评审、可制造性</span></a></li>
  <li><a class="hb-stage" style="--i:2" href="hardware/tutorial/03-build-fat/"><em>STEP 3</em><b>制造与 FAT</b><span>调试、厂内预验收</span></a></li>
  <li><a class="hb-stage" style="--i:3" href="hardware/tutorial/04-install-sat/"><em>STEP 4</em><b>架线与 SAT</b><span>出货、现场验收</span></a></li>
  <li><a class="hb-stage" style="--i:4" href="hardware/tutorial/05-trial-run/"><em>STEP 5</em><b>试产验证</b><span>跟客户 build 节奏</span></a></li>
  <li><a class="hb-stage" style="--i:4" href="hardware/tutorial/06-ramp/"><em>STEP 6</em><b>量产爬坡</b><span>良率、OEE 攻坚</span></a></li>
  <li><a class="hb-stage" style="--i:4" href="hardware/tutorial/07-closeout/"><em>STEP 7</em><b>结案与复盘</b><span>移交、经验沉淀</span></a></li>
</ol>

<p class="hb-note">MIL 问题清单、FACA 和周报贯穿全程。PM 不一定是技术最深的人，但必须是<b>对结果负责</b>的人：节点守得住、问题关得掉、客户看得懂、成本算得清。</p>

<h2 class="hb-section-title">这本手册怎么来的</h2>

它从一份典型的「PM（3C 设备）」岗位 JD 出发，把每条要求拆成能力需求，再逐条写成页面。对照表见[关于本项目](about.md)。软件交付线来自维护者用 AI 代理做软件产品的实践，同样脱敏、同样按需求表逐条写。
