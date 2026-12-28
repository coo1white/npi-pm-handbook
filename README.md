# Yokoten

**中文** · [English](README.en.md)

Yokoten 是写给硬件制造**项目经理**的开源手册。它按一个项目从头到尾的顺序，分成九章：

- **五段主线：** 拿下项目、做出来、拿到批准、持续交付、持续优化。做完一轮，客户更信任你，才有下一个项目。
- **四件一直在做的事：** 干系人与沟通；范围、进度与成本；质量与问题；风险、变更与拍板。

手册一章一章写。目录里每一页都看得到：没写好的标「修订中」，还没有的标「还没写」。

**网站**：<https://yokoten.app/zh/>（可搜索，手机也能看）。英文站：<https://yokoten.app/en/>

## 适合谁

- 设备商 / 自动化集成商的项目经理、项目工程师，想系统补一遍 NPI 全流程
- 从工艺、设备、品质转项目管理的工程师
- 准备 3C 自动化 / 制造业 PM 面试的人：情境题（带面试官追问）和自测卡，打开网页就能做题和间隔复习

## 内容怎么组织

网站的菜单按九章排。仓库里的文件夹按另一种办法分：`docs/core/` 放换一个行业也成立的方法，`docs/hardware/` 放硬件制造的做法，每块里按 [Diátaxis](https://diataxis.fr/) 分成教程、操作指南、参考和原理。早先写的软件交付那一块 `docs/software/` 不再更新：原来的网址还打得开，菜单和搜索里没有。按用途找，有这几类：

| 栏目 | 解决什么 | 什么时候看 |
|---|---|---|
| **教程** | 虚构项目 Falcon 线走七步，从立项到结案；另有虚构项目 Heron 的一整套项目文件 | 第一次系统学 |
| **操作指南** | 一件事怎么做：写 FACA、开 MIL 会、排进度、管变更、跑验收实测、定备件数量、应对供应商涨价、主持英文会议… | 手上正好要做这件事 |
| **参考** | 模板（计划表、立项 Q&A 清单、ERS 逐条回复表、验收报告、试产日报、交接说明…）、检查表、设备安全验收速查、质量算例、指标公式、中英术语、英文句式 | 干活时直接抄 |
| **原理** | 为什么这样做：NPI 阶段、闭环、根因思维、成本结构 | 想弄懂背后的逻辑 |
| **案例** | 脱敏或虚构的情境：情境 → 判断 → 做法 → 结果 → 复盘 | 想看别人怎么踩坑 |
| **职场英语** | 按情境收录的英文句型：项目会议、汇报延误、催邮件、供应商涨价、产线停了、良率掉了讲 FACA、问题升级……附易错点和练习；另有每天 10 分钟的开口练习和按场合查的纠错词表 | 要开口、要写邮件之前 |
| **练习** | 在线题库（单选、多选、开放题）+ 自测卡，网页里间隔复习，带错题本，每个主题答对多少看得到；入职前 4 周每日练习、面试怎么答 | 复习、面试前 |

## 原则

1. **脱敏**：不写真实客户名、代工厂名、项目代号、内部系统截图。客户写「A 客户」，代工厂写「代工厂 F」。CI 里的 `scripts/audit.py` 会挡。
2. **能落地**：操作指南尽量配一个能直接用的模板或检查表，不写空话。
3. **数字诚实**：案例数字是虚构或改写的；行业经验值标「经验值」，公开来源附链接。
4. **中文为主，术语附英文**：客户会议、报告里真正会用到的英文表达单列。

## 仓库布局

- `docs/` — 中文内容，中文是唯一源头
- `i18n/en/` — 英文内容，目录和 `docs/` 一一对应
- `web/` — 网站：用 [Astro](https://astro.build/) 把上面的文字做成网页，见 [web/README.md](web/README.md)；上线和退回见 [web/RELEASE.md](web/RELEASE.md)
- `mkdocs.yml`、`mkdocs.en.yml`、`overrides/` — 导航和旧网址登记在这里，新网站也读；同时是旧网站（MkDocs）的配置和模板，留着当退路
- `questions/` — 题库，每道题一个 YAML 文件。网站的做题页、全部题目页和 Anki 卡组都在构建时从这里生成
- `docs/practice/decks/` — 自测卡（`.tsv`，网页复习和 Anki 共用）
- `project/` — 本项目自己的工程文档：需求追溯表、决策记录、复盘
- `tests/` — 检查脚本、做题页和三种浏览器的测试
- `scripts/` — 脱敏审计 `audit.py`、卡组检查 `check_cards.py`、题库校验与生成 `qb/build.py`、术语索引 `terms.py`、术语表查重 `check_glossary.py`、断链检查 `check_links.py`、翻译检查 `i18n_check.py`、每页的出处 `sources.py`、构建结果检查 `check_seo.py` 和 `check_site.py`，还有几个构建钩子 `*_hook.py`
- `.github/workflows/ci.yml` — 检查（每个 PR 都跑）和发布（main 更新后，同一套检查全过才发布）
- `AGENTS.md` — 给 AI 代理的说明：怎么并行开发、哪些事要等维护者（`CLAUDE.md` 只是指向它）
- `requirements.txt`、`constraints.txt` — 直接依赖，和锁住的全部确切版本

## 本地预览

要 Node 22.23.4 以上、Python 3.12 以上。

```bash
pip install -r requirements.txt
cd web && npm ci
npm run dev                  # 开发者模式：打开 http://localhost:4321/，改了自己刷新
npm run build && npm run check   # 和 CI 一样：做出 web/dist/，再跑全部检查
cd .. && python scripts/audit.py # 提交前跑一次脱敏审计
```

提交前要跑的全部检查见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 开发流程（SDLC）

需求 → 设计 → 编写 → 检查 → 发布 → 维护，一条线走完，细节见 [CONTRIBUTING.md](CONTRIBUTING.md)：

1. **需求**：每一章都要能对上 [`project/requirements.md`](project/requirements.md) 里的一条能力要求（硬件线的多数来自典型的项目经理岗位要求）。
2. **设计**：结构和约定的改动先在 [`project/decisions.md`](project/decisions.md) 记一行。
3. **编写**：从 `main` 拉分支（`content/xxx`、`fix/xxx`、`ci/xxx`、`docs/xxx`），一个 PR 一个主题。
4. **检查**：CI 必须全绿：脱敏审计、卡组和题库、断链、翻译、新旧两个网站的构建、构建结果检查和测试，再在三种真的浏览器里跑一遍。
5. **发布**：PR 合并到 `main` 即自动发布网站；`CHANGELOG.md` 记一行。
6. **维护**：发现错误或踩坑，写进 [`project/lessons.md`](project/lessons.md)，按主题归并 issue。

## 维护者

[@coo1white](https://github.com/coo1white) 发起并维护。欢迎用中文或英文开 issue、提 PR。

## 许可

文字内容（`docs/`、`project/`、各 Markdown 文件和卡组）采用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans)：可以转载、改编、商用，须注明出处，改编作品以相同许可公开。全文见 [LICENSE](LICENSE)。

脚本和配置（`scripts/`、`web/`、`.github/`、`mkdocs.yml`）采用 MIT，见 [scripts/LICENSE](scripts/LICENSE)。网站里带的别人的东西各按各的许可，清单在 [web/README.md](web/README.md#用了别人的什么)。
