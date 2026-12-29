# 新网站

用 [Astro](https://astro.build/) 做的网站，就是线上的 <https://yokoten.app/>。它和旧的 MkDocs 网站读同一批文字：`docs/`、`i18n/en/`、`questions/`、`terms/`。写内容时只有加新页要顾到这里：在 `src/config/pages.json` 里登记一行，写好了再在 `src/config/ready.json` 里记一行。

旧网站还留在仓库里，CI 每次照样构建、检查，但不发布：它是退路。怎么上线、怎么退回，见 [RELEASE.md](RELEASE.md)。

## 做一次网站

要 Node 22.23.4 以上（CI 用 22.24.0），Python 3.12 以上，装好仓库根目录的 `requirements.txt`。

```bash
cd web
npm ci
npm run build     # 做出 web/dist/，约 15 秒
npm run check     # 跑全部检查，约 30 秒
npm run dev       # 开发者模式：打开 http://localhost:4321/，见下面
```

## 开发者模式

`npm run dev`，一条命令在自己电脑上打开网站，人和 AI 都能拿它调试。缺 Node、Python 或包时，它会说缺什么、怎么补，不自己装东西。

- **改了就刷新**：`src/`、`static/` 马上；正文、题库、术语要重新读，约 10 秒。读不成时页面留在上一版，原因写在终端里。
- **右下角的小牌子**：点开看这一页来自哪个文件、写好没有、有几个脚本错误。AI 直接取 `/__dev/page?url=网址`，全部内容页的网址在 `/__dev/pages`。
- **和正式版差在哪**：样式没有打包；全文搜索要先 `npm run build` 过一次才有，没有时只搜标题。所以发布前测的是构建出来的那一份。
- **Windows**：`npm run dev` 直接能用；`npm run build` 要在 WSL 或 Git Bash 里跑。
- **安全**：只有自己这台电脑打得开，加 `--host` 会被拒绝；用的是仓库里公开的文字和编的例子，没有账号、密钥，也不碰线上。
- **正式版里关掉**：多出来的东西全在 `dev/`，构建时不接上。`check/release.test.mjs` 在要发布的那一份里找它的痕迹，找到一点就不放行。

## 每一步做什么

```mermaid
flowchart LR
  A[docs、i18n、questions、terms] --> B[read/read.py]
  B --> C[.data 和 .public]
  D[design/RULES.md] --> E[tokens.css]
  X[src/home/topics.json] --> F
  C --> F[Astro]
  E --> F
  F --> G[dist]
  G --> H[check/all.mjs]
```

| 文件夹 | 放什么 |
|---|---|
| `read/` | 把 Markdown、题库、术语读成数据。正文一个字不改，小标题的 `#锚点` 和旧网站一样。例外只有「全部题目」：软件题去掉，锚点留着 |
| `design/` | 外观规则 `RULES.md`，数据放在哪、有哪些字段（`DATA.md`），中文的设计规范（`system/`），和检查有没有守规则的程序。颜色、字号只在那张表里改。`drawn.mjs` 列着脚本画出来的每个画面（做题、搜索、问手册、录音、流程图），`check.mjs` 和存好的页一起查；加了新脚本或新画面，要在那里加一行。首页用的是第二版设计系统，规则在 `system-check.mjs`，别的页还守 `RULES.md` |
| `src/home/`、`src/styles/system/`、`static/cut.js`、`static/way/` | 首页：一个问题，答案在原地出来。结构（`page.ts`）、字（`words.ts`）、63 张答案卡（`topics.json`，由 `src/lib/cards.ts` 换成真的网址，做成 `/way/cards-语言.json`；没有那一页、那一节，网站搭不起来；那一页还在修订，卡上只给第一步，写好了自己出链接）、样子（`cut.css`）。有人受伤、着火，或者说不想活的，`danger.ts` 先认出来，直接给电话，不下载、断网也行；`cut.js` 管打字、答案、后退和火花；`way/` 把一句话对到一张卡：`way.js` 是算法，`zh.json`、`en.json` 是练好的数字表，`guard.js` 先挡下手册不教、不管的事。全在读者自己的浏览器里算，打开首页时不下载，读者点进输入框或空闲两秒以后才去拿 |
| `src/config/` | 每一页在哪一章、回答哪个问题（`pages.json`），九章、附录和九章页上的情况（`taxonomy.json`），AI 对照公开资料核对过没有（`review.json`），写好没有（`ready.json`），问答框认得的词（`scope-words.json`；`hide` 那一段是怎么瞒、怎么给好处、怎么改记录的说法，问到只给「认出灰色地带」那一页，例题在 `check/ask-hide.json`） |
| `src/config/spoken.json` | 大多数内容页平时会怎么问，中英文一般各七句，AI 写的，只给「问手册」找页用，不显示。去掉「怎么、多少、how、who」这些字以后最好还剩两个词，只剩一个常用词的会到处乱撞。例题在 `check/ask-everyday.json` |
| `src/content/scenes/` | 场景练习，一个文件一个 |
| `src/content/figures/` | 图的内容，一张图一个 JSON 文件，字段见 `design/DATA.md`；`src/figures/` 是画图的程序 |
| `src/pages/`、`src/layouts/`、`src/components/`、`src/styles/`、`src/lib/` | 网址、版式、样式和取数据的程序 |
| `src/lib/asset.ts` | 给脚本和题库的网址带上内容指纹（`/app.js?v=…`）。GitHub Pages 让浏览器把文件留十分钟，没有指纹，刚更新时读者会拿旧脚本配新页面。加新脚本时从这里拿网址，忘了带，检查会说 |
| `src/lib/agent.ts` | 给 AI 读的两样：每个讲内容的页一份 Markdown（网址去掉末尾 `/` 加 `.md`），和总目录 `/llms.txt`（只列写好的页）。跟着网站一起生成，不用手写 |
| `static/` | 在读者浏览器里跑的小程序：搜索、问手册、录音、流程图 |
| `speech/` | 录音转文字用的 Whisper。文件约 107 MB，不进 Git，见 `speech/get.mjs` 开头 |
| `dev/` | 开发者模式：启动、右下角的小牌子。不进正式版 |
| `check/` | 检查 |

## 常做的事

- **加一页**：照旧写 `docs/` 和 `i18n/en/`，在 `mkdocs.yml` 和 `mkdocs.en.yml` 的导航里加一行，再在 `src/config/pages.json` 里写它在哪一章、回答哪一个问题、是哪一类。没进导航、没在 `pages.json` 登记，`npm run build` 会停下来说；没写回答哪个问题，`npm run check` 会说。写好了，在 `src/config/ready.json` 里加一行，中文、英文分开写 `true`；不加就一直显示「修订中」：菜单里收在最后一行，灰字，不能点；搜索和「问手册」不给读者看。想让「问手册」更容易找到它，再在 `src/config/spoken.json` 里写几句大家平时会怎么问（不会显示在页面上）。
- **改首页的字、答案卡**：字在 `src/home/words.ts`，卡在 `src/home/topics.json`，编号和数字表对应，不能换先后。改了大字或第一步，跑 `python scripts/home_fonts.py 字体包的文件夹`，不然有的字会掉回系统字体；忘了跑，`npm run check` 会说缺哪几个字。
- **改「有人出事」的认法**（`src/home/danger.ts`）：先在 `check/danger.json` 加句子，再改规则；宁可多认，不能漏。电话号码改之前先查官方来源。
- **换首页的照片**：`python scripts/home_picture.py 修好的原图.jpg`，几种大小一次做完；出处写在 `static/pictures/spark.txt`。
- **加一个场景练习**：在 `src/content/scenes/` 加一个 JSON 文件，中英文都写在里面。写好了，在 `src/config/ready.json` 里加一行 `scenes/名字.md`；不加就显示「修订中」。
- **AI 对照公开资料核对过一页**：`python read/approve.py zh,en "对照了什么" 页面路径`。第一个参数是核对过的那种语言（两种都核对过写 `zh,en`），没核对过的那种不会跟着变。网站上写「AI 对照公开资料核对过」和日期。以后那一页一改，日期还在，`npm run check` 会提醒再核对一次。真的逐条核对过才能跑；这不表示有人审过。
- **一页变慢了**：检查里「每一页一秒内打开」不过时，跑 `node check/speed.mjs`，看最慢的几页和它们要的文件。它不开浏览器，照文件的真实大小和先后顺序算，每次结果一样；手机排版的时间算不进去，所以限在 800 毫秒。它是算出来的，不是每部手机上都有的速度。2026-12-26 上线后实测：离 GitHub 的服务器近、附近刚有人看过时，一秒以内；普通 4G、附近十分钟没人看过时，约 1.2 秒；中国大陆更慢，只拿第一个文件平均就要 2 秒多，改页面解决不了。附近没人看过的那种情况也查：超过 1 秒提醒，超过 1.2 秒不过。
- **不再收的内容**：写进 `taxonomy.json` 的 `scope.off`。地址照样能开，只是不进菜单、列表和搜索。

## 用了别人的什么

| 东西 | 许可 | 全文 |
|---|---|---|
| IBM Plex Sans、IBM Plex Mono（字体） | SIL OFL 1.1 | `static/fonts/LICENSE-IBM-Plex.txt`，随网站发布 |
| 思源宋体（Noto Serif SC，首页的中文大字；只留用得到的字，改了名字） | SIL OFL 1.1 | `static/fonts/LICENSE-Noto-Serif-SC.txt`，随网站发布 |
| Newsreader（首页的英文大字；只留用得到的字，改了名字） | SIL OFL 1.1 | `static/fonts/LICENSE-Newsreader.txt`，随网站发布 |
| 首页的照片（Cemrecan Yurtman，Unsplash） | Unsplash License | 出处和改动见 `static/pictures/spark.txt`，随网站发布 |
| Mermaid（画流程图） | MIT | `docs/assets/vendor/mermaid.LICENSE.txt`，随网站发布 |
| Mermaid 打包进去的其他包（DOMPurify、KaTeX、d3 等） | MIT、ISC、BSD-3-Clause、Apache-2.0，DOMPurify 是 MPL-2.0 或 Apache-2.0 | `docs/assets/vendor/mermaid-packages.LICENSE.txt`，随网站发布。升级 Mermaid 时跑 `python scripts/mermaid_licenses.py` 重新做 |
| ts-fsrs（安排复习时间） | MIT | `docs/assets/vendor/ts-fsrs.LICENSE.txt`，随网站发布 |
| Pagefind 1.6.0（搜索） | MIT | `static/pagefind.LICENSE.txt`，随网站发布 |

其余在 `package.json` 里的（Astro、cheerio、jsdom 和它们带来的包）只在构建和检查时用，不进网站。语音文件的许可写在 `speech/files.json`。

## 「开口练」转文字

语音文件约 107 MB，不在仓库里，现在线上也没有：「开口练」能录音、回放、打字，没有「转成文字」。以后要加：

1. 维护者先定文件放哪（比如放一个 GitHub Release）。
2. CI 里在「新网站构建」之前加一步，把文件取到 `web/speech/files/`。指纹在 `speech/files.json`，对不上会停。
3. 「新网站全部检查」那一步加环境变量 `LIVE: "1"`：以后少了语音文件就不放行。
