# 参与贡献

欢迎补主题、修错误、贡献脱敏案例、自测卡和题目。

## 流程

1. 先按主题搜 issue，有就在里面加一行，没有再开（模板「内容建议 / 勘误」）。
2. 从 `main` 拉分支：`content/<主题>`（新内容）、`fix/<主题>`（勘误）、`ci/<主题>`（脚本和流水线）、`docs/<主题>`（仓库文档）。
3. 本地跑四项检查，和 CI 一样：
   ```bash
   python scripts/audit.py
   python scripts/check_cards.py
   python scripts/qb/build.py
   mkdocs build --strict
   ```
   外部贡献者只会用到公开词表；维护者本地另放 `private/banned-words.txt`（不进仓库），CI 从 secret 读同一份。
4. 开 PR，按模板填「改了什么 / 对应需求 / 自查」。CI 全绿后由维护者合并。
5. **`main` 受保护，只能走 PR**。合并即发布网站。

## 写作约定

- **放对栏目**：教学用的完整流程放「教程」；一件具体的事怎么做放「操作指南」；模板、表格、公式放「参考」；讲为什么放「原理」；真实情境放「案例」。一页只做一类事。
- **脱敏**：客户写「A 客户」「N 客户」，代工厂写「代工厂 F」，设备商写「设备商 T」。产品写品类（手机中框、手表后盖、耳机仓），不写型号。数字改写过再用。
- **术语**：第一次出现写「中文（English）」，如「首件检验（FAI, First Article Inspection）」。全书术语以 `docs/reference/glossary.md` 为准，新术语顺手加进去。
- **每页末尾**：操作指南和教程页末尾放 3–5 道「自测」，同一批题加进对应的 `.tsv` 卡组。
- **语气**：短句，先说结论。不写「赋能」「抓手」这类空词。

## 自测卡格式

`docs/practice/decks/<主题>.tsv`，每行：`正面<TAB>背面<TAB>标签`。背面可用 `<br>` 换行。

## 贡献题目

题库在 `questions/`，**一道题一个 YAML 文件**，文件名就是题号（`q093.yml`）。网站的在线做题页、全部题目页、Anki 卡组都在构建时从这里生成，不要手改生成物。

```yaml
id: q093                 # 和文件名一致
dim: quality             # npi / quality / supply / comms / english / ai
type: single             # single 单选 / multi 多选 / open 开放题
difficulty: 进阶          # 基础 / 进阶 / 压力
lang: zh                 # zh / en（英文题）
stem: 题干。多选题写「（选 2 个）」时，answer 必须正好 2 个
options:                 # 开放题不写 options / answer / explanation
  A: 选项
  B: 选项
  C: 选项
  D: 选项
answer: [C]
explanation: 为什么选它，其他选项错在哪。一两句
# reference: 开放题写参考答案要点
followup: 面试官会怎么追问
standards: [8D]          # 可选，只能用 reference/standards.md 里登记过的
pages:                   # 至少一页，路径相对 docs/，做完题可以「回去读」
  - how-to/write-faca.md
source: community        # notion / handbook / community
status: 待校验            # 从业者逐题核对后改成「已校验」
```

出题要求：

- **情境题优先**：给一个真实工作里会遇到的场景，问「你怎么做」，而不是背定义。
- **错误选项要像真的**：写成新人真会选的做法，并在 explanation 里说清它错在哪。
- **脱敏**：和其他内容一样，`scripts/audit.py` 会扫 `questions/`。
- 只想报一道题有错：开 issue，选「题目勘误 / 出题」模板。

## 决策和复盘

- 改结构、改约定、加依赖：在 `project/decisions.md` 末尾加一行（日期 + 一句话），被推翻的旧条目划掉并指向新条目。
- 发现内容错误被人用了、CI 漏检等：在 `project/lessons.md` 写 5 行复盘。
