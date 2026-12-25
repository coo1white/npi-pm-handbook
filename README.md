# Loopbook 循环手册

**中文** · [English](README.en.md)

Loopbook 循环手册（原名「3C 自动化产线 NPI 项目经理手册」）是项目经理的开源知识库，分共享 PM 内核、硬件 NPI 线和软件交付线；硬件线面向消费电子（3C）自动化产线 **NPI 项目经理**：从新项目导入到稳定量产，怎么排计划、怎么开 MIL 会、怎么写 FACA、怎么和客户用英文汇报、怎么做 DFM 和降本、怎么写 SOP。

**网站**：<https://yokoten.app/>（可搜索，手机也能看）。英文站：<https://yokoten.app/en/>

## 适合谁

- 设备商 / 自动化集成商的项目经理、项目工程师，想系统补一遍 NPI 全流程
- 从工艺、设备、品质转项目管理的工程师
- 用多个 AI 编码代理并行做软件的项目经理
- 准备 3C 自动化 / 制造业 PM 面试的人：情境题（带面试官追问）和自测卡，打开网页就能做题和间隔复习

## 内容怎么组织

分三块：**共享内核** `docs/core/`（换一个行业也成立的方法）、**硬件 NPI 线** `docs/hardware/`、**软件交付线** `docs/software/`。每块里按 [Diátaxis](https://diataxis.fr/) 分成四类，两条线再加案例；内核只有操作指南、参考和原理。职场英语和练习单独成栏：

| 栏目 | 解决什么 | 什么时候看 |
|---|---|---|
| **教程** | 两个虚构项目各走七步：Falcon 线（硬件，从立项到结案）、Kestrel（软件，从定义到复盘） | 第一次系统学 |
| **操作指南** | 一件事怎么做：写 FACA、开 MIL 会、排进度、管变更、跑验收实测、定备件数量、应对供应商涨价、主持英文会议、开工前把仓库备好、给 AI 代理写任务卡、控制代理的花费… | 手上正好要做这件事 |
| **参考** | 模板（计划表、立项 Q&A 清单、ERS 逐条回复表、验收报告、试产日报、交接说明…）、检查表、设备安全验收速查、质量算例、CI 质量门示例、指标公式、中英术语、英文句式、软硬件对照表 | 干活时直接抄 |
| **原理** | 为什么这样做：NPI 阶段、闭环、根因思维、成本结构 | 想弄懂背后的逻辑 |
| **案例** | 脱敏或虚构的情境：情境 → 判断 → 做法 → 结果 → 复盘 | 想看别人怎么踩坑 |
| **职场英语** | 按情境收录的英文句型：项目会议、汇报延误、催邮件、供应商涨价、产线停了、良率掉了讲 FACA、问题升级……附易错点和练习；另有每天 10 分钟的开口练习和按场合查的纠错词表 | 要开口、要写邮件之前 |
| **练习** | 在线题库（单选、多选、开放题）+ 自测卡，网页里间隔复习，带错题本和掌握度雷达图；入职前 4 周每日练习、面试怎么答 | 复习、面试前 |

## 原则

1. **脱敏**：不写真实客户名、代工厂名、项目代号、内部系统截图。客户写「A 客户」，代工厂写「代工厂 F」。CI 里的 `scripts/audit.py` 会挡。
2. **能落地**：操作指南尽量配一个能直接用的模板或检查表，不写空话。
3. **数字诚实**：案例数字是虚构或改写的；行业经验值标「经验值」，公开来源附链接。
4. **中文为主，术语附英文**：客户会议、报告里真正会用到的英文表达单列。

## 仓库布局

- `docs/` — 中文站内容（MkDocs Material，配置 `mkdocs.yml`），中文是唯一源头
- `i18n/en/` — 英文站内容，目录和 `docs/` 一一对应，配置 `mkdocs.en.yml`
- `overrides/` — 网页模板：页面信息、404、robots、sitemap
- `questions/` — 题库，每道题一个 YAML 文件。网站的做题页、全部题目页和 Anki 卡组都在构建时从这里生成
- `docs/practice/decks/` — 自测卡（`.tsv`，网页复习和 Anki 共用）
- `project/` — 本项目自己的工程文档：需求追溯表、决策记录、复盘
- `tests/` — 检查脚本和做题页的测试
- `scripts/` — 脱敏审计 `audit.py`、卡组检查 `check_cards.py`、题库校验与生成 `qb/build.py`、术语索引 `terms.py`、术语表查重 `check_glossary.py`、断链检查 `check_links.py`、翻译检查 `i18n_check.py`、构建结果检查 `check_seo.py` 和 `check_site.py`，还有几个构建钩子 `*_hook.py`
- `.github/workflows/ci.yml` — 检查（每个 PR 都跑）和发布（main 更新后，同一套检查全过才发布）
- `AGENTS.md` — 给 AI 代理的说明：怎么并行开发、哪些事要等维护者（`CLAUDE.md` 只是指向它）
- `requirements.txt`、`constraints.txt` — 直接依赖，和锁住的全部确切版本

## 本地预览

```bash
pip install -r requirements.txt
mkdocs serve              # http://127.0.0.1:8000
python scripts/audit.py   # 提交前跑一次脱敏审计

# 和 CI 一样的严格构建
mkdocs build --strict                  # 中文站，先建
mkdocs build --strict -f mkdocs.en.yml # 英文站，后建（写进 site/en/）
```

提交前要跑的全部检查见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 开发流程（SDLC）

需求 → 设计 → 编写 → 检查 → 发布 → 维护，一条线走完，细节见 [CONTRIBUTING.md](CONTRIBUTING.md)：

1. **需求**：每一章都要能对上 [`project/requirements.md`](project/requirements.md) 里的一条能力要求（硬件线来自 3C 自动化 PM 岗位的典型 JD，软件线来自维护者用 AI 代理做软件的实践）。
2. **设计**：结构和约定的改动先在 [`project/decisions.md`](project/decisions.md) 记一行。
3. **编写**：从 `main` 拉分支（`content/xxx`、`fix/xxx`、`ci/xxx`、`docs/xxx`），一个 PR 一个主题。
4. **检查**：CI 必须全绿：脱敏审计、卡组和题库、断链、翻译、中英两站严格构建、构建结果检查和测试。
5. **发布**：PR 合并到 `main` 即自动发布网站；`CHANGELOG.md` 记一行。
6. **维护**：发现错误或踩坑，写进 [`project/lessons.md`](project/lessons.md)，按主题归并 issue。

## 维护者

[@coo1white](https://github.com/coo1white) 发起并维护。欢迎用中文或英文开 issue、提 PR。

## 许可

文字内容（`docs/`、`project/`、各 Markdown 文件和卡组）采用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans)：可以转载、改编、商用，须注明出处，改编作品以相同许可公开。全文见 [LICENSE](LICENSE)。

脚本和配置（`scripts/`、`.github/`、`mkdocs.yml`）采用 MIT，见 [scripts/LICENSE](scripts/LICENSE)。
