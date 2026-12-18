# Loopbook 循环手册

**中文** · [English](README.en.md)

Loopbook 循环手册（原名「3C 自动化产线 NPI 项目经理手册」）是项目经理的开源知识库，分共享 PM 内核、硬件 NPI 线和软件交付线；硬件线面向消费电子（3C）自动化产线 **NPI 项目经理**：从新项目导入到稳定量产，怎么排计划、怎么开 MIL 会、怎么写 FACA、怎么和客户用英文汇报、怎么做 DFM 和降本、怎么写 SOP。

**网站**：<https://coo1white.github.io/npi-pm-handbook/>（可搜索，手机也能看）

## 适合谁

- 设备商 / 自动化集成商的项目经理、项目工程师，想系统补一遍 NPI 全流程
- 从工艺、设备、品质转项目管理的工程师
- 准备 3C 自动化 / 制造业 PM 面试的人：90 多道情境题和 80 多张自测卡，打开网页就能做题和间隔复习

## 内容怎么组织

按 [Diátaxis](https://diataxis.fr/) 把内容分成四类，再加案例和练习：

| 栏目 | 解决什么 | 什么时候看 |
|---|---|---|
| **教程** | 用一个虚构项目「Falcon 线」从立项走到量产，七步 | 第一次系统学 |
| **操作指南** | 一件事怎么做：写 FACA、开 MIL 会、排进度、主持英文会议… | 手上正好要做这件事 |
| **参考** | 模板、检查表、指标公式、中英术语、英文句式 | 干活时直接抄 |
| **原理** | 为什么这样做：NPI 阶段、闭环、根因思维、成本结构 | 想弄懂背后的逻辑 |
| **案例** | 脱敏的真实情境：情境 → 判断 → 做法 → 复盘 | 想看别人怎么踩坑 |
| **职场英语** | 按情境收录的英文句型：供应商延期、项目会议、进度汇报、邮件…，附易错点和练习 | 要开口、要写邮件之前 |
| **练习** | 在线题库（单选、多选、开放题）+ 自测卡，网页里间隔复习，带错题本和掌握度雷达图 | 复习、面试前 |

## 原则

1. **脱敏**：不写真实客户名、代工厂名、项目代号、内部系统截图。客户写「A 客户」，代工厂写「代工厂 F」。CI 里的 `scripts/audit.py` 会挡。
2. **能落地**：每个主题至少给一个能直接用的模板或检查表，不写空话。
3. **数字诚实**：案例数字是虚构或改写的；行业经验值标「经验值」，公开来源附链接。
4. **中文为主，术语附英文**：客户会议、报告里真正会用到的英文表达单列。

## 仓库布局

- `docs/` — 网站内容（MkDocs Material），对外的一切都在这里
- `questions/` — 题库，每道题一个 YAML 文件。网站的做题页、全部题目页和 Anki 卡组都在构建时从这里生成
- `docs/practice/decks/` — 自测卡（`.tsv`，网页复习和 Anki 共用）
- `project/` — 本项目自己的工程文档：需求追溯表、决策记录、复盘
- `scripts/` — 脱敏审计 `audit.py`、卡组检查 `check_cards.py`、题库校验与生成 `qb/build.py`
- `.github/workflows/` — CI（每个 PR 都跑）和 Pages 发布（main 更新即发布）

## 本地预览

```bash
pip install -r requirements.txt
mkdocs serve              # http://127.0.0.1:8000
python scripts/audit.py   # 提交前跑一次脱敏审计
mkdocs build --strict     # 和 CI 一样的严格构建
```

## 开发流程（SDLC）

需求 → 设计 → 编写 → 检查 → 发布 → 维护，一条线走完，细节见 [CONTRIBUTING.md](CONTRIBUTING.md)：

1. **需求**：每一章都要能对上 [`project/requirements.md`](project/requirements.md) 里的一条能力要求（来源是 3C 自动化 PM 岗位的典型 JD）。
2. **设计**：结构和约定的改动先在 [`project/decisions.md`](project/decisions.md) 记一行。
3. **编写**：从 `main` 拉分支（`content/xxx`、`fix/xxx`、`ci/xxx`），一个 PR 一个主题。
4. **检查**：CI 必须全绿：脱敏审计、卡组格式、网站严格构建。
5. **发布**：PR 合并到 `main` 即自动发布网站；`CHANGELOG.md` 记一行。
6. **维护**：发现错误或踩坑，写进 [`project/lessons.md`](project/lessons.md)，按主题归并 issue。

## 维护者

[@coo1white](https://github.com/coo1white) 发起并维护。欢迎用中文或英文开 issue、提 PR。

## 许可

文字内容（`docs/`、`project/`、各 Markdown 文件和卡组）采用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hans)：可以转载、改编、商用，须注明出处，改编作品以相同许可公开。全文见 [LICENSE](LICENSE)。

脚本和配置（`scripts/`、`.github/`、`mkdocs.yml`）采用 MIT，见 [scripts/LICENSE](scripts/LICENSE)。
