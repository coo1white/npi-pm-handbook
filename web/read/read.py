#!/usr/bin/env python3
"""把仓库里的 Markdown、题库、术语读成 Astro 要的数据。正文一个字不改。

用法：python web/read/read.py        # 输出到 web/.data/（JSON）和 web/.public/（原样发布的文件）

读什么：docs/（中文）、i18n/en/（英文）、questions/、terms/、mkdocs.yml 里的导航和旧网址。
借用 scripts/ 里已有的程序：题库（qb/build.py）、描述和标题（seo_hook.py）、语言标记（lang_hook.py）、数字（counts_hook.py）。
所以同一篇文章，在旧站和新站里小标题的 #锚点、题号、描述都一样。

这些情况会停下来，不出网站：题库有错、站内链接指向不存在的页、有页没进导航、有页没写进 src/config/pages.json、front matter 写错。
"""
from __future__ import annotations

import hashlib
import html
import json
import os
import pathlib
import posixpath
import re
import shutil
import sys
import types

import markdown
import yaml
from markdown.extensions import Extension
from markdown.treeprocessors import Treeprocessor

WEB = pathlib.Path(__file__).resolve().parent.parent
ROOT = WEB.parent
# 平时写进 web/；开发者模式改了字重新读时，先写到别处（READ_INTO），读成了再换，读的时候页面照样能看
OUT = pathlib.Path(os.environ.get("READ_INTO") or WEB)
DATA, PUBLIC = OUT / ".data", OUT / ".public"

# scripts/ 里的程序是给 MkDocs 写的钩子，这里只用其中的函数，不装 MkDocs 也能跑。
# 装了就用真的：假的留在 sys.modules 里，同一个进程里后面的测试就 import 不到真的 mkdocs.config
try:
    import mkdocs.exceptions  # noqa: F401
except ModuleNotFoundError:
    shim = {name: types.ModuleType(name) for name in ("mkdocs", "mkdocs.exceptions")}
    shim["mkdocs.exceptions"].PluginError = RuntimeError
    sys.modules.update(shim)
sys.path[:0] = [str(ROOT / "scripts"), str(ROOT / "scripts/qb")]
import build  # noqa: E402
import counts_hook  # noqa: E402
import lang_hook  # noqa: E402
import seo_hook  # noqa: E402

LANGS = {"zh": ("docs", "/", "mkdocs.yml"), "en": ("i18n/en", "/en/", "mkdocs.en.yml")}
ICON = re.compile(r":(?:material|octicons)-[\w-]+:(?:\{[^}]*\})?\s*")   # 新站不用主题的图标
QUOTED = re.compile(r'^[ \t]*(?:!!!|\?\?\?\+?|===\+?)[ \t].*\\".*$', re.M)   # 提示框、折叠、分页的标题里写了 \"
CATEGORY = {"project": "项目", "quality": "质量", "line": "产线", "software": "软件", "supply": "供应"}
STATUS = {"official": "有官方或原作者出处", "common": "行业通行叫法", "handbook": "本手册的叫法"}
# 场景练习在 src/content/scenes/，不是 Markdown；正文里照样可以链接到 scenes/名字.md
SCENES = {f"scenes/{p.stem}.md" for p in (WEB / "src/content/scenes").glob("*.json")}
TAX = json.loads((WEB / "src/config/taxonomy.json").read_text(encoding="utf-8"))
problems: list[str] = []


class Loader(yaml.SafeLoader):
    """mkdocs.yml 里有 !!python/name 这种写法，当成普通文字读。"""


Loader.add_multi_constructor("tag:yaml.org,2002:python/name:", lambda loader, suffix, node: suffix)


def out_of_scope(page: str) -> bool:
    return any(page.startswith(x) if x.endswith("/") else page == x for x in TAX["scope"]["off"])


def url_of(page: str) -> str:
    return re.sub(r"(^|/)index\.md$", r"\1", page) if re.search(r"(^|/)index\.md$", page) else page[:-3] + "/"


class Links(Treeprocessor):
    """正文里的相对链接换成网址；.md 换成那一页的地址。"""

    def __init__(self, md, source, base, known):
        super().__init__(md)
        self.source, self.base, self.known = source, base, known

    def fix(self, link):
        if not link or re.match(r"[a-z][a-z0-9+.-]*:|/|#", link):
            return link
        path, mark, anchor = link.partition("#")
        target = posixpath.normpath(posixpath.join(posixpath.dirname(self.source), path))
        if path.endswith(".md"):
            if self.known is not None and target not in self.known and target not in SCENES:
                problems.append(f"{self.base}{self.source}：链接指向不存在的页 {link}")
            return self.base + url_of(target) + mark + anchor
        return self.base + target + ("/" if path.endswith("/") else "") + mark + anchor

    def run(self, root):
        for element in root.iter():
            for name in ("href", "src"):
                if element.get(name):
                    element.set(name, self.fix(element.get(name)))


class LinkExtension(Extension):
    def __init__(self, *args):
        super().__init__()
        self.args = args

    def extendMarkdown(self, md):
        md.treeprocessors.register(Links(md, *self.args), "links", 0)


def to_markdown(text: str, source: str, base: str) -> str:
    """给 AI 读的那份：还是原来的字，只把 MkDocs 专用的写法换成普通 Markdown，站内链接换成网址。"""
    link = Links(None, source, base, None)
    out: list[str] = []
    boxes: list[tuple[int, str]] = []   # 正在哪些缩进块里：缩进几格，外面每行要加的字
    fenced, figure = "", False
    for raw in text.split("\n"):
        while boxes and raw.strip() and len(raw) - len(raw.lstrip(" ")) < boxes[-1][0]:
            boxes.pop()
            out.append("")
        prefix = "".join(mark for _, mark in boxes)
        row = raw[boxes[-1][0]:] if boxes else raw
        if match := re.match(r"\s*(`{3,}|~{3,})", row):
            fenced = "" if fenced and match[1].startswith(fenced) else fenced or match[1]
        elif not fenced:
            if match := re.match(r'(\s*)(?:!!!|\?\?\?\+?)\s+([\w-]+)[^"]*(?:"(.*)")?\s*$', row):
                name = match[2].capitalize() if base != "/" else {"warning": "注意", "danger": "危险", "tip": "提示", "example": "例子"}.get(match[2], "说明")
                title = name if match[3] is None else match[3]   # 写了空引号，就是不要标题
                out += [prefix.rstrip()] + ([f"{prefix}> **{title}**", f"{prefix}>"] if title else [])
                boxes.append(((boxes[-1][0] if boxes else 0) + len(match[1]) + 4, "> "))
                continue
            if match := re.match(r'(\s*)===\+?\s+"(.*)"\s*$', row):
                out += [prefix.rstrip(), f"{prefix}**{match[2]}**", prefix.rstrip()]
                boxes.append(((boxes[-1][0] if boxes else 0) + len(match[1]) + 4, ""))
                continue
            row = re.sub(r"\s*\{:?\s*[#.][^}`]*\}\s*$", "", row)
            row = re.sub(r"(\]\()([^)\s]+)", lambda m: m[1] + link.fix(m[2]), row)
            row = re.sub(r"^(\[[^^\]]+\]:\s*)(\S+)", lambda m: m[1] + link.fix(m[2]), row)
            row = re.sub(r'<b class="no(?: \w+)?">(\d)</b>', r"(\1)", row)   # 和图上对得上的号
            # 图的那一对 <div> 留着，网站再换成图的文字说明（src/figures/index.ts 的 inWords）
            figure = figure or row.startswith('<div class="figure"')
            row = re.sub(r"</?(?:small|span|sub|sup|b|em|p)\b[^>]*>" if figure else r"</?(?:small|span|sub|sup|b|em|div|p)\b[^>]*>", "", row)
            figure = figure and not row.strip().endswith("</div>")
            row = row.replace("<br><br>", "<br>")
        out.append((prefix + row).rstrip())
    body = re.sub(r"^\s*# .*\n", "", "\n".join(out), count=1)
    return re.sub(r"\n{3,}", "\n\n", body).strip()


def fence(source, language, css_class, options, md, **kwargs):
    from pymdownx.superfences import fence_code_format
    return fence_code_format(source, language, css_class, options, md, **kwargs)


def render(text: str, page: str, base: str, known) -> tuple[str, list]:
    md = markdown.Markdown(
        extensions=["admonition", "attr_list", "def_list", "footnotes", "md_in_html", "tables", "toc", "pymdownx.details",
                    "pymdownx.superfences", "pymdownx.tabbed", "pymdownx.tasklist", "pymdownx.mark", LinkExtension(page, base, known)],
        extension_configs={
            "toc": {"permalink": False},
            "pymdownx.superfences": {"custom_fences": [{"name": "mermaid", "class": "mermaid", "format": fence}]},
            "pymdownx.tabbed": {"alternate_style": True},
            "pymdownx.tasklist": {"custom_checkbox": True},
        })
    return md.convert(text), md.toc_tokens


def draw_forms(body: str, lang: str) -> str:
    """模板页里可以复制的 Markdown 原文，先画成一张能看的空表，原文收在下面。字不变。"""
    words = {"zh": ("复制这张表", "看原始文字（Markdown）", "复制好了", "没复制成，展开下面的原始文字"),
             "en": ("Copy this form", "Show the plain text (Markdown)", "Copied", "Copy failed. Open the plain text below")}[lang]

    def draw(match: re.Match) -> str:
        source = html.unescape(re.sub(r"<[^>]+>", "", match[0])).strip("\n")
        if not re.search(r"^\|.*\|\s*\n\|[-| :]+\|\s*$", source, re.M):
            return match[0]
        rows: list[str] = []
        lines: list[str] = []
        for line in html.escape(source, quote=False).split("\n"):
            # 「项目：      版本：      」一行好几个空，画成一行格子
            labels = [x.strip() for x in re.split(r"(?<=[:：])[ 　]{3,}", line.strip()) if x.strip()]
            if len(labels) > 1 and all(re.search(r"[:：]$", x) for x in labels) and not line.startswith("|"):
                lines += ["", "| " + " | | ".join(x.rstrip(":：") for x in labels) + " | |", "|" + "---|" * len(labels) * 2, ""]
            else:
                lines.append(line)
        for line in lines:
            before, table = rows[-1] if rows else "", line.startswith("|")
            if before and table != before.startswith("|"):
                rows.append("")
            elif re.match(r"\s*(- |-$|\d+\.)", line) and before and not re.match(r"\s*(- |-$|\d+\.)", before):
                rows.append("")
            rows.append("- ____" if line.strip() == "-" else "1. ____" if line.strip() == "1." else line)
        view = markdown.markdown("\n".join(rows), extensions=["tables", "nl2br", "sane_lists"])
        view = re.sub(r"<h(\d)[^>]*>(.*?)</h\1>", r'<p class="fh f\1">\2</p>', view)
        width = lambda head: "<td></td>" * len(re.findall(r"<th\b", head))
        view = re.sub(r"(<table>\s*<thead>.*?</thead>)\s*(?:<tbody>\s*</tbody>\s*)?</table>", lambda m: m[1] + "<tbody>" + ("" if "<th></th>" in m[1] else f"<tr>{width(m[1])}</tr>" * 2) + "</tbody></table>", view, flags=re.S)
        # 「编号 | （空） | 版本 | （空）」这种不是表头，是要填的一行
        view = re.sub(r"<thead>(.*?)</thead>\s*<tbody>", lambda m: "<tbody>" + m[1].replace("<th", "<td").replace("</th>", "</td>") if "<th></th>" in m[1] else m[0], view, flags=re.S)
        view = re.sub(r"(<tbody>\s*<tr>.*?</tr>)\s*<tr>(?:\s*<td></td>)+\s*</tr>\s*</tbody>", r"\1</tbody>", view, flags=re.S) if "<thead>" not in view.split("</table>")[0] else view
        return (f'<div class="form"><div class="fbar"><button type="button" data-copy-form data-ok="{words[2]}" data-no="{words[3]}">{words[0]}</button></div>{view}</div>'
                f'<details class="raw"><summary>{words[1]}</summary>{match[0]}</details>')

    return re.sub(r'<div class="highlight"><pre>.*?</pre></div>', draw, body, flags=re.S)


def split_meta(text: str, where: str) -> tuple[dict, str]:
    if match := re.match(r"---[ \t]*\n(.*?)\n(?:---|\.\.\.)[ \t]*(?:\n|$)", text, re.S):
        try:
            meta = yaml.safe_load(match[1])
        except yaml.YAMLError:
            meta = None
        if isinstance(meta, dict):
            return meta, text[match.end():]
    if text.lstrip().startswith("---") and (why := seo_hook.front_matter_problem(text)):
        problems.append(f"{where}：front matter {why}")
    return {}, text


def outline(tokens) -> list[dict]:
    return [{"id": t["id"], "t": html.unescape(t["name"]), "l": t["level"], "c": outline(t["children"])} for t in tokens]


def plain(fragment: str) -> str:
    return html.unescape(re.sub(r"<[^>]+>", "", fragment)).strip()


def fingerprint(path: pathlib.Path) -> str:
    """源文件的指纹。AI 核对完时记下来，之后内容一改就对不上，检查时提醒再核对一次。"""
    return hashlib.sha256(path.read_bytes().replace(b"\r\n", b"\n")).hexdigest()[:12]


def drop_software_questions(quiz: dict) -> dict:
    """手册只讲硬件制造。软件题留在 questions/ 里，不放进做题页。"""
    quiz["questions"] = [q for q in quiz["questions"] if q["dim"] != "software"]
    quiz["cards"] = [c for c in quiz["cards"] if c["deck"] != "software"]
    for key in ("dims", "decks", "short"):
        quiz.get(key, {}).pop("software", None)
    return quiz


def drop_software_section(text: str, count: int) -> str:
    """「全部题目」页去掉软件那一节，开头的题数跟着改。认不出这一节就停下来，不出错的数字。"""
    head, found, rest = text.partition('<h2 id="software"')
    if not found or '<h2 ' in rest:
        problems.append("全部题目页：软件那一节不在最后，或者找不到")
        return text
    head = re.sub(r' · <a href="#software">[^<]*</a>\s?[（(]\d+[）)]', "", head)
    head, changed = re.subn(r"(共 |<p>)\d+( 题| questions)", rf"\g<1>{count}\g<2>", head, count=1)
    if not changed:
        problems.append("全部题目页：开头没有找到题数")
    # 那一节的锚点留着：以前存下的链接还能打开这一页
    anchors = dict.fromkeys(re.findall(r'\sid="([^"]+)"', found + rest))
    return head + "".join(f'<span id="{name}" class="anc"></span>' for name in anchors)


def drop_software_lines(text: str, count: int) -> str:
    """同一件事，在给 AI 读的 Markdown 里再做一遍。"""
    head = re.split(r"^## .*\{ ?#software ?\}.*$", text, flags=re.M)
    if len(head) != 2:
        problems.append("全部题目页：Markdown 里找不到软件那一节")
    head = re.sub(r" · \[[^\]]*\]\(#software\)\s?[（(]\d+[）)]", "", head[0])
    return re.sub(r"(共 |^)\d+( 题| questions)", rf"\g<1>{count}\g<2>", head, count=1, flags=re.M)


def read_site(lang: str, dates: dict[str, str]) -> dict:
    folder, base, config_file = LANGS[lang]
    docs, public = ROOT / folder, PUBLIC / base.strip("/")
    config = yaml.load((ROOT / config_file).read_text(encoding="utf-8"), Loader)
    questions, errors = build.load()
    if errors:
        raise SystemExit("题库有错：\n" + "\n".join(errors))
    if lang == "zh":
        generated = build.outputs(questions)
    else:
        generated, errors, _ = build.outputs_en(questions)
        if errors:
            raise SystemExit("题库译文有错：\n" + "\n".join(errors))

    # 网页以外的文件原样发布；题库的英文原料不发布
    for path in sorted(docs.rglob("*")):
        rel = path.relative_to(docs)
        if path.is_file() and path.suffix != ".md" and rel.parts[0] != "questions" and str(rel) not in generated:
            (public / rel).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy(path, public / rel)
    quiz = drop_software_questions(json.loads(generated["quiz/questions.json"]))
    for rel, text in generated.items():
        if not rel.endswith(".md"):
            (public / rel).parent.mkdir(parents=True, exist_ok=True)
            (public / rel).write_text(json.dumps(quiz, ensure_ascii=False) if rel == "quiz/questions.json" else text, encoding="utf-8")

    files = {p.relative_to(docs).as_posix(): p for p in docs.rglob("*.md") if p.relative_to(docs).parts[0] != "questions"}
    files.update({rel: None for rel in generated if rel.endswith(".md")})

    # 导航：页名和所属栏目。标题重名时，栏目名用来区分
    names: dict[str, str] = {}
    parents: dict[str, list[str]] = {}

    def walk(nodes, above):
        for node in nodes:
            items = [(None, node)] if isinstance(node, str) else node.items()
            for name, value in items:
                if isinstance(value, str):
                    names[value] = name
                    parents[value] = above
                else:
                    walk(value, [name, *above])
    walk(config["nav"], [])
    missing = [p for p in files if p not in names and p != "en.md"]
    problems.extend(f"{config_file}：{p} 没进导航" for p in missing)
    problems.extend(f"{config_file}：导航里的 {p} 不存在" for p in names if p.endswith(".md") and p not in files)
    counts_hook._nav.clear()
    counts_hook._nav.update(names)
    listing = types.SimpleNamespace(documentation_pages=lambda: [types.SimpleNamespace(src_uri=p) for p in files if p not in generated])
    counts = {name: count(listing, lang == "en") for name, count in counts_hook.COUNTS.items()}

    pages = {}
    bank = max((d for f, d in dates.items() if f.startswith(("questions/", f"{folder}/questions/"))), default="")
    for rel, path in sorted(files.items()):
        meta, text = split_meta(path.read_text(encoding="utf-8") if path else generated[rel], f"{folder}/{rel}")
        text = ICON.sub("", counts_hook.COUNT.sub(lambda m: str(counts[m[1]]), text))
        text = QUOTED.sub(lambda m: m[0].replace('\\"', '"'), text)   # 排版工具会把反斜杠原样印出来，这里先去掉
        body, tokens = render(text, rel, base, files)
        body = lang_hook.mark_zh(body) if lang == "en" else lang_hook.mark_blocks(lang_hook.mark_runs(lang_hook.mark(body)))
        toc = outline(tokens)
        if not rel.rsplit("/", 1)[-1].startswith("_"):
            body = draw_forms(body, lang)
        if rel == "quiz/all.md":
            body = drop_software_section(body, len(quiz["questions"]))
            text = drop_software_lines(text, len(quiz["questions"]))
            toc = [{**t, "c": [c for c in t["c"] if c["id"] != "software"]} for t in toc if t["id"] != "software"]
        first = re.search(r"<h1[^>]*>(.*?)</h1>", body, re.S)
        heading = plain(first[1]) if first else rel
        pages[rel] = {"src": rel, "url": base + url_of(rel), "h1": heading, "html": body,
                      "md": to_markdown(text, rel, base),
                      "toc": toc[0]["c"] if len(toc) == 1 and toc[0]["l"] == 1 else toc,
                      "date": dates.get(f"{folder}/{rel}", "") if path else bank,
                      "mark": fingerprint(path) if path else "",
                      "_page": types.SimpleNamespace(
                          file=types.SimpleNamespace(src_uri=rel), meta=meta, content=body, title=names.get(rel) or heading,
                          ancestors=[types.SimpleNamespace(title=t) for t in parents.get(rel, [])])}
    titles = seo_hook.unique_titles([p["_page"] for p in pages.values()])
    for rel, page in pages.items():
        source = page.pop("_page")
        written = seo_hook.squash(str(source.meta.get("description") or ""))
        page["title"] = titles[rel]
        page["desc"] = written or seo_hook.describe(source.content, titles[rel])
    counts["questions"], counts["cards"] = len(quiz["questions"]), len(quiz["cards"])
    print(f"{lang}：{len(pages)} 页，{counts['questions']} 题，{counts['cards']} 张卡")
    return {"lang": lang, "pages": pages, "counts": counts}


def read_redirects() -> dict[str, str]:
    plugins = yaml.load((ROOT / "mkdocs.yml").read_text(encoding="utf-8"), Loader)["plugins"]
    maps = next(p["redirects"]["redirect_maps"] for p in plugins if isinstance(p, dict) and "redirects" in p)
    # 八项能力换成九章以后，/skills/ 下面的旧网址跳到那一章（taxonomy.json 的 moved），两种语言都有
    moved = {base + old: base + new for old, new in TAX["moved"].items() for _, base, _ in LANGS.values()}
    return {"/" + url_of(old): "/" + url_of(new) for old, new in maps.items()} | moved


def read_terms(sites: dict) -> list[dict]:
    """terms/ 里的词，加上手册里哪几页用得最多。"""
    sources = yaml.safe_load((ROOT / "terms/_sources.yml").read_text(encoding="utf-8"))
    texts = {rel: (plain(page["html"]), plain(sites["en"]["pages"].get(rel, {}).get("html", "")))
             for rel, page in sites["zh"]["pages"].items()
             if not out_of_scope(rel) and not re.search(r"(^|/)(index|en|glossary|_template|all|about)\.md$", rel)}

    def define(text: str, lang: str) -> str:
        body, _ = render(text, "index.md", LANGS[lang][1], sites[lang]["pages"])
        return (lang_hook.mark_zh if lang == "en" else lang_hook.mark_runs)(re.sub(r"^<p>(.*)</p>$", r"\1", body, flags=re.S))

    def used(words: list[str], text: str) -> int:
        return sum(len(re.findall(rf"(?<![A-Za-z0-9]){re.escape(w)}(?![A-Za-z0-9])", text)) if w.isascii() else text.count(w)
                   for w in words if w in text)

    terms = []
    for path in sorted((ROOT / "terms").glob("*.yml")):
        if path.name.startswith("_"):
            continue
        t = yaml.safe_load(path.read_text(encoding="utf-8"))
        if t.get("retired"):
            continue
        source = sources.get((t.get("source") or [""])[0], {})
        zh, en = [w for w in (t["zh"], t.get("abbr")) if w], [w for w in (t["en"], t.get("abbr")) if w]
        score = {rel: used(zh, a) + used(en, b) for rel, (a, b) in texts.items()}
        top = sorted((rel for rel, n in score.items() if n), key=lambda rel: (-score[rel], rel))[:3]
        terms.append({"id": t["id"], "en": t["en"], "ab": t.get("abbr", ""), "zh": t["zh"], "aen": t.get("also_en", []) + t.get("was", []),
                      "azh": t.get("also_zh", []), "cat": CATEGORY[t["category"]], "st": STATUS[t["status"]],
                      "src": source.get("title", ""), "url": source.get("url", ""), "pages": top, "dz": define(t["def_zh"], "zh"), "de": define(t["def_en"], "en")})
    return terms


def check_places(sites: dict) -> None:
    """src/config/pages.json 给每一页定了放在哪一章。少一页，读者就找不到它。"""
    placed = [p["id"] for p in json.loads((WEB / "src/config/pages.json").read_text(encoding="utf-8"))]
    real = set(sites["zh"]["pages"]) | set(sites["en"]["pages"])
    problems.extend(f"src/config/pages.json：没写 {p} 放在哪" for p in sorted(real - set(placed)))
    problems.extend(f"src/config/pages.json：{p} 不存在" for p in sorted(set(placed) - real))
    problems.extend(f"src/config/pages.json：{p} 写了两次" for p in sorted({p for p in placed if placed.count(p) > 1}))


def main() -> int:
    for folder in (DATA, PUBLIC):   # 都是这个程序自己生成的
        shutil.rmtree(folder, ignore_errors=True)
        folder.mkdir(parents=True)
    shutil.copytree(WEB / "static", PUBLIC, dirs_exist_ok=True)
    dates = seo_hook.content_dates()
    sites = {lang: read_site(lang, dates) for lang in LANGS}
    check_places(sites)
    terms = read_terms(sites)
    if problems:
        print("\n".join(problems))
        print(f"\n读取失败：{len(problems)} 处")
        return 1
    for name, data in [*sites.items(), ("terms", terms), ("redirects", read_redirects())]:
        (DATA / f"{name}.json").write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
    print(f"{len(terms)} 个术语")
    return 0


if __name__ == "__main__":
    sys.exit(main())
