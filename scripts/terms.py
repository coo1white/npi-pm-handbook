#!/usr/bin/env python3
"""术语索引：每个词一个永久编号，中英两页术语表都从 terms/ 生成。

terms/<编号>.yml     一个词一份，文件名就是编号
terms/_ids.txt       发过的编号，只加不删
terms/_sources.yml   出处
terms/_page_zh.md、_page_en.md   两页的开头，{{ table }} 换成表格

编号像变量名：定了就不改、不回收。名字改了，只改这一份文件，旧名字移进 was；词不用了，加 retired，别删文件。

用法：
  python scripts/terms.py            # 检查索引、两页是不是最新的、页面里指向术语的链接（CI 跑这个）
  python scripts/terms.py --build    # 重新生成两页
  python scripts/terms.py --fix      # 页面链接上的旧名字换成现在的名字
  python scripts/terms.py --old      # 列出正文里还在用旧名字的地方（只提醒，引用客户原话时可以不改）
只用标准库和 PyYAML，不依赖建站工具：网站换了工具，只要重写 pages() 和 table()。
"""
from __future__ import annotations

import hashlib
import pathlib
import posixpath
import re
import sys

import yaml

ROOT = pathlib.Path(__file__).resolve().parent.parent
TERMS = ROOT / "terms"
PAGE = "core/reference/glossary.md"
SITES = {"zh": ROOT / "docs", "en": ROOT / "i18n" / "en"}
ID = re.compile(r"[a-z][a-z0-9]*(?:_[a-z0-9]+)*")
NEED = ("id", "label", "en", "zh", "category", "status", "def_zh", "def_en", "added")
MAYBE = ("abbr", "full", "also_en", "also_zh", "was", "source", "source_zh", "note_zh", "note_en", "retired", "replaced_by")
LISTS = ("also_en", "also_zh", "was", "source", "source_zh")
CATEGORY = {"project": ("项目", "Project"), "quality": ("质量", "Quality"), "line": ("产线", "Line"),
            "software": ("软件", "Software"), "supply": ("供应", "Supply")}
STATUS = {"official": ("出处：", "Source: "), "common": ("通行叫法", "Common usage"), "handbook": ("本手册的叫法", "This handbook's name")}
LINK = re.compile(r"\[([^\]\n]+)\]\(([^)\s]*glossary\.md)#([^)\s]+)\)")
INNER = re.compile(r"(?<=\])\((?!https?:|#)([^)#\s]+)(#[^)\s]*)?\)")
SHA = re.compile(r"^source_sha: .*$", re.M)


def read(path: pathlib.Path) -> str:
    return path.read_text(encoding="utf-8")


def norm(name: str) -> str:
    name = " ".join(re.sub(r"[*`_-]", " ", name).casefold().split())
    return re.sub(r"(?<=\w{3})(?<![sui])s$", "", name)  # 复数，和 check_glossary.py 一样


def load() -> tuple[dict[str, dict], dict[str, dict], list[str]]:
    """返回（编号 → 词，出处，问题）。"""
    terms, bad = {}, []
    sources = yaml.safe_load(read(TERMS / "_sources.yml")) or {}
    for key, s in sources.items():
        if not isinstance(s, dict) or not s.get("name") or not s.get("title") or s.get("read") not in ("full", "part", "title"):
            bad.append(f"terms/_sources.yml: {key} 要有 name、title，read 写 full、part 或 title")
        elif s.get("url") and not s["url"].startswith("https://"):
            bad.append(f"terms/_sources.yml: {key} 的 url 要以 https:// 开头")
    for path in sorted(TERMS.glob("*.yml")):
        if path.name.startswith("_"):
            continue
        where = f"terms/{path.name}"
        try:
            t = yaml.safe_load(read(path))
        except (yaml.YAMLError, UnicodeDecodeError) as e:
            bad.append(f"{where}: 读不了：{str(e).splitlines()[0]}"); continue
        if not isinstance(t, dict):
            bad.append(f"{where}: 不是「字段: 值」的格式"); continue
        if t.get("id") != path.stem or not ID.fullmatch(path.stem):
            bad.append(f"{where}: 编号要和文件名一样，只用小写字母、数字和下划线"); continue
        bad += [f"{where}: 缺 {k}" for k in NEED if not t.get(k)]
        bad += [f"{where}: 不认识的字段 {k}" for k in t if k not in NEED + MAYBE]
        bad += [f"{where}: {k} 要写成列表" for k in LISTS if k in t and not (isinstance(t[k], list) and t[k] and all(isinstance(x, str) for x in t[k]))]
        if t.get("category") not in CATEGORY:
            bad.append(f"{where}: category 只能是 {'、'.join(CATEGORY)}")
        if t.get("status") not in STATUS:
            bad.append(f"{where}: status 只能是 {'、'.join(STATUS)}")
        if t.get("status") == "official" and not t.get("source"):
            bad.append(f"{where}: 写了 official 就要有 source")
        if bool(t.get("note_zh")) != bool(t.get("note_en")):
            bad.append(f"{where}: note_zh 和 note_en 要么都有，要么都没有")
        for k in ("source", "source_zh"):
            bad += [f"{where}: _sources.yml 里没有 {s}" for s in t.get(k) or [] if s not in sources]
        terms[t["id"]] = t
    return terms, sources, bad


def names(t: dict, lang: str = "") -> list[str]:
    """这个词现在能用的名字。"""
    zh, en = [t["zh"], *t.get("also_zh", [])], [t["en"], t["label"], *filter(None, [t.get("abbr")]), *t.get("also_en", [])]
    return {"zh": zh, "en": en}.get(lang, zh + en)


def check(terms: dict[str, dict], sources: dict[str, dict]) -> list[str]:
    bad = []
    ledger = [x.strip() for x in read(TERMS / "_ids.txt").splitlines() if x.strip() and not x.startswith("#")]
    bad += [f"terms/_ids.txt: {i} 写了两次" for i in sorted({x for x in ledger if ledger.count(x) > 1})]
    bad += [f"terms/_ids.txt: 编号 {i} 发过，但 terms/{i}.yml 没了；词不用了就加 retired，别删文件、别改编号" for i in ledger if i not in terms]
    bad += [f"terms/_ids.txt: 新编号 {i} 没登记，在最后加一行" for i in terms if i not in ledger]
    used = {s for t in terms.values() for k in ("source", "source_zh") for s in t.get(k, [])}
    bad += [f"terms/_sources.yml: {s} 没有词用到，删掉" for s in sources if s not in used]
    owner: dict[str, str] = {}
    for i, t in terms.items():
        if t.get("replaced_by") and (not t.get("retired") or t["replaced_by"] not in terms or terms[t["replaced_by"]].get("retired")):
            bad.append(f"terms/{i}.yml: replaced_by 要指向一个还在用的编号，并写上 retired 日期")
        if t.get("retired"):
            continue
        for n in dict.fromkeys(map(norm, filter(None, [t["en"], t["label"], t.get("abbr")]))):
            if n in owner:
                bad.append(f"terms/{i}.yml: 「{n}」已经是 {owner[n]} 的名字，合成一个词，或把缩写只留在一处")
            owner.setdefault(n, i)
    for i, t in terms.items():
        for n in t.get("also_en", []):
            if not t.get("retired") and owner.get(norm(n), i) != i:
                bad.append(f"terms/{i}.yml: 别名「{n}」是 {owner[norm(n)]} 的正式名字")
        now = {norm(n) for n in names(t)}
        bad += [f"terms/{i}.yml: 「{n}」又是旧名字（was）又是现在的名字" for n in t.get("was", []) if norm(n) in now]
    return bad


def inner(text: str) -> str:
    """索引里的链接从 docs/ 算起，换成从术语表这一页算起。"""
    base = posixpath.dirname(PAGE)
    return INNER.sub(lambda m: f"({posixpath.relpath(m[1], base)}{m[2] or ''})", text)


def table(terms: dict[str, dict], sources: dict[str, dict], lang: str) -> str:
    n = lang == "en"
    head = ("| Term | Full name | Chinese | Meaning, ID and source | Category |" if n else "| 英文缩写 | 英文全称 | 中文 | 一句话解释、编号和出处 | 分类 |")
    out = [head, "|---|---|---|---|---|"]
    old: dict[str, list[str]] = {}
    for i, t in terms.items():
        if t.get("replaced_by"):
            old.setdefault(t["replaced_by"], []).append(i)
    for t in sorted((t for t in terms.values() if not t.get("retired")), key=lambda t: (t["label"].casefold(), t["id"])):
        spans = "".join(f'<span id="{i}"></span>' for i in [t["id"], *old.get(t["id"], [])])
        full = t.get("full") or (t["en"] if norm(t["en"]) != norm(t["label"]) else "—")
        shown = {norm(x) for x in re.split(r"[()/]", t["label"]) if x.strip()} | {norm(full)}
        also = [x for x in t.get("also_en", []) if norm(x) not in shown]
        if also:
            full += f" (also {'; '.join(also)})" if n else f"（也叫 {'；'.join(also)}）"
        zh = t["zh"] + (f"（{'、'.join(t['also_zh'])}）" if t.get("also_zh") else "")
        text = inner(t["def_en"] if n else t["def_zh"])
        note = t.get("note_en" if n else "note_zh")
        if note:
            text = text.rstrip(".。") + (". " if n else "。") + note.rstrip(".。")
        where = STATUS[t["status"]][n]
        srcs = [f"[{s['name']}]({s['url']})" if s.get("url") else s["name"] for s in (sources[k] for k in t.get("source", []))]
        if srcs:
            where = (where if t["status"] == "official" else where + (", see " if n else "，见 ")) + (", " if n else "、").join(srcs)
        if t.get("was"):
            where += (". Before: " if n else "；旧称：") + (", " if n else "、").join(t["was"])
        cells = [spans + t["label"], full, zh, f"{text}<br><small>`{t['id']}` · {where}</small>", CATEGORY[t["category"]][n]]  # 只用 5 列：第 6 列在电脑上会被裁掉
        out.append("| " + " | ".join(re.sub(r"(?<!\\)\|", r"\\|", c) for c in cells) + " |")
    return "\n".join(out)


def pages(terms: dict[str, dict], sources: dict[str, dict]) -> dict[pathlib.Path, str]:
    zh = read(TERMS / "_page_zh.md").replace("{{ table }}", table(terms, sources, "zh"))
    en = read(TERMS / "_page_en.md").replace("{{ table }}", table(terms, sources, "en"))
    sha = hashlib.sha256(zh.encode("utf-8")).hexdigest()[:12]  # 和 i18n_check.py 的算法一样
    return {SITES["zh"] / PAGE: zh, SITES["en"] / PAGE: SHA.sub(f"source_sha: {sha}", en, count=1)}


def content() -> list[pathlib.Path]:
    skip = {base / PAGE for base in SITES.values()}
    files = [p for base in SITES.values() for p in sorted(base.rglob("*.md")) if p not in skip]
    return [p for p in files if not (p.is_relative_to(SITES["en"] / "questions") or p.is_relative_to(SITES["en"] / "practice" / "decks"))]


def links(terms: dict[str, dict], fix: bool) -> list[str]:
    bad = []
    for path in content():
        text, rel = read(path), path.relative_to(ROOT).as_posix()

        def one(m: re.Match) -> str:
            line = text.count("\n", 0, m.start()) + 1
            t = terms.get(m[3])
            if not t:
                bad.append(f"{rel}:{line}: 术语编号 {m[3]} 不存在"); return m[0]
            if t.get("retired"):
                bad.append(f"{rel}:{line}: 术语 {m[3]} 已停用，改用 {t.get('replaced_by', '别的词')}"); return m[0]
            said = norm(m[1])
            if said in {norm(n) for n in names(t)}:
                return m[0]
            new = t["zh"] if re.search("[\u4e00-\u9fff]", m[1]) else t["en"]
            if said in {norm(n) for n in t.get("was", [])} and fix:
                return f"[{new}]({m[2]}#{m[3]})"
            bad.append(f"{rel}:{line}: 链到 {m[3]}，写的却是「{m[1]}」；现在叫「{new}」" + ("，跑 --fix 会改" if said in {norm(n) for n in t.get("was", [])} else ""))
            return m[0]

        new = LINK.sub(one, text)
        if new != text:
            path.write_text(new, encoding="utf-8", newline="\n")
            print(f"改了 {rel}；中文页改了，英文页要重新盖章" if path.is_relative_to(SITES["zh"]) else f"改了 {rel}")
    return bad


def old_names(terms: dict[str, dict]) -> int:
    count = 0
    questions = [p for base in (ROOT, SITES["en"]) for p in sorted((base / "questions").glob("*.yml"))]
    for path in content() + questions:
        for n, line in enumerate(read(path).splitlines(), 1):
            for t in terms.values():
                line_now = line
                for name in names(t):  # 「物料评审委员会」里有「物料评审」，不算旧名字
                    line_now = line_now.replace(name, "\0")
                for w in t.get("was", []):
                    if (w in line_now) if re.search("[\u4e00-\u9fff]", w) else re.search(rf"(?<![\w-]){re.escape(w)}(?![\w-])", line_now):
                        print(f"{path.relative_to(ROOT).as_posix()}:{n}: 「{w}」现在叫「{t['zh'] if re.search('[\u4e00-\u9fff]', w) else t['en']}」（{t['id']}）")
                        count += 1
    print(f"正文里旧名字 {count} 处。")
    return 0


def main(argv: list[str]) -> int:
    if [a for a in argv if a not in ("--build", "--fix", "--old")] or len(argv) > 1:
        print("只认一个参数：--build、--fix 或 --old"); return 2
    try:
        terms, sources, bad = load()
        bad = bad or check(terms, sources)
        made = {} if bad else pages(terms, sources)
    except (OSError, UnicodeDecodeError, yaml.YAMLError) as e:
        print(f"术语索引读不了：{str(e).splitlines()[0]}"); return 1
    if not bad:
        if argv == ["--old"]:
            return old_names(terms)
        for path, text in made.items():
            if argv == ["--build"]:
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text(text, encoding="utf-8", newline="\n")
            elif not path.is_file() or read(path) != text:
                bad.append(f"{path.relative_to(ROOT).as_posix()}: 和 terms/ 对不上。这一页是生成的，别直接改；改 terms/ 里的文件，再跑 python scripts/terms.py --build")
        bad += links(terms, argv == ["--fix"])
    for b in bad:
        print(b)
    if bad:
        print(f"术语索引：{len(bad)} 处问题。"); return 1
    live = [t for t in terms.values() if not t.get("retired")]
    by = {s: sum(t["status"] == s for t in live) for s in STATUS}
    print(f"术语索引检查通过：{len(live)} 个词，{by['official']} 个有官方出处，{by['common']} 个是通行叫法，{by['handbook']} 个是本手册的叫法；停用 {len(terms) - len(live)} 个。")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
