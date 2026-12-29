#!/usr/bin/env python3
"""换网址：把站点根地址从旧的换成新的，改下面列出的文件。

web/（线上的网站）不改，要手动改：web/src/lib/site.ts 的 SITE、web/static/ask.js、web/check/site.mjs，还有 web/ 的两份说明和 CONTRIBUTING.en.md。

用法：
  python scripts/set_site_url.py https://yokoten.app/            # 改
  python scripts/set_site_url.py https://yokoten.app/ --check    # 只列出会改哪些地方

只改这些文件：mkdocs.yml、mkdocs.en.yml、README.md、README.en.md、docs/**/*.md、i18n/en/**/*.md。
robots.txt、sitemap、404 页、canonical 不用改：overrides/ 和 scripts/seo_hook.py 从 site_url 和 extra.alternate 算出来。
CHANGELOG.md 和 project/ 是历史记录，不改。
项目台账的 Excel 和网页里也有网址：换完再跑一次 python scripts/project-book/build.py。
旧地址从 mkdocs.yml 的 site_url 读，所以改完再跑一次不会重复改。
"""
from __future__ import annotations

import pathlib
import re
import sys
from urllib.parse import urlparse

ROOT = pathlib.Path(__file__).resolve().parent.parent


def replace_url(text: str, old: str, new: str) -> str:
    """换完整地址，末尾带不带斜杠都换；只是开头相同的别的网址（old.app.example、/old-path-2/）不动。"""
    return re.sub(re.escape(old.rstrip("/")) + r"(?![\w-]|\.\w)", lambda _: new.rstrip("/"), text)


def replace_paths(text: str, old: str, new: str) -> str:
    """换配置里的站内绝对路径，例如「link: /en/」「- /assets/theme.css」：整个值就是一个以 / 开头的路径才算。

    不动：导航标题里的「alpha / beta」，和 not_in_nav / exclude_docs / draft_docs（那里的 / 指 docs/，不是网址）。
    """
    return re.sub(r"""((?:^\s*-|(?<![\w-])(?!not_in_nav|exclude_docs|draft_docs)[\w-]+:)[ \t]+['"]?)"""
                  + re.escape(old) + r"""(?=[\w./-]*['"]?[ \t]*(?:[,}\]]|#|$))""", lambda m: m.group(1) + new, text, flags=re.M)


def main() -> int:
    args = [a for a in sys.argv[1:] if a != "--check"]
    check = "--check" in sys.argv
    if len(args) != 1 or not args[0].startswith("https://") or not args[0].endswith("/") or not urlparse(args[0]).netloc:
        print("用法：python scripts/set_site_url.py https://新域名/ [--check]（要以 https:// 开头、以 / 结尾）")
        return 2
    new = args[0]
    m = re.search(r"""^site_url:\s*["']?([^\s"']+)""", (ROOT / "mkdocs.yml").read_text(encoding="utf-8"), re.M)
    if not m:
        print("mkdocs.yml 里没找到 site_url")
        return 1
    old = m.group(1)
    if not old.endswith("/"):
        old += "/"
    if old == new:
        print(f"网址已经是 {new}，不用改。")
        return 0
    old_path, new_path = urlparse(old).path, urlparse(new).path  # 例如 /npi-pm-handbook/ → /
    files = [ROOT / "mkdocs.yml", ROOT / "mkdocs.en.yml", ROOT / "README.md", ROOT / "README.en.md"]
    files += sorted([*(ROOT / "docs").rglob("*.md"), *(ROOT / "i18n" / "en").rglob("*.md")])
    total = 0
    for f in files:
        if not f.exists():
            continue
        text = f.read_text(encoding="utf-8")
        out = replace_url(text, old, new)
        if f.suffix == ".yml" and old_path != new_path:
            out = replace_paths(out, old_path, new_path)
        n = sum(1 for a, b in zip(text.splitlines(), out.splitlines()) if a != b)
        if n:
            total += n
            print(f"{f.relative_to(ROOT)}：{n} 行")
            if not check:
                f.write_text(out, encoding="utf-8")
    print(("将改" if check else "已改") + f" {total} 行：{old} → {new}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
