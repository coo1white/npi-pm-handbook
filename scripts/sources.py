#!/usr/bin/env python3
"""每页的出处：从正文的链接和脚注里收，做出中英两页，不手写。

docs/sources.md、i18n/en/sources.md   生成的两页，别直接改
web/src/config/sources.json           人和 AI 写的那一小部分：
    checks   打开核对过的链接：日期；打不开、收费、要登录的写明（state）
    basis    没有公开来源的页是哪一类：example 编的教学例子，summary 手册归纳，template 模板，list 目录
    own      有一部分来自维护者工作经验的页，只写页，不写细节
    names    链接在正文里只叫「这里」「草案」的，这里写全名（网址 → 中英）
    notes    旁边那句话不能说明它管什么的，写它在那一页管哪一点（页|网址 → 中英）

用法：
  python scripts/sources.py            # 两页是不是最新的、每条链接核对过没有、没有来源的页分了类没有（CI 跑这个）
  python scripts/sources.py --build    # 重新生成两页
  python scripts/sources.py --count    # 只报数
只收写好的页（ready.json），「修订中」的写好了会自己进来。只用标准库。
"""
from __future__ import annotations

import collections
import hashlib
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
CONFIG = ROOT / "web" / "src" / "config"
SITES = {"zh": ROOT / "docs", "en": ROOT / "i18n" / "en"}
PAGE = "sources.md"
GLOSSARY = "core/reference/glossary.md"
SKIP = {PAGE, "references.md", "about.md", "en.md", GLOSSARY}   # 这几页自己就是目录或说明
REPO = "https://github.com/coo1white/yokoten"
LINK = re.compile(r"\[((?:[^\[\]]|\[[^\]]*\])*)\]\((https?://(?:[^()\s]|\([^()\s]*\))+)\)")
NOTE = re.compile(r"\s*\[\^([^\]]+)\]:\s*(.*)")
MARK = re.compile(r"\[\^([^\]]+)\]")
BASIS = {"example": ("编的教学例子", "Made-up teaching example"),
         "summary": ("手册归纳，没有公开来源", "The handbook's own summary, no public source"),
         "template": ("模板，里面的例子是编的", "Template; its examples are made up"),
         "list": ("目录", "List of pages")}
STATE = {"login": ("要登录才看得到", "sign-in needed"), "paid": ("只免费看到一部分", "only part is free"),
         "unread": ("网站不让程序读，AI 没看到正文，请自己点开看", "the site blocks programs, so AI has not seen the text; please open it yourself")}


def config(name: str):
    return json.loads((CONFIG / name).read_text(encoding="utf-8"))


def own_sites() -> tuple[str, str]:
    """自己的网址不算出处：仓库的账号，和 mkdocs.yml 里写的域名。"""
    home = re.search(r"^site_url:\s*https?://([^/\s]+)", (ROOT / "mkdocs.yml").read_text(encoding="utf-8"), re.M)
    return REPO.rsplit("/", 1)[0].split("//")[1], home[1] if home else REPO


def plain(text: str) -> str:
    text = LINK.sub(r"\1", text)
    text = MARK.sub("", re.sub(r"\[((?:[^\[\]])*)\]\([^)]*\)", r"\1", text))
    text = re.sub(r"<[^>]+>|\{[^}]*\}", "", text)
    return " ".join(re.sub(r"[*`]|^\s*(?:- \[.\]|[-+>#]+|\d+\.|\[.\])\s+", "", text).split())


def sentence(line: str, at: int, lang: str, head: bool = False) -> str:
    """链接或脚注号旁边的那一句；表格就取第一格和它所在的那一格。"""
    most = 64 if lang == "zh" else 150
    if line.lstrip().startswith("|"):
        cells, pos = [], 0
        for cell in line.split("|"):
            cells.append((pos, cell)); pos += len(cell) + 1
        here = [c for p, c in cells if p <= at][-1]
        first = next((c for _, c in cells if c.strip()), "")
        if head:
            text = f"表里「{plain(here)}」这一列" if lang == "zh" else f"the column {plain(here)} of the table"
        else:
            if here is first:                           # 脚注写在第一格，就带上后面那一格
                here = next((c for _, c in cells[2:] if plain(c)), "")
            got = [c.strip("—- ") for c in (plain(first), plain(here))]
            text = ("：" if lang == "zh" else ": ").join(c for c in got if c)
    else:
        ends = [m.end() for m in re.finditer(r"[。！？]|[.!?](?=[\s\[])", line)] + [len(line)]
        cuts = [0] + ends
        i = next(k for k, e in enumerate(ends) if at < e or k == len(ends) - 1)
        if len(plain(line[cuts[i]:at])) < 4 and i:      # 脚注号写在句号后面
            i -= 1
        text = plain(line[cuts[i]:cuts[i + 1]])
        both = plain(line[cuts[i - 1]:cuts[i + 1]]) if i else ""
        if len(text) < (12 if lang == "zh" else 40) and len(both) <= most:  # 太短看不懂，带上前一句
            text = both or text
        if re.match(r"[^：:]{0,12}(来源|Sources?)[^：:]{0,12}[：:]", text):  # 整句就是列来源的
            return ""
    if len(text) > most:
        cut = max(text.rfind(c, most // 2, most) for c in ("，", "；", "：", "、", ", ", "; ", " "))
        text = text[:cut if cut > 0 else most].rstrip("，；：、,;: ") + "…"
    return text.strip("。.：: ")


def collect(lang: str, page: str) -> "collections.OrderedDict[str, dict]":
    """一页用到的外部链接：网址 → 名字、支持哪几句。"""
    lines = (SITES[lang] / page).read_text(encoding="utf-8").split("\n")
    notes, skip = {}, set()
    for i, line in enumerate(lines):
        if m := NOTE.match(line):
            body, j = m[2], i + 1
            while j < len(lines) and lines[j].startswith("    "):
                body += " " + lines[j].strip(); skip.add(j); j += 1
            notes[m[1]] = body; skip.add(i)
    found: collections.OrderedDict[str, dict] = collections.OrderedDict()
    mine = own_sites()

    def add(title: str, url: str, said: str) -> None:
        if any(o in url for o in mine):
            return
        one = found.setdefault(url, {"title": plain(title), "said": []})
        if len(plain(title)) > len(one["title"]):
            one["title"] = plain(title)
        if said and said != one["title"] and said not in one["said"]:
            one["said"].append(said)
    for i, line in enumerate(lines):
        if i in skip:
            continue
        head = i + 1 < len(lines) and re.match(r"\s*\|[\s:|-]+\|\s*$", lines[i + 1]) is not None
        for m in re.finditer(LINK.pattern + "|" + MARK.pattern, line):
            if m[3] is not None:
                for title, url in LINK.findall(notes.get(m[3], "")):
                    add(title, url, sentence(line, m.start(), lang, head))
            else:
                add(m[1], m[2], sentence(line, m.start(), lang, head))
    return found


def quote(said: str, zh: bool) -> str:
    """手册自己的句子加引号；「表里哪一列」是说明，不加。"""
    if said.startswith(("表里「", "the column ")):
        return said
    return "「" + said.replace("「", "『").replace("」", "』") + "」" if zh else '"' + said.replace('"', "'") + '"'


def h1(lang: str, page: str) -> str:
    text = (SITES[lang] / page).read_text(encoding="utf-8")
    return plain(re.search(r"^# (.+)$", text, re.M)[1])


def groups() -> list[tuple[str, str, str]]:
    tax = config("taxonomy.json")
    return ([(c["id"], f"第 {c['n']} 章 {c['zh']}", f"Chapter {c['n']}. {c['en']}") for c in tax["chapters"]]
            + [("falcon", "项目 Falcon（虚构）", "Project Falcon (made up)"), ("heron", "项目 Heron（虚构）", "Project Heron (made up)"),
               ("rest", "案例目录、练习和模板", "Case list, practice and templates")])


def pages(lang: str) -> dict[str, list[str]]:
    ready, off = config("ready.json")["pages"], config("taxonomy.json")["scope"]["off"]
    out: dict[str, list[str]] = {g[0]: [] for g in groups()}
    listed = config("pages.json")
    for p in listed["pages"] if isinstance(listed, dict) else listed:
        i = p["id"]
        if i in SKIP or "/_" in i or not ready.get(i, {}).get(lang) or any(i.startswith(o) for o in off):
            continue
        g = p["chapter"].replace("beside:", "")
        out[g if g in out else "rest"].append(i)
    return out


def check() -> list[str]:
    data, bad, used = config("sources.json"), [], set()
    for lang in SITES:
        for page in (p for ps in pages(lang).values() for p in ps):
            links = collect(lang, page)
            used |= set(links) | {f"{page}|{u}" for u in links}
            bad += [f"{SITES[lang].relative_to(ROOT)}/{page}: 这条链接还没打开核对过，核对后写进 sources.json 的 checks：{u}" for u in links if u not in data["checks"]]
            if not links and data["basis"].get(page) not in BASIS:
                bad.append(f"{page}: 没有公开来源，在 sources.json 的 basis 里写它是哪一类")
            if links and page in data["basis"]:
                bad.append(f"{page}: 现在有来源了，从 sources.json 的 basis 里去掉")
    bad += [f"sources.json 的 {part} 里这一条用不上了，去掉：{k}" for part in ("names", "notes") for k in data.get(part, {}) if k not in used]
    return list(dict.fromkeys(bad))


def build(lang: str) -> str:
    data, zh = config("sources.json"), lang == "zh"
    L = lambda a, b: a if zh else b
    k, body, table, total = 0 if zh else 1, [], [], collections.Counter()
    urls = set()
    for gid, *names in groups():
        mine = pages(lang)[gid]
        if not mine:
            continue
        cited, none = [], []
        for page in mine:
            links = collect(lang, page)
            own = L("；有一部分来自维护者的工作经验，已脱敏", "; partly from the maintainer's work experience, anonymized") if page in data["own"] else ""
            if not links:
                none.append(f"| [{h1(lang, page)}]({page}) | {BASIS[data['basis'].get(page, 'summary')][k]}{own} |"); continue
            urls |= set(links)
            rows = []
            for url, one in links.items():
                state = data["checks"].get(url, {}).get("state")
                name = data.get("names", {}).get(url, {}).get(lang) or one["title"]
                note = data.get("notes", {}).get(f"{page}|{url}", {}).get(lang)
                one = {"said": []} if note else one
                said = note or L("；", "; ").join(quote(s, zh) for s in one["said"][:2])
                more = len(one["said"]) - 2
                rows.append(f"    - [{name}]({url})" + L("，", ", ") + re.sub(r"^https?://(?:www\.)?([^/]+).*", r"\1", url) + (L("：", ": ") + said if said else "") + (L(f"，另有 {more} 处", f", and {more} more") if more > 0 else "") + (L(f"（{STATE[state][0]}）", f" ({STATE[state][1]})") if state else ""))
            count = L(f"{len(links)} 个来源", f"{len(links)} source" + ("s" if len(links) > 1 else ""))
            cited.append(f'??? note "{h1(lang, page).replace(chr(34), chr(39))}{L("：", ": ")}{count}"\n    [{L("打开这一页", "Open the page")}]({page}){own}\n\n' + "\n".join(rows))
        total.update(cited=len(cited), none=len(none))
        table.append(f"| [{names[k]}](#s-{gid}) | {len(cited)} | {len(none)} |")
        body.append(f"## {names[k]} {{ #s-{gid} }}\n\n" + "\n\n".join(cited + (["| " + L("没有公开来源的页", "Page without a public source") + " | " + L("是哪一类", "What it is") + " |\n|---|---|\n" + "\n".join(none)] if none else [])))
    dates = sorted(c["date"] for u, c in data["checks"].items() if u in urls)
    when = L(" 到 ", " to ").join(sorted({dates[0], dates[-1]}))
    unread = [u for u in urls if data["checks"].get(u, {}).get("state") == "unread"]
    sites = collections.Counter(re.sub(r"^https?://(?:www\.)?([^/]+).*", r"\1", u) for u in unread)
    which = L("，", ", ").join(L(f"{s} {n} 条", f"{n} on {s}") for s, n in sites.most_common())
    page = L(f"""# 每页的出处

每一页参考了什么，写在哪一句旁边，都可以点开查。一共 {total['cited']} 页有公开来源，{total['none']} 页没有。

用到 {len(urls)} 个不同的链接。AI 在 {when} 打开核对，其中 {len(unread)} 条不让程序读（{which}），没看到正文，已经标出来；有的读的是存档，不是当天的网页。

- **引号里的话**是手册自己的句子，来源写在它旁边。长句截短了，全文看那一页。一句话旁边有几个来源的，有的只支持其中一部分，各管哪一点，多数写在那一页的脚注里。
- **没有公开来源的页**如实写：是编的教学例子，还是手册自己的归纳。
- **术语**的出处写在[术语表](core/reference/glossary.md)每个词的下面，这里不重复。
- 「修订中」的页还没列，写好了会自动进来。这一页由程序从正文生成。

发现链接失效或对不上，[告诉我们]({REPO}/issues/new?template=content.md)。思想、标准和开源项目，见[参考与致谢](references.md)。

| 章 | 有公开来源的页 | 没有的页 |
|---|---|---|
""", f"""# Sources by page

What each page draws on, and beside which sentence. Open any link to check. {total['cited']} pages have public sources and {total['none']} do not.

They use {len(urls)} different links. AI opened them {'on' if dates[0] == dates[-1] else 'from'} {when} and compared them with the Chinese text. {len(unread)} of them block programs ({which}), so AI has not seen their text; they are marked. Some were stored copies, not the page of that day.

- **Words in quotation marks** are the handbook's own sentences; the source stands next to them on the page. Long ones are cut short. Where a sentence has several sources, some support only part of it; in most cases the footnote on that page says which part.
- **Pages without a public source** say so: a made-up teaching example, or the handbook's own summary.
- **Terms** name their source under each entry in the [glossary](core/reference/glossary.md), so they are not repeated here.
- Pages marked "Being revised" are not listed yet. A program makes this page from the text.

If a link is dead or does not match, [tell us]({REPO}/issues/new?template=content.md). For ideas, standards and open source, see [References and credits](references.md).

| Chapter | Pages with public sources | Pages without |
|---|---|---|
""") + "\n".join(table) + "\n\n" + "\n\n".join(body) + "\n"
    if not zh:
        sha = hashlib.sha256((SITES["zh"] / PAGE).read_bytes()).hexdigest()[:12]
        page = f"---\nsource: {PAGE}\nsource_sha: {sha}\n---\n\n" + page
    return page


def main(args: list[str]) -> int:
    if "--count" in args:
        data = config("sources.json"); kinds = collections.Counter(); links = {}
        for p in (p for ps in pages("zh").values() for p in ps):
            got = collect("zh", p); links |= dict.fromkeys(got); kinds["有来源" if got else data["basis"].get(p, "没分类")] += 1
        print(dict(kinds), "链接", len(links), collections.Counter(data["checks"].get(u, {}).get("state", "ok") for u in links)); return 0
    bad = check()
    if "--build" in args:
        for lang in SITES:                              # 中文先写，英文的指纹跟着它
            (SITES[lang] / PAGE).write_text(build(lang), encoding="utf-8")
    else:
        for lang in SITES:
            f = SITES[lang] / PAGE
            if not f.exists() or f.read_text(encoding="utf-8") != build(lang):
                bad.append(f"{f.relative_to(ROOT)}: 不是最新的，跑 python scripts/sources.py --build"); break
    print("\n".join(bad) + (f"\n每页的出处：{len(bad)} 处问题。" if bad else "每页的出处：检查通过。"))
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
