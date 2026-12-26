#!/usr/bin/env python3
"""断链检查：站内相对链接必须指向存在的文件。

扫两个文档根，每个根各管各的（中文站链接只能指向 docs/ 里的文件，英文站只能指向 i18n/en/ 里的文件）：
  docs/**/*.md       中文站（默认语言）
  i18n/en/**/*.md    英文站

查什么：
- Markdown 链接 [文字](路径) 和 [文字]: 路径，路径是相对路径、指向一个文件（.md 或带扩展名的文件，可带 #锚点）
- HTML 里的 href="目录/"（首页卡片那种写法），要能对上 目录.md 或 目录/index.md；src="图片" 要有这个文件
- 没有收尾的代码块：它后面的链接都会被当成代码、查不到
不查：http(s)、mailto 等外链，纯 #锚点，代码块和行内代码里的内容，锚点本身是否存在，以 / 开头的地址
（后两样由看构建结果的 check_site.py 查）。

场景练习只在新网站（web/）上有，不是 Markdown：链接写成 scenes/名字.md，对的是 web/src/content/scenes/名字.json（web/read/read.py 也这样认）。
旧网站没有这些页，scripts/scenes_hook.py 构建时把链接去掉，只留文字。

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
from urllib.parse import unquote

ROOT = pathlib.Path(__file__).resolve().parent.parent
# （文档根，对应的 mkdocs 配置）
SITES = [
    (ROOT / "docs", ROOT / "mkdocs.yml"),
    (ROOT / "i18n" / "en", ROOT / "mkdocs.en.yml"),
]
# scripts/qb/build.py 的 outputs() 在构建时生成，不在仓库里；中英两站都有
GENERATED = {"quiz/all.md", "quiz/questions.json", "practice/decks/question-bank.tsv"}
SCENES = ROOT / "web" / "src" / "content" / "scenes"

FENCE = re.compile(r"^[\s>]*(`{3,}(?=[^`]*$)|~{3,})(.*)")  # 一行写完的 ```x``` 是行内代码，不是代码块开头
INLINE_CODE = re.compile(r"(?<!`)(`+)(?!`).*?(?<!`)\1(?!`)")
MD_LINK = re.compile(r"(?<!\\)\]\(")
TITLE = re.compile(r"""\s+(["']).*\1\s*$""")
REF_LINK = re.compile(r"^\s{0,3}\[(?!\^)[^\]]+\]:\s*<?(\S+?)>?(?:\s|$)")  # [^1]: 是脚注，不是链接
HREF = re.compile(r"""(?<![\w-])(?:href|src)=["']([^"']+)["']""")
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
            m = NAV_PAGE.search(re.sub(r"(^|\s)#.*", "", line))
            if m:
                pages.add(m.group(1))
    return pages


def md_target(rest: str) -> str:
    """rest 是「](」后面的内容，取出链接目标：可以带空格、成对的括号、<尖括号> 和标题。"""
    rest = rest.strip()
    if rest.startswith("<"):
        return rest[1:].split(">", 1)[0]
    depth, end = 1, len(rest)
    for i, c in enumerate(rest):
        depth += (c == "(") - (c == ")")
        if depth == 0:
            end = i
            break
    return re.sub(r"\\([()])", r"\1", TITLE.sub("", rest[:end]).strip())


def links(text: str):
    """逐行给出（行号，链接目标，是否 HTML 属性）。跳过代码块和行内代码；代码块没收尾时目标给 None。"""
    fence, start = "", 0  # 正在哪种代码块里、从哪行开始
    for n, line in enumerate(text.splitlines(), 1):
        m = FENCE.match(line)
        if fence:
            # 收尾的要和开头同一种符号、不短于它、后面没有别的字
            if m and m.group(1).startswith(fence) and not m.group(2).strip():
                fence = ""
            continue
        if m:
            fence, start = m.group(1), n
            continue
        line = INLINE_CODE.sub("", line)
        for m in MD_LINK.finditer(line):
            yield n, md_target(line[m.end():]), False
        m = REF_LINK.match(line)
        if m:
            yield n, m.group(1), False
        for m in HREF.finditer(line):
            yield n, m.group(1), True
    if fence:
        yield start, None, False


def resolve(target: str, page: str, is_href: bool) -> list[str] | None:
    """把链接变成相对文档根的候选路径。返回 None 表示不需要检查。"""
    if SCHEME.match(target) or target.startswith(("#", "/", "//")):
        return None
    path = unquote(target.split("#", 1)[0].split("?", 1)[0])
    if not path:
        return None
    base = posixpath.dirname(page)
    if is_href:
        # 网页地址写法：tutorial/01-kickoff/ 对应 tutorial/01-kickoff.md 或 tutorial/01-kickoff/index.md
        # mkdocs 的目录式网址以「页面所在目录」为基准：a/b.md 的网址是 a/b/，所以要多退一层
        if posixpath.basename(page) == "index.md":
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
    built = GENERATED | {f"scenes/{p.stem}.md" for p in SCENES.glob("*.json")}  # 不在 docs/ 里、但网站上会有的页
    for root, config in SITES:
        if not root.is_dir():
            continue
        planned = planned_pages(config)
        site = root.relative_to(ROOT).as_posix()
        for md in sorted(root.rglob("*.md")):
            files += 1
            page = md.relative_to(root).as_posix()
            try:
                text = md.read_text(encoding="utf-8")
            except UnicodeDecodeError:
                failures.append(f"{site}/{page}: 不是 UTF-8 编码，另存为 UTF-8")
                continue
            for n, target, is_href in links(text):
                if target is None:
                    failures.append(f"{site}/{page}:{n}: 这里开始的代码块没有收尾，后面的链接都没查")
                    continue
                cands = resolve(target, page, is_href)
                if cands is None:
                    continue
                checked += 1
                if is_href and cands[0].endswith(".md") and len(cands) == 1:
                    failures.append(f"{site}/{page}:{n}: HTML 里的「{target}」不会被换成网页地址，改写成 目录/ 的形式")
                    continue
                if any(c.startswith("../") for c in cands):
                    failures.append(f"{site}/{page}:{n}: 链接「{target}」跑出了 {site}/，每个语言站只能链本站文件")
                    continue
                if any((root / c).is_file() or c in built for c in cands):
                    continue
                if any(c in planned for c in cands):
                    pending.append(f"{site}/{page}:{n}: 「{target}」已登记在导航里，文件还没写")
                    continue
                failures.append(f"{site}/{page}:{n}: 链接「{target}」找不到文件（找过 {'、'.join(cands)}）")
    if not files:
        print("没有找到页面（docs/ 下没有 .md）", file=sys.stderr)
        return 1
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
