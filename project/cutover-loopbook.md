# 上线新网址：loopbook.coolwhite.us

目标网址：中文站 `https://loopbook.coolwhite.us/`，英文站 `https://loopbook.coolwhite.us/en/`。
什么时候做：结构改版的 PR 合并、线上 github.io 站点确认没问题之后。在那之前不改 DNS、不改 site_url。

## 第一步：GitHub Pages 加自定义域名（推荐先走这条）

旧链接（简历、文章里贴的 github.io 地址）最好的保护办法，是先不换托管，只给现有的 GitHub Pages 加域名。

1. 维护者在 Cloudflare 的 coolwhite.us 里加一条 DNS 记录：`CNAME loopbook → coo1white.github.io`，代理状态选「仅 DNS」（灰色云朵），否则 GitHub 发不了 HTTPS 证书。
2. 跑 `python scripts/set_site_url.py https://loopbook.coolwhite.us/`，它会改 mkdocs.yml、mkdocs.en.yml、两份 README 和英文页里写死的地址（共 22 行），开 PR，CI 全绿后合并。
3. 在仓库 Settings → Pages 填自定义域名 `loopbook.coolwhite.us`，等证书签好后勾上 Enforce HTTPS。
4. 验收：
   - 新网址的中文首页、英文首页、语言切换都能用。
   - 抽查 10 个改版前的旧路径（如 `/how-to/run-mil/`）能跳到新位置。
   - **关键一项**：打开旧地址 `https://coo1white.github.io/npi-pm-handbook/how-to/run-mil/`，看是否自动跳到新域名。GitHub 文档没写这一点，必须实测。

## 第二步：改仓库名（可选，等第一步的关键一项确认后再决定）

GitHub 文档写明：仓库改名后其他东西都会跳转，唯独 github.io 的项目网址不会。如果第一步验收时旧 github.io 地址能自动跳到新域名，它依赖的就是现在的仓库名，改名会让这条跳转失效。所以：

- 想保住旧 github.io 链接，就**先不改仓库名**，站名已经是 Loopbook，读者看不出区别。
- 一定要改名时，先新建一个名叫 `npi-pm-handbook` 的小仓库，只放跳转到新域名的页面，再改主仓库名。

## 第三步：搬到 Cloudflare（可选）

GitHub Pages 够用。需要服务器端 301 跳转或每个 PR 的预览网址时再搬：Cloudflare Pages 从 GitHub Actions 部署，`_redirects` 文件给真 301。搬的时候把 DNS 记录改到 Cloudflare 的项目上，代理可以打开。
