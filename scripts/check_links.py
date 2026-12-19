#!/usr/bin/env python3
"""断链检查：站内相对链接必须指向存在的文件。

扫两个文档根，每个根各管各的（中文站链接只能指向 docs/ 里的文件，英文站只能指向 i18n/en/ 里的文件）：
  docs/**/*.md       中文站（默认语言）
  i18n/en/**/*.md    英文站

查什么：
- Markdown 链接 [文字](路径) 和 [文字]: 路径，路径是相对路径、指向一个文件（.md 或带扩展名的文件，可带 #锚点）
- HTML 里的 href="目录/"（首页卡片那种写法），要能对上 目录.md 或 目录/index.md
不查：http(s)、mailto 等外链，纯 #锚点，代码块和行内代码里的内容，锚点本身是否存在。

导航里登记了、但文件还没写出来的页面（内容还在路上），链到它不算失败，单独列成「待内容补齐」提醒。
构建时才生成的页面（题库钩子 scripts/qb/hook.py 生成的 quiz/all.md 等）视为存在。

用法：python scripts/check_links.py     # 退出码非 0 表示有断链，CI 会失败
只用标准库。
"""
from __future__ import annotations

import pathlib
import posixpath
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
# （文档根，对应的 mkdocs 配置）
SITES = [
    (ROOT / "docs", ROOT / "mkdocs.yml"),
    (ROOT / "i18n" / "en", ROOT / "mkdocs.en.yml"),
]
# scripts/qb/build.py 的 outputs() 在构建时生成，不在仓库里
GENERATED = {"quiz/all.md", "quiz/questions.json", "practice/decks/question-bank.tsv"}

FENCE = re.compile(r"^\s*(`{3,}|~{3,})")
INLINE_CODE = re.compile(r"`+[^`]*`+")
MD_LINK = re.compile(r"\]\(\s*<?([^)\s>]+)>?(?:\s+[\"'][^)]*[\"'])?\s*\)")
REF_LINK = re.compile(r"^\s{0,3}\[[^\]]+\]:\s*<?(\S+?)>?(?:\s|$)")
HREF = re.compile(r"""href=["']([^"']+)["']""")
SCHEME = re.compile(r"^[a-zA-Z][a-zA-Z0-9+.-]*:")
NAV_PAGE = re.compile(r"([\w./-]+\.md)\s*$")


def planned_pages(config: pathlib.Path) -> set[str]:
    """导航里登记的页面。只用标准库，所以不解析整份 YAML，只抓 nav: 段里以 .md 结尾的值。"""
    if not config.exists():
        return set()
    pages, in_nav = set(), False
    for line in config.read_text(encoding="utf-8").splitlines():
        if re.match(r"^nav:\s*$", line):
            in_nav = True
            continue
        if in_nav and line and not line.startswith((" ", "-", "#")):
            break  # nav 段结束
        if in_nav:
            m = NAV_PAGE.search(line.split(" #")[0])
            if m:
                pages.add(m.group(1))
    return pages


def links(text: str):
    """逐行给出（行号，链接目标，是否 HTML href）。跳过代码块和行内代码。"""
    in_code = False
    for n, line in enumerate(text.splitlines(), 1):
        if FENCE.match(line):
            in_code = not in_code
            continue
        if in_code:
            continue
        line = INLINE_CODE.sub("", line)
        for m in MD_LINK.finditer(line):
            yield n, m.group(1), False
        m = REF_LINK.match(line)
        if m:
            yield n, m.group(1), False
        for m in HREF.finditer(line):
            yield n, m.group(1), True


def resolve(target: str, page: str, is_href: bool) -> list[str] | None:
    """把链接变成相对文档根的候选路径。返回 None 表示不需要检查。"""
    if SCHEME.match(target) or target.startswith(("#", "/", "//")):
        return None
    path = target.split("#", 1)[0].split("?", 1)[0]
    if not path:
        return None
    base = posixpath.dirname(page)
    if is_href:
        # 网页地址写法：tutorial/01-kickoff/ 对应 tutorial/01-kickoff.md 或 tutorial/01-kickoff/index.md
        # mkdocs 的目录式网址以「页面所在目录」为基准：a/b.md 的网址是 a/b/，所以要多退一层
        if page.endswith("index.md"):
            url_base = base
        else:
            url_base = posixpath.join(base, posixpath.splitext(posixpath.basename(page))[0])
        p = posixpath.normpath(posixpath.join(url_base, path))
        if path.endswith("/") or "." not in posixpath.basename(path):
            p = p.rstrip("/")
            return [p + ".md", posixpath.join(p, "index.md")]
        return [p]
    if "." not in posixpath.basename(path):
        return None  # 不是指向文件的链接（如目录），交给 mkdocs 判断
    return [posixpath.normpath(posixpath.join(base, path))]


def main() -> int:
    failures, pending, checked, files = [], [], 0, 0
    for root, config in SITES:
        if not root.is_dir():
            continue
        planned = planned_pages(config)
        site = root.relative_to(ROOT).as_posix()
        for md in sorted(root.rglob("*.md")):
            files += 1
            page = md.relative_to(root).as_posix()
            for n, target, is_href in links(md.read_text(encoding="utf-8")):
                cands = resolve(target, page, is_href)
                if cands is None:
                    continue
                checked += 1
                if any(c.startswith("../") for c in cands):
                    failures.append(f"{site}/{page}:{n}: 链接「{target}」跑出了 {site}/，每个语言站只能链本站文件")
                    continue
                if any((root / c).is_file() or c in GENERATED for c in cands):
                    continue
                if any(c in planned for c in cands):
                    pending.append(f"{site}/{page}:{n}: 「{target}」已登记在导航里，文件还没写")
                    continue
                failures.append(f"{site}/{page}:{n}: 链接「{target}」找不到文件（找过 {'、'.join(cands)}）")
    if pending:
        print("待内容补齐（提醒，不算失败）：")
        print("\n".join("  " + p for p in pending))
    if failures:
        print("断链：")
        print("\n".join("  " + f for f in failures))
        print(f"\n断链检查失败：{len(failures)} 处。", file=sys.stderr)
        return 1
    print(f"断链检查通过：扫描 {files} 个页面、{checked} 个站内链接，0 断链"
          + (f"，{len(pending)} 处待内容补齐。" if pending else "。"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
