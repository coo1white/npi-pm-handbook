"""MkDocs 钩子：正文里的另一种语言自动标 lang，读屏软件才会换语音，浏览器也不会用错字形、断行和翻译。中英两站共用，作者不用做任何事。

英文站：连着的汉字包一层 <span lang="zh">（术语表的中文列、CI 步骤名）。英文页里有汉字就一定是中文，不用判断。
中文站：整段的英文标 lang="en"。
- 判断：一个段落、单元格、列表项、标题、强调里没有汉字，而且至少有 3 个带小写字母的英文词。
  所以「FAT / SAT」「OEE」这类缩写不标：中文句子里的缩写该照中文语境念。
- 汉字和英文混在一句里的，连着 5 个以上英文词的那一段单独标（「❌「We will fix it later」」）。更短的多半是术语，不标。
- 整块都是英文的信件、通知模板（代码块）也标；真正的代码和命令不标。
- 只标最外面那一层；已经写了 lang 的不动；代码里的词不算数。
另外，标题旁的「¶」和脚注的返回链接，提示文字是 Markdown 扩展写死的英文，中文站换成中文。
"""
from __future__ import annotations

import re
from html.parser import HTMLParser

TAGS = {"p", "li", "td", "th", "dd", "dt", "blockquote", "summary", "em", "strong", "h1", "h2", "h3", "h4", "h5", "h6"}
SKIP = {"pre", "code", "kbd", "svg", "script", "style"}
VOID = {"area", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
CJK = re.compile(r"[\u3040-\u30ff\u3400-\u9fff]")
WORD = re.compile(r"(?<!\S)\S*[a-z]\S*")   # 按空格分，文件名 question-bank.tsv 只算一个
MIN_WORDS = 3
MIN_RUN = 5   # 夹在汉字中间的英文，连着几个词才标
PART = r"[A-Za-z0-9$&#%'’“”(][A-Za-z0-9$&#%'’“”()/.,;:?!…+–—-]*"
RUN = re.compile(rf"(?<![A-Za-z0-9&]){PART}(?:\s+{PART}){{{MIN_RUN - 1},}}")
# 代码块：有语法高亮的里面有 <span class=…>，是真代码
BLOCK = re.compile(r"<pre>((?:(?!<span class=)(?!</pre>).)*)</pre>", re.S)
SHELL = re.compile(r"(?m)^\s*(?:[!$#>] |git |gh |npm |python |cd |\w+=)|&amp;&amp;|--\w|\\$")
MIN_BLOCK = 20
TAG = re.compile(r"""(<!--.*?-->|<(?:"[^"]*"|'[^']*'|[^'">])*>)""", re.S)
HAN = r"[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]+"   # 带全角标点，「【内容】」算一段
CHINESE = re.compile(rf"{HAN}(?:[ /]+{HAN})*")   # 「供应商 / 设备商」也算一段


class _Finder(HTMLParser):
    def __init__(self, html: str) -> None:
        super().__init__(convert_charrefs=True)
        self._lines = [0]
        for line in html.split("\n"):
            self._lines.append(self._lines[-1] + len(line) + 1)
        self._stack: list[dict] = []
        self.marks: list[int] = []   # 要插入 lang 的位置：标签名后面
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        if tag in VOID:
            return
        line, col = self.getpos()
        self._stack.append({"tag": tag, "at": self._lines[line - 1] + col + 1 + len(tag), "text": "",
                            "own": any(k == "lang" for k, _ in attrs), "has": False})

    def handle_startendtag(self, tag, attrs):
        pass   # <br/>、<path/> 没有内容

    def handle_data(self, data):
        if self._stack and not any(e["tag"] in SKIP for e in self._stack):
            self._stack[-1]["text"] += data

    def handle_endtag(self, tag):
        if not any(e["tag"] == tag for e in self._stack):
            return
        while True:   # 容忍没写结束标签的 HTML
            el = self._stack.pop()
            if self._stack:
                self._stack[-1]["text"] += el["text"]
                self._stack[-1]["has"] |= el["own"] or el["has"]
            written = el["own"] or el["has"] or any(e["own"] for e in self._stack)   # 自己、里面或外面有手写的 lang
            if el["tag"] in TAGS and not written and english(el["text"]):
                self.marks = [m for m in self.marks if m < el["at"]] + [el["at"]]
            if el["tag"] == tag:
                return


def english(text: str) -> bool:
    return not CJK.search(text) and len(WORD.findall(text)) >= MIN_WORDS


def mark(html: str) -> str:
    for at in sorted(_Finder(html).marks, reverse=True):
        html = html[:at] + ' lang="en"' + html[at:]
    return html


def mark_runs(html: str) -> str:
    """汉字句子里连着的英文词包一层 <span lang="en">。代码里、已经标了 lang 的元素里不动。"""
    parts, stack = TAG.split(html), []   # 单数位是标签和注释
    for i, part in enumerate(parts):
        if i % 2:
            m = re.match(r"<(/?)([a-zA-Z][\w-]*)", part)
            if not m or m[2].lower() in VOID or part.endswith("/>"):
                continue
            tag = m[2].lower()
            if not m[1]:
                stack.append((tag, tag in SKIP or bool(re.search(r"\slang=", part))))
            elif any(t == tag for t, _ in stack):   # 容忍没写结束标签的 HTML
                while stack.pop()[0] != tag:
                    pass
        elif not any(skip for _, skip in stack):
            parts[i] = RUN.sub(lambda m: f'<span lang="en">{m[0]}</span>' if len(WORD.findall(m[0])) >= MIN_RUN else m[0], part)
    return "".join(parts)


def mark_blocks(html: str) -> str:
    def one(m):
        text = re.sub(r"<[^>]*>", "", m[1])
        prose = not CJK.search(text) and not SHELL.search(text) and len(WORD.findall(text)) >= MIN_BLOCK
        return f'<pre lang="en">{m[1]}</pre>' if prose else m[0]
    return BLOCK.sub(one, html)


def mark_zh(html: str) -> str:
    parts = TAG.split(html)   # 单数位是标签和注释，不动
    parts[::2] = [CHINESE.sub(r'<span lang="zh">\g<0></span>', text) for text in parts[::2]]
    return "".join(parts)


def on_config(config):
    if config.theme["language"] != "en":
        config.mdx_configs.setdefault("toc", {})["permalink_title"] = "本节链接"
        config.mdx_configs.setdefault("footnotes", {})["BACKLINK_TITLE"] = "回到正文里脚注 %d 的位置"
    return config


def on_page_content(html, page, config, files):
    return mark_zh(html) if config.theme["language"] == "en" else mark_blocks(mark_runs(mark(html)))
