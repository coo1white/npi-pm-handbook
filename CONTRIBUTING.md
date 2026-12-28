# 参与贡献

**中文** · [English](CONTRIBUTING.en.md)（给不读中文的贡献者；只改英文措辞、意思不变的，可以直接改 `i18n/en/`）

欢迎补主题、修错误、贡献脱敏案例、自测卡和题目。

## 流程

1. 先按主题搜 issue，有就在里面加一行，没有再开（模板「内容建议 / 勘误」）。
2. 从 `main` 拉分支：`content/<主题>`（新内容）、`fix/<主题>`（勘误）、`ci/<主题>`（脚本和流水线）、`docs/<主题>`（仓库文档）。
3. 本地跑这几项检查，和 CI 一样：
   ```bash
   pip install -r requirements.txt        # 第一次先装；CI 用 Python 3.12
   python scripts/audit.py                # 脱敏；也查没解完的合并冲突
   python scripts/check_cards.py
   python scripts/qb/build.py
   python scripts/qb/lint.py              # 题库体检：正确项是不是最长、位置、解析有没有逐项点名、有没有露馅的词；只提醒，CI 不跑
   python scripts/terms.py                # 术语索引：编号没丢、有出处、两页术语表是最新的、指向术语的链接用的是现在的名字
   python scripts/sources.py              # 每页的出处：两页是最新的、新链接都打开核对过、没有来源的页分了类；要重新生成加 --build
   python scripts/check_glossary.py       # 术语表：同一个词不能有两行，中英各查一次
   python scripts/check_links.py          # 站内断链；导航里登记了但还没写的页，这一项只提醒，网站构建会停
   python scripts/i18n_check.py           # 译文过期和未翻译只提醒
   (cd web && npm ci && npm run build && npm run check)   # 线上的网站，要 Node 22.23.4 以上；加了新页还要在 web/src/config/pages.json 登记，写好了再在 ready.json 里记 true，见 web/README.md
   # 三种真的浏览器（Chromium、Firefox、WebKit）：CI 每次都跑，本地可以不跑。要跑的话见 tests/browsers/README.md
   # 下面四行是旧网站（MkDocs）。它不再发布，留着当退路，CI 照样查
   mkdocs build --strict                  # 中文站，先建。不要加 -q：警告会一起静音，--strict 就拦不住了
   mkdocs build --strict -f mkdocs.en.yml # 英文站，后建（写进 site/en/）
   python scripts/check_seo.py            # 看构建结果：每页的描述、标题、译文互指，sitemap、404、旧网址跳转；两站都建完再跑
   python scripts/check_site.py           # 看构建结果：断链、断锚点、缺图、重复 id、空的表头、没渲染的 Markdown（多半是列表前少空行）
   python -m unittest discover -s tests/scripts   # 改了 scripts/ 下的脚本再跑
   # 改了 docs/assets/quiz.js、overrides/、mkdocs 配置里的搜索设置或升级主题再跑（要 Node 22.23.4 以上，读的是上面构建出来的 site/，中英两站都要先建好）
   npm ci --prefix tests/quiz && node --test tests/quiz/quiz.test.js tests/quiz/loading.test.js tests/quiz/search.test.js
   ```
   外部贡献者只会用到公开词表；维护者本地另放 `private/banned-words.txt`（不进仓库），CI 从 secret 读同一份。从 fork 提的 PR，GitHub 不给 secret，CI 只查公开词表，绿了不等于私有词表也查过；这种 PR 维护者合并前在本地跑一次 `python scripts/audit.py`。
4. 开 PR，按模板填「改了什么 / 对应需求 / 自查」。CI 全绿后由维护者合并。
5. **`main` 受保护，只能走 PR**。合并即发布网站。

## 写作约定

- **先放对块，再放对栏目**。`docs/` 里分三块，新内容只收前两块：
    - **共享内核** `docs/core/`：硬件和软件项目都要做的事，换一个行业也成立。阶段门、变更控制、风险、问题清单与闭环、汇报与沟通、团队。判断方法：把例子里的「产线」换成「代码库」，这一页还讲得通，就放这里。例子用硬件项目的。
    - **硬件线** `docs/hardware/`：只在 3C 自动化产线 NPI 里成立的事：DFM/DFA、FAT/SAT、SOP、OEE、SMT、物料与 ECN、行业标准。贯穿项目是「Falcon 线」。
    - **软件线** `docs/software/`：不再更新，也不收新页。手册现在只讲硬件制造；这些页的网址照样能开，但不进菜单、列表和搜索。
    - 拿不准放哪：先放所在的线，在 PR 里说一句「可能属于内核」，维护者决定要不要上提。不要两边各写一份。
- **放对栏目**：每块内部再按类型分。教学用的完整流程放「教程」；一件具体的事怎么做放「操作指南」；模板、表格、公式放「参考」；讲为什么放「原理」；脱敏或虚构的情境放「案例」（共享内核没有教程和案例，都放硬件线）。一页只做一类事。文件名用英文短横线（`write-faca.md`），挪页面要在 `mkdocs.yml` 的 `redirects` 里加一行旧路径 → 新路径。
- **脱敏**：客户写「A 客户」「N 客户」，代工厂写「代工厂 F」，设备商写「设备商 T」。产品写品类（手机中框、手表后盖、耳机仓），不写型号。数字改写过再用。
- **下载文件**：只收 `.xlsx` 模板，放 `docs/assets/downloads/`；例外是「项目台账」的网页 `project-book.html`，它和那几份 Excel 都由 `python scripts/project-book/build.py` 从一份文件生成，不要手改；别处的 Office 文件、压缩包和 PDF 一律报错，改后缀也认得出。提交前在 Excel 里点「文件 → 信息 → 检查文档」删掉作者等个人信息，再跑 `python scripts/audit.py`：它会拆开扫单元格、公式、批注、工作表名（含隐藏的）和文件属性。图片里的字扫不到，自己看一眼。
- **术语**：第一次出现写「中文（English）」，如「首件检验（FAI, First Article Inspection）」。全书术语以 `terms/` 为准（两条线共用一份），中英两页术语表由它生成，别直接改。做法见下面「术语索引」。
- **每页末尾**：操作指南和教程页末尾放 3–5 道「自测」，同一批题加进对应的 `.tsv` 卡组。
- **页面描述**：搜索结果和分享卡片里的描述，构建时自动取自页面开头几段，不用写。想自己定，就在页面 front matter 加一行 `description: 一两句话`；内容里有半角冒号或 #，就整句加英文引号。
- **流程图、甘特图给看不见图的人留一句**：图里第二、三行写 `accTitle: 图名` 和 `accDescr: 图里的步骤和分支`，读屏软件念的是这两行；里面不要用半角的 `;`、`#`、`{`、`}`。漏写时脚本测试会报。
- **表头每一格都写字**，最左上角那格也写。链接文字写去处，不写「下文」「这里」；同一页里去处不同的链接，文字也要不同。
- **首页的数字不手写**，加内容不用改首页。新网站的章页、九章页自己数（`web/src/lib/view.ts`）；首页上台账和四张模板的数，从 Excel 的例子里读：改了那几份 Excel，跑 `python scripts/home_files.py --write web/src/home/files.json`，再一起提交。旧网站首页（`docs/index.md`）的步数、篇数、题数、卡数写成 `{{ count.… }}`，构建时从仓库里数，口径见 `scripts/counts_hook.py`。
- **语气**：短句，先说结论。不写「赋能」「抓手」这类空词。

### 术语索引（`terms/`）

每个词一份文件，文件名就是它的**编号**，像代码里的变量名：定了就不改、不删、不给别的词用。名字、译法、出处以后都能改，编号不变，指向它的链接就一直有效。

- **加一个词**：先查这个词的正式名称（标准、协会词表、方法的原作者），再新建 `terms/<英文名小写加下划线>.yml`，照着旁边的文件填；`terms/_ids.txt` 最后加一行编号；出处不在 `terms/_sources.yml` 里就加一条。最后跑 `python scripts/terms.py --build`，把生成的两页一起提交。
- **只收做制造业项目会碰到的词。** `status` 如实写：`official` 是在出处里查到过这个名字，`common` 是行业里都这么说、没找到官方定义，`handbook` 是本手册自己的叫法。
- **不抄收费标准的定义**：名称可以引，解释用自己的话写。
- **改名字**：改那一份文件里的 `en` 或 `zh`，旧名字移进 `was`（不该再用）或 `also_en`、`also_zh`（还有人用），跑 `--build`。再跑 `--fix`，页面链接上的旧名字会换掉；`--old` 列出正文里还在用旧名字的地方，自己看着改。已发布的自测卡正面不改。
- **词不用了**：加 `retired: 日期`，有替代的加 `replaced_by: 编号`。别删文件。
- **正文里引用**：`[控制计划](../../core/reference/glossary.md#control_plan)`。链接上的字要是这个词现在的名字，写错了检查不过。每页第一次出现时链一次就够。

## 自测卡格式

`docs/practice/decks/<主题>.tsv`，每行：`正面<TAB>背面<TAB>标签`。背面可用 `<br>` 换行，别的 HTML 不要写；正面和背面都不要以英文引号开头（Anki 会读错）。

**已经发布的正面不要改**：网页的复习记录和 Anki 都按正面的文字认卡，改一个字，读者那张卡就从头学起。要改说法就改背面；正面本身写错了，或整张卡不要了，才动它。

## 贡献题目

题库在 `questions/`，**一道题一个 YAML 文件**，文件名就是题号（`q093.yml`）。网站的在线做题页、全部题目页、Anki 卡组都在构建时从这里生成，不要手改生成物。

```yaml
id: q093                 # 和文件名一致
dim: quality             # npi / quality / supply / comms / english / ai（software 的旧题还在，新网站不显示）
type: single             # single 单选 / multi 多选 / open 开放题
difficulty: 进阶          # 基础 / 进阶 / 压力，怎么分见下面
lang: zh                 # zh / en（英文题）
stem: 题干。多选题写「（选 2 个）」时，answer 必须正好 2 个
options:                 # 单选 3–4 个（A–D），多选 4–6 个（A–F），按顺序不跳号；开放题不写 options / answer / explanation
  A: 选项
  B: 选项
  C: 选项
  D: 选项
answer: [C]
explanation: 先说为什么选 C，再逐项说 A、B、D 错在哪。80–220 字
# reference: 开放题写参考答案要点
followup: 面试官会怎么追问
standards: [8D]          # 可选，只能用 hardware/reference/standards.md 里登记过的；新标准还要加进 scripts/qb/build.py 的 STANDARDS
pages:                   # 至少一页，路径相对 docs/，做完题可以「回去读」
  - core/how-to/write-faca.md
source: community        # notion / handbook / community
status: 待校验            # 没写过这道题的 AI 独立核对后改成「AI 已核对」：答案唯一、和手册页面一致、引用的标准存在；从业者或维护者看过，才改成「已校验」
```

出题要求：

- **情境题优先**：给一个真实工作里会遇到的场景，问「你怎么做」，而不是背定义。
- **错误选项要像真的**：写成新人真会选的做法，并在 explanation 里说清它错在哪。多选题尽量留 2 个以上错误选项：要选 3 个，就写 5–6 个选项。
- **别让人靠长相猜到答案**：正确项不比最长的干扰项长太多（最多 1.3 倍），A/B/C/D 轮着放，explanation 用字母逐个说清错在哪；写完跑 `python scripts/qb/lint.py q093` 只查自己的题，看英文译文加 `--lang en`。它还会提醒露馅的词：「免得」「，等……」「一律」这类说法如果几乎只出现在错误选项里，不懂的人划掉它们就能猜对；改成当事人真会说的、和正确项一样具体的做法。
- **难度三档**按「要怎么想才答得对」分，不按题目长短：
    - **基础**：知道一条规则、一个定义或一个公式就能答，不用在几个条件之间取舍。
    - **进阶**：要把几条信息连起来，或分几步推，才看得出哪个条件最关键；错误选项换个情境可能是对的。
    - **压力**：两件都重要的事打架（交期对质量、客户对内部），今天就得定；或者被人当面质疑，要当场答得住。
- **脱敏**：和其他内容一样，`scripts/audit.py` 会扫仓库里每个文件的内容和文件名（顺带查没解完的合并冲突）。
- 只想报一道题有错：开 issue，选「题目勘误 / 出题」模板；英文译文有错，选英文的「Report a mistake in a question」。

## 翻译（中文 → 英文）

**中文是唯一源头**。英文内容在 `i18n/en/`，目录结构和 `docs/` 一一对应，导航在 `mkdocs.en.yml`。新网站一次做出中英两种语言；旧网站的英文站要单独构建，用的也是 `mkdocs.en.yml`（继承 `mkdocs.yml`）。

1. 先改中文、合进 `main`，再翻译。不要只在英文里改意思：下一次同步会被覆盖。只改英文措辞、意思不变的，直接改 `i18n/en/`，不用重新盖章。
2. 新译一页：建 `i18n/en/<和原文相同的路径>`，开头写 front matter：
   ```yaml
   ---
   source: core/how-to/run-mil.md   # 原文路径，相对 docs/
   ---
   ```
   译完跑 `python scripts/i18n_check.py --stamp i18n/en/core/how-to/run-mil.md`，脚本会把原文当前版本写成 `source_sha`。
3. 在 `mkdocs.en.yml` 的 `nav` 里加这一页。英文站只列已翻译的页。漏了这一步，新旧两个网站的构建都会失败。译好了，把 `web/src/config/ready.json` 里这一页的 `en` 记成 true，不然英文页上写着「Being revised」。
4. 译文里的站内链接只能指向**已翻译**的页（英文站里没有的页会断）；要提没翻译的内容，链中文站的完整网址。
5. 原文改过以后，`i18n_check.py` 会把这页列为「过期」。照原文改完译文，再跑一次 `--stamp`。盖章只记「对着哪一版中文」，看不出译文跟没跟上，所以它会打印上次盖章以来中文改过的行（从 git 历史里找，题目和卡组也一样）：**逐行对一遍英文再提交**。过期只提醒，不挡合并。例外：改了页里的图（`data-figure`）、案例的正确选项或「你自己定」那种清单表，中英文要在同一个 PR 里改，两边不一样新网站的检查不过。
6. 术语对照以 `terms/` 为准（生成出来就是术语表那一页）；译文同样要过脱敏审计。

### 翻译题目和自测卡

英文站的做题页、全部题目页、Anki 卡组也是构建时生成的，和中文站用同一套题。译文只写文字，其他信息都从中文源文件取。

**题目**：`i18n/en/questions/<题号>.yml`，只写原文有的字段。维度、题型、难度、答案、章节、标准、状态不写。

```yaml
id: q093
source_sha: 3f2a9c0d1b4e   # 这两行不用手写，译完跑 --stamp 生成
source_answer: [C]         # 翻译时原文的答案。原文以后换了答案，这份译文会自动停用
stem: Question text. If the Chinese stem says 选 2 个, write "choose 2"
options:                   # 字母和顺序同原文；开放题没有 options / explanation
  A: Option
  B: Option
  C: Option
  D: Option
explanation: Why this is the answer, and what is wrong with the others
# reference: 开放题写这个
followup: What the interviewer asks next
```

内容里有「冒号加空格」、以引号开头、或只有 Yes / No / 数字时，整句加引号，或用 `>-` 另起一行写。

**自测卡**：`i18n/en/practice/decks/<卡组>.tsv`，和 `docs/practice/decks/<卡组>.tsv` 逐行对应（行数、顺序、`#` 开头的头部都一样），标签写英文。开头的 `#source_sha:` 和 `#source_ids:` 两行由 `--stamp` 生成，发布时会自动去掉。

译完跑 `python scripts/i18n_check.py --stamp <文件> ...`，再跑 `python scripts/qb/build.py`。

- **没翻译的题和卡组不进英文站**，只报数量，不算错误。新译了一个卡组，在 `i18n/en/practice/index.md` 的表里加一行。
- **原文改过的（过期）照用**，只提醒。如果原文换了答案、调了选项或题型，旧译文会教错，这题先不进英文站，等译文跟上。
- **结构不对算错误**：选项字母和原文不同、缺字段或多字段、同一个字段写了两次、有空内容、还留着中文、「choose N」和答案个数不一致、卡片行数不一致。
- **做题记录两种语言共用一份**：题号相同，英文自测卡的编号取自盖章时同一行的中文卡。读者换语言接着复习，不用从头来。所以盖章前要逐行核对：两边顺序不一样，脚本看不出来，进度会记到别的卡上。
- 做题页的界面文字在 `docs/assets/quiz.js` 开头的 `TEXT` 表里，加一句要中英都写。

## 决策和复盘

- 改结构、改约定、加依赖：在 `project/decisions.md` 末尾加一行（日期 + 一句话），被推翻的旧条目划掉并指向新条目。加依赖或升级时，`constraints.txt` 里的版本清单一起换（办法写在那个文件开头），漏了 CI 会失败。
- 发现内容错误被人用了、CI 漏检等：在 `project/lessons.md` 写 5 行复盘。
