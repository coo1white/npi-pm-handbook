#!/usr/bin/env python3
"""检查构建结果：读者实际打开的每个 HTML 有没有断链、断锚点、缺文件、重复 id、空的表头、没渲染的 Markdown。中英两站都构建完再跑。

用法：python scripts/check_site.py [site 目录，默认 site/]     # 退出码非 0 表示有问题，CI 会失败

查什么：
- 站内链接和锚点：目标页存在，#锚点 真的是目标页里的一个 id。写成完整网址（site_url 开头）的本站链接也算站内
- 图片、脚本、样式、图标、下载文件存在（含 srcset 和样式表里的 url()），大小写也要对
- 脚本运行时才去取的本站文件：做题页的题库和复习算法、mermaid 主文件和它的分块（脚本里写成相对路径的 import）
- 旧网址跳转页：跳转目标（可以连跳）最后走得到一个真页面
- 同一页里没有重复 id（重复时锚点只会跳到第一个）
- 没渲染的 Markdown：正文里还能看到「- [ ]」、列表、表格、「!!! note」、「**」、「[文字](链接)」这类源码，以及没换成数字的「{{ count.… }}」。
  最常见的原因是列表前面少一个空行。代码块和行内代码里的不算，标题里有行内代码时它在 <title>、导航、目录里的副本也不算。
  没有「忽略这一行」的开关：就是要显示这些符号的话，用反引号写成行内代码
- 表头没有空格子：读屏软件念每一格时先念表头，空的就不知道这一列是什么。最常漏的是对照表的左上角
- 脚本和样式只能从本站加载（国内读者打不开外部源）；有流程图的页要带本站的 mermaid 加载脚本，否则主题会去 unpkg 下载
不查：外部网站的链接、脚本运行时拼出来的其他地址、描述和译文互指（那是 check_seo.py 的事）。
源文件里的链接由 check_links.py 查，能给出行号；这里查的是它看不到的部分。只用标准库。
"""
from __future__ import annotations

import collections
import pathlib
import posixpath
import re
import sys
from html.parser import HTMLParser
from urllib.parse import unquote, urljoin, urlsplit

ROOT = pathlib.Path(__file__).resolve().parent.parent

# 这些标签之间的文字算同一段；其余标签一律当作分段
INLINE = {"a", "abbr", "b", "bdi", "bdo", "br", "cite", "del", "dfn", "em", "font", "i", "ins", "mark", "q", "s",
          "small", "span", "strong", "sub", "sup", "time", "u", "var", "wbr", "img", "input"}
CODE = {"code", "kbd", "samp", "svg"}                         # 段落里的代码和图标：换成占位符
OPAQUE = {"pre", "script", "style", "textarea", "template"}   # 整块不看文字
SKIP = CODE | OPAQUE
HEADINGS = {"h1", "h2", "h3", "h4", "h5", "h6"}
FILES = {("img", "src"), ("script", "src"), ("source", "src"), ("video", "src"), ("video", "poster"), ("audio", "src"),
         ("track", "src"), ("iframe", "src"), ("embed", "src"), ("object", "data"), ("link", "href"),
         ("div", "data-src"), ("div", "data-fsrs")}      # 做题页的题库和算法，quiz.js 按这两个属性去取
CSS_REF = re.compile(r"""(@import\s+)?url\(\s*(?:"([^"]*)"|'([^']*)'|([^)"'\s]+))\s*\)|(@import\s+)(?:"([^"]*)"|'([^']*)')""", re.I)
JS_IMPORT = re.compile(r"""\b(?:from|import)\s*\(?\s*["'](\.{1,2}/[^"'\\]+)["']""")   # 流程图：加载脚本 → mermaid 主文件 → 各种图的分块
BLANK = re.compile(r"[\s\u200b\ufeff]+")                      # &nbsp; 和零宽空格也算空
CSS_COMMENT = re.compile(r"/\*.*?\*/", re.S)

# 没渲染的 Markdown，\0 是行内代码和图标的占位符。
# 这一组在一行开头才算，表格单元格里不算（「- 5%」「# of units」是正常内容）
LINE_START = [
    ("勾选列表", re.compile(r"(?:[-*+]|\d{1,2}[.)])\s+\[[ xX]\]")),
    ("列表", re.compile(r"[-*]\s+\S")),
    ("表格", re.compile(r"\|?\s*:?-{3,}:?\s*\|")),   # 分隔行；没有分隔行的看 table_row()
    ("提示框或标签页", re.compile(r"(?:!!!|\?\?\?\+?)\s+[\"\w]|===[!+]*\s+\"")),
    ("标题", re.compile(r"#{1,6}\s+\S")),
    ("代码块", re.compile(r"```|~~~")),
]
NUMBERED = re.compile(r"(\d{1,2})\.\s+\S")
# Markdown 自己遇到段首的「- 」一定会渲染掉，所以 <p>、<li> 后面紧跟着它，只可能是作者转义过的（「\* 经验值」「\- 5%」）。
# 「# 标题」不行：行首多一个空格就真的渲染不了（「 # 8D 报告怎么写」），所以照报；要显示 # 就用反引号
ESCAPED = re.compile(r"[-*] \S")
# 这一组在哪里都算
ANYWHERE = [
    ("勾选框", re.compile(r"(?:^|\s)[-*+]\s+\[[ xX]\]\s")),
    # 不算加粗的：路径里的 **/、/**，数字中间的 5**2；外侧紧挨着字的 __（填空「连续__天，良率__%」，Markdown 也不当加粗）；Python 的 __init__
    ("加粗", re.compile(r"(?<![*/])(?!(?<=\d)\*+\d)\*\*(?!\**/)|"
                      r"(?<!\w)__(?!(?:init|main|name|file|all|version|pycache)__)[^\W_](?:[^_]*[^\s_])?__(?!\w)")),
    ("链接或图片", re.compile(r"\]\([^)\s]+\)")),
    ("脚注", re.compile(r"\[\^(?![^\]]*(?:(?<![a-z])a-z(?![a-z])|A-Z|(?<!\d)0-9(?!\d)|\\))[^\]]+\]")),   # [^a-z] 是正则；[^data-zone]、[^gb-2010-9001] 不是
    ("属性", re.compile(r"\{:?\s*[.#][\w-]+[^}]*\}")),
    ("图标", re.compile(r":(?:material|octicons|fontawesome|simple)-[\w-]+:")),
    ("行内代码", re.compile(r"`")),
    ("占位符", re.compile(r"\{\{|\}\}|\{\s*count\.")),   # {{ count.… }} 没被 scripts/counts_hook.py 换成数字；少写一个括号也算
]


def table_row(line: str, lines: list[str]) -> bool:
    """「| 」开头、连着几行 | 开头，或整行都是格子才算表格。「|偏差| ≤ 0.05，|x| 是绝对值」「|Δx| ≤ |Δy|」不算。"""
    if not re.match(r"\|.*\|", line):
        return False
    outside = "".join(line.split("|")[2::2])          # 按绝对值成对去看，竖线外面的字
    whole = line.endswith("|") and (line.count("|") % 2 == 1 or not re.search(r"[<>≤≥=≈+−×/-]", outside))
    return bool(re.match(r"\|[\s|]", line)) or whole or sum(other.startswith("|") for other in lines) > 1


def leftover(text: str, cell: bool = False, escaped: bool = False) -> tuple[str, str] | None:
    """一段文字里第一处没渲染的 Markdown：（种类，那一行）。escaped：段首的「- 」是作者转义出来的。"""
    lines = [line for line in map(str.strip, text.split("\n")) if line]
    numbers = {int(m[1]) for m in map(NUMBERED.match, lines) if m}
    for n, line in enumerate(lines):
        for kind, rule in [] if cell else LINE_START:
            if rule.match(line) and not (escaped and n == 0 and kind == "列表"):
                return kind, line
        if not cell and table_row(line, lines):
            return "表格", line
        # 标题和导航本来就有「1. 立项与需求」，所以编号只有跟在同一段的别的行后面才算。
        # 单独一个大数字多半是英文硬换行（「The target is⏎98. We hit it」），前后有相邻的号才算
        if n and not cell and (m := NUMBERED.match(line)) and (int(m[1]) <= 20 or {int(m[1]) - 1, int(m[1]) + 1} & numbers):
            return "编号列表", line
        for kind, rule in ANYWHERE:
            if rule.search(line):
                return kind, line
    return None


class Page(HTMLParser):
    def __init__(self, text: str) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: collections.Counter[str] = collections.Counter()
        self.names: set[str] = set()                    # 老式锚点 <a name>
        self.links: list[str] = []
        self.files: list[tuple[str, str]] = []          # （标签，地址）
        self.styles: list[str] = []                     # 写在页面里的 CSS
        self.redirect: list[str] = []
        self.leftovers: list[tuple[str, str]] = []
        self.code_headings: dict[str, str] = {}         # 带行内代码的标题：纯文字 → 代码换成 \0 之后的文字
        self.copies: list[str] = []                     # <title> 和 <nav> 里有疑点的文字，等全站标题收齐再判断
        self.mermaid = False
        self.empty_heads: list[str] = []                # 有空格子的表头，整行写出来
        self._heads: list[str] = []                     # 正在读的这一行的表头
        self._in_head = False
        self._skip: list[str] = []
        self._buf: list[str] = []
        self._cell = False
        self._block = ""                                # 当前这段文字紧跟在哪个分段标签后面
        self._navs = 0
        self._heading: list[tuple[str, str]] | None = None   # 正在读的标题：（纯文字，代码换成 \0 之后的文字）
        self.feed(text)
        self.close()
        self._flush()
        self.unclosed = self._skip[0] if self._skip else None

    def _flush(self) -> None:
        text = "".join(self._buf)
        escaped = self._block in ("p", "li", "dd") and bool(ESCAPED.match(text))
        if found := leftover(text, self._cell, escaped):
            if self._navs or self._block == "title":
                self.copies.append(text)
            else:
                self.leftovers.append(found)
        self._buf.clear()
        self._block = ""

    def handle_starttag(self, tag, attrs):
        a = {k: v or "" for k, v in attrs}
        if a.get("id"):
            self.ids[a["id"]] += 1
        if "style" in a:
            self.styles.append(a["style"])
        self.mermaid |= "mermaid" in a.get("class", "").split()
        if tag == "tr":
            self._heads, self._in_head = [], False
        elif tag in ("th", "td"):
            self._in_head = tag == "th"
            if self._in_head:
                self._heads.append(a.get("aria-label", ""))
        elif self._in_head:                             # 只有图的格子，念的是图的说明
            self._heads[-1] += a.get("alt", "") + a.get("aria-label", "")
        if tag in ("a", "area"):
            if "href" in a:
                self.links.append(a["href"])
            if a.get("name"):
                self.names.add(a["name"])
        elif tag == "meta" and a.get("http-equiv", "").lower() == "refresh":
            if m := re.search(r"url\s*=\s*['\"]?([^'\"]+)", a.get("content", ""), re.I):
                self.redirect.append(m[1].strip())
        rel = a.get("rel", "").lower().split()
        for key in a:
            # rel=canonical / alternate 由 check_seo.py 查；preconnect 只是建连接
            if (tag, key) in FILES and not (tag == "link" and {"canonical", "alternate", "preconnect", "dns-prefetch"} & set(rel)):
                kind = "style" if "stylesheet" in rel or a.get("as") == "style" else \
                       "script" if tag == "script" or "modulepreload" in rel or a.get("as") == "script" else tag
                self.files.append((kind, a[key]))
            elif key == "srcset":
                self.files += [("img", part.split()[0]) for part in a[key].split(",") if part.strip()]
        # 文字
        if tag in SKIP:
            if not self._skip:
                if tag in CODE:
                    self._buf.append("\0")
                    if self._heading is not None:
                        self._heading.append(("", "\0"))
                else:
                    self._flush()
            self._skip.append(tag)
        elif self._skip:
            pass
        elif tag not in INLINE:
            self._flush()
            self._cell = tag in ("td", "th")
            self._block = tag
            self._navs += tag == "nav"
            if tag in HEADINGS:
                self._heading = []

    def handle_endtag(self, tag):
        if tag == "th":
            self._in_head = False
        elif tag == "tr":
            heads = [BLANK.sub(" ", h).strip() for h in self._heads]
            if "" in heads:
                self.empty_heads.append(f"| {' | '.join(heads)} |")
            self._heads, self._in_head = [], False
        if tag in SKIP:
            if tag in self._skip:
                while self._skip.pop() != tag:
                    pass
        elif not self._skip and tag not in INLINE:
            self._flush()
            self._cell = False
            self._navs -= tag == "nav"
            if tag in HEADINGS and self._heading is not None:
                plain, masked = ("".join(parts).strip().removesuffix("¶") for parts in zip(*self._heading or [("", "")]))
                if plain != masked:
                    self.code_headings[plain] = masked
                self._heading = None

    def handle_data(self, data):
        if self._in_head and "svg" not in self._skip:
            self._heads[-1] += data
        if self._heading is not None and not (self._skip and self._skip[-1] == "svg"):
            self._heading.append((data, "" if self._skip else data))
        if not self._skip:
            self._buf.append(data)
        elif self._skip[-1] == "style":
            self.styles.append(data)
        elif self._skip[-1] == "script":
            self.redirect += re.findall(r"""\blocation(?:\.href)?\s*=\s*["']([^"']+)["']""", data)


class Site:
    def __init__(self, folder: pathlib.Path, base: str) -> None:
        self.folder, self.base = folder, base
        self.files = {f.relative_to(folder).as_posix() for f in folder.rglob("*") if f.is_file()}
        self.pages = {f: Page((folder / f).read_text(encoding="utf-8")) for f in sorted(self.files) if f.endswith(".html") and not f.startswith("assets/")}  # assets/ 里的网页是给人下载的
        found = {plain: masked for page in self.pages.values() for plain, masked in page.code_headings.items() if plain}
        self.code_headings = dict(sorted(found.items(), key=lambda kv: -len(kv[0])))   # 长的先换，免得被短标题截断

    def url(self, file: str) -> str:
        return self.base + (file.removesuffix("index.html") if posixpath.basename(file) == "index.html" else file)

    def inside(self, url: str) -> bool:
        """完整网址是不是本站主机。主机相同但在 site_url 子路径外的也算本站（那就是断链）。"""
        return urlsplit(url).netloc == urlsplit(self.base).netloc

    def find(self, url: str) -> str | None:
        """完整网址 → site/ 里的文件；没有返回 None。规则同 GitHub Pages：目录给 index.html，也认省略的 .html。"""
        path, root = unquote(urlsplit(url).path) or "/", urlsplit(self.base).path
        if not self.inside(url) or not (path.rstrip("/") + "/").startswith(root):
            return None
        rel = path[len(root):]
        options = [rel + "index.html"] if not rel or rel.endswith("/") else [rel, rel + ".html", rel + "/index.html"]
        return next((f for f in options if f in self.files), None)

    def land(self, file: str) -> str | None:
        """顺着跳转页走到真页面；走不到或绕圈返回 None。"""
        seen = set()
        while file in self.pages and self.pages[file].redirect:
            if file in seen:
                return None
            seen.add(file)
            file = self.find(urljoin(self.url(file), self.pages[file].redirect[0]))
        return file

    def check_link(self, page: str, href: str) -> str | None:
        """返回问题；没问题返回 None。"""
        url = urljoin(self.url(page), href.strip())
        if not url.startswith(("http://", "https://")) or not self.inside(url):
            return None
        file = self.find(url)
        if file is None:
            return f"链接「{href}」打不开：site/ 里没有这一页或文件"
        anchor = urlsplit(url).fragment.split(":~:")[0]
        if not anchor or anchor.lower() == "top" or not file.endswith(".html"):
            return None
        target = self.pages.get(self.land(file) or "")
        if target and not {anchor, unquote(anchor)} & (target.ids.keys() | target.names):
            return f"链接「{href}」的锚点不存在：{file} 里没有 id=\"{unquote(anchor)}\""
        return None

    def check_file(self, kind: str, ref: str, base_url: str) -> str | None:
        url = urljoin(base_url, ref.strip())
        if not ref.strip():
            return f"<{kind}> 的地址是空的"
        if not url.startswith(("http://", "https://")):
            return None          # data: 等
        if not self.inside(url):
            what = {"script": "脚本", "style": "样式"}.get(kind)
            return f"从外部主机加载{what}：{ref}" if what else None
        return None if self.find(url) else f"缺文件：{ref}（{kind}）"

    def check_css(self, css: str, base_url: str) -> list[str]:
        out = []
        for m in CSS_REF.finditer(CSS_COMMENT.sub("", css)):
            ref = next((m[g] for g in (2, 3, 4, 6, 7) if m[g] is not None), "")
            if not ref.startswith("#"):          # url(#x) 指向页内 SVG
                out.append(self.check_file("style" if m[1] or m[5] else "css url", ref, base_url))
        return [e for e in out if e]

    def copied(self, text: str) -> tuple[str, str] | None:
        """<title> 和 <nav> 里的文字是从标题抄来的，行内代码的标记没了；和某个标题对得上，就按标题原来的样子判断。"""
        for plain, masked in self.code_headings.items():
            text = re.sub(rf"(?<!\S){re.escape(plain)}(?!\S)", lambda _: masked, text)
        return leftover(text)

    def problems(self) -> list[tuple[str, str]]:
        errs: list[tuple[str, str]] = []
        for file, page in self.pages.items():
            url = self.url(file)
            found = [self.check_file(kind, ref, url) for kind, ref in page.files]
            found += [e for css in page.styles for e in self.check_css(css, url)]
            found += [self.check_link(file, href) for href in page.links]
            found += [self.check_link(file, t) or (f"跳转目标「{t}」走不到任何页面" if self.inside(urljoin(url, t))
                      and self.land(self.find(urljoin(url, t)) or "") not in self.pages else None) for t in page.redirect]
            found += [f"id 重复 {n} 次：{i}" for i, n in page.ids.items() if n > 1]
            found += [f"Markdown 没渲染（{kind}）：{line[:80]}".replace("\0", "`…`")
                      for kind, line in page.leftovers + list(filter(None, map(self.copied, page.copies)))]
            found += [f"表头有空格子：{row[:80]}" for row in page.empty_heads]
            if page.unclosed:
                found.append(f"<{page.unclosed}> 没有闭合，后面的内容没法检查")
            if page.mermaid and not any(kind == "script" and "mermaid" in ref for kind, ref in page.files):
                found.append("有流程图但没引用本站的 mermaid 加载脚本，主题会去 unpkg.com 下载")
            errs += [(file, e) for e in dict.fromkeys(filter(None, found))]
        for file in sorted(f for f in self.files if f.endswith(".css")):
            css = (self.folder / file).read_text(encoding="utf-8")
            errs += [(file, e) for e in dict.fromkeys(self.check_css(css, self.url(file)))]
        for file in sorted(f for f in self.files if f.endswith((".js", ".mjs"))):
            refs = dict.fromkeys(JS_IMPORT.findall((self.folder / file).read_text(encoding="utf-8", errors="replace")))
            errs += [(file, e) for ref in refs if (e := self.check_file("import", ref, self.url(file)))]
        return errs


def main(argv: list[str]) -> int:
    folder = pathlib.Path(argv[0]) if argv else ROOT / "site"
    base = re.search(r"^site_url:\s*(\S+)", (ROOT / "mkdocs.yml").read_text(encoding="utf-8"), re.M)[1]
    if not (folder / "index.html").is_file() or not (folder / "en" / "index.html").is_file():
        print(f"{folder} 里没有中英两站的页面：先跑 mkdocs build，再跑 mkdocs build -f mkdocs.en.yml")
        return 2
    site = Site(folder, base.rstrip("/") + "/")
    errs = site.problems()
    if errs:
        # 同一个问题可能出现在每一页（导航、页脚），合并成一行
        where = collections.defaultdict(list)
        for file, e in errs:
            where[e].append(file)
        for e, files in where.items():
            print(f"{files[0]}{f' 等 {len(files)} 页' if len(files) > 1 else ''}：{e}")
        if any("Markdown 没渲染" in e for e in where):
            print("Markdown 没渲染：多半是列表、表格前面少一个空行。就是要显示这些符号的，用反引号写成行内代码（手写的 HTML 里用 <code>）")
        if any("表头有空格子" in e for e in where):
            print("表头有空格子：写上这一列是什么，如「对比项」；英文页写 What to compare")
        print(f"\n构建结果检查失败：{len(where)} 种问题，{len(errs)} 处", file=sys.stderr)
        return 1
    links = sum(len(p.links) for p in site.pages.values())
    jumps = sum(1 for p in site.pages.values() if p.redirect)
    print(f"构建结果检查通过：{len(site.pages)} 个 HTML（其中跳转页 {jumps} 个）、{links} 个链接")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
