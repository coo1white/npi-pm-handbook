"""MkDocs 钩子：中文站正文里整段的英文自动标 lang="en"，读屏软件才会换英文语音，浏览器也不会当中文断行、翻译。

只在中文站登记（mkdocs.yml；mkdocs.en.yml 的 hooks 是另一份）。作者不用做任何事。
- 判断：一个段落、单元格、列表项、标题、强调里没有汉字，而且至少有 3 个带小写字母的英文词。
  所以「FAT / SAT」「OEE」这类缩写不标：中文句子里的缩写该照中文语境念。
- 只标最外面那一层；已经写了 lang 的不动；代码里的词不算数。
- 管不到：汉字和英文混在一句里、英文又没有用 *强调* 或单元格隔开的。真要标，手写 <span lang="en">…</span>。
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


def on_page_content(html, page, config, files):
    return mark(html)
