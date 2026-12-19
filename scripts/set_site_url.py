#!/usr/bin/env python3
"""换网址：把站点根地址从旧的换成新的，一条命令改完所有写死的地方。

用法：
  python scripts/set_site_url.py https://loopbook.coolwhite.us/            # 改
  python scripts/set_site_url.py https://loopbook.coolwhite.us/ --check    # 只列出会改哪些地方

只改这些文件：mkdocs.yml、mkdocs.en.yml、README.md、README.en.md、i18n/en/**/*.md。
旧地址从 mkdocs.yml 的 site_url 读，所以改完再跑一次不会重复改。
"""
from __future__ import annotations

import pathlib
import re
import sys
from urllib.parse import urlparse

ROOT = pathlib.Path(__file__).resolve().parent.parent


def main() -> int:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    check = "--check" in sys.argv
    if len(args) != 1 or not args[0].startswith("https://") or not args[0].endswith("/"):
        print("用法：python scripts/set_site_url.py https://新域名/ [--check]（要以 https:// 开头、以 / 结尾）")
        return 2
    new = args[0]
    m = re.search(r"^site_url:\s*(\S+)", (ROOT / "mkdocs.yml").read_text(encoding="utf-8"), re.M)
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
    files += sorted((ROOT / "i18n" / "en").rglob("*.md"))
    total = 0
    for f in files:
        if not f.exists():
            continue
        text = f.read_text(encoding="utf-8")
        out = text.replace(old, new)
        if f.suffix == ".yml" and old_path != new_path:
            # 配置里的站内绝对路径（英文站样式、语言切换），例如 /npi-pm-handbook/assets/ → /assets/
            out = re.sub(r"(?<=[\s'\"])" + re.escape(old_path), new_path, out)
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
