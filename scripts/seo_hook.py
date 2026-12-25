"""MkDocs 钩子：给每一页算出搜索引擎和分享卡片要用的信息，交给 overrides/ 里的模板输出。中英两站共用。

- 描述（description）：front matter 写了 `description` 就用它（不是文字就让构建失败）；没写就从正文开头几段取，去掉标记、按显示宽度截断。首页用 site_description。
- 译文互指（hreflang）和语言切换菜单：extra.alternate 里每种语言写了 `docs_dir`，那边有同路径的 .md 就算有译文。
  构建时生成的页（全部题目）没有 .md，但题库钩子两站都跑、同名页两站都有，所以也算。没有译文的页不输出 hreflang，菜单回到那个语言的首页。x-default 指向 extra.alternate 的第一种语言（中文，内容源头）。
- 页面标题：同一个站里重名的（如几个「案例」），带上所属栏目，直到不重名。只改 <title> 和 og:title，不改正文和导航。
- front matter 写错、MkDocs 读不了时让构建失败：MkDocs 自己不报错，会把整段当正文印在页面上，title、hide 一起失效。
- 模板和检查表的导航名省了「模板」「检查表」（栏目名里有），搜索结果里就和操作指南分不开，所以这些页的 <title> 用正文大标题。
- 站内搜索：主题把 & 存成 &amp;，查询却是原样的 &，英文站搜「GR&R」一条都没有。构建完把索引里夹在字母中间的 &amp; 改回 &。
- 收录：文件名以下划线开头的页（案例模板、情境模板）只给投稿的人复制，写 noindex，也不进 sitemap。
- sitemap 的日期（lastmod）：正文最后一次进 main 的日期，从 git 历史取；MkDocs 自带的是构建日期，等于每次发布都说全站改过。
  取不到历史（没有 git，或 CI 默认的浅克隆）就不写日期。所以发布工作流的 checkout 要写 fetch-depth: 0。

算出来的值是纯文本，转义在模板里做（MkDocs 的模板默认不转义，漏写 `|e` 会出错）。
构建后用 scripts/check_seo.py 核对结果。
"""
from __future__ import annotations

import collections
import datetime
import html
import os
import pathlib
import re
import subprocess
import unicodedata
from html.parser import HTMLParser
from urllib.parse import urljoin

import yaml
from markupsafe import Markup
from mkdocs.exceptions import PluginError

ROOT = pathlib.Path(__file__).resolve().parent.parent
MAX_WIDTH = 160   # 一个汉字算 2：约 80 个汉字或 160 个英文字符，再长搜索结果里也会被截掉
MIN_WIDTH = 60    # 开头太短就接着取下一段
MIN_CUT = 100     # 截断时，停在句末至少要留下这么多，否则宁可用省略号

SKIP_TAGS = {"pre", "table", "script", "style", "svg", "noscript", "button", "li", "sup", "h3", "h4", "h5", "h6"}
SKIP_CLASSES = {"headerlink", "admonition-title", "tabbed-labels"}
VOID_TAGS = {"area", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
# 不适合当描述的段落：案例页开头的「标签：…」、单独的例子、只解释缩写的「MP = mass production.」
NOT_PROSE = re.compile(r"^(标签|分类|Tags?|Category|例|Example)\s*[:：]|^[A-Z]{2,}[A-Z0-9/ ]* = ")
CHECKBOX = re.compile(r"\s*- \[[ xX]\].*", re.S)   # 检查表里紧跟在小标题后面、没渲染成列表的勾选项
CODE_HEADING = re.compile(r"^## (?:\d+\. )?(.+)$", re.M)
SENTENCE_END = re.compile(r"[。！？]|(?<!e\.g)(?<!i\.e)(?<!vs)[.!?](?=\s)")
CJK = r"[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]"

FRONT_START = re.compile(r"\s*-{3,}[ \t]*\n")
FRONT_END = re.compile(r"^(?:-{3}|\.{3})[ \t]*$", re.M)
FRONT_KEY = re.compile(r"[a-z][a-z0-9_-]*[ \t]*(?::(?!//)|：)")
FRONT_KEY_LOOSE = re.compile(r"[ \t]*(?:[A-Za-z][\w-]*[ \t]*(?::(?!//)|：)|[\w-]{1,12}[ \t]*:[ \t])")   # 紧跟在 --- 下一行时，大写、中文、前面有空格的也认
KNOWN_KEY = re.compile(r"[ \t]*(?:title|description|hide|source|source_sha|template|search|tags|icon|status|date)[ \t]*[:：]", re.I)

FORMS = re.compile(r"/(?:templates|checklists)/(?!index\.md$)")
H1 = re.compile(r"<h1[^>]*>(.*?)(?:<a class=\"headerlink\".*?)?</h1>", re.S)
AMP = re.compile(r"(?<=\w)&amp;(\w+)")

_titles: dict[str, str] = {}   # src_uri → 不重名的标题，on_env 里算


class _Prose(HTMLParser):
    """从渲染好的 HTML 里收集段落、一二级标题的纯文本。整段加粗的短句也当小标题。"""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.paragraphs: list[str] = []
        self.headings: list[str] = []
        self.h1 = ""
        self.code: list[str] = []
        self._bold = 0
        self._plain = False          # 当前段落里有没有加粗以外的字
        self._buf: list[str] | None = None
        self._skip: list[str] = []   # 正在跳过的标签栈

    def handle_starttag(self, tag, attrs):
        if tag in VOID_TAGS:
            if self._buf is not None and not self._skip:
                self._buf.append(" ")
            return
        classes = set((dict(attrs).get("class") or "").split())
        if self._skip or tag in SKIP_TAGS or classes & SKIP_CLASSES:
            self._skip.append(tag)
        elif tag in ("p", "h1", "h2"):
            self._buf, self._bold, self._plain = [], 0, False
        elif tag == "strong":
            self._bold += 1

    def handle_endtag(self, tag):
        if self._skip:
            if tag in self._skip:   # 容忍没写结束标签的 HTML
                while self._skip.pop() != tag:
                    pass
        elif tag == "strong":
            self._bold -= 1
        elif tag in ("p", "h1", "h2") and self._buf is not None:
            raw = "".join(self._buf)
            text = squash(CHECKBOX.sub("", raw))
            self._buf = None
            if not text:
                return
            if tag == "h1":
                self.h1 = self.h1 or text
            elif tag == "h2" or CHECKBOX.search(raw) or not self._plain:
                self.headings.append(text)
            else:
                self.paragraphs.append(text)

    def handle_data(self, data):
        if self._skip:
            if "pre" in self._skip:
                self.code.append(data)
        elif self._buf is not None:
            self._buf.append(data)
            self._plain = self._plain or (not self._bold and bool(data.strip()))


def squash(text: str) -> str:
    """合并空白；两个汉字（或全角标点）之间的换行不留空格。"""
    text = re.sub(r"\s+", " ", text).strip()
    return re.sub(rf"(?<={CJK}) (?={CJK})", "", text)


def width(text: str) -> int:
    return sum(2 if unicodedata.east_asian_width(c) in "WF" else 1 for c in text)


def shorten(text: str, limit: int = MAX_WIDTH) -> str:
    """超长时优先停在句末，句子太长才停在词边界加省略号。"""
    if width(text) <= limit:
        return text
    used, cut = 0, 0
    for cut, ch in enumerate(text):
        used += width(ch)
        if used > limit - 1:   # 给省略号留一格
            break
    head = text[:cut]
    ends = [m.end() for m in SENTENCE_END.finditer(text, 0, cut + 1) if m.end() <= cut]
    if ends and width(head[:ends[-1]]) >= MIN_CUT:
        return head[:ends[-1]].rstrip()
    if re.match(r"[A-Za-z0-9]", text[cut]):   # 别把英文单词切成两半
        head = re.sub(r"[A-Za-z0-9][\w'’./&-]*$", "", head) or head
    return head.rstrip(" ,，、；;：:（(—–-。.") + "…"


def drop_lead_in(text: str) -> str:
    """去掉段末引出列表的半句（「客户看完要能回答：」），列表本身不在描述里。整段都是引导句就把冒号换成句号。"""
    if not text.endswith((":", "：")):
        return text
    ends = [m.end() for m in SENTENCE_END.finditer(text)]
    return text[:ends[-1]] if ends else text[:-1] + ("。" if text.endswith("：") or re.search(CJK, text) else ".")


def describe(content: str, title: str) -> str:
    """从正文取描述。段落不够就用「标题：各节标题」（模板、检查表这类几乎没有正文的页，模板的各节在代码块里）。"""
    parser = _Prose()
    parser.feed(content or "")
    parser.close()
    out = ""
    for para in parser.paragraphs:
        if NOT_PROSE.search(para) or (out and para.endswith((":", "："))):
            continue
        para = drop_lead_in(para)
        out = squash(f"{out} {para}")
        if width(out) >= MIN_WIDTH:
            return shorten(out)
    title = parser.h1 or title
    zh = bool(re.search(CJK, title + out))
    names = ("、" if zh else ", ").join(parser.headings or CODE_HEADING.findall("".join(parser.code)))
    names += ("。" if zh else ".") if names else ""
    body = squash(f"{out} {names}")
    return shorten(title + ("：" if zh else ": ") + body if body else title)


def plain_title(page) -> str:
    title = page.meta.get("title") or page.title or ""
    if FORMS.search(page.file.src_uri) and not page.meta.get("title") and (h1 := H1.search(page.content or "")):
        title = h1[1]
    return squash(Markup(str(title)).striptags())


def unique_titles(pages) -> dict[str, str]:
    """重名的标题从最近的栏目开始往上加，加到不重名为止；和标题同名的栏目（「案例」下的「案例」）跳过。"""
    names = {p.file.src_uri: [plain_title(p)] for p in pages}
    parents = {}
    for p in pages:
        own = names[p.file.src_uri][0]
        parents[p.file.src_uri] = [a.title for a in p.ancestors if a.title and a.title != own]
    while True:
        joined = {uri: " · ".join(parts) for uri, parts in names.items()}
        count = collections.Counter(joined.values())
        again = [uri for uri, t in joined.items() if count[t] > 1 and parents[uri]]
        if not again:
            return joined
        for uri in again:
            names[uri].append(parents[uri].pop(0))


def front_matter_problem(text: str) -> str | None:
    """MkDocs 没读出 front matter 的页，说出哪里写错了；开头只是画了条分隔线的返回 None。

    看第一行（空行、注释不算）像不像「description: …」，分得清写坏的 front matter 和正文。
    没有结尾的 ---，只认本站用得到的键：「step: 先断电」这样的正文上面也可以画一条线。
    """
    if not (start := FRONT_START.match(text)):
        return None
    end = FRONT_END.search(text, start.end())
    block = text[start.end():end.start()] if end else text[start.end():].partition("\n\n")[0]
    first = next((x for x in block.splitlines() if x.strip() and not x.startswith("#")), "")
    key = KNOWN_KEY if not end else FRONT_KEY_LOOSE if block.partition("\n")[0].strip() else FRONT_KEY
    if not key.match(first):
        return None
    if start[0].rstrip() != "---":
        return "要从文件第一行开始，前面不能有空行或空格，横线正好三个"
    if not end:
        return "没有结尾，在最后一项下面加单独一行 ---"
    line = ""
    try:
        data = yaml.safe_load(block)
    except yaml.MarkedYAMLError as e:
        mark = e.context_mark if "simple key" in (e.context or "") else e.problem_mark
        line = f"第 {text.count(chr(10), 0, start.end()) + mark.line + 1} 行" if mark else ""
    except Exception:  # noqa: BLE001  2026-02-30 这样的日期抛的是 ValueError，MkDocs 也一样咽下去
        pass
    else:
        if not isinstance(data, dict):
            return "每一项要写成「description: 内容」，用半角冒号，冒号后面空一格"
    return f"{line}读不了。内容里有半角冒号加空格，或以 @ [ * & % 引号等符号开头，就整句加英文引号，如 description: \"问题关不掉: 五个原因\"；结尾是单独一行 ---"


def for_contributors(uri: str) -> bool:
    return uri.rsplit("/", 1)[-1].startswith("_")


def content_dates() -> dict[str, str]:
    """每个文件（相对 ROOT）最后一次进 main 的日期（UTC）。只看主线，合并按合并那天算，和网站发布的日子一致。

    --relative：手册以后挪进大仓库的子目录，路径也对得上。日期不超过今天：有的提交来自时钟快了的电脑。
    """
    def git(*args: str) -> str:
        return subprocess.run(["git", "-C", str(ROOT), "-c", "core.quotepath=off", *args], check=True,
                              capture_output=True, text=True, encoding="utf-8", env={**os.environ, "TZ": "UTC"}).stdout
    try:
        if git("rev-parse", "--is-shallow-repository").strip() != "false":
            return {}
        log = git("log", "--first-parent", "-m", "--name-only", "--relative", "--format=@%cd", "--date=format-local:%Y-%m-%d",
                  "--", "docs", "i18n", "questions")
    except (OSError, subprocess.CalledProcessError):
        return {}
    dates: dict[str, str] = {}
    today = datetime.datetime.now(datetime.timezone.utc).date().isoformat()
    day = ""
    for line in log.splitlines():
        if line.startswith("@"):
            day = min(line[1:], today)
        elif line:
            dates[line] = max(day, dates.get(line, ""))
    return dates


def on_template_context(context, template_name, config):
    if template_name != "sitemap.xml":
        return context
    languages = config.extra.get("alternate") or []
    docs = pathlib.Path(config.docs_dir).resolve()
    own = next((x["link"] for x in languages if (ROOT / x["docs_dir"]).resolve() == docs), "/")
    # 中文站的 docs/en.md 占着 /en/，发布时被英文站首页盖掉；那个网址归英文站的 sitemap
    others = tuple(x["link"] for x in languages if x["link"] != own and x["link"].startswith(own))
    dates = content_dates()
    # 英文站的全部题目页，译文改了也算改过
    bank = ("questions/", docs.relative_to(ROOT).as_posix() + "/questions/")
    questions = max((d for f, d in dates.items() if f.startswith(bank)), default="")
    entries = []
    for file in context["pages"]:
        if for_contributors(file.src_uri) or urljoin(own, file.url).startswith(others):
            continue
        # 构建时生成的页（全部题目）没有源文件，日期跟着题库走
        source = file.abs_src_path and pathlib.Path(file.abs_src_path).resolve().relative_to(ROOT).as_posix()
        entries.append({"loc": file.page.canonical_url, "lastmod": dates.get(source, "") if source else questions})
    context["sitemap"] = entries
    return context


def on_page_markdown(markdown, page, config, files):
    if not page.meta and markdown.lstrip().startswith("---") and (why := front_matter_problem(page.file.content_string)):
        raise PluginError(f"{page.file.src_uri}：front matter {why}。不改的话整段会印在页面上")


def on_env(env, config, files):
    # overrides/ 的模板只用过滤器，不调 Python 方法：Zensical 的模板引擎不认。它自带 split，MkDocs 的 Jinja 没有，这里补上
    env.filters["split"] = str.split
    # 这时全站页面都渲染过了，标题齐了
    _titles.clear()
    _titles.update(unique_titles([f.page for f in files.documentation_pages() if f.page]))
    return env


def on_page_context(context, page, config, nav):
    languages = config.extra.get("alternate") or []
    here = pathlib.Path(config.docs_dir).resolve()
    uri = page.file.src_uri
    title = config.site_name if page.is_homepage else _titles.get(uri) or plain_title(page)
    written = page.meta.get("description")
    if written is not None and not isinstance(written, str):   # 列表、数字、日期照样能转成字，但读者会看到「['a', 'b']」
        raise PluginError(f"{uri}：front matter 的 description 要写成一两句话，现在是 {written!r}。真要写数字就加引号")
    written = squash(written or "")
    if written:
        description = written
    elif page.is_homepage and config.site_description:
        description = squash(config.site_description)
    else:
        description = describe(page.content, title)

    menu, versions = [], []
    for lang in languages:
        folder = (ROOT / lang["docs_dir"]).resolve()
        current = folder == here
        # abs_src_path 为空：题库钩子生成的页，两站都有。万一哪站没生成，check_seo.py 会报指向不存在的页面
        translated = current or page.file.abs_src_path is None or (folder / uri).is_file()
        # 站内绝对路径，换域名或本地预览都能用
        link = urljoin(lang["link"], page.url) if translated else lang["link"]
        menu.append({"name": lang["name"], "lang": lang["lang"], "link": link})
        if translated and config.site_url:
            versions.append({
                "lang": lang["lang"],
                "locale": lang["locale"],
                "url": urljoin(config.site_url, link),
                "current": current,
                "default": lang is languages[0],
            })
    context["seo"] = {
        "title": title,
        "description": description,
        "noindex": for_contributors(uri),
        "menu": menu,
        "locale": next((v["locale"] for v in versions if v["current"]), None),
        "versions": versions if len(versions) > 1 else [],
    }
    return context


def plain_amp(text: str) -> str:
    """「GR&amp;R」→「GR&R」。改完会被浏览器当成别的字符的（&amp;copy → ©）不动。"""
    return AMP.sub(lambda m: m[0] if html.unescape(f"&{m[1]}") != f"&{m[1]}" else f"&{m[1]}", text)


def on_post_build(config):
    path = pathlib.Path(config["site_dir"], "search", "search_index.json")
    if path.exists():
        path.write_text(plain_amp(path.read_text(encoding="utf-8")), encoding="utf-8")
