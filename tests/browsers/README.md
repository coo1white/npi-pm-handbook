# 在真的浏览器里试网站

`web/check/` 里的检查不开浏览器，看不出排版、键盘、录音、打印这些。这里用 [Playwright](https://playwright.dev/) 打开三种浏览器，像读者一样把构建好的网站用一遍。有一项不过，网站就不发布。

| 文件 | 做什么 |
|---|---|
| `site.spec.mjs` | 全部测试。有哪些页从构建结果里数，加了页不用改 |
| `playwright.config.mjs` | 用哪些浏览器、多宽、同时跑几个 |
| `serve.mjs` | 照 GitHub Pages 的样子，把网站放在本机 |

## 怎么跑

CI 每次都跑，平时不用自己跑。要在自己电脑上跑，先构建好新网站：

```bash
npm run build --prefix web
cd tests/browsers
npm ci
npx playwright install chromium firefox webkit   # 第一次要下载三种浏览器，几百 MB
npx playwright test                              # 只跑一种：加 --project=safari-phone
npx playwright show-report out/report
```

截图和结果都在 `out/`，不进仓库。CI 里在那次运行的页面最下面，叫 `browser-tests`，留 14 天。

## 为什么这样配

- **每种浏览器两个宽度**：电脑 1440，手机约 400。和宽窄无关的测试只在电脑宽跑；要打开每一页的那一项，每一种都跑。
- **再加一个小手机**（`chrome-small-phone`）：很多安卓手机只有 360 宽，九章的图在那里伸出过屏幕。只用 Chromium，只跑和宽窄有关的几项：菜单、首页、九章的图、修订中的页、案例目录、8D、每一页。按测试的名字挑，写在配置的 `grep` 里；改了名字要一起改。首页和九章的图另外再收到 320 宽看一次。
- **没过的再跑一次**：第二次才过的，报告里单独列成 flaky。经常出现在那里的，要去找原因。
- **不削弱测试**：网站错了改网站，测试写错了才改测试。

## 这里查不出来的

- 这里的 WebKit 是 Safari 用的引擎，不是 Safari；手机是假装的。真的手机（Safari 和安卓各一部）要自己试。
- WebKit 没有假麦克风，「开口练」的录音只在 Chromium 和 Firefox 里查。
- 录音转文字：线上没有语音文件，只查没有出现按了没用的按钮。
- 打印只查版面换对了没有，不查分页。
- 从中国大陆打开快不快。
