"""MkDocs 钩子：让中文站搜得到句子中间的词。只改构建出来的两个文件，页面、正文和英文站都不动，不加依赖。

为什么：主题只能从一段连续汉字的开头匹配，标题是「第一次项目启动会」，搜「启动会」就找不到。所以要先把句子切成词。

1. 切索引（search/search_index.json）：在词和词之间插零宽空格，主题按 mkdocs.yml 的 separator 在那里切开。
   词典不用维护，从全站文字里自己长出来：标点、标签、英文之间单独成段的两到四个汉字（表格、标题、列表里最多）就当一个词。
   切法是从左往右每次取最长的词，剩下的字合成一段。
2. 查询也照同样的办法切（assets/javascripts/workers/search.*.js）：主题自己切查询时会丢掉最后一个词，
   搜「风险报告」只查「风险」。这里把主题的那个函数换成 SEGMENT。主题升级后找不到那个函数，就让构建失败，不会悄悄变差。

没装 jieba 也不需要装。效果由 tests/quiz/search.test.js 看住。
"""
from __future__ import annotations

import json
import pathlib
import re
from collections import Counter

from mkdocs.exceptions import PluginError
from mkdocs.plugins import event_priority

HAN = re.compile(r"[\u4e00-\u9fff]+")
TAG = re.compile(r"(<[^>]*>)")
LONGEST = 4   # 词最长几个字
SEEN = 2      # 单独成段出现过几次才算词
LEFT = 3      # 切剩下的片段出现过几次才算词

# 主题里的原函数：function 名字(query, index) { 按索引里已有的词切查询 }，压缩后变量名会变，开头和结尾的写法不变
THEME = re.compile(r'function (\w+)\((\w+),(\w+)\)\{let \w+=new Set,\w+=new Uint16Array\(\2\.length\);'
                   r'(?:(?!function ).){,900}?return \w+\.has\(""\)\?new Set\(\[\2\]\):\w+\}')
# 查询里的一段汉字：每次取索引里有的最长的词（至少两个字）。切不出词的部分，索引里有词以它开头就整段查，没有才逐字查。
# 「的、是、在」这类单字不查（用主题自带的中文停用词表），除非查询里只有它们
SEGMENT = """function NAME(query, index) {
  const words = [], rest = (s) => { if (s) words.push(...(Object.keys(index).some((w) => w.startsWith(s)) ? [s] : s)); };
  let from = 0, at = 0;
  while (at < query.length) {
    let end = query.length;
    while (end > at + 1 && !(query.slice(at, end) in index)) end--;
    if (end > at + 1) { rest(query.slice(from, at)); words.push(query.slice(at, end)); from = at = end; }
    else at++;
  }
  rest(query.slice(from));
  const useful = words.filter((w) => w.length > 1 || lunr.zh.stopWordFilter(w));
  return new Set(useful.length ? useful : words);
}"""


def cut(run: str, words: set[str]) -> list[str]:
    out, rest, i = [], "", 0
    while i < len(run):
        word = next((run[i:i + n] for n in range(LONGEST, 1, -1) if len(run) - i >= n and run[i:i + n] in words), "")
        if word:
            out += [rest, word]
            rest = ""
        else:
            rest += run[i]
        i += len(word) or 1
    return [w for w in out + [rest] if w]


def learn(runs: Counter) -> set[str]:
    """runs：每段连续汉字和它出现的次数。返回词典"""
    def simple(words):   # 「停线通知」能拆成「停线」和「通知」就不留：留着，搜「通知」就搜不到它
        return {w for w in words if len(w) < 4 or not (w[:2] in words and w[2:] in words)}

    words = simple({r for r, n in runs.items() if 2 <= len(r) <= LONGEST and n >= SEEN})
    for _ in range(3):   # 把认识的词切走，反复剩下的片段多半也是词
        left = Counter()
        for run, n in runs.items():
            for piece in cut(run, words):
                if 2 <= len(piece) <= LONGEST and piece not in words:
                    left[piece] += n
        words = simple(words | {w for w, n in left.items() if n >= LEFT})
    return words


def segment(docs: list[dict]) -> None:
    fields = [(doc, name, TAG.split(doc[name])) for doc in docs for name in ("title", "text")]
    runs = Counter(run for _, _, parts in fields for text in parts[::2] for run in HAN.findall(text))
    words = learn(runs)
    done = {run: "\u200b".join(cut(run, words)) for run in runs}
    for doc, name, parts in fields:   # 单数位是标签，不动
        parts[::2] = [HAN.sub(lambda m: done[m[0]], text) for text in parts[::2]]
        doc[name] = "".join(parts)


def patch(worker: str) -> str:
    if SEGMENT.partition("(")[2] in worker:   # mkdocs serve --dirty 不重新复制主题文件
        return worker
    new, n = THEME.subn(lambda m: SEGMENT.replace("NAME", m[1], 1), worker)
    if n != 1:
        raise PluginError(f"主题的搜索脚本里，切查询的函数应该正好有 1 个，找到 {n} 个。多半是升级了 mkdocs-material："
                          "照新版改 scripts/search_hook.py 的 THEME；新版自己修好了（搜「风险报告」不再只查「风险」）就去掉这一步")
    return new


@event_priority(-100)   # 等搜索插件写完索引
def on_post_build(config):
    if config.theme["language"] != "zh":
        return
    site = pathlib.Path(config.site_dir)
    path = site / "search/search_index.json"
    index = json.loads(path.read_text(encoding="utf-8"))
    segment(index["docs"])
    path.write_text(json.dumps(index, separators=(",", ":")), encoding="utf-8")
    workers = list(site.glob("assets/javascripts/workers/search.*.js"))
    if len(workers) != 1:
        raise PluginError(f"主题的搜索脚本应该正好有 1 个，找到 {len(workers)} 个")
    workers[0].write_text(patch(workers[0].read_text(encoding="utf-8")), encoding="utf-8")
