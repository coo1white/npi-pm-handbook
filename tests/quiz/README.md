# 这个文件夹里的测试

| 文件 | 查哪个网站 | 为什么 |
|---|---|---|
| `quiz.test.js`、`harness.js` | 旧的和新的 | 两个网站用同一份 `quiz.js`。`web/check/all.mjs` 会带着新网站再跑一遍 |
| `loading.test.js` | 只查旧的（MkDocs 构建的 `site/`） | 它靠主题自己的脚本和搜索 worker，新网站里没有这两样 |
| `search.test.js` | 只查旧的 | 它直接跑主题的搜索 worker，新网站换成了 Pagefind |

旧网站还留着当退路，CI 照样跑后两份；以后删旧网站时一起删。同样的事在新网站上由谁查：

| 旧测试查什么 | 新网站上 |
|---|---|
| 不请求外站，不提前下载搜索索引，做题的脚本只在做题页 | `web/check/first-load.test.mjs`、`reader.test.mjs` |
| 点放大镜、按 `/` 才下载索引，只下载一次，先打的字不丢 | `first-load.test.mjs` |
| 第一个链接能跳过导航 | `reader.test.mjs` |
| 网址打错时，404 页的语言标得对 | `pages.test.mjs` |
| 长图在手机上左右滚；甘特图的字号、颜色、名字 | `first-load.test.mjs` |
| 搜得到，第一条合理；页面里的英文词都搜得到 | `first-load.test.mjs`、`reader.test.mjs` |
| 网址带 `?q=` 就打开搜索 | 不搬：这是 MkDocs 主题的功能，新网站没有 |
| 搜索里 README、agents 的第一条；不查「的」；没人写过的字也有结果 | 不搬：前两个词只在软件页，新网站不收；后两条是旧的切词办法才有的问题，新网站找不到就直说，请读者去问手册 |
