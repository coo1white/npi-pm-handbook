# 上线新网址：yokoten.app

> **已完成，留作记录。** 网址 2026-12-21 换到 yokoten.app（见 CHANGELOG v2026.12.21）。后来又变了两件事：网站现在叫 Yokoten，不叫 Loopbook；线上的网站是 `web/`（Astro），`/llms.txt` 是手册自己的目录。现在怎么上线、怎么退回，看 [web/RELEASE.md](../web/RELEASE.md)，不要照下面的「退路」和「改名」做。

目标网址：中文站 `https://yokoten.app/`，英文站 `https://yokoten.app/en/`。站名不变，仍是 Loopbook 循环手册。

yokoten.app 原来是 yokoten 项目（已归档）的落地页，跑在 Cloudflare Worker `yokoten-site` 上，域名在 Cloudflare 注册，2028-10-17 到期（RDAP，2026-12-21 查）。改用它就不用买新域名。

## 现在 yokoten.app 上有什么（2026-12-21 查）

| 地址 | 内容 | 换站后 |
|---|---|---|
| `/` | yokoten 落地页 | 变成手册中文首页 |
| `/llms.txt`、`/agents.md` | 给 AI 代理看的 yokoten 说明 | 404，yokoten 已归档，不再保留 |
| 指向它的外链 | npm 包 yokoten 的 homepage、GitHub 归档仓库 yokoten-labs/yokoten 的 homepage | 会打开手册首页；npm 弃用说明里写明「已归档，见 GitHub」即可，不用改包 |
| Google Search Console | 已验证 yokoten.app 整个网域（10-20） | 继续用：DNS 里的验证 TXT 记录**不要删**；换站后提交 `https://yokoten.app/sitemap.xml`，旧的 yokoten 地址会自己掉出索引 |

## DNS 记录（GitHub Pages 用顶级域名）

在 Cloudflare 的 yokoten.app 区域里，**代理状态全部选「仅 DNS」（灰色云朵）**，否则 GitHub 签不了 HTTPS 证书。

| 类型 | 名称 | 内容 |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `coo1white.github.io` |
| TXT | `_github-pages-challenge-coo1white` | GitHub 账号设置里「Pages → Add a domain」给的值（验证域名归属，防止别人认领） |

不动：Search Console 的验证 TXT、MX 和邮件相关记录（如果有）。`doctor.yokoten.app` 那条 CNAME 是 yokoten 收尾时要删的，和这里无关。

## 上线顺序

`.app` 域名强制 HTTPS，证书签好前（通常几分钟到一小时）新站打不开。yokoten 已归档，这段空窗可以接受。

1. **先验证域名**：GitHub 账号 Settings → Pages → Add a domain，填 `yokoten.app`，按提示在 Cloudflare 加那条 TXT，点 Verify。
2. **摘掉旧站**：Cloudflare → Workers → `yokoten-site` → Settings → Domains & Routes，删掉 `yokoten.app` 这个自定义域名（Worker 本身先留着，退路要用）。Cloudflare 会一并删掉它自动加的那条 DNS 记录。
3. **加 DNS**：按上表加 A、AAAA、www 记录，全部「仅 DNS」。
4. **仓库设自定义域名**：npi-pm-handbook → Settings → Pages → Custom domain 填 `yokoten.app`，等 DNS 检查通过、证书签好，勾上 Enforce HTTPS。
5. **紧接着合并改地址的 PR**（`scripts/set_site_url.py https://yokoten.app/` 已改好）。第 4 步和第 5 步之间，新站的英文页样式和语言切换会短暂失效，所以两步要连着做。
6. **验收**：
   - `https://yokoten.app/` 和 `/en/` 能打开，语言切换和英文站样式正常。
   - 抽查 5 个改版前的旧路径（如 `/how-to/run-mil/`）能跳到新位置。
   - `https://www.yokoten.app/` 跳到 `https://yokoten.app/`。
   - **关键一项**：打开 `https://coo1white.github.io/npi-pm-handbook/core/how-to/run-mil/`，看是否自动跳到 yokoten.app。GitHub 文档没写这一点，必须实测。
   - Search Console 提交新的 sitemap。

## 退路

出问题时按反序撤，十分钟内回到原样：

1. 仓库 Settings → Pages 清空 Custom domain：手册立刻回到 `coo1white.github.io/npi-pm-handbook/`。
2. 回滚改地址的 PR（GitHub 上点 Revert），网址回到 github.io。
3. Cloudflare 删掉 A、AAAA、www 记录，在 `yokoten-site` Worker 上重新加回 `yokoten.app` 自定义域名，yokoten 落地页恢复。

确认新站稳定一周后，再删 `yokoten-site` Worker。

## 改名（另议）

站名已经是 Loopbook，换网址不需要改任何仓库名。要改的话：

- **npi-pm-handbook 改成 loopbook**：网页和 git 地址 GitHub 会自动跳；yokoten.app 不受影响。但旧的 `coo1white.github.io/npi-pm-handbook/` 地址不会再跳（GitHub 文档写明项目网址是唯一不跳的）。要保住它，得另建一个叫 npi-pm-handbook 的小仓库只放跳转页。
- **yokoten-labs/yokoten 改名**：仓库已归档，要先取消归档；对手册没有任何帮助。
- **yokoten-labs 组织改名**：组织下还有在用的 carrysheet 和 motta，它们的链接和 CI 都会受影响；旧组织名释放后可能被别人注册，那时旧链接就断了。不建议。
