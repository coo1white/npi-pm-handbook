# 参与贡献

欢迎补主题、修错误、贡献脱敏案例、自测卡和题目。

## 流程

1. 先按主题搜 issue，有就在里面加一行，没有再开（模板「内容建议 / 勘误」）。
2. 从 `main` 拉分支：`content/<主题>`（新内容）、`fix/<主题>`（勘误）、`ci/<主题>`（脚本和流水线）、`docs/<主题>`（仓库文档）。
3. 本地跑这几项检查，和 CI 一样：
   ```bash
   pip install -r requirements.txt        # 第一次先装；CI 用 Python 3.12
   python scripts/audit.py
   python scripts/check_cards.py
   python scripts/qb/build.py
   python scripts/check_links.py          # 站内断链；导航里登记了但还没写的页只提醒
   python scripts/i18n_check.py           # 译文过期和未翻译只提醒
   mkdocs build --strict                  # 中文站，先建
   mkdocs build --strict -f mkdocs.en.yml # 英文站，后建（写进 site/en/）
   python scripts/check_seo.py            # 看构建结果：每页的描述、标题、译文互指，sitemap、404、旧网址跳转；两站都建完再跑
   python scripts/check_site.py           # 看构建结果：断链、断锚点、缺图、重复 id、没渲染的 Markdown（多半是列表前少空行）
   python -m unittest discover -s tests/scripts   # 改了 scripts/ 下的脚本再跑
   # 改了 docs/assets/quiz.js、overrides/、mkdocs 配置里的搜索设置或升级主题再跑（要 Node 22，读的是上面构建出来的 site/）
   npm ci --prefix tests/quiz && node --test tests/quiz/quiz.test.js tests/quiz/loading.test.js tests/quiz/search.test.js
   ```
   外部贡献者只会用到公开词表；维护者本地另放 `private/banned-words.txt`（不进仓库），CI 从 secret 读同一份。
4. 开 PR，按模板填「改了什么 / 对应需求 / 自查」。CI 全绿后由维护者合并。
5. **`main` 受保护，只能走 PR**。合并即发布网站。

## 写作约定

- **先放对块，再放对栏目**。手册分三块：
    - **共享内核** `docs/core/`：硬件和软件项目都要做的事，换一个行业也成立。阶段门、变更控制、风险、问题清单与闭环、汇报与沟通、团队（含人和 AI 代理分工）。判断方法：把例子里的「产线」换成「代码库」，这一页还讲得通，就放这里。例子可以偏一边，但另一边对应什么要在[软硬件对照表](docs/core/reference/crosswalk.md)里查得到。
    - **硬件线** `docs/hardware/`：只在 3C 自动化产线 NPI 里成立的事：DFM/DFA、FAT/SAT、SOP、OEE、SMT、物料与 ECN、行业标准。贯穿项目是「Falcon 线」。
    - **软件线** `docs/software/`：只在用 AI 代理做软件交付里成立的事：任务卡、多代理并行、CI 质量门、发布就绪。贯穿项目是虚构的「Kestrel」。
    - 拿不准放哪：先放所在的线，在 PR 里说一句「可能属于内核」，维护者决定要不要上提。不要两边各写一份。
- **放对栏目**：每块内部再按类型分。教学用的完整流程放「教程」；一件具体的事怎么做放「操作指南」；模板、表格、公式放「参考」；讲为什么放「原理」；真实情境放「案例」（共享内核没有教程和案例，例子都落在两条线里）。一页只做一类事。文件名用英文短横线（`write-faca.md`），挪页面要在 `mkdocs.yml` 的 `redirects` 里加一行旧路径 → 新路径。
- **脱敏**：客户写「A 客户」「N 客户」，代工厂写「代工厂 F」，设备商写「设备商 T」。产品写品类（手机中框、手表后盖、耳机仓），不写型号。数字改写过再用。
- **术语**：第一次出现写「中文（English）」，如「首件检验（FAI, First Article Inspection）」。全书术语以 `docs/core/reference/glossary.md` 为准（两条线共用一份），新术语顺手加进去。
- **每页末尾**：操作指南和教程页末尾放 3–5 道「自测」，同一批题加进对应的 `.tsv` 卡组。
- **页面描述**：搜索结果和分享卡片里的描述，构建时自动取自页面开头几段，不用写。想自己定，就在页面 front matter 加一行 `description: 一两句话`。
- **首页的数字不手写**：步数、篇数、题数、卡数写成 `{{ count.… }}`，构建时从仓库里数，加内容不用改首页。口径见 `scripts/counts_hook.py`。
- **语气**：短句，先说结论。不写「赋能」「抓手」这类空词。

## 自测卡格式

`docs/practice/decks/<主题>.tsv`，每行：`正面<TAB>背面<TAB>标签`。背面可用 `<br>` 换行，别的 HTML 不要写；正面和背面都不要以英文引号开头（Anki 会读错）。

## 贡献题目

题库在 `questions/`，**一道题一个 YAML 文件**，文件名就是题号（`q093.yml`）。网站的在线做题页、全部题目页、Anki 卡组都在构建时从这里生成，不要手改生成物。

```yaml
id: q093                 # 和文件名一致
dim: quality             # npi / quality / supply / comms / english / ai / software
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
standards: [8D]          # 可选，只能用 hardware/reference/standards.md 里登记过的
pages:                   # 至少一页，路径相对 docs/，做完题可以「回去读」
  - core/how-to/write-faca.md
source: community        # notion / handbook / community
status: 待校验            # 从业者逐题核对后改成「已校验」
```

出题要求：

- **情境题优先**：给一个真实工作里会遇到的场景，问「你怎么做」，而不是背定义。
- **错误选项要像真的**：写成新人真会选的做法，并在 explanation 里说清它错在哪。
- **脱敏**：和其他内容一样，`scripts/audit.py` 会扫仓库里每个文件的内容和文件名。
- 只想报一道题有错：开 issue，选「题目勘误 / 出题」模板。

## 翻译（中文 → 英文）

**中文是唯一源头**。英文站是另一个站：内容在 `i18n/en/`，目录结构和 `docs/` 一一对应，配置是 `mkdocs.en.yml`（继承 `mkdocs.yml`）。

1. 先改中文、合进 `main`，再翻译。不要只改英文：下一次同步会被覆盖。
2. 新译一页：建 `i18n/en/<和原文相同的路径>`，开头写 front matter：
   ```yaml
   ---
   source: core/how-to/run-mil.md   # 原文路径，相对 docs/
   ---
   ```
   译完跑 `python scripts/i18n_check.py --stamp i18n/en/core/how-to/run-mil.md`，脚本会把原文当前版本写成 `source_sha`。
3. 在 `mkdocs.en.yml` 的 `nav` 里加这一页。英文站只列已翻译的页。
4. 译文里的站内链接只能指向**已翻译**的页（英文站里没有的页会断）；要提没翻译的内容，链中文站的完整网址。
5. 原文改过以后，`i18n_check.py` 会把这页列为「过期」。照原文改完译文，再跑一次 `--stamp`。过期只提醒，不挡合并。
6. 术语对照以 `docs/core/reference/glossary.md` 为准；译文同样要过脱敏审计。

## 决策和复盘

- 改结构、改约定、加依赖：在 `project/decisions.md` 末尾加一行（日期 + 一句话），被推翻的旧条目划掉并指向新条目。加依赖或升级时，`constraints.txt` 里的版本清单一起换（办法写在那个文件开头），漏了 CI 会失败。
- 发现内容错误被人用了、CI 漏检等：在 `project/lessons.md` 写 5 行复盘。
