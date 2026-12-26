## 改了什么 / What changed

<!-- 一两句话。新增/修改了哪些页面。 · One or two sentences: which pages you added or changed. -->

## 对应需求 / Requirement

<!-- 对应 project/requirements.md 里的哪一条（如 R4 MIL 攻坚）。没有对应就说明为什么要加。 · Which line in project/requirements.md this maps to. If none, say why it is needed. For an English wording fix, write "wording only". -->

## 自查 / Self-check

- [ ] 没有真实客户名、代工厂名、项目代号、内部系统截图（`python scripts/audit.py` 通过） · No real customer or contract-manufacturer names, project code names or screenshots of internal systems (`python scripts/audit.py` passes)
- [ ] 数字是虚构或公开来源，公开来源附了链接 · Numbers are fictional or from a public source, and public sources are linked
- [ ] 新页面加进了 `mkdocs.yml` 的 nav 和 `web/src/config/pages.json`，写好的在 `web/src/config/ready.json` 里记了 true，网站能构建（CI 会跑） · New pages are in the nav of `mkdocs.yml` and in `web/src/config/pages.json`, finished ones are set to `true` in `web/src/config/ready.json`, and the website builds (CI runs it)
- [ ] 改了结构或约定的，在 `project/decisions.md` 加了一行 · A change to the structure or conventions has a line in `project/decisions.md`
